import * as THREE from 'three';
import type { AudioSystem } from '../engine/AudioSystem';
import type { BossAI } from './BossAI';
import type { ProjectileSystem } from './ProjectileSystem';
import type { ArenaWorld } from '../world/ArenaWorld';
import type { DestructionSystem } from '../world/DestructionSystem';
import { LIMITLESS, type LimitlessCastResult, type LimitlessHud } from '../spells/LimitlessConfig';
import type { LimitlessVFX, RedFlightView } from '../vfx/LimitlessVFX';

export type LimitlessTone = 'cyan' | 'violet' | 'crimson' | 'gold';

export interface LimitlessPayload {
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  aimPoint: THREE.Vector3;
  mana: number;
  infiniteMana: boolean;
}

export interface RedPayload extends LimitlessPayload {
  /** 0..1 hold progress; >= .55 counts as a charged launch. */
  ratio: number;
}

export interface LimitlessHooks {
  onNotice: (text: string, tone: LimitlessTone, seconds?: number) => void;
  onImpactFrame: (style: 'halftone' | 'silhouette', duration: number, pos: THREE.Vector3) => void;
  onHitstop: (duration: number) => void;
  onCameraShake: (amount: number) => void;
  onChroma: (amount: number) => void;
  onFlash: (amount: number) => void;
  onFovPunch: (degrees: number) => void;
  onSlowMo: (seconds: number, scale: number) => void;
  onSpendMana?: (amount: number) => boolean;
}

interface BlueOrb {
  pos: THREE.Vector3;
  phase: 'placed' | 'steering';
  age: number;
  steerAge: number;
  absorbed: number;
}

interface RedFlight {
  id: number;
  pos: THREE.Vector3;
  prev: THREE.Vector3;
  vel: THREE.Vector3;
  dir: THREE.Vector3;
  charged: boolean;
  age: number;
  life: number;
  windup: number;
  view: RedFlightView;
}

interface FusionOrb {
  pos: THREE.Vector3;
  age: number;
  charge: number;
  ready: boolean;
  aim: THREE.Vector3;
}

interface PurpleBeam {
  origin: THREE.Vector3;
  dir: THREE.Vector3;
  age: number;
  life: number;
  length: number;
}

const RED_TONE: LimitlessTone = 'crimson';
const UP = new THREE.Vector3(0, 1, 0);

export class LimitlessSystem {
  private blue: BlueOrb | null = null;
  private blueCd = 0;

  private redCd = 0;
  private redCdMax: number = LIMITLESS.red.cooldown;
  private redSeq = 1;
  private redFlights: RedFlight[] = [];
  private redChargeRatio = 0;

  private fusion: FusionOrb | null = null;
  private purpleCd = 0;
  private purpleBeam: PurpleBeam | null = null;

  private rejectCooldown = 0;

  private readonly scratch = new THREE.Vector3();

  constructor(
    private readonly world: ArenaWorld,
    private readonly projectiles: ProjectileSystem,
    private readonly destruction: DestructionSystem,
    private readonly boss: BossAI,
    private readonly vfx: LimitlessVFX,
    private readonly audio: AudioSystem,
    private readonly hooks: LimitlessHooks,
  ) {}

  public reset(): void {
    this.blue = null;
    this.blueCd = 0;
    this.redCd = 0;
    this.redFlights.length = 0;
    this.redChargeRatio = 0;
    this.fusion = null;
    this.purpleCd = 0;
    this.purpleBeam = null;
    this.rejectCooldown = 0;
    this.vfx.reset();
  }

  public canStartRed(): boolean {
    return this.redCd <= 0;
  }

  /** Leaving the Limitless deck releases an anchored Blue so it cannot be orphaned. */
  public onDeckChanged(): void {
    if (this.blue) this.collapseBlue();
  }

  public setRedCharge(ratio: number): void {
    this.redChargeRatio = THREE.MathUtils.clamp(ratio, 0, 1);
  }

  public getBluePosition(): THREE.Vector3 | null {
    return this.blue ? this.blue.pos : null;
  }

  public getFusionPosition(): THREE.Vector3 | null {
    return this.fusion ? this.fusion.pos : null;
  }

  /** World anchor + apparent radius for the screen-space Limitless gravity lens. */
  public getLensAnchor(): { pos: THREE.Vector3; radius: number; strength: number; color: number } | null {
    if (this.fusion) {
      return { pos: this.fusion.pos, radius: 9.6 + this.fusion.charge * 2.8, strength: 1.1, color: 0xa45cff };
    }
    if (this.blue) {
      return { pos: this.blue.pos, radius: 7.2, strength: this.blue.phase === 'steering' ? .8 : .62, color: 0x4fc3ff };
    }
    return null;
  }

  public isBlueSteering(): boolean {
    return this.blue?.phase === 'steering';
  }

  /** Shared anchor solve for the preview and the real cast, clamped to the arena. */
  private computeBluePoint(origin: THREE.Vector3, direction: THREE.Vector3, aimPoint: THREE.Vector3): THREE.Vector3 {
    const dir = direction.clone().normalize();
    const distance = origin.distanceTo(aimPoint);
    const point = origin.clone();
    if (distance < LIMITLESS.blue.minCastRange) point.addScaledVector(dir, LIMITLESS.blue.minCastRange);
    else if (distance > LIMITLESS.blue.castRange) point.addScaledVector(dir, LIMITLESS.blue.castRange);
    else point.copy(aimPoint);
    const half = this.world.arenaHalfSize;
    point.x = THREE.MathUtils.clamp(point.x, -half + 4, half - 4);
    point.z = THREE.MathUtils.clamp(point.z, -half + 4, half - 4);
    point.y = THREE.MathUtils.clamp(point.y, 2.2, this.world.maxAltitude - 4);
    return point;
  }

  /**
   * Primary intent. Idle → anchor; anchored → enter 360° steering; steering →
   * collapse early. Returns the mana actually spent so the caller can deduct it.
   */
  public tryBlue(payload: LimitlessPayload): LimitlessCastResult {
    if (this.blue) {
      if (this.blue.phase === 'placed') {
        this.blue.phase = 'steering';
        this.blue.steerAge = 0;
        this.vfx.spawnBluePlace(this.blue.pos);
        this.audio.playLimitlessBlue('sweep');
        this.hooks.onCameraShake(.18);
        this.hooks.onChroma(.32);
        this.hooks.onNotice('BLUE · SAPU 360°', 'cyan', 1.1);
      } else {
        this.collapseBlue();
      }
      return { accepted: true, manaCost: 0 };
    }
    if (this.fusion) {
      if (this.rejectCooldown <= 0) {
        this.rejectCooldown = 1.2;
        this.hooks.onNotice('PURPLE SIAP — TEKAN E', 'violet', 1.1);
      }
      return this.reject('busy');
    }
    if (this.blueCd > 0) return this.reject('cooldown');
    const cost = LIMITLESS.blue.manaCost;
    if (!payload.infiniteMana && payload.mana < cost) return this.reject('mana');

    const point = this.computeBluePoint(payload.origin, payload.direction, payload.aimPoint);

    this.blue = { pos: point, phase: 'placed', age: 0, steerAge: 0, absorbed: 0 };
    this.vfx.spawnBluePlace(point);
    this.audio.playLimitlessBlue('place');
    this.hooks.onCameraShake(.22);
    this.hooks.onChroma(.38);
    this.hooks.onFlash(.045);
    this.hooks.onFovPunch(2.2);
    this.hooks.onNotice('BLUE · TERTANAM', 'cyan', 1.2);
    return { accepted: true, manaCost: cost };
  }

  /** Heavy intent. A tap is a shove, a full hold is a long, dodgeable launch. */
  public tryRed(payload: RedPayload): LimitlessCastResult {
    const charged = payload.ratio >= .55;
    const cost = charged ? LIMITLESS.red.chargedManaCost : LIMITLESS.red.manaCost;
    if (this.redCd > 0) return this.reject('cooldown');
    if (!payload.infiniteMana && payload.mana < cost) return this.reject('mana');

    const dir = payload.aimPoint.clone().sub(payload.origin);
    if (dir.lengthSq() < .01) dir.copy(payload.direction);
    dir.normalize();
    const speed = charged ? LIMITLESS.red.chargedSpeed : LIMITLESS.red.speed;
    const life = LIMITLESS.red.maxAge;
    const windup = charged ? LIMITLESS.red.chargedWindup : LIMITLESS.red.windup;
    const pos = payload.origin.clone().addScaledVector(dir, charged ? 3.4 : 2.4);
    const id = this.redSeq++;
    const view: RedFlightView = {
      id, pos: pos.clone(), direction: dir.clone(), charged, age: 0, life,
    };
    this.redFlights.push({
      id, pos, prev: pos.clone(), vel: dir.clone().multiplyScalar(speed), dir: dir.clone(),
      charged, age: 0, life, windup, view,
    });
    this.redCdMax = charged ? LIMITLESS.red.chargedCooldown : LIMITLESS.red.cooldown;
    this.redCd = this.redCdMax;
    this.vfx.spawnRing(pos, dir, charged ? 15 : 8, .34, 0xff3f4f, .12);
    this.audio.playLimitlessRedFire(charged);
    this.hooks.onCameraShake(charged ? .78 : .32);
    this.hooks.onChroma(charged ? .95 : .42);
    this.hooks.onFlash(charged ? .12 : .045);
    this.hooks.onFovPunch(charged ? 7.5 : 3.2);
    this.hooks.onNotice(charged ? 'RED · OUTPUT MAKSIMUM' : 'RED · TOLAKAN', RED_TONE, 1.1);
    return { accepted: true, manaCost: cost };
  }

  /** Signature intent. Requires a live fusion orb. */
  public tryPurple(payload: LimitlessPayload): LimitlessCastResult {
    if (!this.fusion || !this.fusion.ready) {
      if (this.rejectCooldown <= 0) {
        this.rejectCooldown = 1.6;
        this.hooks.onNotice(this.fusion ? 'PURPLE · MASIH MENGISI' : 'BUTUH BLUE + RED UNTUK PURPLE', 'violet', 1.25);
      }
      return { accepted: false, manaCost: 0, reason: 'not-ready' };
    }
    if (this.purpleCd > 0) return this.reject('cooldown');
    const cost = LIMITLESS.purple.manaCost;
    if (!payload.infiniteMana && payload.mana < cost) return this.reject('mana');

    const dir = payload.aimPoint.clone().sub(this.fusion.pos);
    if (dir.lengthSq() < .5) dir.copy(payload.direction);
    dir.normalize();
    this.firePurple(this.fusion.pos.clone(), dir);
    return { accepted: true, manaCost: cost };
  }

  private reject(reason: LimitlessCastResult['reason']): LimitlessCastResult {
    if (reason === 'cooldown' && this.rejectCooldown <= 0) {
      this.rejectCooldown = 1.2;
      this.hooks.onNotice('LIMITLESS · COOLDOWN', 'violet', .9);
    } else if (reason === 'mana' && this.rejectCooldown <= 0) {
      this.rejectCooldown = 1.2;
      this.hooks.onNotice('MANA TIDAK CUKUP', 'violet', .9);
    }
    return { accepted: false, manaCost: 0, reason };
  }

  private collapseBlue(): void {
    if (!this.blue) return;
    const pos = this.blue.pos.clone();
    this.vfx.spawnBlueCollapse(pos);
    this.audio.playLimitlessBlue('collapse');
    this.hooks.onCameraShake(.24);
    this.hooks.onChroma(.28);
    this.hooks.onFlash(.03);
    this.blue = null;
    this.blueCd = LIMITLESS.blue.cooldown;
  }

  private fuse(red: RedFlight, at: THREE.Vector3, dir: THREE.Vector3): void {
    this.blue = null;
    this.blueCd = LIMITLESS.blue.cooldown;
    const idx = this.redFlights.indexOf(red);
    if (idx >= 0) this.redFlights.splice(idx, 1);
    this.fusion = { pos: at.clone(), age: 0, charge: 0, ready: false, aim: dir.clone() };
    this.vfx.spawnFusion(at);
    this.vfx.spawnRing(at, UP, 19, .72, 0x6fb6ff, .08);
    this.audio.playLimitlessFusion();
    this.hooks.onImpactFrame('silhouette', .1, at);
    this.hooks.onHitstop(.065);
    this.hooks.onSlowMo(.46, .32);
    this.hooks.onCameraShake(1.28);
    this.hooks.onChroma(1.45);
    this.hooks.onFlash(.16);
    this.hooks.onFovPunch(12);
    this.hooks.onNotice('BLUE + RED → PURPLE · FUSI SIAP', 'violet', 2.1);
  }

  private firePurple(origin: THREE.Vector3, dir: THREE.Vector3): void {
    this.fusion = null;
    this.purpleCd = LIMITLESS.purple.cooldown;
    const safeOrigin = origin.clone().addScaledVector(dir, 1.4);
    const beamLength = this.beamBoundaryDistance(safeOrigin, dir);
    this.purpleBeam = {
      origin: safeOrigin,
      dir: dir.clone(),
      age: 0,
      life: LIMITLESS.purple.beamDuration,
      length: beamLength,
    };
    this.vfx.spawnPurpleEnd(safeOrigin.clone().addScaledVector(dir, beamLength), dir);
    this.vfx.spawnRing(origin, dir, 30, .55, 0xe2b7ff, .06);
    this.audio.playLimitlessPurpleFire();
    this.hooks.onImpactFrame('halftone', .12, origin);
    this.hooks.onHitstop(.08);
    this.hooks.onSlowMo(.52, .3);
    this.hooks.onCameraShake(2.3);
    this.hooks.onChroma(1.85);
    this.hooks.onFlash(.36);
    this.hooks.onFovPunch(27);
    this.hooks.onNotice('HOLLOW PURPLE · KORIDOR TERHAPUS', 'violet', 2.5);

    // Damage is resolved on the instantaneous corridor, not by a projectile.
    if (!this.boss.isDefeated()) {
      const toBoss = this.boss.pos.clone().sub(safeOrigin);
      const t = THREE.MathUtils.clamp(toBoss.dot(dir), 0, beamLength);
      const closest = safeOrigin.clone().addScaledVector(dir, t);
      const gap = closest.distanceTo(this.boss.pos);
      if (gap <= this.boss.radius + LIMITLESS.purple.beamRadius + 2.2) {
        const result = this.boss.takeHollowPurpleHit(
          this.boss.maxHp * LIMITLESS.purple.damageRatio, dir, closest,
        );
        if (result.hit) {
          this.audio.playLimitlessPurpleImpact(0, 1);
          this.vfx.spawnSparks(closest, 0xb05cff, 0xffffff, .9, 22, false);
          this.vfx.spawnRing(closest, dir, 42, .72, 0xd8a5ff, .05);
          if (result.lethal) this.hooks.onNotice('HOLLOW PURPLE · BOSS TERHAPUS', 'violet', 2.6);
        }
      }
    }

    this.carveWalls(safeOrigin, dir, beamLength);
  }

  /** Distance from the muzzle to the physical edge of the play space. */
  private beamBoundaryDistance(origin: THREE.Vector3, dir: THREE.Vector3): number {
    const half = this.world.arenaHalfSize;
    let best = 2400;
    const axis = (o: number, d: number, min: number, max: number): void => {
      if (d > .00001) best = Math.min(best, (max - o) / d);
      else if (d < -.00001) best = Math.min(best, (min - o) / d);
    };
    axis(origin.x, dir.x, -half, half);
    axis(origin.z, dir.z, -half, half);
    axis(origin.y, dir.y, .4, this.world.maxAltitude);
    return Math.max(12, best);
  }

  private carveWalls(origin: THREE.Vector3, dir: THREE.Vector3, beamLength: number): void {
    let cursor = origin.clone().addScaledVector(dir, 1.8);
    let travelled = 1.8;
    const max = this.mobileMaxCavities();
    const seen: THREE.Vector3[] = [];
    for (let i = 0; i < max && travelled < beamLength; i++) {
      const remaining = beamLength - travelled;
      const hit = this.world.raycast(cursor, dir, remaining);
      if (!hit) break;
      const duplicate = seen.some((p) => p.distanceToSquared(hit.point) < .9);
      if (duplicate) break;
      seen.push(hit.point.clone());
      const grazing = Math.abs(hit.normal.dot(dir)) < .32;
      const radius = LIMITLESS.purple.cavityRadius * (grazing ? .9 : 1);
      this.vfx.spawnCavity({
        point: hit.point,
        normal: hit.normal,
        direction: dir,
        radius,
        crescent: grazing,
        life: LIMITLESS.purple.cavityLife,
      });
      this.destruction.spawnWallScrape(hit.point, hit.normal, dir, grazing ? 1.05 : 1.45);
      if (hit.isGround) {
        this.destruction.spawnCrater(hit.point, hit.normal, 8.5);
        this.vfx.spawnRing(hit.point, hit.normal, 24, .9, 0xb05cff, .1);
      } else {
        this.vfx.spawnRing(hit.point, hit.normal, 17, .7, 0xd9a8ff, .06);
      }
      this.audio.playLimitlessPurpleImpact(0, .72);
      const advance = radius * 2.4 + 1.6;
      cursor = hit.point.clone().addScaledVector(dir, advance);
      travelled += hit.distance + advance;
    }
  }

  private mobileMaxCavities(): number {
    return LIMITLESS.purple.maxCavities;
  }

  public update(
    dt: number,
    camera: THREE.PerspectiveCamera,
    aimPoint: THREE.Vector3,
    playerPos: THREE.Vector3,
    showBluePreview = false,
  ): void {
    if (dt <= 0) return;
    this.blueCd = Math.max(0, this.blueCd - dt);
    this.redCd = Math.max(0, this.redCd - dt);
    this.purpleCd = Math.max(0, this.purpleCd - dt);
    this.rejectCooldown = Math.max(0, this.rejectCooldown - dt);

    const previewDir = aimPoint.distanceToSquared(playerPos) > .25
      ? aimPoint.clone().sub(playerPos).normalize()
      : camera.getWorldDirection(new THREE.Vector3());
    const previewPoint = showBluePreview && !this.blue && !this.fusion && this.blueCd <= 0
      ? this.computeBluePoint(playerPos, previewDir, aimPoint)
      : null;
    this.vfx.setBluePreview(previewPoint, camera, dt);

    // ---- BLUE ----
    if (this.blue) {
      this.blue.age += dt;
      if (this.blue.phase === 'steering') {
        this.blue.steerAge += dt;
        const target = aimPoint.clone();
        const maxDist = Math.max(2, LIMITLESS.blue.minCastRange);
        if (target.distanceTo(this.blue.pos) < maxDist) {
          const away = this.scratch.copy(target).sub(this.blue.pos);
          if (away.lengthSq() < .04) away.copy(this.blue.pos).sub(camera.position);
          if (away.lengthSq() < .0004) away.set(0, 0, -1);
          target.copy(this.blue.pos).addScaledVector(away.normalize(), maxDist);
        }
        const delta = target.clone().sub(this.blue.pos);
        const step = Math.min(delta.length(), LIMITLESS.blue.steerSpeed * dt);
        if (step > .0001) {
          delta.normalize().multiplyScalar(step);
          this.blue.pos.add(delta);
          // Bodies caught at the core are dragged along the sweep.
          const gap = this.boss.pos.distanceTo(this.blue.pos);
          if (gap < LIMITLESS.blue.dragRadius + this.boss.radius) {
            this.boss.applyLimitlessDrag(delta.clone().multiplyScalar(
              LIMITLESS.blue.dragFactor * (1 - gap / (LIMITLESS.blue.dragRadius + this.boss.radius)),
            ));
          }
        }
        if (this.blue.steerAge >= LIMITLESS.blue.steerDuration) this.collapseBlue();
      } else if (this.blue.age >= LIMITLESS.blue.duration) {
        this.collapseBlue();
      }
    }

    if (this.blue) {
      this.boss.applyLimitlessPull(
        this.blue.pos, LIMITLESS.blue.pullRadius, LIMITLESS.blue.pullStrength, dt,
      );
      this.boss.applyLimitlessTether(
        this.blue.pos,
        LIMITLESS.blue.captureRadius * (this.blue.phase === 'steering' ? .82 : 1),
      );
      this.pullBolts(dt);
      this.destruction.applyLimitlessPull(
        this.blue.pos, LIMITLESS.blue.pullRadius, LIMITLESS.blue.pullStrength, dt,
      );
      this.vfx.setBlue({
        pos: this.blue.pos, steering: this.blue.phase === 'steering',
        age: this.blue.age, absorbed: this.blue.absorbed, intensity: 1,
      }, camera, dt);
      this.audio.setLimitlessBlueLoop(true, this.blue.phase === 'steering' ? 1 : .68);
    } else {
      this.vfx.setBlue(null, camera, dt);
      this.audio.setLimitlessBlueLoop(false, 0);
    }

    // ---- RED FLIGHTS ----
    this.stepRed(dt, camera);

    // ---- FUSION ----
    if (this.fusion) {
      this.fusion.age += dt;
      this.fusion.charge = Math.min(1, this.fusion.age / LIMITLESS.purple.chargeTime);
      this.fusion.ready = this.fusion.charge >= 1;
      // The camera owns the final trajectory; keep it fed even while idle.
      if (aimPoint.distanceToSquared(this.fusion.pos) > .25) {
        this.fusion.aim.copy(aimPoint).sub(this.fusion.pos).normalize();
      }
      this.vfx.setFusion({
        pos: this.fusion.pos, charge: this.fusion.charge,
        ready: this.fusion.ready, age: this.fusion.age, aim: this.fusion.aim,
      }, camera, dt);
      if (this.fusion.ready && this.fusion.age > LIMITLESS.purple.holdWindow) {
        const canPay = !this.hooks.onSpendMana || this.hooks.onSpendMana(LIMITLESS.purple.manaCost);
        if (canPay) {
          this.firePurple(this.fusion.pos.clone(), this.fusion.aim.clone());
        } else if (this.rejectCooldown <= 0) {
          this.rejectCooldown = 1.2;
          this.hooks.onNotice('PURPLE TERTAHAN — MANA KURANG', 'violet', 1.1);
        }
      }
    } else {
      this.vfx.setFusion(null, camera, dt);
    }

    // ---- PURPLE BEAM ----
    if (this.purpleBeam) {
      this.purpleBeam.age += dt;
      this.vfx.setBeam({
        origin: this.purpleBeam.origin,
        direction: this.purpleBeam.dir,
        length: this.purpleBeam.length,
        radius: LIMITLESS.purple.beamRadius,
        age: this.purpleBeam.age,
        life: this.purpleBeam.life,
      }, camera, dt);
      if (this.purpleBeam.age >= this.purpleBeam.life) {
        this.vfx.spawnPurpleEnd(
          this.purpleBeam.origin.clone().addScaledVector(this.purpleBeam.dir, this.purpleBeam.length),
          this.purpleBeam.dir,
        );
        this.purpleBeam = null;
      }
    } else {
      this.vfx.setBeam(null, camera, dt);
    }

    this.vfx.update(dt, camera);
  }

  public updateRedCharge(
    pos: THREE.Vector3 | null,
    dir: THREE.Vector3,
    ratio: number,
    camera: THREE.PerspectiveCamera,
    dt: number,
    aimPoint?: THREE.Vector3,
  ): void {
    this.redChargeRatio = THREE.MathUtils.clamp(ratio, 0, 1);
    this.vfx.setRedCharge(pos ? { pos, direction: dir, ratio: this.redChargeRatio, aim: aimPoint } : null, camera, dt);
  }

  private pullBolts(dt: number): void {
    if (!this.blue) return;
    const core = this.blue.pos;
    for (const bolt of this.projectiles.bolts) {
      if (!bolt.active || bolt.team !== 'boss' || bolt.stagedReveal) continue;
      const toCore = this.scratch.copy(core).sub(bolt.pos);
      const dist = toCore.length();
      if (dist > LIMITLESS.blue.pullRadius * 1.35) continue;
      if (dist < LIMITLESS.blue.absorbRadius) {
        bolt.active = false;
        this.blue.absorbed = Math.min(LIMITLESS.blue.maxAbsorb, this.blue.absorbed + 1);
        this.vfx.spawnSparks(bolt.pos, 0x3fb6ff, 0xffffff, .34, 4.5, true);
        continue;
      }
      toCore.divideScalar(Math.max(.001, dist));
      const falloff = 1 - dist / (LIMITLESS.blue.pullRadius * 1.35);
      const accel = 170 * falloff * falloff * dt;
      bolt.vel.addScaledVector(toCore, accel);
      const speed = bolt.vel.length();
      const max = Math.max(34, bolt.speed * 1.15);
      if (speed > max) bolt.vel.multiplyScalar(max / speed);
      if (bolt.age > .02) {
        bolt.pos.addScaledVector(toCore, Math.min(dist - .5, 8.5 * falloff * dt));
      }
    }
  }

  private stepRed(dt: number, camera: THREE.PerspectiveCamera): void {
    const views: RedFlightView[] = [];
    for (let i = this.redFlights.length - 1; i >= 0; i--) {
      const red = this.redFlights[i];
      red.prev.copy(red.pos);
      red.age += dt;
      const flying = red.age >= red.windup;

      if (flying && this.blue) {
        const toBlue = this.scratch.copy(this.blue.pos).sub(red.pos);
        const dist = toBlue.length();
        if (dist < LIMITLESS.red.fuseRadius) {
          this.fuse(red, red.pos.clone().lerp(this.blue.pos, .5), red.dir);
          continue;
        }
        if (dist < LIMITLESS.blue.pullRadius * 1.2) {
          toBlue.divideScalar(Math.max(.001, dist));
          red.vel.addScaledVector(toBlue, 210 * dt);
          red.vel.setLength(Math.max(120, red.vel.length()));
        }
      }

      if (flying) red.pos.addScaledVector(red.vel, dt);
      red.view.pos.copy(red.pos);
      red.view.age = red.age;
      views.push(red.view);

      if (flying && this.tryRedImpact(red)) {
        this.redFlights.splice(i, 1);
        continue;
      }
      if (red.age >= red.life) {
        this.detonateRed(red, red.pos.clone(), red.dir, false);
        this.redFlights.splice(i, 1);
      }
    }
    this.vfx.setRedFlights(views, camera, dt);
  }

  private tryRedImpact(red: RedFlight): boolean {
    // Boss contact is a direct hit; nearby detonation is resolved in detonateRed.
    const gap = red.pos.distanceTo(this.boss.pos);
    if (!this.boss.isDefeated() && gap <= this.boss.radius + (red.charged ? 2.8 : 1.85)) {
      this.detonateRed(red, red.pos.clone(), red.dir, true);
      return true;
    }
    const segment = this.scratch.copy(red.pos).sub(red.prev);
    const len = segment.length();
    if (len < .001) return false;
    const hit = this.world.raycast(red.prev, segment.normalize(), len + .35);
    if (hit) {
      this.detonateRed(red, hit.point.clone(), red.dir, false);
      return true;
    }
    if (red.pos.y < .3) {
      this.detonateRed(red, red.pos.clone().setY(.3), red.dir, false);
      return true;
    }
    return false;
  }

  private detonateRed(red: RedFlight, point: THREE.Vector3, dir: THREE.Vector3, direct: boolean): void {
    const distance = this.boss.isDefeated() ? Infinity : point.distanceTo(this.boss.pos);
    const radius = red.charged ? LIMITLESS.red.chargedBlastRadius : LIMITLESS.red.blastRadius;
    const inBlast = !this.boss.isDefeated() && distance <= radius + this.boss.radius;
    if (inBlast) {
      const falloff = direct ? 1 : THREE.MathUtils.clamp(1 - (distance - this.boss.radius) / radius, .45, 1);
      const damage = (red.charged ? LIMITLESS.red.chargedDamage : LIMITLESS.red.damage) * falloff;
      this.boss.takeLimitlessRedHit(damage, dir, red.charged, point);
    }
    this.vfx.spawnRedBlast(point, dir, red.charged);
    this.destruction.spawnWallScrape(point, dir.clone().negate(), dir, red.charged ? 1.7 : 1.05);
    if (point.y < 2.5) {
      this.destruction.spawnCrater(point, UP, red.charged ? 13 : 7);
      this.destruction.spawnGroundDustRing(point, 0, red.charged ? 30 : 17);
      this.vfx.spawnRing(point, UP, red.charged ? 32 : 18, .65, 0xff4a30, .14);
    }
    this.audio.playLimitlessRedBlast(red.charged, point.distanceTo(this.boss.pos));
    this.hooks.onCameraShake(red.charged ? 1.55 : .62);
    this.hooks.onChroma(red.charged ? 1.1 : .45);
    this.hooks.onFlash(red.charged ? .18 : .06);
    this.hooks.onHitstop(red.charged ? .045 : .02);
  }

  public getHud(visible: boolean): LimitlessHud {
    const blue = this.blue;
    return {
      visible,
      blue: {
        cooldownRatio: this.blueCd / LIMITLESS.blue.cooldown,
        cooldown: LIMITLESS.blue.cooldown,
        active: !!blue,
        steering: blue?.phase === 'steering',
        canPlace: !blue && this.blueCd <= 0,
      },
      red: {
        cooldownRatio: this.redCd / this.redCdMax,
        cooldown: this.redCdMax,
        chargeRatio: this.redChargeRatio,
        charged: this.redChargeRatio >= .55,
      },
      purple: {
        cooldownRatio: this.purpleCd / LIMITLESS.purple.cooldown,
        cooldown: LIMITLESS.purple.cooldown,
        fused: !!this.fusion,
        armed: !!this.fusion?.ready,
        chargeRatio: this.fusion?.charge ?? 0,
        autoFireIn: this.fusion?.ready ? Math.max(0, LIMITLESS.purple.holdWindow - this.fusion.age) : 0,
      },
      chain: {
        blue: !!blue,
        red: this.redFlights.length > 0 || !!this.fusion,
        purple: !!this.fusion?.ready,
      },
    };
  }
}

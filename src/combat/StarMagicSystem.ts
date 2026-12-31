import * as THREE from 'three';
import type { AudioSystem } from '../engine/AudioSystem';
import type { BossAI } from './BossAI';
import type { ProjectileSystem } from './ProjectileSystem';
import type { ArenaWorld } from '../world/ArenaWorld';
import type { DestructionSystem } from '../world/DestructionSystem';
import {
  STAR_COLORS,
  STAR_MAGIC,
  buildWhipCurve,
  constellationSlots,
  conjunctionDestination,
  pointBoxDistance,
  segmentBoxHit,
  starAnchorPoint,
  type BoxHalfExtents,
  type StarCastPayload,
  type StarChargePayload,
  type StarCastResult,
  type StarConjunctionResult,
  type StarMagicHud,
  type StarFormationMode,
} from '../spells/StarMagicConfig';
import { DEFENSE_CATALOG, type DefenseId, type StarScutumDefinition } from '../defense/DefenseCatalog';
import type { StarMagicVFX, StarView } from '../vfx/StarMagicVFX';

export type StarTone = 'cyan' | 'crimson' | 'violet';

export interface StarMagicHooks {
  onNotice: (text: string, tone: StarTone, seconds?: number) => void;
  onImpactFrame: (style: 'halftone' | 'silhouette', duration: number, pos: THREE.Vector3) => void;
  onHitstop: (duration: number) => void;
  onCameraShake: (amount: number) => void;
  onChroma: (amount: number) => void;
  onFlash: (amount: number) => void;
  onFovPunch: (degrees: number) => void;
  onSlowMo: (seconds: number, scale: number) => void;
  /** Fired when the beacon star lands and the caster materializes beneath it. */
  /** Idle starlight syphon: calm stars trickle mana back to the caster. */
  onStarIdleMana: (amount: number) => void;
  onConjunctionArrive: (arrival: {
    dest: THREE.Vector3;
    starPos: THREE.Vector3;
    starIndex: number;
    chainCount: number;
    bossPos: THREE.Vector3;
    bossAlive: boolean;
  }) => void;
}

export interface StarBoxHit {
  point: THREE.Vector3;
  normal: THREE.Vector3;
  distance: number;
}

type StarMode = 'slot' | 'transit' | 'anchored' | 'return';

interface StarFlight {
  from: THREE.Vector3;
  ctrl: THREE.Vector3;
  to: THREE.Vector3;
  t: number;
  dur: number;
  then: 'teleport' | 'return';
  playerDest?: THREE.Vector3;
  starIndex?: number;
  chainCount?: number;
}

interface StarAnchor {
  pos: THREE.Vector3;
  alive: boolean;
  atrum: boolean;
  respawn: number;
  age: number;
  phase: number;
  mode: StarMode;
  flight?: StarFlight;
  anchorTimer: number;
}

interface WhipState {
  points: THREE.Vector3[];
  dir: THREE.Vector3;
  origin: THREE.Vector3;
  age: number;
  life: number;
  atrum: boolean;
  damage: number;
  stagger: number;
  hitBoss: boolean;
  scrapeCd: number;
}

const WORLD_UP = new THREE.Vector3(0, 1, 0);

function segmentPointDistance(
  a: THREE.Vector3, b: THREE.Vector3, p: THREE.Vector3,
): { dist: number; point: THREE.Vector3 } {
  const ab = b.clone().sub(a);
  const lenSq = ab.lengthSq();
  const t = lenSq > 1e-9
    ? THREE.MathUtils.clamp(p.clone().sub(a).dot(ab) / lenSq, 0, 1)
    : 0;
  const point = a.clone().addScaledVector(ab, t);
  return { dist: point.distanceTo(p), point };
}

/**
 * Yuno's Star Magic combat system. Owns the living star anchors, every cast,
 * the Flagellum whip sweep, Conjunction teleport targeting, and — when the
 * matching defence is selected — the rectangular Scutum barrier.
 */
export class StarMagicSystem {
  private readonly stars: StarAnchor[] = [];
  private primaryCd = 0;
  private primaryCycle = 0;
  private hastaCd = 0;
  private hastaCdMax: number = STAR_MAGIC.hasta.cooldown;
  private hastaChargeRatio = 0;
  private hastaPreview: { atrum: boolean; ratio: number; aim: THREE.Vector3 } | null = null;
  private flagellumCd = 0;
  private flagellumCdMax: number = STAR_MAGIC.flagellum.cooldown;
  private conjunctionCd = 0;
  private conjChannel: {
    ratio: number;
    target: StarAnchor | null;
    destPoint: THREE.Vector3 | null;
  } | null = null;
  private readonly lastPlayerPos = new THREE.Vector3();
  // Smart-star brain state.
  private formationMode: StarFormationMode = 'constellation';
  private formationTimer = 0;
  private readonly playerVel = new THREE.Vector3();
  private readonly bossVel = new THREE.Vector3();
  private readonly lastBossPos = new THREE.Vector3();
  private brainInit = false;
  private readonly dodgeOffsets = new Map<StarAnchor, THREE.Vector3>();
  private threatNearPlayer = false;
  private syphonAcc = 0;
  private syphonActive = false;
  private readonly tmpVec1 = new THREE.Vector3();
  private readonly tmpVec2 = new THREE.Vector3();
  private conjChainTimer = 0;
  private conjChainCount = 0;
  private rejectCd = 0;
  private whip: WhipState | null = null;
  private readonly lastCameraPos = new THREE.Vector3(0, 20, 30);
  private noticeCd = 0;

  // Scutum state.
  private scutumEnabled = false;
  private scutumDef: StarScutumDefinition = DEFENSE_CATALOG.quartile_scutum;
  private scutumIntegrity: number = STAR_MAGIC.scutum.quartile.integrity;
  private scutumBroken = false;
  private scutumReformTimer = 0;
  private scutumSinceHit = 0;
  private scutumPulse = 0;
  private scutumAudioCd = 0;
  private scutumFormPending = false;
  private readonly scutumCenter = new THREE.Vector3();
  private readonly scutumRight = new THREE.Vector3(1, 0, 0);
  private readonly scutumUp = new THREE.Vector3(0, 1, 0);
  // Local +Z of the barrier frame points BACK toward the caster (right-handed basis).
  private readonly scutumBack = new THREE.Vector3(0, 0, 1);

  constructor(
    private readonly world: ArenaWorld,
    private readonly projectiles: ProjectileSystem,
    private readonly destruction: DestructionSystem,
    private readonly boss: BossAI,
    private readonly vfx: StarMagicVFX,
    private readonly audio: AudioSystem,
    private readonly hooks: StarMagicHooks,
  ) {
    for (let i = 0; i < STAR_MAGIC.stars.totalCount; i++) {
      this.stars.push({
        pos: new THREE.Vector3(0, 10 + i * 2, -20),
        alive: true,
        atrum: i === STAR_MAGIC.stars.totalCount - 1,
        respawn: 0,
        age: 1,
        phase: i * 1.37,
        mode: 'slot',
        anchorTimer: 0,
      });
    }
  }

  public reset(): void {
    this.conjChannel = null;
    this.conjChainTimer = 0;
    this.conjChainCount = 0;
    this.primaryCd = 0;
    this.hastaCd = 0;
    this.hastaChargeRatio = 0;
    this.hastaPreview = null;
    this.flagellumCd = 0;
    this.conjunctionCd = 0;
    this.whip = null;
    this.scutumEnabled = false;
    this.scutumDef = DEFENSE_CATALOG.quartile_scutum;
    this.scutumIntegrity = this.scutumDef.integrity;
    this.scutumBroken = false;
    this.scutumReformTimer = 0;
    this.vfx.reset();
    for (const star of this.stars) {
      star.alive = true;
      star.respawn = 0;
      star.age = 1;
    }
  }

  /** Leaving the Star deck drops the Hasta preview so lines never orphan. */
  public onDeckChanged(): void {
    this.hastaPreview = null;
    this.hastaChargeRatio = 0;
    this.conjChannel = null;
    this.conjChainTimer = 0;
    this.conjChainCount = 0;
  }

  /** Seconds needed to draw the Conjunction circle (faster while chaining). */
  public conjunctionChargeTime(): number {
    return this.conjChainTimer > 0
      ? STAR_MAGIC.conjunction.chainChargeTime
      : STAR_MAGIC.conjunction.chargeTime;
  }

  /**
   * Hold-to-draw channel: every frame while Utility is held, lock the living
   * star nearest the crosshair aim (canon: the drawn circle chooses the star).
   */
  public updateConjunctionChannel(
    visible: boolean, ratio: number, playerPos: THREE.Vector3, aimPoint: THREE.Vector3,
  ): void {
    if (!visible) {
      this.conjChannel = null;
      return;
    }
    const pool = this.stars.filter(s => s.alive && s.mode !== 'transit' && s.mode !== 'return' && (!s.atrum || this.scutumDef.atrum));
    const azure = pool.filter(s => !s.atrum);
    const candidates = azure.length ? azure : pool;
    const aimDir = aimPoint.clone().sub(playerPos);
    if (aimDir.lengthSq() < 0.01) aimDir.set(0, 0, -1);
    aimDir.normalize();
    const destPoint = this.clampConjunctionDestination(aimPoint, playerPos);
    let best: StarAnchor | null = null;
    let bestScore = Infinity;
    for (const star of candidates) {
      const toStar = star.pos.clone().sub(playerPos);
      const dist = toStar.length();
      if (dist < 0.5) continue;
      const angle = Math.acos(THREE.MathUtils.clamp(
        toStar.divideScalar(dist).dot(aimDir), -1, 1,
      ));
      // Smart pick: crosshair angle + shortest beacon flight; a star already
      // anchored at the destination is the free two-way choice.
      const travel = star.pos.distanceTo(destPoint);
      let score = angle * 1.6 + travel * 0.008;
      if (star.mode === 'anchored' && travel < 6) score -= 1.5;
      if (score < bestScore) {
        bestScore = score;
        best = star;
      }
    }
    this.conjChannel = {
      ratio: THREE.MathUtils.clamp(ratio, 0, 1),
      target: best,
      destPoint,
    };
  }

  // ---------------------------------------------------------------- stars

  private azureAliveStars(): StarAnchor[] {
    // Stars flying to/from a Conjunction destination are not casters right now.
    return this.stars.filter(s => !s.atrum && s.alive && s.mode !== 'transit' && s.mode !== 'return');
  }

  private atrumStar(): StarAnchor | undefined {
    const star = this.stars[this.stars.length - 1];
    return star && star.mode !== 'transit' && star.mode !== 'return' ? star : undefined;
  }

  /** Clamp a designated Conjunction destination into legal, readable space. */
  private clampConjunctionDestination(point: THREE.Vector3, playerPos: THREE.Vector3): THREE.Vector3 {
    const cfg = STAR_MAGIC.conjunction;
    const half = this.world.arenaHalfSize;
    const dest = point.clone();
    dest.x = THREE.MathUtils.clamp(dest.x, -half + 6, half - 6);
    dest.z = THREE.MathUtils.clamp(dest.z, -half + 6, half - 6);
    dest.y = THREE.MathUtils.clamp(dest.y, 2.2, this.world.maxAltitude - 6);
    if (!this.boss.isDefeated()) {
      const rel = dest.clone().sub(this.boss.pos);
      const minDist = this.boss.radius + 2.5;
      if (rel.lengthSq() < minDist * minDist) {
        if (rel.lengthSq() < 0.01) rel.copy(playerPos).sub(this.boss.pos).negate();
        rel.normalize().multiplyScalar(minDist);
        dest.copy(this.boss.pos).add(rel);
        dest.y = THREE.MathUtils.clamp(dest.y, 2.2, this.world.maxAltitude - 6);
      }
    }
    const fromPlayer = dest.clone().sub(playerPos);
    const d = fromPlayer.length();
    if (d < cfg.minDestDistance) {
      if (d < 0.01) fromPlayer.set(0, 0, -1);
      else fromPlayer.divideScalar(d);
      dest.copy(playerPos).addScaledVector(fromPlayer, cfg.minDestDistance);
    }
    return dest;
  }

  /** Beacon flight finished: anchor the star and materialize the caster. */
  private completeStarFlight(star: StarAnchor): void {
    const f = star.flight;
    star.flight = undefined;
    if (!f) return;
    star.pos.copy(f.to);
    if (f.then === 'teleport' && f.playerDest) {
      star.mode = 'anchored';
      star.anchorTimer = STAR_MAGIC.conjunction.anchorDwell;
      this.audio.playStarMagic('conjunction', star.atrum);
      this.vfx.spawnTeleport(this.lastPlayerPos, f.playerDest, star.pos, star.atrum);
      this.hooks.onCameraShake(0.5);
      this.hooks.onChroma(0.55);
      this.hooks.onFlash(0.07);
      this.hooks.onFovPunch(7);
      this.hooks.onConjunctionArrive({
        dest: f.playerDest.clone(),
        starPos: star.pos.clone(),
        starIndex: f.starIndex ?? this.stars.indexOf(star),
        chainCount: f.chainCount ?? 1,
        bossPos: this.boss.pos.clone(),
        bossAlive: !this.boss.isDefeated(),
      });
    } else {
      star.mode = 'slot';
    }
  }

  private aliveStarPositions(atrum: boolean): THREE.Vector3[] {
    const out = this.azureAliveStars().map(s => s.pos);
    if (atrum) {
      const black = this.atrumStar();
      if (black?.alive) out.push(black.pos);
    }
    return out;
  }

  private destroyStar(star: StarAnchor): void {
    if (!star.alive) return;
    star.alive = false;
    star.respawn = star.atrum ? STAR_MAGIC.stars.atrumRegenDelay : STAR_MAGIC.stars.regenDelay;
    if (star.mode === 'transit' && star.flight?.then === 'teleport') {
      star.flight = undefined;
      this.conjunctionCd = 1.2;
      this.conjChainTimer = 0;
      this.conjChainCount = 0;
      this.hooks.onNotice('BINTANG PENGANTAR HANCUR — KONJUNGSI GAGAL!', 'violet', 1.5);
    }
    star.mode = 'slot';
    star.flight = undefined;
    star.anchorTimer = 0;
    this.vfx.spawnBurst(star.pos, star.atrum, 1.5, 40);
    this.audio.playStarMagic('starDown', star.atrum);
    this.hooks.onCameraShake(0.32);
    this.notice(
      star.atrum ? 'BINTANG HITAM HANCUR — TUNGGU REGENERASI' : 'BINTANG HANCUR — TIDAK BISA LANGSUNG BEREGENERASI',
      star.atrum ? 'violet' : 'cyan',
      1.5,
    );
    if (this.scutumEnabled && !this.scutumBroken && this.scutumNeedsStar(star)) {
      this.breakScutum(star.pos);
    }
  }

  private scutumNeedsStar(star: StarAnchor): boolean {
    return !star.atrum || this.scutumDef.atrum;
  }

  private notice(text: string, tone: StarTone, seconds = 1.2): void {
    if (this.noticeCd > 0) return;
    this.noticeCd = 0.9;
    this.hooks.onNotice(text, tone, seconds);
  }

  private reject(reason: NonNullable<StarCastResult['reason']>): StarCastResult {
    if (this.rejectCd <= 0) {
      this.rejectCd = 1.1;
      if (reason === 'cooldown') this.hooks.onNotice('STAR MAGIC · COOLDOWN', 'cyan', 0.9);
      else if (reason === 'mana') this.hooks.onNotice('MANA TIDAK CUKUP', 'cyan', 0.9);
      else if (reason === 'not-ready') this.hooks.onNotice('BINTANG TIDAK CUKUP — TUNGGU REGENERASI', 'cyan', 1.2);
    }
    return { accepted: false, manaCost: 0, reason };
  }

  // ------------------------------------------------------------- primary

  /** One cycling living star fires its beam at the aim point. */
  public tryPrimary(payload: StarCastPayload): StarCastResult {
    if (this.primaryCd > 0) return this.reject('cooldown');
    const cost = STAR_MAGIC.primary.manaCost;
    if (!payload.infiniteMana && payload.mana < cost) return this.reject('mana');
    const alive = this.azureAliveStars();
    if (!alive.length) return this.reject('not-ready');

    const star = alive[this.primaryCycle % alive.length];
    this.primaryCycle++;
    const cfg = STAR_MAGIC.primary;
    // Smart targeting: lead a moving boss and spread fire across its body.
    let targetPoint = payload.aimPoint;
    if (!this.boss.isDefeated()
      && this.boss.pos.distanceToSquared(payload.aimPoint) < (this.boss.radius * 2.4) ** 2) {
      const flight = star.pos.distanceTo(this.boss.pos) / 300;
      targetPoint = this.boss.pos.clone().addScaledVector(this.bossVel, flight * 0.8);
      const spreadAng = this.primaryCycle * 0.9 + this.stars.indexOf(star) * 1.7;
      targetPoint.x += Math.cos(spreadAng) * this.boss.radius * 0.5;
      targetPoint.y += Math.sin(spreadAng * 1.3) * this.boss.radius * 0.35;
    }
    const dir = targetPoint.clone().sub(star.pos);
    const dist = dir.length();
    if (dist < 0.5) return this.reject('not-ready');
    dir.divideScalar(dist);
    this.projectiles.spawnBeam({
      team: 'player',
      origin: star.pos.clone(),
      direction: dir,
      maxLength: dist + 42,
      radius: cfg.radius,
      duration: cfg.duration,
      damagePerSecond: cfg.damagePerSecond,
      knockbackForce: cfg.knockbackForce,
      colorCore: 0xffffff,
      colorOuter: STAR_COLORS.azureGlow,
    });
    this.audio.playStarMagic('primary', false);
    this.vfx.spawnBurst(star.pos, false, 0.5, 8);
    // Opportunistic fire: a frozen/exposed boss invites a faster barrage.
    this.primaryCd = cfg.fireInterval * (this.bossVel.length() < 1.2 && !this.boss.isDefeated() ? 0.65 : 1);
    return { accepted: true, manaCost: cost };
  }

  // --------------------------------------------------------------- hasta

  public canStartHasta(atrum: boolean): boolean {
    if (this.hastaCd > 0) return false;
    if (atrum) return this.atrumStar()?.alive ?? false;
    return this.azureAliveStars().length >= 2;
  }

  public rejectHasta(atrum: boolean): void {
    if (atrum && !(this.atrumStar()?.alive)) {
      this.notice('BINTANG HITAM HANCUR — QUINTILE BUTUH 5 BINTANG', 'violet', 1.3);
    } else if (this.hastaCd > 0) {
      this.reject('cooldown');
    } else {
      this.notice('BINTANG TIDAK CUKUP — TUNGGU REGENERASI', 'cyan', 1.2);
    }
  }

  public updateHastaCharge(
    visible: boolean, ratio: number, atrum: boolean, aimPoint: THREE.Vector3,
  ): void {
    this.hastaChargeRatio = THREE.MathUtils.clamp(ratio, 0, 1);
    this.hastaPreview = visible ? { atrum, ratio: this.hastaChargeRatio, aim: aimPoint.clone() } : null;
  }

  public tryHasta(payload: StarChargePayload): StarCastResult {
    const atrum = payload.atrum;
    const azure = this.azureAliveStars();
    const black = this.atrumStar();
    if (atrum && !black?.alive) {
      this.notice('BINTANG HITAM HANCUR — QUINTILE BUTUH 5 BINTANG', 'violet', 1.4);
      return this.reject('not-ready');
    }
    const shooters = atrum && black ? [...azure, black] : azure;
    if (shooters.length < 2) return this.reject('not-ready');
    if (this.hastaCd > 0) return this.reject('cooldown');

    const ratio = THREE.MathUtils.clamp(payload.ratio, 0, 1);
    const charged = ratio >= 0.55;
    const cfg = STAR_MAGIC.hasta;
    const cost = (charged ? cfg.chargedManaCost : cfg.manaCost) + (atrum ? 6 : 0);
    if (!payload.infiniteMana && payload.mana < cost) return this.reject('mana');

    const power = 0.55 + 0.45 * Math.max(ratio, cfg.minRatio);
    const dps = (atrum ? cfg.atrumDamagePerSecond : cfg.damagePerSecond) * power;
    const duration = atrum ? cfg.atrumDuration : cfg.duration;
    const radius = atrum ? cfg.atrumRadius : cfg.radius;
    for (const star of shooters) {
      const dir = payload.aimPoint.clone().sub(star.pos);
      const dist = dir.length();
      if (dist < 0.5) continue;
      dir.divideScalar(dist);
      this.projectiles.spawnBeam({
        team: 'player',
        origin: star.pos.clone(),
        direction: dir,
        maxLength: dist + 46,
        radius,
        duration,
        damagePerSecond: dps,
        knockbackForce: cfg.knockbackForce,
        massive: charged || atrum,
        colorCore: 0xffffff,
        colorOuter: atrum ? 0x8b6cff : STAR_COLORS.azureGlow,
      });
      this.vfx.spawnBurst(star.pos, atrum, 0.65, 9);
    }
    this.hastaCdMax = charged
      ? (atrum ? cfg.atrumChargedCooldown : cfg.chargedCooldown)
      : (atrum ? cfg.atrumCooldown : cfg.cooldown);
    this.hastaCd = this.hastaCdMax;
    this.hastaPreview = null;
    this.hastaChargeRatio = 0;

    // Travelling light-spear visual along the convergence axis.
    const spearAnchor = shooters
      .reduce((acc, s) => acc.add(s.pos), new THREE.Vector3())
      .divideScalar(Math.max(1, shooters.length));
    const spearDir = payload.aimPoint.clone().sub(spearAnchor).normalize();
    this.vfx.spawnSpear(
      payload.aimPoint.clone().addScaledVector(spearDir, -42),
      payload.aimPoint.clone().addScaledVector(spearDir, 30),
      atrum,
    );
    this.vfx.spawnRing(payload.aimPoint, WORLD_UP, charged ? 15 : 10, 0.5, atrum ? 0x8b6cff : STAR_COLORS.azureGlow);
    this.audio.playStarMagic('hasta', atrum);
    this.vfx.spawnBurst(payload.aimPoint, atrum, charged ? 2.6 : 1.9, 44);
    this.hooks.onCameraShake(charged ? 1.5 : 1.0);
    this.hooks.onChroma(charged ? 1.2 : 0.8);
    this.hooks.onFlash(charged ? 0.22 : 0.13);
    this.hooks.onFovPunch(charged ? 10 : 6);
    if (charged && atrum) this.hooks.onSlowMo(0.4, 0.35);
    this.hooks.onNotice(atrum ? '五天・黒槍 · QUINTILE ATRUM HASTA!' : '四天・星槍 · QUARTILE HASTA!', atrum ? 'violet' : 'cyan', 1.7);
    return { accepted: true, manaCost: cost };
  }

  // ----------------------------------------------------------- flagellum

  public tryFlagellum(payload: StarCastPayload): StarCastResult {
    const atrum = payload.atrum;
    const cfg = STAR_MAGIC.flagellum;
    const azure = this.azureAliveStars();
    const black = this.atrumStar();
    if (atrum && !black?.alive) {
      this.notice('BINTANG HITAM HANCUR — QUINTILE BUTUH 5 BINTANG', 'violet', 1.4);
      return this.reject('not-ready');
    }
    const linked = atrum && black ? [...azure, black] : azure;
    if (linked.length < 2) return this.reject('not-ready');
    if (this.flagellumCd > 0) return this.reject('cooldown');
    const cost = atrum ? cfg.atrumManaCost : cfg.manaCost;
    if (!payload.infiniteMana && payload.mana < cost) return this.reject('mana');

    const sorted = [...linked].sort(
      (a, b) => a.pos.distanceToSquared(payload.aimPoint) - b.pos.distanceToSquared(payload.aimPoint),
    );
    const points = buildWhipCurve(
      payload.origin, sorted.map(s => s.pos), payload.aimPoint, 26,
    );
    const aliveScale = THREE.MathUtils.clamp(linked.length / (atrum ? 5 : 4), 0.55, 1);
    this.whip = {
      points,
      dir: payload.direction.clone().normalize(),
      origin: payload.origin.clone(),
      age: 0,
      life: atrum ? cfg.atrumDuration : cfg.duration,
      atrum,
      damage: (atrum ? cfg.atrumDamage : cfg.damage) * aliveScale,
      stagger: (atrum ? cfg.atrumStagger : cfg.stagger) * aliveScale,
      hitBoss: false,
      scrapeCd: 0,
    };
    this.flagellumCdMax = atrum ? cfg.atrumCooldown : cfg.cooldown;
    this.flagellumCd = this.flagellumCdMax;
    this.audio.playStarMagic('flagellum', atrum);
    this.hooks.onCameraShake(atrum ? 0.9 : 0.65);
    this.hooks.onChroma(atrum ? 0.9 : 0.6);
    this.hooks.onFlash(0.08);
    this.hooks.onHitstop(0.035);
    this.hooks.onNotice(atrum ? '五天・黒鞭 · QUINTILE ATRUM FLAGELLUM!' : '四天・星鞭 · QUARTILE FLAGELLUM!', atrum ? 'violet' : 'cyan', 1.6);
    return { accepted: true, manaCost: cost };
  }

  private stepWhip(dt: number): void {
    if (!this.whip) {
      this.vfx.setWhip(null, false, 0);
      return;
    }
    const whip = this.whip;
    whip.age += dt;
    const progress = THREE.MathUtils.clamp(whip.age / whip.life, 0, 1);
    this.vfx.setWhip(whip.points, whip.atrum, progress, this.lastCameraPos);

    const revealed = Math.max(1, Math.floor((whip.points.length - 1) * progress));

    // Boss slice: earliest revealed segment that touches the Boss body.
    if (!whip.hitBoss && !this.boss.isDefeated()) {
      for (let i = 0; i < revealed; i++) {
        const { dist, point } = segmentPointDistance(whip.points[i], whip.points[i + 1], this.boss.pos);
        if (dist <= this.boss.radius + STAR_MAGIC.flagellum.contactRadius) {
          const segDir = whip.points[i + 1].clone().sub(whip.points[i]).normalize();
          const hit = this.boss.takeStarHit(whip.damage, segDir, whip.stagger, point, whip.atrum ? 'QUINTILE ATRUM FLAGELLUM · SAYAT!' : 'QUARTILE FLAGELLUM · SAYAT!');
          if (hit) {
            whip.hitBoss = true;
            this.hooks.onHitstop(0.07);
            this.hooks.onImpactFrame('silhouette', 0.12, point);
            this.vfx.spawnBurst(point, whip.atrum, 1.6, 36);
            this.hooks.onCameraShake(1.1);
            this.hooks.onChroma(0.9);
          }
          break;
        }
      }
    }

    // World scrape: the tip chews walls/monoliths it sweeps through.
    whip.scrapeCd -= dt;
    if (whip.scrapeCd <= 0 && progress > 0.25) {
      whip.scrapeCd = 0.14;
      for (let i = revealed - 1; i >= 0; i--) {
        const a = whip.points[i];
        const b = whip.points[i + 1];
        const seg = b.clone().sub(a);
        const len = seg.length();
        if (len < 0.5) continue;
        const hit = this.world.raycast(a, seg.divideScalar(len), len + 0.4);
        if (!hit) continue;
        const dir = b.clone().sub(a).normalize();
        this.destruction.spawnWallScrape(hit.point, hit.normal, dir, 1.25);
        const broken = this.world.damageBreakableNear(hit.point, 6.5, STAR_MAGIC.flagellum.worldScrapeDamage);
        for (const p of broken) this.destruction.shatterPillar(p.center, p.size);
        this.vfx.spawnBurst(hit.point, whip.atrum, 0.8, 12);
        break;
      }
    }

    if (whip.age >= whip.life) {
      this.whip = null;
      this.vfx.setWhip(null, whip.atrum, 0);
    }
  }

  // ---------------------------------------------------------- conjunction

  /** Teleport targeting: the living star nearest the aim point. */
  public tryConjunction(payload: StarCastPayload): StarConjunctionResult {
    const cfg = STAR_MAGIC.conjunction;
    const ratio = THREE.MathUtils.clamp(payload.ratio ?? 1, 0, 1);
    const chainActive = this.conjChainTimer > 0;
    if (!chainActive && ratio < cfg.minRatio) {
      this.notice('LINGKARAN SIHIR TERPUTUS — TAHAN SEBENTAR', 'cyan', 0.9);
      return { accepted: false, manaCost: 0, reason: 'busy' };
    }
    if (!chainActive && this.conjunctionCd > 0) return this.reject('cooldown');
    const cost = Math.max(1, Math.round(cfg.manaCost * (chainActive ? cfg.chainCostFactor : 1)));
    if (!payload.infiniteMana && payload.mana < cost) return this.reject('mana');
    const alive = this.stars.filter(s => s.alive && s.mode !== 'transit' && s.mode !== 'return' && (!s.atrum || payload.atrum || this.scutumDef.atrum));
    const azure = alive.filter(s => !s.atrum);
    const pool = azure.length ? azure : alive;
    if (!pool.length) return this.reject('not-ready');

    // The channel-locked star wins; otherwise nearest star to the aim point.
    let best: StarAnchor | null = null;
    if (this.conjChannel?.target?.alive && pool.includes(this.conjChannel.target)) {
      best = this.conjChannel.target;
    } else {
      let bestDist = Infinity;
      for (const star of pool) {
        const d = star.pos.distanceToSquared(payload.aimPoint);
        if (d < bestDist) {
          bestDist = d;
          best = star;
        }
      }
    }
    if (!best) return this.reject('not-ready');

    // Designated destination: the channel aim point, else the star itself.
    const wasLocked = this.conjChannel?.target === best;
    const designated = wasLocked
      ? this.clampConjunctionDestination(payload.aimPoint, payload.origin)
      : best.pos.clone();
    const dest = conjunctionDestination(designated);
    const half = this.world.arenaHalfSize;
    dest.x = THREE.MathUtils.clamp(dest.x, -half + 4, half - 4);
    dest.z = THREE.MathUtils.clamp(dest.z, -half + 4, half - 4);
    dest.y = THREE.MathUtils.clamp(dest.y, 1.7, this.world.maxAltitude - 4);

    this.conjChainCount = chainActive ? this.conjChainCount + 1 : 1;
    this.conjChainTimer = cfg.chainWindow;
    this.conjunctionCd = cfg.cooldown;
    this.conjChannel = null;
    // Launch the chosen star as a flying beacon to the designated point.
    const flightDist = best.pos.distanceTo(designated);
    const ctrl = best.pos.clone().lerp(designated, 0.5);
    ctrl.y += flightDist * 0.18 + 3;
    best.mode = 'transit';
    best.flight = {
      from: best.pos.clone(),
      ctrl,
      to: designated,
      t: 0,
      dur: THREE.MathUtils.clamp(flightDist / cfg.flightSpeed, 0.15, 0.7),
      then: 'teleport',
      playerDest: dest,
      starIndex: this.stars.indexOf(best),
      chainCount: this.conjChainCount,
    };
    if (this.scutumEnabled && !this.scutumBroken && this.isScutumActive()) {
      this.breakScutum(best.pos);
      this.hooks.onNotice('SCUTUM RUNTUH — BINTANG PERGI JADI BEACON!', 'cyan', 1.4);
    }
    this.vfx.spawnBurst(best.pos, best.atrum, 0.8, 14);
    return {
      accepted: true,
      manaCost: cost,
      dest,
      starPos: designated,
      starIndex: this.stars.indexOf(best),
      chainCount: this.conjChainCount,
      pending: true,
    };
  }

  // --------------------------------------------------------------- scutum

  public setScutumDefense(id: DefenseId | null): void {
    const def = id === 'quartile_scutum' || id === 'quintile_atrum_scutum'
      ? DEFENSE_CATALOG[id]
      : null;
    if (!def) {
      this.scutumEnabled = false;
      return;
    }
    const wasEnabled = this.scutumEnabled;
    const ratio = this.scutumDef.integrity > 0 ? this.scutumIntegrity / this.scutumDef.integrity : 1;
    this.scutumEnabled = true;
    this.scutumDef = def;
    if (!wasEnabled) {
      this.scutumIntegrity = def.integrity;
      this.scutumBroken = false;
      this.scutumReformTimer = 0;
      this.scutumFormPending = true;
    } else {
      this.scutumIntegrity = Math.max(0, def.integrity * ratio);
    }
  }

  public isScutumSelected(): boolean {
    return this.scutumEnabled;
  }

  public isScutumActive(): boolean {
    if (!this.scutumEnabled || this.scutumBroken || this.scutumIntegrity <= 0) return false;
    if (this.azureAliveStars().length < 4) return false;
    if (this.scutumDef.atrum && !(this.atrumStar()?.alive)) return false;
    return true;
  }

  public scutumIsBroken(): boolean {
    return this.scutumEnabled && this.scutumBroken;
  }

  /** Keep the barrier frame glued to the caster's view direction. */
  public syncScutum(center: THREE.Vector3, viewDir: THREE.Vector3): void {
    this.scutumCenter.copy(center);
    const fwd = viewDir.clone();
    if (fwd.lengthSq() < 1e-8) fwd.set(0, 0, -1);
    fwd.normalize();
    this.scutumBack.copy(fwd).negate();
    const right = new THREE.Vector3().crossVectors(fwd, WORLD_UP);
    if (right.lengthSq() < 1e-6) right.set(1, 0, 0);
    right.normalize();
    this.scutumRight.copy(right);
    this.scutumUp.crossVectors(this.scutumBack, right).normalize();
  }

  private expandedHalf(radius: number): BoxHalfExtents {
    const h = this.scutumDef.halfExtents;
    return { x: h.x + radius, y: h.y + radius, z: h.z + radius };
  }

  public interceptSegment(
    start: THREE.Vector3, end: THREE.Vector3, attackRadius = 0,
  ): StarBoxHit | null {
    if (!this.isScutumActive()) return null;
    const hit = segmentBoxHit(
      start, end, this.scutumCenter, this.scutumRight, this.scutumUp, this.scutumBack,
      this.expandedHalf(Math.max(0, attackRadius)),
    );
    return hit ? { point: hit.point, normal: hit.normal, distance: hit.distance } : null;
  }

  public interceptRay(
    origin: THREE.Vector3, direction: THREE.Vector3, maxDistance: number, attackRadius = 0,
  ): StarBoxHit | null {
    if (!this.isScutumActive() || maxDistance < 0) return null;
    if (direction.lengthSq() < 1e-12 || maxDistance <= 1e-7) {
      return this.interceptArea(origin, attackRadius);
    }
    const end = origin.clone().addScaledVector(direction.clone().normalize(), maxDistance);
    return this.interceptSegment(origin, end, attackRadius);
  }

  public interceptArea(center: THREE.Vector3, attackRadius = 0): StarBoxHit | null {
    if (!this.isScutumActive()) return null;
    const h = this.scutumDef.halfExtents;
    const dist = pointBoxDistance(
      center, this.scutumCenter, this.scutumRight, this.scutumUp, this.scutumBack, h,
    );
    if (dist > Math.max(0, attackRadius)) return null;
    const rel = center.clone().sub(this.scutumCenter);
    const lx = THREE.MathUtils.clamp(rel.dot(this.scutumRight), -h.x, h.x);
    const ly = THREE.MathUtils.clamp(rel.dot(this.scutumUp), -h.y, h.y);
    const lz = THREE.MathUtils.clamp(rel.dot(this.scutumBack), -h.z, h.z);
    const point = this.scutumCenter.clone()
      .addScaledVector(this.scutumRight, lx)
      .addScaledVector(this.scutumUp, ly)
      .addScaledVector(this.scutumBack, lz);
    const normal = point.clone().sub(this.scutumCenter);
    if (normal.lengthSq() < 1e-8) normal.copy(this.scutumBack);
    normal.normalize();
    return { point, normal, distance: 0 };
  }

  /** Absorb a discrete hit (bolt / explosion). Returns true when swallowed. */
  public absorbHit(point: THREE.Vector3, damage: number): boolean {
    if (!this.isScutumActive()) return false;
    this.scutumIntegrity -= Math.max(0, damage) * this.scutumDef.absorbFactor;
    this.registerScutumHit(point);
    return true;
  }

  /** Absorb one frame of beam pressure; returns false once the barrier breaks. */
  public absorbBeamTick(point: THREE.Vector3, damageAmount: number, massive: boolean): boolean {
    if (!this.isScutumActive()) return false;
    this.scutumIntegrity -= Math.max(0, damageAmount) * this.scutumDef.absorbFactor * (massive ? 1.35 : 1);
    this.registerScutumHit(point);
    return !this.scutumBroken;
  }

  /** Safety gate used by PlayerController.launchPlayer for direct damage paths. */
  public tryAbsorbLaunch(damage: number): boolean {
    return this.absorbHit(this.scutumCenter.clone(), damage);
  }

  private registerScutumHit(point: THREE.Vector3): void {
    this.scutumSinceHit = 0;
    this.scutumPulse = 1;
    if (this.scutumIntegrity <= 0) {
      this.breakScutum(point);
      return;
    }
    if (this.scutumAudioCd <= 0) {
      this.scutumAudioCd = 0.09;
      this.audio.playStarMagic('scutumHit', this.scutumDef.atrum);
      this.vfx.spawnScutumHit(point, this.scutumDef.atrum);
    }
  }

  private breakScutum(at: THREE.Vector3): void {
    if (this.scutumBroken) return;
    this.scutumBroken = true;
    this.scutumIntegrity = 0;
    const timing = this.scutumDef.atrum ? STAR_MAGIC.scutum.quintile : STAR_MAGIC.scutum.quartile;
    this.scutumReformTimer = timing.reformDelay;
    this.audio.playStarMagic('scutumBreak', this.scutumDef.atrum);
    this.vfx.spawnBurst(at.clone().lerp(this.scutumCenter, 0.4), this.scutumDef.atrum, 2.2, 46);
    this.hooks.onCameraShake(0.85);
    this.hooks.onChroma(0.7);
    this.hooks.onNotice('SCUTUM PECAH — MENUNGGU REFORMASI BINTANG', 'cyan', 1.6);
  }

  private stepScutum(dt: number): void {
    this.scutumSinceHit += dt;
    this.scutumPulse = Math.max(0, this.scutumPulse - dt * 2.6);
    this.scutumAudioCd = Math.max(0, this.scutumAudioCd - dt);
    if (!this.scutumEnabled) return;
    const timing = this.scutumDef.atrum ? STAR_MAGIC.scutum.quintile : STAR_MAGIC.scutum.quartile;
    if (this.scutumBroken) {
      this.scutumReformTimer -= dt;
      // Reform only once the reform beat elapsed AND the required stars live.
      const starsReady = this.azureAliveStars().length >= 4
        && (!this.scutumDef.atrum || (this.atrumStar()?.alive ?? false));
      if (this.scutumReformTimer <= 0 && starsReady) {
        this.scutumBroken = false;
        this.scutumIntegrity = this.scutumDef.integrity * timing.reformRatio;
        this.scutumFormPending = true;
      }
      return;
    }
    if (this.scutumSinceHit > timing.regenDelay) {
      this.scutumIntegrity = Math.min(
        this.scutumDef.integrity,
        this.scutumIntegrity + timing.regenRate * dt,
      );
    }
  }

  // --------------------------------------------------------------- update

  /** True when an active boss beam passes dangerously close to the caster. */
  private detectThreatNearPlayer(playerPos: THREE.Vector3): boolean {
    for (const beam of this.projectiles.beams) {
      if (!beam.active || beam.team !== 'boss' || beam.inClash) continue;
      const end = beam.origin.clone().addScaledVector(beam.dir, beam.length);
      if (segmentPointDistance(beam.origin, end, playerPos).dist < 14) return true;
    }
    return false;
  }

  /**
   * Self-preservation: slot stars instantly sidestep boss beams/bolts whose
   * predicted path crosses them, and keep a decaying offset from their slot.
   */
  private updateStarDodges(dt: number): void {
    const radius = STAR_MAGIC.stars.collisionRadius;
    for (const star of this.stars) {
      if (!star.alive || star.mode !== 'slot') {
        this.dodgeOffsets.delete(star);
        continue;
      }
      let dodge = this.dodgeOffsets.get(star);
      if (!dodge) {
        dodge = new THREE.Vector3();
        this.dodgeOffsets.set(star, dodge);
      }
      for (const beam of this.projectiles.beams) {
        if (!beam.active || beam.team !== 'boss' || beam.inClash) continue;
        const end = beam.origin.clone().addScaledVector(beam.dir, beam.length);
        const { dist, point } = segmentPointDistance(beam.origin, end, star.pos);
        const threshold = radius + beam.radius + 6;
        if (dist < threshold) {
          const away = star.pos.clone().sub(point);
          if (away.lengthSq() < 0.01) away.set(1, 0, 0);
          away.normalize().multiplyScalar(Math.min(7, (threshold - dist) * 0.9));
          dodge.add(away);
          star.pos.addScaledVector(away, 0.6);
        }
      }
      for (const bolt of this.projectiles.bolts) {
        if (!bolt.active || bolt.team !== 'boss' || bolt.stagedReveal || bolt.dispersed) continue;
        const velSq = bolt.vel.lengthSq();
        if (velSq < 0.01) continue;
        const tHit = THREE.MathUtils.clamp(
          star.pos.clone().sub(bolt.pos).dot(bolt.vel) / velSq, 0, 0.45,
        );
        const future = bolt.pos.clone().addScaledVector(bolt.vel, tHit);
        const dist = future.distanceTo(star.pos);
        const threshold = radius + bolt.radius + 3.5;
        if (dist < threshold) {
          const away = star.pos.clone().sub(future);
          if (away.lengthSq() < 0.01) away.set(0, 1, 0);
          away.normalize().multiplyScalar(Math.min(6, (threshold - dist) * 0.9));
          dodge.add(away);
          star.pos.addScaledVector(away, 0.55);
        }
      }
      dodge.multiplyScalar(Math.exp(-2.2 * dt));
      if (dodge.lengthSq() < 0.002) this.dodgeOffsets.delete(star);
    }
  }

  /**
   * Smart formation layer: deals tactical slots to the stars actually present
   * (gaps close when a star is destroyed) according to the current formation.
   */
  private computeSmartSlots(
    playerPos: THREE.Vector3,
    aimPoint: THREE.Vector3,
    right: THREE.Vector3,
    up2: THREE.Vector3,
    aimDir: THREE.Vector3,
    showFive: boolean,
  ): THREE.Vector3[] {
    const cfg = STAR_MAGIC.stars;
    const out: THREE.Vector3[] = this.stars.map(s => s.pos.clone());
    const present = this.stars.filter(s => s.alive && (s.mode === 'slot' || s.mode === 'return'));
    const azurePresent = present.filter(s => !s.atrum);
    const atrumPresent = showFive ? present.find(s => s.atrum) : undefined;
    const assign = new Map<StarAnchor, THREE.Vector3>();

    if (this.formationMode === 'trail') {
      const velDir = this.playerVel.lengthSq() > 0.5
        ? this.playerVel.clone().normalize()
        : aimDir.clone().negate();
      present.forEach((star, rank) => {
        const side = rank % 2 === 0 ? -1 : 1;
        assign.set(star, playerPos.clone()
          .addScaledVector(velDir, -(7 + rank * 4.2))
          .addScaledVector(right, side * 2.8)
          .addScaledVector(up2, 1.2 + (rank % 3) * 0.9));
      });
    } else if (this.formationMode === 'battery') {
      const center = playerPos.clone().addScaledVector(aimDir, 11).addScaledVector(up2, 5.5);
      const n = azurePresent.length;
      azurePresent.forEach((star, j) => {
        assign.set(star, center.clone()
          .addScaledVector(right, (j - (n - 1) / 2) * 6)
          .addScaledVector(up2, (j % 2) * 2.2 - 0.6));
      });
      if (atrumPresent) assign.set(atrumPresent, center.clone().addScaledVector(up2, 3.6));
    } else {
      const base0 = starAnchorPoint(playerPos, aimPoint);
      let rx = cfg.slotRadiusX;
      let ry = cfg.slotRadiusY;
      let base = base0;
      if (this.formationMode === 'duel') {
        rx *= 0.62;
        ry *= 0.62;
        base = base0.clone().addScaledVector(aimDir, 6);
      } else if (this.formationMode === 'scatter') {
        rx *= 1.7;
        ry *= 1.3;
      }
      const offsets: Array<[number, number]> = azurePresent.length >= 4
        ? [[-1, 1], [1, 1], [1, -1], [-1, -1]]
        : azurePresent.length === 3
          ? [[-1, 0.85], [1, 0.85], [0, -1]]
          : azurePresent.length === 2
            ? [[-0.95, 0], [0.95, 0]]
            : [[0, 1.15]];
      azurePresent.forEach((star, j) => {
        const [ox, oy] = offsets[Math.min(j, offsets.length - 1)];
        const p = base.clone().addScaledVector(right, ox * rx).addScaledVector(up2, oy * ry);
        if (this.formationMode === 'scatter') {
          const outward = p.clone().sub(base);
          if (outward.lengthSq() > 0.01) p.addScaledVector(outward.normalize(), 2.5);
        }
        assign.set(star, p);
      });
      if (atrumPresent) {
        assign.set(atrumPresent, base.clone().addScaledVector(up2, ry * 1.55));
      }
    }

    present.forEach(star => {
      const p = assign.get(star);
      if (!p) return;
      const dodge = this.dodgeOffsets.get(star);
      out[this.stars.indexOf(star)] = dodge ? p.add(dodge) : p;
    });
    return out;
  }

  public update(
    dt: number,
    camera: THREE.Camera,
    playerPos: THREE.Vector3,
    aimPoint: THREE.Vector3,
    playerForward: THREE.Vector3,
    visible: boolean,
    atrumActive: boolean,
  ): void {
    if (dt <= 0) return;
    this.lastCameraPos.copy(camera.position);
    // Smart-star brain: estimate caster/boss velocities for formations & leads.
    if (!this.brainInit) {
      this.brainInit = true;
      this.lastBossPos.copy(this.boss.pos);
    } else if (dt > 0) {
      this.tmpVec1.copy(playerPos).sub(this.lastPlayerPos).divideScalar(dt);
      if (this.tmpVec1.length() > 90) this.tmpVec1.setLength(90);
      this.playerVel.lerp(this.tmpVec1, 0.35);
      this.tmpVec1.copy(this.boss.pos).sub(this.lastBossPos).divideScalar(dt);
      if (this.tmpVec1.length() > 90) this.tmpVec1.setLength(90);
      this.bossVel.lerp(this.tmpVec1, 0.35);
      this.lastBossPos.copy(this.boss.pos);
    }
    this.lastPlayerPos.copy(playerPos);
    this.primaryCd = Math.max(0, this.primaryCd - dt);
    this.hastaCd = Math.max(0, this.hastaCd - dt);
    this.flagellumCd = Math.max(0, this.flagellumCd - dt);
    this.conjunctionCd = Math.max(0, this.conjunctionCd - dt);
    this.rejectCd = Math.max(0, this.rejectCd - dt);
    this.noticeCd = Math.max(0, this.noticeCd - dt);
    if (this.conjChainTimer > 0) {
      this.conjChainTimer -= dt;
      if (this.conjChainTimer <= 0) this.conjChainCount = 0;
    }
    this.stepScutum(dt);

    // Basis toward the aim for the free constellation.
    const aimDir = aimPoint.clone().sub(playerPos);
    if (aimDir.lengthSq() < 0.01) aimDir.copy(playerForward);
    aimDir.normalize();
    const right = new THREE.Vector3().crossVectors(aimDir, WORLD_UP);
    if (right.lengthSq() < 1e-6) right.set(1, 0, 0);
    right.normalize();
    const up2 = new THREE.Vector3().crossVectors(right, aimDir).normalize();

    this.syncScutum(playerPos, playerForward);

    if (this.scutumFormPending) {
      this.scutumFormPending = false;
      this.audio.playStarMagic('scutumForm', this.scutumDef.atrum);
      this.vfx.spawnBurst(playerPos, this.scutumDef.atrum, 1.3, 26);
      this.hooks.onNotice(
        this.scutumDef.atrum ? '五天・黒盾 · QUINTILE ATRUM SCUTUM!' : '四天・星盾 · QUARTILE SCUTUM!',
        this.scutumDef.atrum ? 'violet' : 'cyan',
        1.5,
      );
    }

    // --- Smart formation brain: threat scan, mode pick (hysteresis), dodges ---
    this.threatNearPlayer = this.detectThreatNearPlayer(playerPos);
    let desiredFormation: StarFormationMode = 'constellation';
    if (this.hastaPreview && !this.scutumEnabled) desiredFormation = 'battery';
    else if (this.threatNearPlayer || this.playerVel.length() > 48) desiredFormation = 'scatter';
    else if (this.playerVel.length() > 26) desiredFormation = 'trail';
    else if (!this.boss.isDefeated() && playerPos.distanceTo(this.boss.pos) < 48) desiredFormation = 'duel';
    if (desiredFormation !== this.formationMode) {
      this.formationTimer += dt;
      if (this.formationTimer >= (desiredFormation === 'battery' ? 0 : 0.25)) {
        this.formationMode = desiredFormation;
        this.formationTimer = 0;
      }
    } else {
      this.formationTimer = 0;
    }
    this.updateStarDodges(dt);
    // Idle syphon: a calm constellation trickles mana back to the caster.
    this.syphonActive = visible && !this.scutumEnabled && this.formationMode === 'constellation'
      && this.playerVel.length() < 3 && !this.threatNearPlayer;
    if (this.syphonActive) {
      this.syphonAcc += dt;
      while (this.syphonAcc >= 1) {
        this.syphonAcc -= 1;
        this.hooks.onStarIdleMana(2);
      }
    } else {
      this.syphonAcc = 0;
    }

    // Desired constellation slots.
    const showFive = atrumActive || (this.scutumEnabled && this.scutumDef.atrum);
    const slotCount = showFive ? STAR_MAGIC.stars.totalCount : STAR_MAGIC.stars.azureCount;
    let slots: THREE.Vector3[];
    if (this.scutumEnabled) {
      const h = this.scutumDef.halfExtents;
      slots = constellationSlots(
        playerPos, this.scutumRight, this.scutumUp, h.x, h.y, this.scutumDef.atrum,
      );
    } else {
      slots = this.computeSmartSlots(playerPos, aimPoint, right, up2, aimDir, showFive);
    }

    const follow = 1 - Math.exp(-3.4 * dt);
    const views: StarView[] = [];
    for (let i = 0; i < this.stars.length; i++) {
      const star = this.stars[i];
      const slot = slots[Math.min(i, slots.length - 1)] ?? star.pos;
      if (!star.alive) {
        star.respawn -= dt;
        if (star.respawn <= 0 && visible) {
          star.alive = true;
          star.age = 0;
          star.mode = 'slot';
          star.flight = undefined;
          star.anchorTimer = 0;
          star.pos.copy(slot);
          this.vfx.spawnBurst(slot, star.atrum, 1.1, 24);
          this.audio.playStarMagic('starForm', star.atrum);
          this.notice(star.atrum ? 'BINTANG HITAM BEREGENERASI' : 'BINTANG BEREGENERASI', star.atrum ? 'violet' : 'cyan', 1.1);
        }
      } else {
        star.age += dt;
        if (star.mode === 'transit' && star.flight) {
          const f = star.flight;
          f.t += dt / f.dur;
          const k = THREE.MathUtils.clamp(f.t, 0, 1);
          const e = k * k * (3 - 2 * k);
          this.tmpVec1.copy(f.from).lerp(f.ctrl, e);
          this.tmpVec2.copy(f.ctrl).lerp(f.to, e);
          star.pos.copy(this.tmpVec1).lerp(this.tmpVec2, e);
          if (k >= 1) this.completeStarFlight(star);
        } else if (star.mode === 'anchored') {
          star.anchorTimer -= dt;
          if (star.anchorTimer <= 0) {
            star.mode = 'return';
            star.flight = undefined;
          }
        } else if (star.mode === 'return') {
          const toSlot = this.tmpVec1.copy(slot).sub(star.pos);
          const dist = toSlot.length();
          const step = STAR_MAGIC.conjunction.returnSpeed * dt;
          if (dist <= Math.max(1.2, step)) {
            star.pos.copy(slot);
            star.mode = 'slot';
          } else {
            star.pos.addScaledVector(toSlot.divideScalar(dist), step);
          }
        } else {
          star.pos.lerp(slot, follow);
        }
      }
      const grow = THREE.MathUtils.clamp(star.age / STAR_MAGIC.stars.growInTime, 0, 1);
      const inUse = i < slotCount;
      const hastaCharge = this.hastaPreview && inUse && !star.atrum
        ? this.hastaPreview.ratio
        : this.hastaPreview && inUse && star.atrum && this.hastaPreview.atrum
          ? this.hastaPreview.ratio
          : 0;
      const conjCharge = this.conjChannel?.target === star ? this.conjChannel.ratio : 0;
      const travelCharge = star.mode === 'slot' ? 0 : star.mode === 'anchored' ? 0.75 : 1;
      const charge = Math.max(hastaCharge, conjCharge, travelCharge, this.syphonActive ? 0.35 : 0);
      views.push({
        pos: star.pos, atrum: star.atrum, alive: star.alive && inUse,
        scale: grow, charge,
      });
    }

    if (visible) {
      this.checkBossStarHits();
      this.vfx.setStars(views, dt, camera.position);
    } else {
      this.vfx.setStars([], dt, camera.position);
    }

    // Conjunction channel: light thread + drawn circle at the targeted star.
    if (this.conjChannel?.target?.alive) {
      this.vfx.setConjunctionChannel(
        playerPos, this.conjChannel.target.pos, this.conjChannel.ratio, this.conjChannel.target.atrum,
        this.conjChannel.destPoint,
      );
    } else {
      this.vfx.setConjunctionChannel(null, null, 0, false);
    }

    // Hasta preview lines.
    if (visible && this.hastaPreview) {
      const positions = this.aliveStarPositions(this.hastaPreview.atrum && showFive);
      this.vfx.setHastaPreview(positions, this.hastaPreview.aim, this.hastaPreview.atrum, this.hastaPreview.ratio);
    } else {
      this.vfx.setHastaPreview([], null, false, 0);
    }

    // Scutum barrier view.
    if (this.scutumEnabled) {
      this.vfx.setScutum({
        center: this.scutumCenter,
        right: this.scutumRight,
        up: this.scutumUp,
        forward: this.scutumBack,
        half: this.scutumDef.halfExtents,
        atrum: this.scutumDef.atrum,
        ratio: THREE.MathUtils.clamp(this.scutumIntegrity / this.scutumDef.integrity, 0, 1),
        broken: this.scutumBroken,
        pulse: this.scutumPulse,
      });
    } else {
      this.vfx.setScutum(null);
    }

    this.stepWhip(dt);
    this.vfx.update(dt);
    void camera;
  }

  /** Boss fire that touches a living star shatters it (canon weakness). */
  private checkBossStarHits(): void {
    if (this.boss.isDefeated()) return;
    const radius = STAR_MAGIC.stars.collisionRadius;
    for (const bolt of this.projectiles.bolts) {
      if (!bolt.active || bolt.team !== 'boss' || bolt.stagedReveal || bolt.dispersed) continue;
      for (const star of this.stars) {
        if (!star.alive) continue;
        if (bolt.pos.distanceToSquared(star.pos) <= (radius + bolt.radius) ** 2) {
          bolt.active = false;
          this.destroyStar(star);
          break;
        }
      }
    }
    for (const beam of this.projectiles.beams) {
      if (!beam.active || beam.team !== 'boss' || beam.inClash) continue;
      const end = beam.origin.clone().addScaledVector(beam.dir, beam.length);
      for (const star of this.stars) {
        if (!star.alive) continue;
        const { dist } = segmentPointDistance(beam.origin, end, star.pos);
        if (dist <= radius + beam.radius) {
          this.destroyStar(star);
          break;
        }
      }
    }
  }

  // ------------------------------------------------------------------ hud

  public getHud(visible: boolean): StarMagicHud {
    return {
      visible,
      formation: this.formationMode,
      azureAlive: this.azureAliveStars().length,
      azureTotal: STAR_MAGIC.stars.azureCount,
      atrumAlive: this.atrumStar()?.alive ?? false,
      atrumActive: this.scutumEnabled && this.scutumDef.atrum,
      primaryReady: this.primaryCd <= 0 && this.azureAliveStars().length > 0,
      hastaCooldownRatio: this.hastaCdMax > 0 ? this.hastaCd / this.hastaCdMax : 0,
      hastaChargeRatio: this.hastaChargeRatio,
      hastaCharged: this.hastaChargeRatio >= 0.55,
      flagellumCooldownRatio: this.flagellumCd / (STAR_MAGIC.flagellum.cooldown),
      conjunctionCooldownRatio: this.conjunctionCd / STAR_MAGIC.conjunction.cooldown,
      scutum: {
        selected: this.scutumEnabled,
        atrum: this.scutumDef.atrum,
        active: this.isScutumActive(),
        broken: this.scutumBroken,
        integrityRatio: THREE.MathUtils.clamp(
          this.scutumIntegrity / Math.max(1, this.scutumDef.integrity), 0, 1,
        ),
        reformIn: this.scutumBroken ? Math.max(0, this.scutumReformTimer) : 0,
      },
    };
  }
}


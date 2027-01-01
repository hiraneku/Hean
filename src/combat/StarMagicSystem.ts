import * as THREE from 'three';
import type { AudioSystem } from '../engine/AudioSystem';
import type { BossAI } from './BossAI';
import type { ProjectileSystem } from './ProjectileSystem';
import type { ArenaWorld } from '../world/ArenaWorld';
import type { DestructionSystem } from '../world/DestructionSystem';
import {
  STAR_COLORS,
  STAR_MAGIC,
  buildLashPath,
  conjunctionDestination,
  constellationShellDirs,
  pointBoxDistance,
  segmentBoxHit,
  type BoxHalfExtents,
  type StarCastPayload,
  type StarChargePayload,
  type StarCastResult,
  type StarConjunctionResult,
  type StarMagicHud,
  type StarFormationMode,
} from '../spells/StarMagicConfig';
import { DEFENSE_CATALOG, type DefenseId, type StarScutumDefinition } from '../defense/DefenseCatalog';
import type { StarMagicVFX, StarView, LashView } from '../vfx/StarMagicVFX';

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

interface FlagellumLash {
  star: StarAnchor;
  atrum: boolean;
  coilIndex: number;
  totalCoils: number;
  damage: number;
  stagger: number;
  damageDealt: boolean;
  aborted: boolean;
  sparkTimer: number;
}

interface FlagellumCast {
  lashes: FlagellumLash[];
  atrum: boolean;
  age: number;
  phase: 'extend' | 'wrap' | 'constrict' | 'snap' | 'retract';
  phaseAge: number;
  extendDur: number;
  wrapDur: number;
  constrictDur: number;
  retractDur: number;
  snapped: boolean;
  coilsDealt: number;
  /** Coil damage that truly bites (a thrashing boss slips some coils to half). */
  solidCoils: number;
  /** Seconds spent pulling at speed while the coils were wrapping. */
  tensionTime: number;
  scrapeCd: number;
}

const WORLD_UP = new THREE.Vector3(0, 1, 0);
const X_AXIS = new THREE.Vector3(1, 0, 0);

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
 * matching defence is selected — the flat rectangular Scutum panel.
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
  private lashCast: FlagellumCast | null = null;
  private flagellumPreview: { atrum: boolean; ratio: number; aim: THREE.Vector3 } | null = null;
  private flagellumChargeRatio = 0;
  private vengeanceTimer = 0;
  private readonly lastCameraPos = new THREE.Vector3(0, 20, 30);
  private noticeCd = 0;
  /** Monotonic duel clock feeding the organic formation drift. */
  private elapsed = 0;

  // Scutum state.
  private scutumEnabled = false;
  private scutumDef: StarScutumDefinition = DEFENSE_CATALOG.quartile_scutum;
  private scutumIntegrity: number = STAR_MAGIC.scutum.quartile.integrity;
  private scutumBroken = false;
  private scutumReformTimer = 0;
  private scutumSinceHit = 0;
  private scutumPulse = 0;
  private scutumAudioCd = 0;
  private scutumDeployed = false;
  private scutumDeploy = 0;
  private scutumThreatTimer = 0;
  private scutumCornerStars: StarAnchor[] = [];
  private scutumAtrumNode: StarAnchor | null = null;
  private readonly cornerTargets = new Map<StarAnchor, THREE.Vector3>();
  private readonly scutumDesiredCenter = new THREE.Vector3();
  private readonly scutumDesiredBack = new THREE.Vector3(0, 0, 1);
  private readonly scutumBackSmooth = new THREE.Vector3(0, 0, 1);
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
    this.lashCast = null;
    this.flagellumPreview = null;
    this.flagellumChargeRatio = 0;
    this.vengeanceTimer = 0;
    this.scutumEnabled = false;
    this.scutumDef = DEFENSE_CATALOG.quartile_scutum;
    this.scutumIntegrity = this.scutumDef.integrity;
    this.scutumBroken = false;
    this.scutumReformTimer = 0;
    this.scutumDeployed = false;
    this.scutumDeploy = 0;
    this.scutumThreatTimer = 0;
    this.scutumCornerStars = [];
    this.scutumAtrumNode = null;
    this.cornerTargets.clear();
    this.elapsed = 0;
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

  private isScutumCorner(star: StarAnchor): boolean {
    return this.scutumAtrumNode === star || this.scutumCornerStars.includes(star);
  }

  /** Azure stars free to cast — deployed barrier corners are holding the wall. */
  private freeAzureStars(): StarAnchor[] {
    return this.azureAliveStars().filter(st => !this.isScutumCorner(st));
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
    // Smart stars fight back: survivors shoot faster while the loss burns,
    // and a whipping star that dies takes its coil down with it.
    this.vengeanceTimer = 6;
    if (this.lashCast) {
      for (const lash of this.lashCast.lashes) {
        if (lash.star === star && !lash.damageDealt) lash.aborted = true;
      }
    }
    this.vfx.spawnBurst(star.pos, star.atrum, 1.5, 40);
    this.audio.playStarMagic('starDown', star.atrum);
    this.hooks.onCameraShake(0.32);
    this.notice(
      star.atrum ? 'BINTANG HITAM HANCUR — TUNGGU REGENERASI' : 'BINTANG HANCUR — TIDAK BISA LANGSUNG BEREGENERASI',
      star.atrum ? 'violet' : 'cyan',
      1.5,
    );
    if (this.scutumEnabled && this.scutumDeployed && !this.scutumBroken) {
      this.replaceScutumCorner(star);
    }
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
    const alive = this.freeAzureStars();
    if (!alive.length) return this.reject('not-ready');
    const cfg = STAR_MAGIC.primary;

    // Smart pick: cycle order, but skip stars whose shot at the boss is walled off.
    const bossTarget = !this.boss.isDefeated()
      ? this.boss.pos.clone().addScaledVector(
          this.bossVel,
          THREE.MathUtils.clamp(payload.origin.distanceTo(this.boss.pos) / 300, 0, 1),
        )
      : payload.aimPoint;
    let star = alive[this.primaryCycle % alive.length];
    for (let k = 0; k < alive.length; k++) {
      const cand = alive[(this.primaryCycle + k) % alive.length];
      const toTarget = bossTarget.clone().sub(cand.pos);
      const d = toTarget.length();
      if (d < 0.5) continue;
      const wall = this.world.raycast(cand.pos, toTarget.divideScalar(d), d);
      if (!wall || cand.pos.distanceTo(wall.point) >= d - 3) {
        star = cand;
        this.primaryCycle += k + 1;
        break;
      }
      if (k === alive.length - 1) {
        star = cand;
        this.primaryCycle += k + 1;
      }
    }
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
    let intervalMult = this.bossVel.length() < 1.2 && !this.boss.isDefeated() ? 0.65 : 1;
    if (this.vengeanceTimer > 0) intervalMult *= 0.8;
    if (this.bossHpFraction() < 0.3 && !this.boss.isDefeated()) intervalMult *= 0.85;
    this.primaryCd = cfg.fireInterval * intervalMult;
    return { accepted: true, manaCost: cost };
  }

  // --------------------------------------------------------------- hasta

  public canStartHasta(atrum: boolean): boolean {
    if (this.hastaCd > 0) return false;
    if (atrum) return this.atrumStar()?.alive ?? false;
    return this.freeAzureStars().length >= 2;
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
    const azure = this.freeAzureStars();
    const black = this.atrumStar();
    if (atrum && !black?.alive) {
      this.notice('BINTANG HITAM HANCUR — QUINTILE BUTUH 5 BINTANG', 'violet', 1.4);
      return this.reject('not-ready');
    }
    const azureShooters = [...azure]
      .sort((a, b) => a.pos.distanceToSquared(payload.aimPoint) - b.pos.distanceToSquared(payload.aimPoint))
      .slice(0, STAR_MAGIC.hasta.maxShooters);
    const shooters = atrum && black ? [...azureShooters, black] : azureShooters;
    if (shooters.length < 2) return this.reject('not-ready');
    if (this.hastaCd > 0) return this.reject('cooldown');

    const ratio = THREE.MathUtils.clamp(payload.ratio, 0, 1);
    const charged = ratio >= 0.55;
    const cfg = STAR_MAGIC.hasta;
    const cost = (charged ? cfg.chargedManaCost : cfg.manaCost) + (atrum ? 6 : 0);
    if (!payload.infiniteMana && payload.mana < cost) return this.reject('mana');

    const power = 0.55 + 0.45 * Math.max(ratio, cfg.minRatio);
    // Six nearest stars carry the barrage; per-beam output scales so total
    // convergence stays in its tuned band no matter how deep the constellation is.
    const dpsMult = THREE.MathUtils.clamp(4 / Math.max(1, azureShooters.length), 0.5, 1);
    const dps = (atrum ? cfg.atrumDamagePerSecond : cfg.damagePerSecond) * power * dpsMult;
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

  /** Charge gate for PlayerController: cooldown clear + at least one whip star. */
  public canFlagellum(atrum: boolean): boolean {
    if (this.flagellumCd > 0) return false;
    if (atrum) return this.atrumStar()?.alive ?? false;
    return this.azureAliveStars().length >= 1;
  }

  public rejectFlagellum(atrum: boolean): void {
    if (atrum && !(this.atrumStar()?.alive)) {
      this.notice('BINTANG HITAM HANCUR — QUINTILE BUTUH 5 BINTANG', 'violet', 1.3);
    } else if (this.flagellumCd > 0) {
      this.reject('cooldown');
    } else if (this.azureAliveStars().length < 1) {
      this.notice('SEMUA BINTANG HANCUR — TUNGGU REGENERASI', 'cyan', 1.2);
    } else {
      this.notice('MANA TIDAK CUKUP — FLAGELLUM BUTUH ≥1 LILITAN', 'cyan', 1.2);
    }
  }

  public updateFlagellumCharge(
    visible: boolean, ratio: number, atrum: boolean, aimPoint: THREE.Vector3,
  ): void {
    this.flagellumChargeRatio = THREE.MathUtils.clamp(ratio, 0, 1);
    this.flagellumPreview = visible
      ? { atrum, ratio: this.flagellumChargeRatio, aim: aimPoint.clone() }
      : null;
  }

  /** Coils (lashes) a charge buys — round mapping so ~75% charge already pins. */
  private flagellumCoilsForRatio(ratio: number, atrum: boolean): number {
    const cfg = STAR_MAGIC.flagellum;
    const wanted = THREE.MathUtils.clamp(
      1 + Math.round(THREE.MathUtils.clamp(ratio, 0, 1) * (cfg.maxCoils - 1)), 1, cfg.maxCoils,
    );
    return atrum ? wanted : Math.min(wanted, cfg.maxCoils - 1);
  }

  public tryFlagellum(payload: StarChargePayload): StarCastResult {
    const atrum = payload.atrum;
    const cfg = STAR_MAGIC.flagellum;
    const azure = this.freeAzureStars();
    const black = this.atrumStar();
    if (atrum && !black?.alive) {
      this.notice('BINTANG HITAM HANCUR — QUINTILE BUTUH 5 BINTANG', 'violet', 1.4);
      return this.reject('not-ready');
    }
    if (this.flagellumCd > 0) return this.reject('cooldown');
    if (this.lashCast) return this.reject('busy');

    // Smart coil budget: charge wants N coils; living stars and mana cap it.
    let coils = this.flagellumCoilsForRatio(payload.ratio, atrum);
    coils = Math.min(coils, atrum ? azure.length + 1 : azure.length);
    const coilCost = (i: number, total: number) =>
      atrum && i === total - 1 ? cfg.atrumManaCostPerCoil : cfg.manaCostPerCoil;
    let bought = 0;
    let spent = 0;
    while (bought < coils) {
      const c = coilCost(bought, coils);
      if (!payload.infiniteMana && spent + c > payload.mana) break;
      spent += c;
      bought++;
    }
    if (bought < 1) return this.reject('mana');
    coils = bought;

    // Lash stars: nearest azure first; the atrum star always whips last (violet).
    const azureSorted = [...azure].sort(
      (a, b) => a.pos.distanceToSquared(payload.aimPoint) - b.pos.distanceToSquared(payload.aimPoint),
    );
    const lashStars: StarAnchor[] = [];
    const azureCoils = atrum ? coils - 1 : coils;
    for (let i = 0; i < Math.min(azureCoils, azureSorted.length); i++) lashStars.push(azureSorted[i]);
    if (atrum && black) lashStars.push(black);
    const totalCoils = lashStars.length;
    if (totalCoils < 1) return this.reject('not-ready');
    spent = 0;
    lashStars.forEach((_star, i) => { spent += coilCost(i, totalCoils); });

    this.lashCast = {
      lashes: lashStars.map((star, i) => ({
        star,
        atrum: atrum && star.atrum,
        coilIndex: i,
        totalCoils,
        damage: star.atrum ? cfg.atrumDamagePerCoil : cfg.damagePerCoil,
        stagger: star.atrum ? cfg.atrumStaggerPerCoil : cfg.staggerPerCoil,
        damageDealt: false,
        aborted: false,
        sparkTimer: 0,
      })),
      atrum,
      age: 0,
      phase: 'extend',
      phaseAge: 0,
      extendDur: cfg.extendDuration,
      wrapDur: 0.3 + cfg.wrapExtraPerCoil * totalCoils,
      constrictDur: cfg.constrictDuration,
      retractDur: cfg.retractDuration,
      snapped: false,
      coilsDealt: 0,
      solidCoils: 0,
      tensionTime: 0,
      scrapeCd: 0,
    };
    this.flagellumPreview = null;
    this.flagellumChargeRatio = 0;
    this.flagellumCdMax = atrum ? cfg.atrumCooldown : cfg.cooldown;
    this.flagellumCd = this.flagellumCdMax;
    this.audio.playStarMagic('flagellum', atrum);
    for (const star of lashStars) this.vfx.spawnBurst(star.pos, star.atrum, 0.9, 16);
    this.hooks.onCameraShake(atrum ? 0.9 : 0.65);
    this.hooks.onChroma(atrum ? 0.9 : 0.6);
    this.hooks.onFlash(0.08);
    this.hooks.onHitstop(0.035);
    this.hooks.onNotice(
      atrum ? `五天・黒鞭 · QUINTILE ATRUM FLAGELLUM — ${totalCoils} LILITAN!`
        : `四天・星鞭 · QUARTILE FLAGELLUM — ${totalCoils} LILITAN!`,
      atrum ? 'violet' : 'cyan', 1.6,
    );
    return { accepted: true, manaCost: spent };
  }

  private lashContactPoint(lash: FlagellumLash): { point: THREE.Vector3; dir: THREE.Vector3 } {
    const pts = buildLashPath(
      lash.star.pos, this.boss.pos, this.boss.radius,
      lash.coilIndex, lash.totalCoils, STAR_MAGIC.flagellum.constrictPad, 1.4, 42,
    );
    const mid = pts[Math.min(pts.length - 1, 30)];
    const point = mid.clone().lerp(this.boss.pos, 0.45);
    const next = pts[Math.min(pts.length - 1, 32)];
    const dir = next.sub(mid);
    if (dir.lengthSq() < 0.01) dir.set(0, 0, -1);
    return { point, dir: dir.normalize() };
  }

  /**
   * One coil bites. A boss moving fast enough is thrashing against the noose:
   * every second coil slips and only tears half as deep (and counts less
   * toward the pin) — pin a running boss with more charge, not hope.
   */
  private dealLashCoil(cast: FlagellumCast, lash: FlagellumLash, index: number): void {
    const cfg = STAR_MAGIC.flagellum;
    const thrashing = this.bossVel.length() > cfg.struggleSpeed;
    const factor = thrashing && index % 2 === 1 ? cfg.struggleFactor : 1;
    lash.damageDealt = true;
    cast.coilsDealt++;
    cast.solidCoils += factor;
    const contact = this.lashContactPoint(lash);
    const hit = this.boss.takeStarHit(
      lash.damage * factor, contact.dir, lash.stagger * factor, contact.point,
      lash.atrum ? 'QUINTILE ATRUM FLAGELLUM · LILITAN!' : 'QUARTILE FLAGELLUM · LILITAN!',
    );
    this.vfx.spawnBurst(contact.point, lash.atrum, 1.3, 26);
    if (hit) this.hooks.onHitstop(0.045);
  }

  /**
   * Early snap (press SIGNATURE again while the noose is still winding):
   * every remaining coil bites right now and the snap fires immediately —
   * the pin lands sooner, but tension built by pulling is forfeited.
   */
  public snapFlagellumEarly(): boolean {
    const cast = this.lashCast;
    if (!cast || this.boss.isDefeated()) return false;
    if (cast.phase !== 'wrap' && cast.phase !== 'constrict') return false;
    cast.lashes.forEach((lash, i) => {
      if (!lash.damageDealt && !lash.aborted && lash.star.alive) this.dealLashCoil(cast, lash, i);
    });
    cast.phase = 'snap';
    cast.phaseAge = 0;
    this.notice('★ SENTAK DINI — JERATAN MENGENCANG SEKARANG!', cast.atrum ? 'violet' : 'cyan', 1.2);
    return true;
  }

  private stepFlagellum(dt: number): void {
    const cast = this.lashCast;
    const cfg = STAR_MAGIC.flagellum;
    // Pin-coil visual follows the boss while the star pin holds.
    const pinLeft = this.boss.starPinTimeLeft();
    if (pinLeft > 0) {
      const tighten = THREE.MathUtils.clamp(1 - pinLeft / Math.max(0.1, cfg.pinDuration), 0, 1);
      const pad = THREE.MathUtils.lerp(cfg.wrapPad, cfg.constrictPad, tighten);
      this.vfx.setPinBands(this.boss.pos, this.boss.radius + pad + 0.35, 1, cast?.atrum ?? false);
    } else {
      this.vfx.setPinBands(null, 0, 0, false);
    }
    if (!cast) {
      this.vfx.setLashes([], this.lastCameraPos);
      return;
    }
    cast.age += dt;
    cast.phaseAge += dt;
    const bossDead = this.boss.isDefeated();

    let reveal = 1;
    let pad: number = cfg.constrictPad;
    let windExtra = 1.1;
    let snapFlash = 0;
    // Tension: hauled at speed while the coils wind, the caster literally
    // pulls the noose tighter — the ribbons flare hot and the snap pays out.
    const playerSpeed = this.playerVel.length();
    let tensionGlow = 0;
    if ((cast.phase === 'wrap' || cast.phase === 'constrict') && playerSpeed > cfg.tensionSpeed) {
      cast.tensionTime += dt;
      tensionGlow = THREE.MathUtils.clamp((playerSpeed - cfg.tensionSpeed) / 42, 0, 1);
    }
    if (cast.phase === 'extend') {
      const t = THREE.MathUtils.clamp(cast.phaseAge / cast.extendDur, 0, 1);
      reveal = 1 - (1 - t) * (1 - t);
      pad = cfg.wrapPad;
      windExtra = 0;
      if (t >= 1) { cast.phase = 'wrap'; cast.phaseAge = 0; }
    } else if (cast.phase === 'wrap') {
      const t = THREE.MathUtils.clamp(cast.phaseAge / cast.wrapDur, 0, 1);
      pad = THREE.MathUtils.lerp(cfg.wrapPad, cfg.constrictPad + 0.3, t);
      windExtra = 1.1 * t;
      if (t >= 1) { cast.phase = 'constrict'; cast.phaseAge = 0; }
    } else if (cast.phase === 'constrict') {
      const t = THREE.MathUtils.clamp(cast.phaseAge / cast.constrictDur, 0, 1);
      pad = THREE.MathUtils.lerp(cfg.constrictPad + 0.3, cfg.constrictPad, t);
      windExtra = 1.1 + 0.5 * t;
      // Damage ticks: coils slice in one after another as the noose closes.
      if (!bossDead) {
        cast.lashes.forEach((lash, i) => {
          if (lash.damageDealt || lash.aborted || !lash.star.alive) return;
          if (cast.phaseAge < i * 0.07) return;
          this.dealLashCoil(cast, lash, i);
        });
      }
      if (t >= 1) { cast.phase = 'snap'; cast.phaseAge = 0; }
    } else if (cast.phase === 'snap') {
      snapFlash = Math.max(0, 1 - cast.phaseAge / 0.22);
      if (!cast.snapped) {
        cast.snapped = true;
        this.audio.playStarMagic('flagellumSnap', cast.atrum);
        if (!bossDead && cast.coilsDealt >= cfg.snapMinCoils) {
          const snapDmg = cast.atrum ? cfg.atrumSnapBonusDamage : cfg.snapBonusDamage;
          const dir = this.boss.pos.clone().sub(this.lastPlayerPos);
          if (dir.lengthSq() < 0.01) dir.set(0, 0, -1);
          const hit = this.boss.takeStarHit(
            snapDmg, dir.normalize(), cast.atrum ? 16 : 14,
            this.boss.pos.clone(),
            cast.atrum ? 'QUINTILE ATRUM FLAGELLUM · JERATAN!' : 'QUARTILE FLAGELLUM · JERATAN!',
          );
          if (hit) {
            this.vfx.spawnBurst(
              this.boss.pos.clone().add(new THREE.Vector3(0, this.boss.radius * 0.4, 0)),
              cast.atrum, 2.4, 48,
            );
            this.vfx.spawnRing(
              this.boss.pos, WORLD_UP, this.boss.radius + 7, 0.5,
              cast.atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow,
            );
            this.hooks.onHitstop(0.09);
            this.hooks.onCameraShake(1.3);
            this.hooks.onChroma(1.0);
            this.hooks.onImpactFrame('silhouette', 0.14, this.boss.pos.clone());
          }
        }
        // Tension payout: a caster who kept moving hauled the noose tighter.
        if (!bossDead && cast.tensionTime >= cfg.tensionMinTime && cast.coilsDealt >= cfg.snapMinCoils) {
          const tensionDmg = Math.round(cast.coilsDealt * cfg.tensionDamagePerCoil);
          const dir = this.boss.pos.clone().sub(this.lastPlayerPos);
          if (dir.lengthSq() < 0.01) dir.set(0, 0, -1);
          const hit = this.boss.takeStarHit(
            tensionDmg, dir.normalize(), 6,
            this.boss.pos.clone(),
            cast.atrum ? 'QUINTILE ATRUM FLAGELLUM · TARIKAN!' : 'QUARTILE FLAGELLUM · TARIKAN!',
          );
          if (hit) {
            this.vfx.spawnBurst(this.boss.pos.clone(), cast.atrum, 1.6, 30);
            this.notice('TARIKAN JERATAN — GERAKANMU MENGENCANGKAN LILITAN!', cast.atrum ? 'violet' : 'cyan', 1.3);
          }
        }
        if (!bossDead && cast.solidCoils >= cfg.pinCoils) {
          const pinTime = cfg.pinDuration
            + (cast.tensionTime >= cfg.tensionMinTime * 2 ? cfg.tensionPinBonus : 0);
          this.boss.pinByStars(pinTime);
          this.notice('星鞭 · BOSS TERKUNCI — SERANG SEKARANG!', cast.atrum ? 'violet' : 'cyan', 1.5);
          this.hooks.onSlowMo(0.3, 0.4);
          this.hooks.onHitstop(0.06);
        }
      }
      if (cast.phaseAge >= 0.22) { cast.phase = 'retract'; cast.phaseAge = 0; }
    } else {
      const t = THREE.MathUtils.clamp(cast.phaseAge / cast.retractDur, 0, 1);
      reveal = 1 - t * t;
      pad = cfg.constrictPad + 0.8 * t;
      windExtra = Math.max(0, 1.6 - 2.2 * t);
    }

    // Build live paths (coils track the boss) and hand them to the VFX.
    const views: LashView[] = [];
    for (const lash of cast.lashes) {
      if (!lash.star.alive) lash.aborted = true;
      const points = buildLashPath(
        lash.star.pos, this.boss.pos, this.boss.radius,
        lash.coilIndex, lash.totalCoils, pad, windExtra, 42,
      );
      views.push({
        points,
        atrum: lash.atrum,
        reveal: lash.aborted && cast.phase !== 'retract' ? Math.max(0, reveal - 0.35) : reveal,
        snap: Math.max(snapFlash, tensionGlow * 0.75),
      });
      // Contact sparks while wrapped tight.
      lash.sparkTimer -= dt;
      if ((cast.phase === 'wrap' || cast.phase === 'constrict') && lash.sparkTimer <= 0 && lash.star.alive) {
        lash.sparkTimer = 0.12;
        const idx = 20 + Math.floor(Math.random() * 18);
        this.vfx.spawnBurst(points[Math.min(idx, points.length - 1)], lash.atrum, 0.55, 7);
      }
    }
    this.vfx.setLashes(views, this.lastCameraPos);

    // World scrape: leading tips chew through pillars on the way in.
    cast.scrapeCd -= dt;
    if (cast.phase === 'extend' && cast.scrapeCd <= 0) {
      cast.scrapeCd = 0.16;
      for (const lash of cast.lashes) {
        if (!lash.star.alive) continue;
        const pts = views[lash.coilIndex]?.points;
        if (!pts) continue;
        const tipIdx = Math.min(pts.length - 1, Math.max(1, Math.floor((pts.length - 1) * reveal)));
        const a = pts[tipIdx - 1];
        const b = pts[tipIdx];
        const seg = b.clone().sub(a);
        const len = seg.length();
        if (len < 0.5) continue;
        const hit = this.world.raycast(a, seg.divideScalar(len), len + 0.4);
        if (!hit) continue;
        const dir = b.clone().sub(a).normalize();
        this.destruction.spawnWallScrape(hit.point, hit.normal, dir, 1.25);
        const broken = this.world.damageBreakableNear(hit.point, 6.5, cfg.worldScrapeDamage);
        for (const pp of broken) this.destruction.shatterPillar(pp.center, pp.size);
        this.vfx.spawnBurst(hit.point, lash.atrum, 0.8, 12);
        break;
      }
    }

    // End conditions.
    if (bossDead && cast.phase !== 'retract') {
      cast.phase = 'retract';
      cast.phaseAge = 0;
    } else if (cast.phase === 'retract' && cast.phaseAge >= cast.retractDur) {
      this.lashCast = null;
      this.vfx.setLashes([], this.lastCameraPos);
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
    const alive = this.stars.filter(s => s.alive && s.mode !== 'transit' && s.mode !== 'return' && (!s.atrum || payload.atrum || this.scutumDef.atrum) && !this.isScutumCorner(s));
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
    // Smart flight: never arc straight through a boss beam when avoidable.
    for (const beam of this.projectiles.beams) {
      if (!beam.active || beam.team !== 'boss' || beam.inClash) continue;
      const end = beam.origin.clone().addScaledVector(beam.dir, beam.length);
      if (segmentPointDistance(beam.origin, end, ctrl).dist < 9) {
        ctrl.y += 13;
        const side = new THREE.Vector3().crossVectors(beam.dir, WORLD_UP);
        if (side.lengthSq() > 0.01) ctrl.addScaledVector(side.normalize(), 6);
        break;
      }
    }
    best.mode = 'transit';
    best.flight = {
      from: best.pos.clone(),
      ctrl,
      to: designated,
      t: 0,
      dur: THREE.MathUtils.clamp(flightDist / cfg.flightSpeed, 0.12, 0.5),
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
  //
  // Reactive barrier: dormant while the caster is safe. When a boss strike is
  // inbound, the nearest living stars abandon their formation slots, rush to
  // the strike lane, and weave a flat panel there held by its four corner
  // stars — wherever the attack comes
  // from. Corner stars are committed while deployed (they hold the wall and
  // cannot cast); a fallen corner is taken over by the nearest reserve star.

  public setScutumDefense(id: DefenseId | null): void {
    const def = id === 'quartile_scutum' || id === 'quintile_atrum_scutum'
      ? DEFENSE_CATALOG[id]
      : null;
    if (!def) {
      this.scutumEnabled = false;
      this.undeployScutum();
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
    } else {
      this.scutumIntegrity = Math.max(0, def.integrity * ratio);
    }
  }

  public isScutumSelected(): boolean {
    return this.scutumEnabled;
  }

  public isScutumDeployed(): boolean {
    return this.scutumEnabled && this.scutumDeployed && !this.scutumBroken;
  }

  public isScutumActive(): boolean {
    if (!this.scutumEnabled || !this.scutumDeployed || this.scutumBroken) return false;
    if (this.scutumDeploy <= 0.35 || this.scutumIntegrity <= 0) return false;
    if (this.scutumCornerStars.length < 4 || !this.scutumCornerStars.every(st => st.alive)) return false;
    if (this.scutumDef.atrum && !(this.scutumAtrumNode?.alive ?? false)) return false;
    return true;
  }

  public scutumIsBroken(): boolean {
    return this.scutumEnabled && this.scutumBroken;
  }

  /** Live corner-star positions for the VFX nodes (front corners + atrum crown). */
  public scutumCornerView(): THREE.Vector3[] {
    const out: THREE.Vector3[] = [];
    for (const star of this.scutumCornerStars) {
      const t = this.cornerTargets.get(star);
      if (t) out.push(t);
    }
    if (this.scutumAtrumNode) {
      const t = this.cornerTargets.get(this.scutumAtrumNode);
      if (t) out.push(t);
    }
    return out;
  }

  /**
   * Orthonormal panel axes for a travel direction `back` (attacker -> caster):
   * right across the panel, up along it, back toward the caster. Robust even
   * for near-vertical strikes (attack from directly overhead).
   */
  private scutumAxes(back: THREE.Vector3, outRight: THREE.Vector3, outUp: THREE.Vector3): void {
    const ref = Math.abs(back.y) > 0.92 ? X_AXIS : WORLD_UP;
    outRight.crossVectors(ref, back);
    if (outRight.lengthSq() < 1e-8) outRight.set(1, 0, 0);
    outRight.normalize();
    outUp.crossVectors(back, outRight).normalize();
  }

  /**
   * Smart flat-panel placement: the panel hangs `panelStandoff` in FRONT of
   * the caster on the attacker's side (never wrapped around them), then
   * slides part-way toward the predicted strike point so the lane is covered
   * — clamped so the caster's body always stays inside the panel's span.
   */
  private panelCenter(
    playerPos: THREE.Vector3, back: THREE.Vector3, aimPoint: THREE.Vector3, speedHint = 0,
  ): THREE.Vector3 {
    const reactive = STAR_MAGIC.scutum.reactive;
    const h = this.scutumDef.halfExtents;
    const right = new THREE.Vector3();
    const up = new THREE.Vector3();
    this.scutumAxes(back, right, up);
    // Faster strikes are met a little farther out: more membrane between
    // the impact and the caster, and the panel reads as catching it early.
    const standoff = speedHint > 0
      ? THREE.MathUtils.clamp(reactive.panelStandoff + (speedHint - 110) * 0.006, 3.6, 5.4)
      : reactive.panelStandoff;
    const base = playerPos.clone().addScaledVector(back, -standoff);
    const rel = aimPoint.clone().sub(base);
    // Slide fully onto the predicted strike lane — clamped so the caster
    // always stays inside the panel span. When integrity runs low the
    // panel stops chasing the lane and locks onto the caster instead:
    // a cracked shield protects the mage first, the lane second.
    const integrityRatio = this.scutumDef.integrity > 0
      ? THREE.MathUtils.clamp(this.scutumIntegrity / this.scutumDef.integrity, 0, 1)
      : 1;
    const laneFactor = integrityRatio < 0.35 ? 0.35 : 1;
    const maxX = Math.max(0, h.x - 2.0);
    const maxY = Math.max(0, h.y - 1.6);
    const shiftX = THREE.MathUtils.clamp(rel.dot(right) * laneFactor, -maxX, maxX);
    const shiftY = THREE.MathUtils.clamp(rel.dot(up) * laneFactor, -maxY, maxY);
    return base.addScaledVector(right, shiftX).addScaledVector(up, shiftY);
  }

  /**
   * Re-anchor the deployed panel to the caster without surrendering its
   * threat-facing orientation (camera-forward is only the fallback when no
   * reactive frame exists yet). `center` is the CASTER position.
   */
  public syncScutum(center: THREE.Vector3, viewDir: THREE.Vector3): void {
    let back: THREE.Vector3;
    if (this.scutumDeployed) {
      back = this.scutumDesiredBack.clone();
      if (back.lengthSq() < 1e-8) back.copy(this.scutumBackSmooth);
    } else {
      back = viewDir.clone();
      if (back.lengthSq() < 1e-8) back.set(0, 0, 1);
      back.normalize().negate();
    }
    if (back.lengthSq() < 1e-8) back.set(0, 0, 1);
    back.normalize();
    const panel = this.panelCenter(center, back, center);
    this.scutumCenter.copy(panel);
    this.scutumDesiredCenter.copy(panel);
    this.scutumBackSmooth.copy(back);
    this.scutumDesiredBack.copy(back);
    this.scutumBack.copy(back);
    this.scutumAxes(back, this.scutumRight, this.scutumUp);
  }

  private applyScutumFrame(): void {
    this.scutumBack.copy(this.scutumBackSmooth);
    if (this.scutumBack.lengthSq() < 1e-8) this.scutumBack.set(0, 0, 1);
    this.scutumBack.normalize();
    this.scutumAxes(this.scutumBack, this.scutumRight, this.scutumUp);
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
    this.scutumDeployed = false;
    this.scutumDeploy = 0;
    this.scutumCornerStars = [];
    this.scutumAtrumNode = null;
    this.cornerTargets.clear();
    const timing = this.scutumDef.atrum ? STAR_MAGIC.scutum.quintile : STAR_MAGIC.scutum.quartile;
    this.scutumReformTimer = timing.reformDelay;
    this.audio.playStarMagic('scutumBreak', this.scutumDef.atrum);
    this.vfx.spawnBurst(at.clone().lerp(this.scutumCenter, 0.4), this.scutumDef.atrum, 2.2, 46);
    this.hooks.onCameraShake(0.85);
    this.hooks.onChroma(0.7);
    this.hooks.onNotice('SCUTUM PECAH — MENUNGGU REFORMASI BINTANG', 'cyan', 1.6);
  }

  /**
   * Inbound-strike scan: the nearest boss beam crossing near the caster wins
   * outright (near-hitscan); otherwise the most imminent predicted bolt hit.
   * The returned frame centers the box between caster and strike, with the
   * back vector pointing along the attack's travel direction.
   */
  private scanScutumThreat(
    playerPos: THREE.Vector3,
  ): { center: THREE.Vector3; back: THREE.Vector3; instant: boolean } | null {
    const reactive = STAR_MAGIC.scutum.reactive;
    // Every threat frames a FLAT panel held in front of the caster on the
    // attacker's side, slid toward the predicted strike lane (panelCenter).
    let beamHit: { center: THREE.Vector3; back: THREE.Vector3; dist: number } | null = null;
    for (const beam of this.projectiles.beams) {
      if (!beam.active || beam.team !== 'boss' || beam.inClash) continue;
      const end = beam.origin.clone().addScaledVector(beam.dir, beam.length);
      const { dist, point } = segmentPointDistance(beam.origin, end, playerPos);
      if (dist >= reactive.beamRange) continue;
      if (!beamHit || dist < beamHit.dist) {
        beamHit = { center: this.panelCenter(playerPos, beam.dir, point), back: beam.dir.clone(), dist };
      }
    }
    // Beams are near-hitscan: the membrane must already be phased in.
    if (beamHit) return { center: beamHit.center, back: beamHit.back, instant: true };

    // Bolts: solve the closest approach between the bolt and the MOVING
    // caster (relative motion), not the caster's current position. The old
    // stationary prediction almost never fired in a real duel, where the
    // caster is sprinting at 30+ m/s and the bolt's future intercept point
    // is tens of meters away from where they stand right now.
    const relVel = new THREE.Vector3();
    let boltHit: {
      center: THREE.Vector3; back: THREE.Vector3; score: number; instant: boolean;
    } | null = null;
    for (const bolt of this.projectiles.bolts) {
      if (!bolt.active || bolt.team !== 'boss' || bolt.stagedReveal || bolt.dispersed) continue;
      const velSq = bolt.vel.lengthSq();
      if (velSq < 1) continue;
      relVel.copy(bolt.vel).sub(this.playerVel);
      const relSq = relVel.lengthSq();
      if (relSq < 1e-6) continue;
      const relPos = playerPos.clone().sub(bolt.pos);
      const tRaw = relPos.dot(relVel) / relSq;
      if (tRaw < -0.05) continue; // already receding past the caster
      const tStar = THREE.MathUtils.clamp(tRaw, 0, reactive.boltLeadTime);
      const closestBolt = bolt.pos.clone().addScaledVector(bolt.vel, tStar);
      const closestPlayer = playerPos.clone().addScaledVector(this.playerVel, tStar);
      const miss = closestBolt.distanceTo(closestPlayer);
      const distNow = bolt.pos.distanceTo(playerPos);
      const closing = relPos.dot(relVel) > 0;
      const predictedHit = miss <= reactive.boltMissRadius;
      // Proximity net: homing/curved orbs only straighten out late, and their
      // opening velocity points sideways — a predicted-hit test alone misses
      // them until far too late. A closing bolt already near the caster is
      // a strike inbound, near miss or not.
      const proximity = closing && distNow <= reactive.proximityRange
        && miss <= reactive.proximityMissRadius;
      if (!predictedHit && !proximity) continue;
      const score = tStar + miss * 0.01;
      if (!boltHit || score < boltHit.score) {
        boltHit = {
          center: this.panelCenter(playerPos, bolt.vel.clone().normalize(), closestBolt, bolt.vel.length()),
          back: bolt.vel.clone().normalize(),
          score,
          instant: tStar < 0.4,
        };
      }
    }
    if (boltHit) return { center: boltHit.center, back: boltHit.back, instant: boltHit.instant };

    // Telegraph pre-deploy: while the Archmage winds up a heavy orb or beam,
    // the stars already weave the flat panel on the boss side — the barrier is
    // visibly forming a beat before the strike launches, not after it.
    if (this.boss.isTelegraphingBigAttack && !this.boss.isDefeated()) {
      const back = playerPos.clone().sub(this.boss.pos);
      if (back.lengthSq() > 0.01) {
        back.normalize();
        return {
          center: this.panelCenter(playerPos, back, playerPos),
          back,
          instant: false,
        };
      }
    }
    return null;
  }

  private tryDeployScutum(threat: {
    center: THREE.Vector3; back: THREE.Vector3; instant?: boolean;
  }): boolean {
    const reactive = STAR_MAGIC.scutum.reactive;
    // Any star not mid-flight can drop everything and hold a corner —
    // returning or anchored stars included, not just settled slot stars.
    const candidates = this.azureAliveStars()
      .filter(st => st.mode !== 'transit' && !this.isScutumCorner(st))
      .sort((a, b) => a.pos.distanceToSquared(threat.center) - b.pos.distanceToSquared(threat.center));
    if (candidates.length < reactive.minStars) {
      this.notice('BINTANG TIDAK CUKUP — SCUTUM TAK BISA TERBENTUK', 'cyan', 1.2);
      return false;
    }
    let atrumNode: StarAnchor | null = null;
    if (this.scutumDef.atrum) {
      const black = this.atrumStar();
      if (!black?.alive) {
        this.notice('BINTANG HITAM HANCUR — QUINTILE SCUTUM TAK BISA TERBENTUK', 'violet', 1.2);
        return false;
      }
      atrumNode = black;
    }
    this.scutumCornerStars = candidates.slice(0, reactive.minStars);
    this.scutumAtrumNode = atrumNode;
    this.scutumDeployed = true;
    // Instant threats (beams, point-blank bolts) phase the membrane in
    // already past the active threshold; the weave still visibly grows.
    this.scutumDeploy = threat.instant ? 0.55 : 0.15;
    this.scutumThreatTimer = 0;
    this.scutumCenter.copy(threat.center);
    this.scutumDesiredCenter.copy(threat.center);
    this.scutumDesiredBack.copy(threat.back);
    this.scutumBackSmooth.copy(threat.back);
    this.applyScutumFrame();
    this.matchCornerStars();
    this.computeCornerTargets();
    this.audio.playStarMagic('scutumForm', this.scutumDef.atrum);
    this.vfx.spawnBurst(threat.center, this.scutumDef.atrum, 1.6, 36);
    this.vfx.spawnRing(
      threat.center, WORLD_UP, 9, 0.5,
      this.scutumDef.atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow,
    );
    this.notice(
      this.scutumDef.atrum ? '五天・星盾 · PERISAI BINTANG HITAM TERBENTUK!' : '四天・星盾 · PERISAI BINTANG TERBENTUK!',
      this.scutumDef.atrum ? 'violet' : 'cyan', 1.2,
    );
    return true;
  }

  private undeployScutum(): void {
    if (!this.scutumDeployed && this.scutumCornerStars.length === 0) return;
    this.scutumDeployed = false;
    this.scutumDeploy = 0;
    this.scutumCornerStars = [];
    this.scutumAtrumNode = null;
    this.cornerTargets.clear();
  }

  /**
   * Deal each corner star to its nearest panel corner (greedy matching), so
   * the four stars converge without crossing each other mid-flight.
   */
  private matchCornerStars(): void {
    const h = this.scutumDef.halfExtents;
    const combos: Array<[number, number]> = [[-1, 1], [1, 1], [1, -1], [-1, -1]];
    const targets = combos.map(([sx, sy]) => this.scutumCenter.clone()
      .addScaledVector(this.scutumRight, sx * h.x)
      .addScaledVector(this.scutumUp, sy * h.y)
      .addScaledVector(this.scutumBack, -h.z * 0.8));
    const pool = [...this.scutumCornerStars];
    const ordered: StarAnchor[] = [];
    for (const t of targets) {
      let bestI = 0;
      let bestD = Infinity;
      pool.forEach((st, i) => {
        const d = st.pos.distanceToSquared(t);
        if (d < bestD) { bestD = d; bestI = i; }
      });
      if (pool.length) ordered.push(pool.splice(bestI, 1)[0]);
    }
    if (ordered.length === this.scutumCornerStars.length) this.scutumCornerStars = ordered;
  }

  private computeCornerTargets(): void {
    const h = this.scutumDef.halfExtents;
    const combos: Array<[number, number]> = [[-1, 1], [1, 1], [1, -1], [-1, -1]];
    this.scutumCornerStars.forEach((star, i) => {
      const combo = combos[Math.min(i, combos.length - 1)];
      const target = this.scutumCenter.clone()
        .addScaledVector(this.scutumRight, combo[0] * h.x)
        .addScaledVector(this.scutumUp, combo[1] * h.y)
        .addScaledVector(this.scutumBack, -h.z * 0.8);
      this.cornerTargets.set(star, target);
    });
    if (this.scutumAtrumNode) {
      const target = this.scutumCenter.clone()
        .addScaledVector(this.scutumUp, h.y)
        .addScaledVector(this.scutumBack, -h.z * 0.8);
      this.cornerTargets.set(this.scutumAtrumNode, target);
    }
  }

  /** A fallen corner is taken over by the nearest reserve star, at a cost. */
  private replaceScutumCorner(dead: StarAnchor): void {
    if (this.scutumAtrumNode === dead) {
      this.notice('BINTANG HITAM PENJAGA PERISAI HANCUR — SCUTUM PECAH!', 'violet', 1.5);
      this.breakScutum(dead.pos);
      return;
    }
    const idx = this.scutumCornerStars.indexOf(dead);
    if (idx < 0) return;
    const target = this.cornerTargets.get(dead) ?? dead.pos.clone();
    const replacement = this.azureAliveStars()
      .filter(st => st.mode !== 'transit' && st !== dead && !this.isScutumCorner(st))
      .sort((a, b) => a.pos.distanceToSquared(target) - b.pos.distanceToSquared(target))[0];
    if (!replacement) {
      this.breakScutum(target);
      return;
    }
    this.scutumCornerStars[idx] = replacement;
    this.cornerTargets.delete(dead);
    this.cornerTargets.set(replacement, target);
    this.scutumIntegrity *= STAR_MAGIC.scutum.reactive.cornerReplaceFactor;
    if (this.scutumIntegrity <= 0) {
      this.breakScutum(target);
      return;
    }
    this.vfx.spawnBurst(target, this.scutumDef.atrum, 1.2, 24);
    this.notice('BINTANG LAIN MENGAMBIL SISI PERISAI!', this.scutumDef.atrum ? 'violet' : 'cyan', 1.3);
  }

  private stepScutum(dt: number, playerPos: THREE.Vector3, visible: boolean): void {
    this.scutumSinceHit += dt;
    this.scutumPulse = Math.max(0, this.scutumPulse - dt * 2.6);
    this.scutumAudioCd = Math.max(0, this.scutumAudioCd - dt);
    if (!this.scutumEnabled) {
      this.undeployScutum();
      return;
    }
    const timing = this.scutumDef.atrum ? STAR_MAGIC.scutum.quintile : STAR_MAGIC.scutum.quartile;
    const reactive = STAR_MAGIC.scutum.reactive;
    if (this.scutumBroken) {
      this.scutumReformTimer -= dt;
      // Reform only once the reform beat elapsed AND the corner stars live.
      const starsReady = this.azureAliveStars().length >= reactive.minStars
        && (!this.scutumDef.atrum || (this.atrumStar()?.alive ?? false));
      if (this.scutumReformTimer <= 0 && starsReady) {
        this.scutumBroken = false;
        this.scutumIntegrity = this.scutumDef.integrity * timing.reformRatio;
        this.vfx.spawnBurst(playerPos, this.scutumDef.atrum, 1.3, 26);
        this.notice('SCUTUM REFORMASI — SIAGA LAGI', this.scutumDef.atrum ? 'violet' : 'cyan', 1.2);
      }
      return;
    }
    if (this.scutumSinceHit > timing.regenDelay) {
      this.scutumIntegrity = Math.min(
        this.scutumDef.integrity,
        this.scutumIntegrity + timing.regenRate * dt,
      );
    }
    const threat = visible ? this.scanScutumThreat(playerPos) : null;
    if (!this.scutumDeployed) {
      if (threat) this.tryDeployScutum(threat);
      return;
    }
    this.scutumDeploy = Math.min(1, this.scutumDeploy + dt / reactive.deployTime);
    if (threat) {
      this.scutumThreatTimer = 0;
      this.scutumDesiredCenter.copy(threat.center);
      this.scutumDesiredBack.copy(threat.back);
    } else {
      this.scutumThreatTimer += dt;
      // Between volleys the panel stays held in front of the caster,
      // ready for the next strike instead of stranded at the old intercept.
      this.scutumDesiredCenter.copy(
        this.panelCenter(playerPos, this.scutumDesiredBack, playerPos),
      );
    }
    // The panel slides and turns to stay between the caster and the strike.
    const followK = 1 - Math.exp(-9 * dt);
    this.scutumCenter.lerp(this.scutumDesiredCenter, followK);
    this.scutumBackSmooth.lerp(this.scutumDesiredBack, followK);
    if (this.scutumBackSmooth.lengthSq() > 1e-8) this.scutumBackSmooth.normalize();
    this.applyScutumFrame();
    this.computeCornerTargets();
    if (this.scutumThreatTimer >= reactive.undeployDelay) {
      this.vfx.spawnBurst(this.scutumCenter, this.scutumDef.atrum, 0.9, 18);
      this.undeployScutum();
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
  private bossHpFraction(): number {
    const hp = this.boss.hp;
    const max = this.boss.maxHp;
    return Number.isFinite(hp) && Number.isFinite(max) && max > 0 ? hp / max : 1;
  }

  private updateStarDodges(dt: number): void {
    const radius = STAR_MAGIC.stars.collisionRadius;
    for (const star of this.stars) {
      if (!star.alive || star.mode !== 'slot' || this.isScutumCorner(star)) {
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
      // Boss dash-line: a charging boss is a wall — step off its path early.
      if (this.bossVel.lengthSq() > 22 * 22 && !this.boss.isDefeated()) {
        const future = this.boss.pos.clone().addScaledVector(this.bossVel, 0.45);
        const toStar = star.pos.clone().sub(future);
        if (toStar.length() < this.boss.radius + 4.5) {
          const side = new THREE.Vector3().crossVectors(this.bossVel, toStar);
          const perp = side.lengthSq() > 0.01 ? side.normalize() : new THREE.Vector3(0, 1, 0);
          const push = perp.multiplyScalar(6);
          dodge.add(push);
          star.pos.addScaledVector(push, 0.5);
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
    _aimPoint: THREE.Vector3,
    right: THREE.Vector3,
    up2: THREE.Vector3,
    aimDir: THREE.Vector3,
    showFive: boolean,
  ): THREE.Vector3[] {
    const cfg = STAR_MAGIC.stars;
    const out: THREE.Vector3[] = this.stars.map(s => s.pos.clone());
    const present = this.stars.filter(s => s.alive && (s.mode === 'slot' || s.mode === 'return') && !this.isScutumCorner(s));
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
          .addScaledVector(velDir, -(7 + rank * (present.length > 6 ? 3.4 : 4.2)))
          .addScaledVector(right, side * (2.8 + Math.sin(this.elapsed * 1.3 + star.phase) * 0.9))
          .addScaledVector(up2, 1.2 + (rank % 3) * 0.9 + Math.sin(this.elapsed * 1.7 + star.phase * 1.4) * 0.7)
          .addScaledVector(aimDir, Math.sin(this.elapsed * 1.1 + star.phase * 2.2) * 1.8));
      });
    } else if (this.formationMode === 'battery') {
      let batDir = aimDir;
      if (!this.boss.isDefeated()) {
        const distB = playerPos.distanceTo(this.boss.pos);
        const predicted = this.boss.pos.clone()
          .addScaledVector(this.bossVel, THREE.MathUtils.clamp(distB / 260, 0, 0.85));
        const toPred = predicted.sub(playerPos);
        if (toPred.lengthSq() > 0.01) {
          toPred.normalize();
          if (toPred.angleTo(aimDir) < 0.6) batDir = toPred;
        }
      }
      const center = playerPos.clone().addScaledVector(batDir, 11).addScaledVector(up2, 5.5);
      const n = azurePresent.length;
      azurePresent.forEach((star, j) => {
        // Gently arched battery with per-star depth — a bow drawn toward the
        // prey, never a ruler-straight row.
        const nx = n > 1 ? (j - (n - 1) / 2) / ((n - 1) / 2) : 0;
        const depth = Math.sin(this.elapsed * 0.9 + star.phase * 2.1) * (1.6 + Math.abs(nx) * 2.2);
        assign.set(star, center.clone()
          .addScaledVector(right, (j - (n - 1) / 2) * THREE.MathUtils.clamp(40 / Math.max(1, n), 3, 6))
          .addScaledVector(up2, nx * nx * 2.6 + (j % 2) * 1.7 - 0.8)
          .addScaledVector(batDir, depth));
      });
      if (atrumPresent) {
        assign.set(atrumPresent, center.clone()
          .addScaledVector(right, 1.8)
          .addScaledVector(up2, 3.8)
          .addScaledVector(batDir, Math.sin(this.elapsed * 0.9 + atrumPresent.phase) * 2));
      }
    } else {
      // Living shell: the constellation orbits the CASTER on all sides
      // (Fibonacci-sphere homes) — above, below, behind, beside — never a
      // disc clustered in front. A slow global yaw plus per-star lissajous
      // wobble and radius breathing keep the host visibly alive, in third
      // AND first person (stars drift through the periphery as you look
      // around). Duel tightens the shell toward the prey; scatter flares it.
      const duel = this.formationMode === 'duel';
      const scatter = this.formationMode === 'scatter';
      const shellR = cfg.shellRadius * (duel ? 0.62 : scatter ? 1.55 : 1);
      const center = playerPos.clone()
        .addScaledVector(aimDir, duel ? 5 : scatter ? 2 : 2.6)
        .add(new THREE.Vector3(0, duel ? 1.2 : 2.1, 0));
      const total = azurePresent.length + (atrumPresent ? 1 : 0);
      const dirs = constellationShellDirs(Math.max(1, total));
      const yaw = this.elapsed * 0.05;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const shellPoint = (star: StarAnchor, j: number, radiusMul: number): THREE.Vector3 => {
        const seed = dirs[Math.min(j, dirs.length - 1)];
        const dir = new THREE.Vector3(
          seed.x * cosY - seed.z * sinY,
          seed.y,
          seed.x * sinY + seed.z * cosY,
        );
        // Per-star radius identity (deterministic hash of its phase).
        const hHash = Math.sin(star.phase * 127.1) * 43758.5453;
        const rFrac = hHash - Math.floor(hHash);
        const radius = shellR * radiusMul * (0.78 + 0.44 * rFrac)
          * (1 + Math.sin(this.elapsed * 0.5 + star.phase * 1.3) * 0.06);
        // Tangents for the lissajous wobble around the home point.
        let t1 = new THREE.Vector3().crossVectors(dir, WORLD_UP);
        if (t1.lengthSq() < 0.01) t1.set(1, 0, 0); else t1.normalize();
        const t2 = new THREE.Vector3().crossVectors(dir, t1).normalize();
        const wobble = 1.15 * (scatter ? 1.7 : 1);
        const p = center.clone()
          .addScaledVector(dir, radius)
          .addScaledVector(t1, Math.sin(this.elapsed * 0.62 + star.phase) * wobble)
          .addScaledVector(t2, Math.cos(this.elapsed * 0.53 + star.phase * 1.31) * wobble);
        p.y += Math.sin(this.elapsed * 0.85 + star.phase * 1.7) * 0.75;
        if (p.y < 2.3) p.y = 2.3;
        return p;
      };
      azurePresent.forEach((star, j) => {
        assign.set(star, shellPoint(star, j, 1));
      });
      if (atrumPresent) {
        assign.set(atrumPresent, shellPoint(atrumPresent, azurePresent.length, 1.18));
      }
    }

    const lashStars = this.lashCast && this.lashCast.phase !== 'retract'
      ? new Set(this.lashCast.lashes.filter(l => !l.aborted).map(l => l.star))
      : null;
    const flagPred = this.flagellumPreview && !this.boss.isDefeated()
      ? this.boss.pos.clone().addScaledVector(this.bossVel, 0.45)
      : null;
    present.forEach(star => {
      const p = assign.get(star);
      if (!p) return;
      const dodge = this.dodgeOffsets.get(star);
      if (dodge) p.add(dodge);
      // Never slot inside the boss body — stars keep their own skin clear.
      if (!this.boss.isDefeated()) {
        const minD = this.boss.radius + 3.5;
        const away = p.clone().sub(this.boss.pos);
        const d = away.length();
        if (d < minD) {
          if (d < 0.01) away.copy(right); else away.divideScalar(d);
          p.copy(this.boss.pos).addScaledVector(away, minD);
        }
      }
      // Flagellum charge: the constellation leans hungrily toward the prey.
      if (flagPred) p.lerp(flagPred, 0.35 * this.flagellumPreview!.ratio);
      // Whipping stars strain toward the boss, tethered by their own lash.
      if (lashStars?.has(star) && !this.boss.isDefeated()) {
        const tetherDir = star.pos.clone().sub(this.boss.pos);
        if (tetherDir.lengthSq() > 0.01) {
          tetherDir.normalize();
          const tether = this.boss.pos.clone().addScaledVector(tetherDir, this.boss.radius + 7.5);
          p.lerp(tether, 0.55);
        }
      }
      out[this.stars.indexOf(star)] = p;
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
    this.elapsed += dt;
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
    if (this.vengeanceTimer > 0) this.vengeanceTimer = Math.max(0, this.vengeanceTimer - dt);
    if (this.conjChainTimer > 0) {
      this.conjChainTimer -= dt;
      if (this.conjChainTimer <= 0) this.conjChainCount = 0;
    }
    this.stepScutum(dt, playerPos, visible);

    // Basis toward the aim for the free constellation.
    const aimDir = aimPoint.clone().sub(playerPos);
    if (aimDir.lengthSq() < 0.01) aimDir.copy(playerForward);
    aimDir.normalize();
    const right = new THREE.Vector3().crossVectors(aimDir, WORLD_UP);
    if (right.lengthSq() < 1e-6) right.set(1, 0, 0);
    right.normalize();
    const up2 = new THREE.Vector3().crossVectors(right, aimDir).normalize();

    // --- Smart formation brain: threat scan, mode pick (hysteresis), dodges ---
    this.threatNearPlayer = this.detectThreatNearPlayer(playerPos);
    let desiredFormation: StarFormationMode = 'constellation';
    if (this.hastaPreview && !this.scutumDeployed) desiredFormation = 'battery';
    else if (this.threatNearPlayer || this.playerVel.length() > 48) desiredFormation = 'scatter';
    else if (this.vengeanceTimer > 0) desiredFormation = 'duel';
    else if (this.bossHpFraction() < 0.3 && !this.boss.isDefeated()) desiredFormation = 'duel';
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
    this.syphonActive = visible && !this.scutumDeployed && this.formationMode === 'constellation'
      && this.playerVel.length() < 3 && !this.threatNearPlayer;
    if (this.syphonActive) {
      // Deeper constellation, richer trickle — still a trickle, never a refill.
      const syphonRate = Math.min(2.5, 0.25 * this.azureAliveStars().length);
      this.syphonAcc += dt * syphonRate;
      while (this.syphonAcc >= 1) {
        this.syphonAcc -= 1;
        this.hooks.onStarIdleMana(1);
      }
    } else {
      this.syphonAcc = 0;
    }

    // Desired constellation slots.
    const showFive = atrumActive || (this.scutumEnabled && this.scutumDef.atrum);
    const slotCount = showFive ? STAR_MAGIC.stars.totalCount : STAR_MAGIC.stars.azureCount;
    // Formation always governs free stars; deployed barrier corners override below.
    const slots = this.computeSmartSlots(playerPos, aimPoint, right, up2, aimDir, showFive);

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
        const cornerTarget = this.scutumDeployed ? this.cornerTargets.get(star) : undefined;
        if (cornerTarget && star.mode !== 'transit') {
          star.pos.lerp(cornerTarget, 1 - Math.exp(-14 * dt));
        } else if (star.mode === 'transit' && star.flight) {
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
      const charge = Math.max(hastaCharge, conjCharge, travelCharge, this.syphonActive ? 0.35 : 0, this.vengeanceTimer > 0 ? 0.3 : 0, this.flagellumPreview ? 0.75 : 0, this.isScutumCorner(star) ? 0.85 : 0);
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

    // Flagellum charge: threads from every ready star to the wrap target.
    if (visible && this.flagellumPreview) {
      const positions = this.aliveStarPositions(this.flagellumPreview.atrum && showFive);
      const target = !this.boss.isDefeated()
        ? this.boss.pos.clone().addScaledVector(this.bossVel, 0.45)
        : this.flagellumPreview.aim;
      this.vfx.setLashPreview(positions, target, playerPos, this.flagellumPreview.ratio, this.flagellumPreview.atrum);
    } else {
      this.vfx.setLashPreview([], null, null, 0, false);
    }

    // Scutum barrier view — only while reactively deployed at the intercept.
    if (this.scutumEnabled && this.scutumDeployed) {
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
        deploy: this.scutumDeploy,
        corners: this.scutumCornerView(),
      });
    } else {
      this.vfx.setScutum(null);
    }

    this.stepFlagellum(dt);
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
      flagellumCooldownRatio: this.flagellumCdMax > 0 ? this.flagellumCd / this.flagellumCdMax : 0,
      flagellumChargeRatio: this.flagellumChargeRatio,
      flagellumCharging: this.flagellumPreview !== null,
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


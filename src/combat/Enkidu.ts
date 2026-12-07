import * as THREE from 'three';
import { ENKIDU, type EnkiduExitReason, type EnkiduRank, type EnkiduRejection, type EnkiduStatus } from '../spells/EnkiduConfig.ts';
import { enkiduAirborne, enkiduLaneCanLatch, hasEnkiduCrossfire, planEnkiduFormation, traceEnkiduLane } from './EnkiduFormation.ts';
import type { EnkiduBody, EnkiduFormation, EnkiduWorld } from './EnkiduFormation.ts';
import { targetInSight } from './TargetSight.ts';

export interface EnkiduTarget extends EnkiduBody {
  isDefeated(): boolean;
  isEnkiduBound(): boolean;
  canEnkiduBind(): boolean;
  tryEnkiduBind(): boolean;
  releaseEnkidu(): void;
}

export type EnkiduCue = 'open' | 'lash' | 'lock' | EnkiduExitReason;
type CueHandler = (cue: EnkiduCue, position: THREE.Vector3, rank: EnkiduRank, cast: Readonly<EnkiduCast>) => void;

export interface EnkiduExit {
  reason: EnkiduExitReason;
  /** Freeze the shape already on screen, even if canceling halfway through the lash. */
  fromAge: number;
  impact?: { point: THREE.Vector3; direction: THREE.Vector3 };
}
export interface EnkiduCast extends EnkiduFormation {
  stage: 'opening' | 'bound' | 'release';
  age: number;
  /** Age in the current stage after the opening, in sim seconds. */
  elapsed: number;
  rank: EnkiduRank;
  held: boolean;
  exit: EnkiduExit | null;
  aim: THREE.Vector3;
}

export class Enkidu {
  private landedBeforeContact = false;
  private cast: EnkiduCast | null = null;
  private cooldown = 0;
  private rejectTimer = 0;
  private rejection: EnkiduRejection | null = null;

  private readonly world: EnkiduWorld;
  private readonly target: EnkiduTarget;
  private readonly cue: CueHandler;

  constructor(world: EnkiduWorld, target: EnkiduTarget, cue: CueHandler) {
    this.world = world;
    this.target = target;
    this.cue = cue;
  }

  public get frame(): Readonly<EnkiduCast> | null { return this.cast; }

  public get active(): boolean { return this.cast !== null && this.cast.stage !== 'release'; }
  public get status(): EnkiduStatus | null {
    const s = this.cast;
    return !s ? null : s.stage === 'release' ? s.exit?.reason ?? null : s.stage;
  }
  public get cooldownRatio(): number { return this.cooldown / ENKIDU.cooldownSeconds; }
  public get hint(): EnkiduRejection | null { return this.rejectTimer > 0 ? this.rejection : null; }

  private reject(reason: EnkiduRejection): false {
    this.rejection = reason;
    this.rejectTimer = .95;
    return false;
  }

  public tryCast(caster: THREE.Vector3, camera: THREE.PerspectiveCamera): boolean {
    const { target, world } = this;
    if (this.cooldown > 0) return false;
    if (this.cast || !target.canEnkiduBind()) return this.reject('busy');
    if (caster.distanceToSquared(target.pos) > ENKIDU.range ** 2) return this.reject('range');
    if (!enkiduAirborne(world, target)) return this.reject('grounded');
    if (!targetInSight(camera, target.pos, target.radius, world)) return this.reject('sight');
    const formation = planEnkiduFormation(world, caster, target);
    if (!formation) return this.reject('formation');
    this.landedBeforeContact = false;
    this.rejectTimer = 0;
    this.cast = { ...formation, stage: 'opening', age: 0, elapsed: 0, held: false, exit: null, rank: target.phase, aim: formation.focus.clone() };
    this.cue('open', formation.focus, target.phase, this.cast);
    return true;
  }

  private trace(cast: EnkiduCast, slack: number): void {
    for (const lane of cast.lanes) traceEnkiduLane(this.world, lane, cast.aim, this.target.radius, cast.rank, slack, cast.age);
  }

  /** Turning it off never needs mana, clear sight, or permission to attack. */
  public deactivate(): boolean {
    if (!this.cast || this.cast.stage === 'release') return false;
    this.release(this.cast, 'retract');
    return true;
  }

  /** A confirmed combat response, not the player's Impact Frames VFX option. */
  public breakOnImpact(point: THREE.Vector3, direction: THREE.Vector3): boolean {
    if (this.cast?.stage !== 'bound') return false;
    const normal = direction.clone().normalize();
    if (normal.lengthSq() < 1e-6) normal.set(0, 1, 0);
    this.release(this.cast, 'shatter', { point: point.clone(), direction: normal });
    return true;
  }

  public update(dt: number, cooldownRate = 1): void {
    if (dt <= 0) return;
    this.cooldown = Math.max(0, this.cooldown - dt * cooldownRate);
    this.rejectTimer = Math.max(0, this.rejectTimer - dt);
    const s = this.cast;
    if (!s) return;
    if (this.target.isDefeated()) this.deactivate();
    const prevAge = s.age;
    s.age += dt;
    s.elapsed += dt;
    if (s.stage === 'opening') {
      this.landedBeforeContact ||= !enkiduAirborne(this.world, this.target);
      const canReach = !this.landedBeforeContact && this.target.pos.distanceToSquared(s.focus) <= ENKIDU.captureRadius ** 2;
      // Small correction inside the fixed lattice; no steering toward an escape.
      if (s.age >= ENKIDU.contactAt && canReach) s.aim.copy(this.target.pos);
      else s.aim.lerp(canReach ? this.target.pos : s.focus, 1 - Math.exp(-35 * dt));
      s.rank = this.target.phase;
      const flight = THREE.MathUtils.smoothstep(s.age, ENKIDU.windup, ENKIDU.contactAt);
      if (s.age >= ENKIDU.revealAt) this.trace(s, 1 - flight);
      if (prevAge < ENKIDU.windup && s.age >= ENKIDU.windup) this.cue('lash', s.aim, s.rank, s);
      if (s.age < ENKIDU.contactAt) return;
      const closed = s.lanes.filter(lane => enkiduLaneCanLatch(lane, s.aim, this.target.radius));
      if (canReach && hasEnkiduCrossfire(closed, s.aim) && this.target.tryEnkiduBind()) {
        for (const lane of closed) lane.caught = true;
        s.stage = 'bound';
        s.held = true;
        s.elapsed = 0;
        this.cue('lock', s.aim, s.rank, s);
      } else {
        this.release(s, 'miss');
      }
    } else if (s.stage === 'bound') {
      // No time limit. Combat can sever the bind synchronously at contact.
      if (!this.target.isEnkiduBound()) this.deactivate();
    } else if (s.exit && s.elapsed >= ENKIDU.releaseSeconds[s.exit.reason]) {
      this.cast = null;
    }
  }

  private release(cast: EnkiduCast, reason: EnkiduExitReason, impact?: EnkiduExit['impact']): void {
    if (cast.held) this.target.releaseEnkidu();
    cast.stage = 'release';
    cast.elapsed = 0;
    cast.exit = { reason, fromAge: cast.age, impact };
    this.cooldown = ENKIDU.cooldownSeconds;
    this.rejectTimer = 0;
    this.cue(reason, impact?.point ?? cast.aim, cast.rank, cast);
  }

  public reset(): void {
    this.target.releaseEnkidu();
    this.cast = null;
    this.cooldown = this.rejectTimer = 0;
    this.rejection = null;
    this.landedBeforeContact = false;
  }
}

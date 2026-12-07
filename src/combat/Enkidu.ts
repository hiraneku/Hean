import * as THREE from 'three';
import { ENKIDU, type EnkiduRank, type EnkiduRejection } from '../spells/EnkiduConfig.ts';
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

export type EnkiduCue = 'open' | 'lash' | 'lock' | 'miss' | 'release';
type CueHandler = (cue: EnkiduCue, position: THREE.Vector3, rank: EnkiduRank) => void;
export interface EnkiduCast extends EnkiduFormation {
  stage: 'opening' | 'bound' | 'release';
  age: number;
  /** Age in the current stage after the opening, in sim seconds. */
  elapsed: number;
  rank: EnkiduRank;
  held: boolean;
  aim: THREE.Vector3;
}

export class Enkidu {
  private landedBeforeContact = false;
  private cast: EnkiduCast | null = null;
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
  public get hint(): EnkiduRejection | null { return this.rejectTimer > 0 ? this.rejection : null; }

  private reject(reason: EnkiduRejection): false {
    this.rejection = reason;
    this.rejectTimer = .95;
    return false;
  }

  public tryCast(caster: THREE.Vector3, camera: THREE.PerspectiveCamera): boolean {
    const { target, world } = this;
    if (this.cast || !target.canEnkiduBind()) return this.reject('busy');
    if (caster.distanceToSquared(target.pos) > ENKIDU.range ** 2) return this.reject('range');
    if (!enkiduAirborne(world, target)) return this.reject('grounded');
    if (!targetInSight(camera, target.pos, target.radius, world)) return this.reject('sight');
    const formation = planEnkiduFormation(world, caster, target);
    if (!formation) return this.reject('formation');
    this.landedBeforeContact = false;
    this.rejectTimer = 0;
    this.cast = { ...formation, stage: 'opening', age: 0, elapsed: 0, held: false, rank: target.phase, aim: formation.focus.clone() };
    this.cue('open', formation.focus, target.phase);
    return true;
  }

  private trace(cast: EnkiduCast, slack: number): void {
    for (const lane of cast.lanes) traceEnkiduLane(this.world, lane, cast.aim, this.target.radius, cast.rank, slack, cast.age);
  }

  public update(dt: number): void {
    if (dt <= 0) return;
    this.rejectTimer = Math.max(0, this.rejectTimer - dt);
    const s = this.cast;
    if (!s) return;
    if (this.target.isDefeated()) { this.reset(); return; }
    const prevAge = s.age;
    s.age += dt;
    s.elapsed += dt;
    if (s.stage === 'opening') {
      this.landedBeforeContact ||= !enkiduAirborne(this.world, this.target);
      const canReach = !this.landedBeforeContact && this.target.pos.distanceToSquared(s.focus) <= ENKIDU.captureRadius ** 2;
      // Small correction inside the fixed pent-up area; no steering toward an escape.
      if (s.age >= ENKIDU.contactAt && canReach) s.aim.copy(this.target.pos);
      else s.aim.lerp(canReach ? this.target.pos : s.focus, 1 - Math.exp(-35 * dt));
      s.rank = this.target.phase;
      const flight = THREE.MathUtils.smoothstep(s.age, ENKIDU.windup, ENKIDU.contactAt);
      if (s.age >= ENKIDU.revealAt) this.trace(s, 1 - flight);
      if (prevAge < ENKIDU.windup && s.age >= ENKIDU.windup) this.cue('lash', s.aim, s.rank);
      if (s.age < ENKIDU.contactAt) return;
      const closed = s.lanes.filter(lane => enkiduLaneCanLatch(lane, s.aim, this.target.radius));
      if (canReach && hasEnkiduCrossfire(closed, s.aim) && this.target.tryEnkiduBind()) {
        for (const lane of closed) lane.caught = true;
        s.stage = 'bound';
        s.held = true;
        s.elapsed = 0;
        this.cue('lock', s.aim, s.rank);
      } else {
        this.release(s, 'miss');
      }
    } else if (s.stage === 'bound') {
      if (!this.target.isEnkiduBound() || s.elapsed + 1e-7 >= ENKIDU.holdSeconds[s.rank]) this.release(s, 'release');
    } else if (s.elapsed >= ENKIDU.releaseSeconds) {
      this.cast = null;
    }
  }

  private release(cast: EnkiduCast, cue: 'release' | 'miss'): void {
    if (cast.held) this.target.releaseEnkidu();
    cast.stage = 'release';
    cast.elapsed = 0;
    this.cue(cue, cast.aim, cast.rank);
  }

  public reset(): void {
    this.target.releaseEnkidu();
    this.cast = null;
    this.rejectTimer = 0;
    this.rejection = null;
    this.landedBeforeContact = false;
  }
}

import { Quaternion, type Vector3 } from 'three';
import { EA, EA_BEATS, EA_TIMES, eaBeamPower, type EaPhase, type EaStatus } from '../spells/EaConfig.ts';
import { eaSphereContact, type EaPath, type EaStop, type EaVolume } from './EaSweep.ts';

const EPS = 1e-7;
const IDENTITY = new Quaternion();
export type EaFrame =
  | { phase: Exclude<EaPhase, 'focus' | 'beam' | 'dissolve'>; age: number }
  | EaFocusFrame
  | { phase: 'dissolve'; age: number; direction: Vector3 }
  | EaBeamFrame;
interface EaFocusFrame {
  phase: 'focus';
  age: number;
  direction: Vector3;
  bossLocked: boolean;
}
export interface EaBeamFrame {
  phase: 'beam';
  age: number;
  direction: Vector3;
  bossLocked: boolean;
  volume: EaVolume;
  nextBossPulse: number;
  terminal: { stop: EaStop; since: number; nextPulse: number } | null;
}

/** Pulse at the first occupied instant after the last damage interval. A fast
 * target that crossed the beam before that instant does not take ghost damage,
 * and re-entry does not restart the heavy impact or bypass the cadence. */
export function eaBossPulse(beam: EaBeamFrame, dt: number, from: Vector3, to: Vector3, radius: number):
  { time: number; first: boolean } | null {
  if (dt <= 0 || beam.nextBossPulse > beam.age + EPS) return null;
  const { volume } = beam;
  const earliest = volume.endTime - Math.max(0, beam.age - beam.nextBossPulse) / dt;
  const time = eaSphereContact(volume, from, to, radius, volume.endTime, earliest);
  if (time === null) return null;
  const first = beam.nextBossPulse === 0;
  const age = beam.age - (volume.endTime - time) * dt;
  beam.nextBossPulse = age + EA.pulseInterval;
  return { time, first };
}

export interface EaBearing { direction: Vector3; bossLocked: boolean }
interface EaHooks {
  aim: (phase: 'focus' | 'beam', age: number, tracking: boolean, allowLock: boolean) => EaBearing;
  barrel: (direction: Vector3, age: number) => EaPath;
  stopAtSurface?: (path: EaPath, reach: number, radiusScale: number) => EaPath;
  beat?: (phase: EaPhase) => void;
}

/** There is only one Ea across both loadouts. A live beam tracks the latest
 * aim, or a latched target; an unlit ritual can still be interrupted. */
export class Ea {
  private remaining = 0;
  private beatIndex = 0;
  private allowLock = true;
  private readonly turn = new Quaternion();
  public frame: EaFrame | null = null;

  public status(hasMana: boolean): EaStatus {
    const frame = this.frame;
    return { phase: frame?.phase ?? null, bossLocked: frame?.phase === 'beam' && frame.bossLocked,
      cooldown: this.remaining / EA.cooldown, hasMana };
  }

  public tryBegin(allowed: boolean, hasMana: boolean): boolean {
    if (!allowed || !hasMana || this.frame || this.remaining > EPS) return false;
    this.frame = { phase: 'summon', age: 0 };
    this.beatIndex = 0;
    this.allowLock = true;
    return true;
  }

  /** A second press during the beam opts out of auto-lock for this cast only. */
  public steerManually(): void {
    if (this.frame?.phase !== 'beam') return;
    this.allowLock = false;
    this.frame.bossLocked = false;
  }

  public cancelRitual(): void {
    if (this.frame && this.frame.phase !== 'beam' && this.frame.phase !== 'dissolve') this.finish();
  }

  private finish(): void {
    this.frame = null;
    this.remaining = EA.cooldown;
  }

  public reset(): void {
    this.frame = null;
    this.remaining = this.beatIndex = 0;
    this.allowLock = true;
  }

  private aim(frame: EaFocusFrame | EaBeamFrame, span: number, hooks: EaHooks): void {
    const live = frame.phase === 'beam';
    const { direction, bossLocked } = hooks.aim(frame.phase, frame.age, live && frame.bossLocked, this.allowLock);
    frame.bossLocked = bossLocked && this.allowLock;
    const angle = frame.direction.angleTo(direction);
    const maxTurn = (frame.bossLocked ? EA.trackSpeed : EA.steerSpeed) * span;
    if (!live || angle <= maxTurn + EPS) frame.direction.copy(direction).normalize();
    else if (maxTurn > EPS) {
      this.turn.setFromUnitVectors(frame.direction, direction).slerp(IDENTITY, 1 - maxTurn / angle);
      frame.direction.applyQuaternion(this.turn).normalize();
    }
  }

  public step(dt: number, cooldownRate: number, hooks: EaHooks): EaBeamFrame | null {
    let elapsed = 0;
    let beam: EaBeamFrame | null = null;
    while (elapsed + EPS < dt) {
      const f = this.frame;
      if (!f) {
        this.remaining = Math.max(0, this.remaining - (dt - elapsed) * cooldownRate);
        break;
      }
      const span = Math.min(dt - elapsed, Math.max(0, EA_TIMES[f.phase] - f.age));
      f.age += span;
      if (f.phase === 'focus' || f.phase === 'beam') this.aim(f, span, hooks);
      if (f.phase === 'beam') {
        const before = f.volume.path;
        const base = hooks.barrel(f.direction, f.age);
        const radiusScale = Math.sqrt(eaBeamPower(f.age));
        // A warp is a teleport, not a sweep between two distant beam origins.
        // When a surface yields, propagation resumes from that face rather
        // than teleporting to where an unblocked beam would have advanced.
        const last = before.origin;
        const continuous = last.distanceToSquared(base.origin) < 144;
        const reach = continuous ? f.volume.front + EA.speed * span : EA.speed * f.age;
        const path = hooks.stopAtSurface?.(base, reach, radiusScale) ?? base;
        const front = Math.min(path.length, reach);
        f.volume = {
          path, front,
          previousOrigin: continuous ? last : path.origin,
          previousFront: continuous ? Math.min(f.volume.front, path.length) : front,
          turn: continuous && before.dir.dot(path.dir) < 1 - EPS ? new Quaternion().setFromUnitVectors(before.dir, path.dir) : undefined,
          radiusScale, startTime: elapsed / dt, endTime: (elapsed + span) / dt,
        };
        if (radiusScale > EPS && (front > EPS || path.stop)) beam = f;
      }
      elapsed += span;
      if (f.age + EPS < EA_TIMES[f.phase]) break;
      const next = EA_BEATS[++this.beatIndex]?.[0];
      if (!next) this.finish();
      else if (next === 'focus') {
        const aim = hooks.aim(next, 0, false, this.allowLock);
        this.frame = { phase: next, age: 0, direction: aim.direction.clone().normalize(), bossLocked: aim.bossLocked };
      }
      else if (next === 'beam' && f.phase === 'focus') {
        const path = hooks.barrel(f.direction, 0);
        this.frame = {
          phase: next, age: 0, direction: f.direction, bossLocked: f.bossLocked, nextBossPulse: 0, terminal: null,
          volume: { path, front: 0, previousOrigin: path.origin, previousFront: 0, radiusScale: 0, startTime: 0, endTime: 0 },
        };
      } else if (next === 'dissolve' && f.phase === 'beam') this.frame = { phase: next, age: 0, direction: f.direction };
      else if (next !== 'beam' && next !== 'dissolve') this.frame = { phase: next, age: 0 };
      if (next) hooks.beat?.(next);
    }
    return beam;
  }
}

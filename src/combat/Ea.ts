import type { Vector3 } from 'three';
import { EA, EA_BEATS, EA_TIMES, eaBeamPower, type EaPhase, type EaStatus } from '../spells/EaConfig.ts';
import type { EaPath, EaVolume } from './EaSweep.ts';

const EPS = 1e-7;
export type EaFrame =
  | { phase: Exclude<EaPhase, 'focus' | 'beam' | 'dissolve'>; age: number }
  | { phase: 'focus' | 'dissolve'; age: number; direction: Vector3 }
  | EaBeamFrame;
export interface EaBeamFrame {
  phase: 'beam';
  age: number;
  direction: Vector3;
  volume: EaVolume;
  bossContact: boolean;
  floorContact: boolean;
  nextGroundPulse: number;
}

interface EaHooks {
  aim: () => Vector3;
  barrel: (direction: Vector3, age: number) => EaPath;
  beat?: (phase: EaPhase) => void;
}

/** There is only one active Ea across both loadouts. The committed direction
 * survives a deck swap or KO after ignition, but an unlit ritual can be broken. */
export class Ea {
  private remaining = 0;
  private beatIndex = 0;
  public frame: EaFrame | null = null;

  public status(hasMana: boolean): EaStatus {
    return { phase: this.frame?.phase ?? null, cooldown: this.remaining / EA.cooldown, hasMana };
  }

  public tryBegin(allowed: boolean, hasMana: boolean): boolean {
    if (!allowed || !hasMana || this.frame || this.remaining > EPS) return false;
    this.frame = { phase: 'summon', age: 0 };
    this.beatIndex = 0;
    return true;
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
      if (f.phase === 'beam') {
        const path = hooks.barrel(f.direction, f.age);
        const front = Math.min(path.length, EA.speed * f.age);
        // A warp is a teleport, not a sweep between two distant beam origins.
        const last = f.volume.path.origin;
        const continuous = last.distanceToSquared(path.origin) < 144;
        f.volume = {
          path, front,
          previousOrigin: continuous ? last : path.origin,
          previousFront: continuous ? f.volume.front : front,
          radiusScale: Math.sqrt(eaBeamPower(f.age)),
          startTime: elapsed / dt, endTime: (elapsed + span) / dt,
        };
        if (front > EPS && f.volume.radiusScale > EPS) beam = f;
      }
      elapsed += span;
      if (f.age + EPS < EA_TIMES[f.phase]) break;
      const next = EA_BEATS[++this.beatIndex]?.[0];
      if (!next) this.finish();
      else if (next === 'focus') this.frame = { phase: next, age: 0, direction: hooks.aim().clone().normalize() };
      else if (next === 'beam' && f.phase === 'focus') {
        const path = hooks.barrel(f.direction, 0);
        this.frame = {
          phase: next, age: 0, direction: f.direction, bossContact: false, floorContact: false, nextGroundPulse: 0,
          volume: { path, front: 0, previousOrigin: path.origin, previousFront: 0, radiusScale: 0, startTime: 0, endTime: 0 },
        };
      } else if (next === 'dissolve' && f.phase === 'beam') this.frame = { phase: next, age: 0, direction: f.direction };
      else if (next !== 'beam' && next !== 'dissolve') this.frame = { phase: next, age: 0 };
      if (next) hooks.beat?.(next);
    }
    return beam;
  }
}

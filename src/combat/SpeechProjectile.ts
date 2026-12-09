import type { Vector3 } from 'three';

export interface SpeechProjectile {
  readonly pos: Vector3;
  readonly vel: Vector3;
  /** Flight time, not wall time: a halted shot keeps its new heading on thaw. */
  speechTurnLeft?: number;
  /** Invoked when Return redirects this projectile onto the caster's enemy. */
  onSpeechReturn?(aimDirection: Vector3): void;
  /** Invoked when Erase deletes this projectile and its existence from the arena. */
  onSpeechErase?(): void;
}

export interface SpeechTurn {
  /** Fraction of the offered segment, not of the whole simulation step. */
  fraction: number;
  apply(): void;
}

export type SpeechTurnProbe = (shot: SpeechProjectile, to: Vector3, radius: number, start: number) => SpeechTurn | null;

/** Give the word a short uncontested course, then let the existing steering
 * return. No changes to the flight's targeting mode, curve or speed settings. */
export function speechSteeringTime(shot: SpeechProjectile, dt: number): number {
  const hold = shot.speechTurnLeft ?? 0;
  if (hold <= 0) return dt;
  shot.speechTurnLeft = Math.max(0, hold - dt);
  return Math.max(0, dt - hold);
}

/** Advance to each contact before changing velocity. The trace performs the
 * normal world/body/guard tests and advances the same instance; a collision
 * on the incoming leg means the titah never gets the shot. */
export function traceSpeechFlight<Contact>(
  shot: SpeechProjectile, end: Vector3, radius: number, dt: number, start: number,
  probe: SpeechTurnProbe, trace: (to: Vector3, fromTime: number, toTime: number) => Contact | null,
): Contact | null {
  while (start < 1) {
    const turn = probe(shot, end, radius, start);
    if (!turn) return trace(end, start, 1);
    const time = start + (1 - start) * turn.fraction;
    if (time > start) {
      const contact = trace(shot.pos.clone().lerp(end, turn.fraction), start, time);
      if (contact !== null) return contact;
    }
    turn.apply();
    start = time;
    // The rest of this simulation beat is part of the unguided interval.
    const remaining = dt * (1 - start);
    if (shot.speechTurnLeft !== undefined) shot.speechTurnLeft = Math.max(0, shot.speechTurnLeft - remaining);
    end = shot.pos.clone().addScaledVector(shot.vel, remaining);
  }
  return null;
}

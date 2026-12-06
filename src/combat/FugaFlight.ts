import type { Vector3 } from 'three';
import { sweptContactWindow } from './FlightContact.ts';
import { correctHomingApproach, steerSoftHoming } from './HomingFlight.ts';
import type { FlightTarget } from './HomingFlight.ts';

export const FUGA_ARROW_SPEED = 295;
export const FUGA_WALL_REACH = 2.5;
const FUGA_FLAME_REACH = 7.5;

export function steerFugaVelocity(velocity: Vector3, from: Vector3, target: FlightTarget, dt: number): void {
  steerSoftHoming(velocity, from, target, FUGA_ARROW_SPEED, dt, 3.6, 0.35);
  correctHomingApproach(velocity, from, target, FUGA_ARROW_SPEED, target.radius + FUGA_FLAME_REACH, dt);
}

export function resolveFugaImpact(
  from: Vector3, to: Vector3, target: FlightTarget | null, targetEnd: Vector3,
  wall: { readonly point: Vector3; readonly distance: number } | null
): { point: Vector3; pillarAnchor: Vector3 } | null {
  if (target) {
    const wallDistance = wall ? Math.max(0, wall.distance - FUGA_WALL_REACH) : Infinity;
    const { bodyFraction } = sweptContactWindow(from, to, target.pos, targetEnd, target.radius + FUGA_FLAME_REACH, wallDistance);
    if (bodyFraction !== null) {
      // Flash at the arrow's contact; anchor the pillar under the boss at the
      // same instant, not under the edge of the flame or the end of the frame.
      return { point: from.clone().lerp(to, bodyFraction), pillarAnchor: target.pos.clone().lerp(targetEnd, bodyFraction) };
    }
  }
  return wall ? { point: wall.point, pillarAnchor: wall.point } : null;
}

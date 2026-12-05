import * as THREE from 'three';
import { GATE_OF_BABYLON } from './GateOfBabylonConfig.ts';

export interface RoyalTarget {
  readonly pos: THREE.Vector3;
  readonly vel: THREE.Vector3;
}

export type RoyalAimMode = 'free' | 'homing';

const guidance = GATE_OF_BABYLON.guidance;
const up = new THREE.Vector3(0, 1, 0);
const across = new THREE.Vector3(1, 0, 0);
const desired = new THREE.Vector3();
const heading = new THREE.Vector3();
const axis = new THREE.Vector3();

/** Gate's lock is a sphere around the caster, not a crosshair cone or camera mode. */
export function canAcquireRoyalTarget(caster: THREE.Vector3, target: THREE.Vector3, alive: boolean): boolean {
  return alive && caster.distanceToSquared(target) <= guidance.acquireRange ** 2;
}

export function canPursueRoyalTarget(from: THREE.Vector3, target: RoyalTarget | null): target is RoyalTarget {
  return target !== null && from.distanceToSquared(target.pos) <= guidance.pursuitRange ** 2;
}

/** Earliest positive intercept at constant velocity; fall back to direct aim if none exists. */
export function royalInterceptTime(relative: THREE.Vector3, velocity: THREE.Vector3, speed: number): number {
  const c = relative.lengthSq();
  if (c < 1e-8 || speed <= 0) return 0;
  const a = velocity.lengthSq() - speed * speed;
  const halfB = relative.dot(velocity);
  if (Math.abs(a) < 1e-6) return halfB < 0 ? -c / (2 * halfB) : 0;
  const disc = halfB * halfB - a * c;
  if (disc < 0) return 0;
  const root = Math.sqrt(disc);
  const t1 = (-halfB - root) / a;
  const t2 = (-halfB + root) / a;
  return t1 > 0 ? (t2 > 0 ? Math.min(t1, t2) : t1) : Math.max(0, t2);
}

function pursuitVector(from: THREE.Vector3, target: RoyalTarget, speed: number, out: THREE.Vector3): THREE.Vector3 {
  out.subVectors(target.pos, from);
  // Partial lead tracks dodges without committing to a distant prediction when the boss brakes.
  const t = Math.min(guidance.maxLeadTime, royalInterceptTime(out, target.vel, speed) * 0.78);
  return out.addScaledVector(target.vel, t);
}

/** Start with a small outward bank; Fan uses wider individual lanes before they converge. */
export function royalLaunchHeading(
  from: THREE.Vector3,
  target: RoyalTarget,
  speed: number,
  bank: number,
  cameraRight: THREE.Vector3,
  fallback: THREE.Vector3
): THREE.Vector3 {
  const fromTarget = pursuitVector(from, target, speed, new THREE.Vector3());
  if (fromTarget.lengthSq() < 1e-8) return fallback.clone();
  const angle = bank * THREE.MathUtils.smoothstep(from.distanceTo(target.pos), 9, 75);
  fromTarget.normalize();
  const side = axis.copy(cameraRight).addScaledVector(fromTarget, -cameraRight.dot(fromTarget));
  if (side.lengthSq() < 1e-6) side.crossVectors(fromTarget, Math.abs(fromTarget.y) < 0.95 ? up : across);
  return fromTarget.addScaledVector(side.normalize(), Math.tan(angle)).normalize();
}

/** Rotate the real flight velocity without changing speed or skipping the collision sweep. */
export function steerRoyalVelocity(
  velocity: THREE.Vector3,
  from: THREE.Vector3,
  target: RoyalTarget,
  flightSpeed: number,
  turnScale: number,
  dt: number
): void {
  pursuitVector(from, target, flightSpeed, desired);
  if (dt <= 0 || desired.lengthSq() < 1e-8) return;
  desired.normalize();
  heading.copy(velocity).normalize();
  if (heading.lengthSq() < 1e-8) {
    velocity.copy(desired).multiplyScalar(flightSpeed);
    return;
  }
  const error = heading.angleTo(desired);
  const near = 1 - THREE.MathUtils.smoothstep(from.distanceTo(target.pos), 10, 32);
  const rate = guidance.turnRate * turnScale * (1 + near * 1.25);
  const response = 1 - Math.exp(-guidance.response * (1 + near * 0.9) * dt);
  const step = Math.min(error * response, rate * dt);
  if (step > 1e-6) {
    axis.crossVectors(heading, desired);
    if (axis.lengthSq() < 1e-10) axis.crossVectors(heading, Math.abs(heading.y) < 0.95 ? up : across);
    heading.applyAxisAngle(axis.normalize(), step);
  }
  velocity.copy(heading).multiplyScalar(flightSpeed);
}

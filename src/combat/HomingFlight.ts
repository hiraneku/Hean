import * as THREE from 'three';

export interface HomingTarget {
  /** Target position at the start of the projectile step. */
  readonly pos: THREE.Vector3;
  readonly vel: THREE.Vector3;
}

export interface FlightTarget extends HomingTarget {
  readonly radius: number;
}

export interface HomingTuning {
  readonly maxLeadTime: number;
  readonly leadFraction: number;
  readonly turnRate: number;
  readonly response: number;
}

const APPROACH_TIME = 0.22;
const MAX_CROSSING_BONUS = 0.24;
const approachOffset = new THREE.Vector3();
const relativeVelocity = new THREE.Vector3();
const desired = new THREE.Vector3();
const heading = new THREE.Vector3();
const axis = new THREE.Vector3();
const up = new THREE.Vector3(0, 1, 0);
const across = new THREE.Vector3(1, 0, 0);

/** Earliest positive intercept at constant velocity; zero means aim directly. */
export function interceptTime(relative: THREE.Vector3, velocity: THREE.Vector3, speed: number): number {
  const c = relative.lengthSq();
  if (c < 1e-8 || speed <= 0) return 0;
  const a = velocity.lengthSq() - speed * speed;
  const halfB = relative.dot(velocity);
  if (Math.abs(a) < 1e-6) return halfB < 0 ? -c / (2 * halfB) : 0;
  const disc = halfB * halfB - a * c;
  if (disc < 0) return 0;
  const root = Math.sqrt(disc);
  const q = -halfB - (halfB < 0 ? -root : root);
  const t1 = q / a;
  const t2 = q === 0 ? 0 : c / q;
  return t1 > 0 ? (t2 > 0 ? Math.min(t1, t2) : t1) : Math.max(0, t2);
}

export function homingAimVector(
  out: THREE.Vector3, from: THREE.Vector3, target: HomingTarget, speed: number, tuning: HomingTuning, sampleAfter = 0
): THREE.Vector3 {
  out.subVectors(target.pos, from).addScaledVector(target.vel, sampleAfter);
  const lead = interceptTime(out, target.vel, speed) * tuning.leadFraction;
  return out.addScaledVector(target.vel, Math.min(tuning.maxLeadTime, lead));
}

/** Preserve the light curved pull of an arcane bolt or the flame arrow. */
export function steerSoftHoming(
  velocity: THREE.Vector3, from: THREE.Vector3, target: HomingTarget, speed: number, dt: number, response: number,
  minAlignment = -Infinity
): void {
  if (dt <= 0 || speed <= 0) return;
  // The original arc aims at the boss as it appears this frame, without lead.
  desired.subVectors(target.pos, from).addScaledVector(target.vel, dt);
  if (desired.lengthSq() < 1e-8) return;
  heading.copy(velocity).normalize();
  desired.normalize();
  if (heading.dot(desired) <= minAlignment) return;
  velocity.copy(heading.lerp(desired, 1 - Math.exp(-response * dt))).setLength(speed);
}

/** Apply a bounded angular turn with no position jump or speed change. */
export function turnHomingVelocity(
  velocity: THREE.Vector3, aim: THREE.Vector3, speed: number, dt: number, turnRate: number, response: number
): void {
  if (dt <= 0 || speed <= 0 || aim.lengthSq() < 1e-8) return;
  heading.copy(velocity).normalize();
  desired.copy(aim).normalize();
  if (heading.lengthSq() < 1e-8) {
    velocity.copy(desired).multiplyScalar(speed);
    return;
  }
  const error = heading.angleTo(desired);
  const step = Math.min(error * (1 - Math.exp(-response * dt)), turnRate * dt);
  if (step > 1e-6) {
    axis.crossVectors(heading, desired);
    if (axis.lengthSq() < 1e-10) axis.crossVectors(heading, Math.abs(heading.y) < 0.95 ? up : across);
    heading.applyAxisAngle(axis.normalize(), step);
  }
  velocity.copy(heading).multiplyScalar(speed);
}

/** Nudge a near miss without replacing the opening arc or forcing a second pass. */
export function correctHomingApproach(
  velocity: THREE.Vector3, from: THREE.Vector3, target: HomingTarget, speed: number, contactRadius: number, dt: number
): void {
  if (dt <= 0 || speed <= 0) return;
  approachOffset.subVectors(target.pos, from);
  const distanceSq = approachOffset.lengthSq();
  const radiusSq = contactRadius * contactRadius;
  if (distanceSq <= radiusSq) return;

  // Project the usual arc's current heading in the boss's moving frame.
  // Leave clean approaches and shots already moving away alone.
  relativeVelocity.subVectors(velocity, target.vel);
  const closing = approachOffset.dot(relativeVelocity);
  if (closing <= 0) return;
  const relativeSpeedSq = relativeVelocity.lengthSq();
  const closestTime = closing / relativeSpeedSq;
  const missSq = distanceSq - closing * closestTime;
  const risk = THREE.MathUtils.smoothstep(missSq, radiusSq * 0.72, radiusSq * 1.28);
  if (risk <= 0) return;
  // A graze in a later step may fall outside as the arc turns again, but never
  // redirect a segment that already hits this frame. The hitbox stays unchanged.
  if (missSq <= radiusSq && closestTime - Math.sqrt((radiusSq - missSq) / relativeSpeedSq) <= dt) return;

  // Fast lateral crossings need a little more notice: waiting for a fixed
  // distance can turn a closing pass into a long chase behind the boss.
  const distance = Math.sqrt(distanceSq);
  const radialSpeed = approachOffset.dot(target.vel) / distance;
  const lateralSpeed = Math.sqrt(Math.max(0, target.vel.lengthSq() - radialSpeed * radialSpeed));
  const bonus = MAX_CROSSING_BONUS * THREE.MathUtils.smoothstep(lateralSpeed / speed, 0.35, 0.85);
  const horizon = APPROACH_TIME + bonus;
  const time = (distance - contactRadius) / Math.max(speed, Math.sqrt(relativeSpeedSq));
  if (time >= horizon) return;

  const near = 1 - THREE.MathUtils.smoothstep(time, 0.045 + bonus / 3, horizon);
  const amount = near * risk;
  const lead = Math.min(horizon, interceptTime(approachOffset, target.vel, speed));
  approachOffset.addScaledVector(target.vel, lead);
  if (approachOffset.dot(velocity) <= 0) return;
  turnHomingVelocity(velocity, approachOffset, speed, dt, 12 * amount, 33 * amount);
}

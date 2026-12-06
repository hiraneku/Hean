import * as THREE from 'three';

export interface HomingTarget {
  /** Target position at the start of the projectile step. */
  readonly pos: THREE.Vector3;
  readonly vel: THREE.Vector3;
}

export interface HomingTuning {
  readonly maxLeadTime: number;
  readonly leadFraction: number;
  readonly turnRate: number;
  readonly response: number;
}

export const FUGA_ARROW_SPEED = 295;
export const FUGA_HOMING: HomingTuning = { maxLeadTime: 0.32, leadFraction: 0.72, turnRate: 5.6, response: 5.2 };
export const ARCANE_BOLT_HOMING: HomingTuning = { maxLeadTime: 0.28, leadFraction: 0.68, turnRate: 6, response: 4 };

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
  // Stable form of the positive root, including near-equal closing speeds.
  const root = Math.sqrt(disc);
  const q = -halfB - (halfB < 0 ? -root : root);
  const t1 = q / a;
  const t2 = q === 0 ? 0 : c / q;
  return t1 > 0 ? (t2 > 0 ? Math.min(t1, t2) : t1) : Math.max(0, t2);
}

export function homingAimVector(
  out: THREE.Vector3, from: THREE.Vector3, target: HomingTarget, speed: number, tuning: HomingTuning, terminal = 0
): THREE.Vector3 {
  out.subVectors(target.pos, from);
  // Small lead at long range, an actual short intercept on final approach.
  const lead = interceptTime(out, target.vel, speed) * THREE.MathUtils.lerp(tuning.leadFraction, 1, terminal);
  return out.addScaledVector(target.vel, Math.min(tuning.maxLeadTime, lead));
}

/** Keep the wide flight arc, but tighten it before a fast crossing reaches the hitbox. */
export function steerHomingVelocity(
  velocity: THREE.Vector3,
  from: THREE.Vector3,
  target: HomingTarget,
  speed: number,
  dt: number,
  tuning: HomingTuning,
  turnScale = 1,
  response = tuning.response
): void {
  if (dt <= 0 || speed <= 0) return;
  // Scale the approach window by flight speed so Fuga starts correcting early
  // enough too. Use a finite angular turn, including if the target crosses behind.
  const terminal = 1 - THREE.MathUtils.smoothstep(from.distanceTo(target.pos) / speed, 0.07, 0.30);
  homingAimVector(desired, from, target, speed, tuning, terminal);
  if (desired.lengthSq() < 1e-8) return;
  desired.normalize();
  heading.copy(velocity).normalize();
  if (heading.lengthSq() < 1e-8) {
    velocity.copy(desired).multiplyScalar(speed);
    return;
  }
  const error = heading.angleTo(desired);
  const baseRate = tuning.turnRate * turnScale;
  const rate = THREE.MathUtils.lerp(baseRate, 20 + turnScale * 2, terminal);
  const gain = THREE.MathUtils.lerp(response, 38, terminal);
  const step = Math.min(error * (1 - Math.exp(-gain * dt)), rate * dt);
  if (step > 1e-6) {
    axis.crossVectors(heading, desired);
    if (axis.lengthSq() < 1e-10) axis.crossVectors(heading, Math.abs(heading.y) < 0.95 ? up : across);
    heading.applyAxisAngle(axis.normalize(), step);
  }
  velocity.copy(heading).multiplyScalar(speed);
}

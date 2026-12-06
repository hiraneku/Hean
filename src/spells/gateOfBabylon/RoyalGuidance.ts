import * as THREE from 'three';
import { homingAimVector, turnHomingVelocity } from '../../combat/HomingFlight.ts';
import type { HomingTarget } from '../../combat/HomingFlight.ts';
import { GATE_OF_BABYLON } from './GateOfBabylonConfig.ts';

export type RoyalAimMode = 'free' | 'homing';
export type RoyalFlightMode = 'manual' | 'tracking' | 'seeking';

export interface RoyalLaunchPlan {
  direction: THREE.Vector3;
  mode: RoyalAimMode;
}

const guidance = GATE_OF_BABYLON.guidance;
const up = new THREE.Vector3(0, 1, 0);
const across = new THREE.Vector3(1, 0, 0);
const axis = new THREE.Vector3();
const aim = new THREE.Vector3();

/** Once released, a guided relic keeps its target even if the player looks away. */
export function resolveRoyalFlightMode(previous: RoyalFlightMode, target: HomingTarget | null): RoyalFlightMode {
  if (previous === 'manual') return 'manual';
  return target ? 'tracking' : 'seeking';
}

/** Start with a small outward bank; Fan uses wider individual lanes before they converge. */
export function royalLaunchHeading(
  from: THREE.Vector3,
  target: HomingTarget,
  speed: number,
  bank: number,
  cameraRight: THREE.Vector3,
  fallback: THREE.Vector3
): THREE.Vector3 {
  const fromTarget = homingAimVector(new THREE.Vector3(), from, target, speed, guidance);
  if (fromTarget.lengthSq() < 1e-8) return fallback.clone();
  const angle = bank * THREE.MathUtils.smoothstep(from.distanceTo(target.pos), 9, 75);
  fromTarget.normalize();
  const side = axis.copy(cameraRight).addScaledVector(fromTarget, -cameraRight.dot(fromTarget));
  if (side.lengthSq() < 1e-6) side.crossVectors(fromTarget, Math.abs(fromTarget.y) < 0.95 ? up : across);
  return fromTarget.addScaledVector(side.normalize(), Math.tan(angle)).normalize();
}

export function steerRoyalVelocity(
  velocity: THREE.Vector3,
  from: THREE.Vector3,
  target: HomingTarget,
  flightSpeed: number,
  turnScale: number,
  dt: number
): void {
  // Keep the relic's original bank and flight response. The shared approach
  // correction runs separately, after it would otherwise draw this arc.
  const near = 1 - THREE.MathUtils.smoothstep(aim.subVectors(target.pos, from).addScaledVector(target.vel, dt).length(), 10, 32);
  homingAimVector(aim, from, target, flightSpeed, guidance, dt);
  turnHomingVelocity(velocity, aim, flightSpeed, dt, guidance.turnRate * turnScale * (1 + near * 1.25), guidance.response * (1 + near * 0.9));
}

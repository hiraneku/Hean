import * as THREE from 'three';
import type { ArenaWorld } from '../world/ArenaWorld';

type CameraTerrain = Pick<ArenaWorld, 'raycast' | 'checkSphereHit'>;
const CLEARANCE = .85;
const direction = new THREE.Vector3();

/** Keep a smoothed third-person eye on the player's side of solid scenery.
 * With a wall at arm's length the boom must be allowed to collapse completely.
 */
export function constrainCameraBoom(world: CameraTerrain, pivot: THREE.Vector3, player: THREE.Vector3, eye: THREE.Vector3): void {
  const anchor = world.checkSphereHit(pivot, CLEARANCE) ? player : pivot;
  direction.subVectors(eye, anchor);
  const distance = direction.length();
  if (distance < 1e-6) {
    eye.copy(anchor);
    return;
  }
  direction.divideScalar(distance);
  const hit = world.raycast(anchor, direction, distance + CLEARANCE);
  const safe = hit ? Math.min(distance, Math.max(0, hit.distance - CLEARANCE)) : distance;
  eye.copy(anchor).addScaledVector(direction, safe);
  if (!world.checkSphereHit(eye, CLEARANCE)) return;

  // A centre ray can pass beside a corner while the near plane clips it.
  // Pull in a little more, without pushing the camera through the wall.
  let lo = 0, hi = safe;
  for (let i = 0; i < 8; i++) {
    const mid = (lo + hi) * .5;
    eye.copy(anchor).addScaledVector(direction, mid);
    if (world.checkSphereHit(eye, CLEARANCE)) hi = mid;
    else lo = mid;
  }
  eye.copy(anchor).addScaledVector(direction, lo);
}

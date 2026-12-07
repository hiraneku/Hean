import * as THREE from 'three';
import type { ArenaWorld } from '../world/ArenaWorld';

const eye = new THREE.Vector3();
const right = new THREE.Vector3();
const up = new THREE.Vector3();
const sample = new THREE.Vector3();
const clip = new THREE.Vector3();
const toSample = new THREE.Vector3();
const toCenter = new THREE.Vector3();
const silhouette = [
  [0, 0], [0, 0.85], [-0.85, 0], [0.85, 0], [0, -0.85],
  [-0.62, 0.62], [0.62, 0.62], [-0.62, -0.62], [0.62, -0.62],
] as const;

/** Any exposed part of the core counts, even at the edge of a portrait viewport. */
export function targetInSight(
  camera: THREE.PerspectiveCamera, center: THREE.Vector3, radius: number, world: Pick<ArenaWorld, 'raycast'>
): boolean {
  camera.updateWorldMatrix(true, false);
  eye.setFromMatrixPosition(camera.matrixWorld);
  right.setFromMatrixColumn(camera.matrixWorld, 0).normalize();
  up.setFromMatrixColumn(camera.matrixWorld, 1).normalize();
  toCenter.subVectors(center, eye);

  for (const [x, y] of silhouette) {
    sample.copy(center).addScaledVector(right, x * radius).addScaledVector(up, y * radius);
    clip.copy(sample).applyMatrix4(camera.matrixWorldInverse);
    if (-clip.z < camera.near || -clip.z > camera.far) continue;
    clip.applyMatrix4(camera.projectionMatrix);
    if (Math.abs(clip.x) > 1 || Math.abs(clip.y) > 1) continue;
    toSample.subVectors(sample, eye).normalize();
    // Only test solid cover before the visible surface, never obstacles beyond it.
    const along = toCenter.dot(toSample);
    const chord = radius * radius - toCenter.lengthSq() + along * along;
    const front = along - Math.sqrt(Math.max(0, chord));
    if (front <= 0 || !world.raycast(eye, toSample, front)) return true;
  }
  return false;
}

/** Rotation of an upward chevron for a point outside the view. Use camera
 * space for direction so points behind the player never mirror on screen. */
export function offscreenLookAngle(camera: THREE.PerspectiveCamera, point: THREE.Vector3): number | null {
  camera.updateWorldMatrix(true, false);
  clip.copy(point).applyMatrix4(camera.matrixWorldInverse);
  const depth = -clip.z;
  if (depth >= camera.near && depth <= camera.far) {
    sample.copy(clip).applyMatrix4(camera.projectionMatrix);
    if (Math.abs(sample.x) < .95 && Math.abs(sample.y) < .95) return null;
  }
  if (Math.hypot(clip.x, clip.y) < 1e-6) return Math.PI / 2;
  return Math.atan2(clip.x, clip.y);
}

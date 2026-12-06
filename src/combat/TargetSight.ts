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

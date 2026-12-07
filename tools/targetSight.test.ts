import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import type { ArenaWorld } from '../src/world/ArenaWorld.ts';
import { offscreenLookAngle, targetInSight } from '../src/combat/TargetSight.ts';

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const makeCamera = (aspect = 1.7) => new THREE.PerspectiveCamera(65, aspect, 0.3, 3200);
const clear: Pick<ArenaWorld, 'raycast'> = { raycast: () => null };
function blocker(min: THREE.Vector3, max: THREE.Vector3): Pick<ArenaWorld, 'raycast'> {
  const box = new THREE.Box3(min, max);
  return { raycast(origin, dir, maxDist) {
    const point = new THREE.Ray(origin, dir).intersectBox(box, new THREE.Vector3());
    const distance = point ? origin.distanceTo(point) : Infinity;
    return point && distance < maxDist ? { point, distance, normal: v(0, 0, 1), isGround: false } : null;
  } };
}

test('Gate locks at either side of the view as well as at very long distance; never behind the camera', () => {
  const camera = makeCamera();
  for (const x of [-340, 0, 340]) assert.equal(targetInSight(camera, v(x, 26, -730), 3.2, clear), true);
  assert.equal(targetInSight(camera, v(920, 0, -730), 3.2, clear), false);
  assert.equal(targetInSight(camera, v(0, 0, 32), 3.2, clear), false);
  assert.equal(targetInSight(camera, v(0, 0, -3500), 3.2, clear), false);
  camera.rotateY(Math.PI);
  assert.equal(targetInSight(camera, v(0, 0, 320), 3.2, clear), true);
  assert.equal(targetInSight(camera, v(0, 0, -320), 3.2, clear), false);
});

test('a fully occluded boss is free but a visible edge or cover farther back does not prevent lock', () => {
  const camera = makeCamera();
  const center = v(0, 0, -300);
  const full = blocker(v(-18, -20, -151), v(18, 20, -149));
  const slit = blocker(v(-12, -9, -151), v(12, 0.9, -149));
  const rear = blocker(v(-18, -20, -400), v(18, 20, -395));
  assert.equal(targetInSight(camera, center, 3.2, full), false);
  assert.equal(targetInSight(camera, center, 3.2, slit), true);
  assert.equal(targetInSight(camera, center, 3.2, rear), true);
  center.x = 45;
  assert.equal(targetInSight(camera, center, 3.2, full), true);
});

test('portrait uses the live viewport and tolerates a visible silhouette at its edge', () => {
  const camera = makeCamera(390 / 680);
  const depth = 32;
  const edge = depth / camera.projectionMatrix.elements[0];
  assert.equal(targetInSight(camera, v(edge + 1.2, 0, -depth), 3.2, clear), true);
  assert.equal(targetInSight(camera, v(edge + 4.8, 0, -depth), 3.2, clear), false);
  camera.rotateZ(0.30);
  const rotated = v(edge - 1, 0, -depth).applyQuaternion(camera.quaternion);
  assert.equal(targetInSight(camera, rotated, 3.2, clear), true);
});

test('an off-screen sky cue points toward the actual column without steering the camera', () => {
  for (const aspect of [16 / 9, 390 / 680]) {
    const camera = makeCamera(aspect);
    const above = v(0, 376, -100);
    assert.equal(offscreenLookAngle(camera, above), 0);
    assert.equal(offscreenLookAngle(camera, v(-300, 0, -40)), -Math.PI / 2);
    assert.equal(offscreenLookAngle(camera, v(300, 0, 40)), Math.PI / 2, 'behind the camera does not mirror the cue');
    assert.equal(offscreenLookAngle(camera, v(0, 12, -100)), null, 'the falling tip is now in view');
    camera.lookAt(above);
    const rotation = camera.quaternion.clone();
    assert.equal(offscreenLookAngle(camera, above), null);
    assert.ok(camera.quaternion.equals(rotation));
  }
});

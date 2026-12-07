import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { constrainCameraBoom } from '../src/engine/CameraBoom.ts';
import type { ArenaWorld } from '../src/world/ArenaWorld';

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const forward = v(0, 0, -1);

function wall(min: THREE.Vector3, max: THREE.Vector3): Pick<ArenaWorld, 'raycast' | 'checkSphereHit'> {
  const box = new THREE.Box3(min, max);
  return {
    raycast(origin, dir, range) {
      const point = box.containsPoint(origin) ? origin.clone() : new THREE.Ray(origin, dir).intersectBox(box, v(0, 0, 0));
      const distance = point?.distanceTo(origin) ?? Infinity;
      return point && distance < range ? { point, distance, normal: forward, isGround: false } : null;
    },
    checkSphereHit(pos, radius) {
      const point = box.clampPoint(pos, v(0, 0, 0));
      const distance = point.distanceTo(pos);
      return distance <= radius ? { point, distance, normal: forward, isGround: false } : null;
    },
  };
}

test('a third-person camera beside a monolith can retract below the old minimum distance', () => {
  const world = wall(v(-5, 0, 2.5), v(5, 35, 12));
  const pivot = v(0, 5.65, 0), player = v(0, 1.25, 0);
  for (const z of [5.5, 13, 25]) {
    const eye = v(0, 4.9, z);
    constrainCameraBoom(world, pivot, player, eye);
    assert.ok(eye.z > 0 && eye.z < 2, 'even a lagged eye beyond the far face stays with the player');
    assert.equal(world.checkSphereHit(eye, .8), null);
  }
  const clear = v(0, 5.65, -21.5);
  constrainCameraBoom(world, pivot, player, clear);
  assert.deepEqual(clear.toArray(), [0, 5.65, -21.5], 'unobstructed framing is unchanged');
});

test('an overhead rock falls back to the player; a grazing corner cannot cut the near plane', () => {
  const lowRoof = wall(v(-5, 2.5, -5), v(5, 35, 30));
  const pivot = v(0, 5.65, 0), player = v(0, 1.25, 0);
  const eye = v(0, 5.65, 21.5);
  constrainCameraBoom(lowRoof, pivot, player, eye);
  assert.equal(lowRoof.checkSphereHit(eye, .8), null);
  assert.ok(eye.y < 2.5);
  const corner = wall(v(.4, 0, 10), v(10, 35, 12));
  const grazesCorner = v(0, 5.65, 10.25);
  assert.equal(corner.raycast(pivot, v(0, 0, 1), 10.25), null);
  constrainCameraBoom(corner, pivot, player, grazesCorner);
  assert.equal(corner.checkSphereHit(grazesCorner, .8), null);
  assert.ok(grazesCorner.z < 10);
});

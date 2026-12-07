import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { rubbleViewScale } from '../src/world/DestructionSystem.ts';

test('cosmetic rubble clears the lens smoothly without shrinking the distant blast', () => {
  const centre = new THREE.Vector3(4, 3, 12);
  const eye = centre.clone();
  const radius = 5;
  const at = (distance: number) => rubbleViewScale(eye.set(centre.x, centre.y, centre.z + distance), centre, radius);
  assert.equal(at(.9), 0, 'an eye inside a slab must not get a black frame');
  assert.equal(at(5.5), 0, 'leave clearance for the near plane');
  assert.ok(at(9) > 0 && at(9) < at(13));
  assert.equal(at(20), 1);
  assert.equal(at(90), 1);
  assert.deepEqual(centre.toArray(), [4, 3, 12], 'view scale cannot affect rubble motion');
});

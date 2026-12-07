import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import type { BoxObstacle } from '../src/types/game';
import { lockDelugeSword } from '../src/combat/DelugeSwordFall.ts';
import { DelugePierceScars } from '../src/vfx/DelugePierceScars.ts';

const vec = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const up = vec(0, 1, 0);
const focus = vec(6, 18, 1), eye = vec(4, 22, 50), forward = vec(0, 0, -1);

function fixture() {
  const scene = new THREE.Scene();
  const roof = new THREE.Mesh(new THREE.BoxGeometry(18, .5, 27));
  roof.rotation.set(.23, .12, .11);
  roof.position.y = 14;
  scene.add(roof);
  scene.updateMatrixWorld();
  const obstacle = { mesh: roof, intact: true } as BoxObstacle;
  const world = {
    arenaHalfSize: 560, maxAltitude: 320,
    raycast(from: THREE.Vector3, dir: THREE.Vector3, max: number) {
      const ray = new THREE.Raycaster(from, dir, 0, max);
      const top = obstacle.intact && roof.visible ? ray.intersectObject(roof, false)[0] : undefined;
      if (top) return { point: top.point, normal: top.face!.normal.clone().applyQuaternion(roof.quaternion), distance: top.distance, isGround: false, obstacle };
      return null;
    },
  };
  return { scene, roof, obstacle, world, scars: new DelugePierceScars(scene, world), fall: lockDelugeSword(world, focus, eye, forward) };
}

test('a pierce mark is clipped to actual roof triangles and transfers to the floor if the roof is destroyed', () => {
  const { scene, roof, obstacle, scars, fall } = fixture();
  assert.ok(fall.surface.point.y > 12 && fall.surface.normal.distanceTo(up) > .1);
  const scar = scars.add(fall);
  assert.equal(scar.mesh.parent, roof);
  assert.equal(scar.supportGeometry, roof.geometry);
  const geometry = scar.mesh.geometry;
  let disposed = false;
  geometry.addEventListener('dispose', () => { disposed = true; });
  const positions = geometry.getAttribute('position');
  assert.ok(positions.count > 3);
  for (let i = 0; i < positions.count; i++) {
    assert.ok(Math.abs(positions.getX(i)) <= 9.0001 && Math.abs(positions.getZ(i)) <= 13.5001);
    assert.ok(Math.abs(positions.getY(i)) <= .2501, 'the local decal does not extend beyond the slab');
  }
  obstacle.intact = roof.visible = false;
  scars.update(.2);
  assert.ok(disposed);
  assert.equal(scar.mesh.parent, scene);
  assert.ok(scar.surface.point.distanceTo(fall.gate.clone().setY(0)) < 1e-6);
  assert.ok(scar.mesh.geometry.getAttribute('position').count > 3);
  scars.dispose();
  roof.geometry.dispose();
  roof.material.dispose();
});

test('multiple gold scars survive blade retirement and late terrain damage, then dispose on reset', () => {
  const { scene, roof, obstacle, scars, fall, world } = fixture();
  // Simulate the impacted pillar breaking in the landing payload, before the mark is built.
  obstacle.intact = roof.visible = false;
  const first = scars.add(fall);
  assert.equal(first.mesh.parent, scene, 'never mount a mark on the roof that just broke');
  assert.equal(first.surface.point.y, 0);
  scars.update(40);
  assert.equal(first.mesh.material.uniforms.uHeat.value, 0);
  assert.ok(first.mesh.visible);
  const second = scars.add(lockDelugeSword(world, vec(559, 18, 280), eye, forward));
  // At the map edge the decal is clipped to the floor, not drawn into the void.
  const pos = second.mesh.geometry.getAttribute('position');
  for (let i = 0; i < pos.count; i++) assert.ok(pos.getX(i) <= 560.0001);
  const getMarks = () => scene.getObjectsByProperty('name', 'royal-deluge-pierce-scar');
  assert.deepEqual(getMarks(), [first.mesh, second.mesh]);
  const disposals: string[] = [];
  for (const { mesh } of [first, second]) {
    mesh.geometry.addEventListener('dispose', () => disposals.push('geometry'));
    mesh.material.addEventListener('dispose', () => disposals.push('material'));
  }
  scars.reset();
  assert.deepEqual(disposals, ['geometry', 'material', 'geometry', 'material']);
  assert.equal(getMarks().length, 0);
  scars.dispose();
  roof.geometry.dispose();
  roof.material.dispose();
});

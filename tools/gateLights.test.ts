import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { GateOfBabylonVFX } from '../src/vfx/GateOfBabylonVFX.ts';
import { GATE_OF_BABYLON, lightBudgetForQuality } from '../src/spells/gateOfBabylon/GateOfBabylonConfig.ts';

const normal = new THREE.Vector3(0, 0, 1);

const ownerKey = (position: THREE.Vector3) => position.toArray().join(',');

function lightOwners(scene: THREE.Scene): Map<string, THREE.PointLight> {
  const owners = new Map<string, THREE.PointLight>();
  for (const group of scene.getObjectsByProperty('name', 'gate-of-babylon-armory') as THREE.Group[]) {
    if (!group.visible) continue;
    const light = scene.children.find((child): child is THREE.PointLight =>
      child instanceof THREE.PointLight && child.position.equals(group.position));
    if (light) owners.set(ownerKey(group.position), light);
  }
  return owners;
}

test('gate lights keep brightness priority, stable ties, and ownership without changing the quality budget', () => {
  const scene = new THREE.Scene();
  const gates = new GateOfBabylonVFX(scene);
  const handles = Array.from({ length: 5 }, (_, i) => gates.openPortal(
    new THREE.Vector3(i * 4, 20, 0), normal,
    { scale: 1, delay: 0, life: 10, seed: 5, variant: 'sword' },
  ));
  const lights = scene.children.filter((child): child is THREE.PointLight => child instanceof THREE.PointLight);
  assert.equal(lights.length, GATE_OF_BABYLON.lights.high);

  gates.update(.2);
  const initial = lightOwners(scene);
  assert.equal(initial.size, lightBudgetForQuality('high'));
  const groups = scene.getObjectsByProperty('name', 'gate-of-babylon-armory') as THREE.Group[];
  for (let i = 0; i < lightBudgetForQuality('high'); i++) {
    assert.ok(initial.has(ownerKey(groups[i].position)), `portal ${i} should win the initial stable tie`);
  }
  const before = new Map(initial);
  gates.update(0);
  const after = lightOwners(scene);
  for (const [position, light] of before) assert.equal(after.get(position), light, 'unchanged frames retain light ownership');

  gates.aimPortal(handles[4], normal, 2);
  gates.update(.01);
  const charged = lightOwners(scene);
  assert.ok(charged.has(ownerKey(groups[4].position)), 'the brighter portal takes priority over earlier ties');
  assert.equal(charged.has(ownerKey(groups[2].position)), false, 'the former third portal yields its light');
  assert.equal(charged.size, lightBudgetForQuality('high'));
  assert.equal(new Set([...charged.values()]).size, charged.size, 'a light is never shared by two portals');

  gates.setQuality('balanced');
  gates.update(0);
  const balanced = lightOwners(scene);
  assert.equal(balanced.size, lightBudgetForQuality('balanced'));
  assert.ok(lights.slice(lightBudgetForQuality('balanced')).every(light => !light.visible && light.intensity === 0));

  gates.dispose();
  assert.equal(scene.children.length, 0);
});

import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { RoyalRelicForge } from '../src/vfx/RoyalRelicForge.ts';
import { RoyalArtifactTrail } from '../src/vfx/RoyalArtifactTrail.ts';

test('forged relics batch real bevels and inlays into one reusable geometry per silhouette', () => {
  const forge = new RoyalRelicForge();
  const sword = forge.create('sword');
  const spear = forge.create('spear');
  const axe = forge.create('axe');
  const crown = forge.create('royal');
  const size = (relic: typeof sword) => relic.mesh.geometry.boundingBox!.getSize(new THREE.Vector3());
  assert.ok(size(spear).z > size(sword).z);
  assert.ok(size(axe).x > size(sword).x);
  assert.ok(size(crown).x > size(axe).x && size(crown).z > size(sword).z);
  for (const { mesh, clip, frontReach, rearReach } of [sword, spear, axe, crown]) {
    assert.ok(mesh.geometry.attributes.position.count > 300);
    assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite));
    assert.equal(mesh.geometry.attributes.color.count, mesh.geometry.attributes.position.count);
    assert.ok(mesh.geometry.attributes.aPolish.array.some((x) => x > 1));
    assert.ok(frontReach > 0 && rearReach > 0);
    assert.equal(mesh.material.clippingPlanes![0], clip);
  }
  const other = forge.create('sword');
  assert.equal(sword.mesh.geometry, other.mesh.geometry);
  assert.notEqual(sword.clip, other.clip);
});

test('artifact wake quality limits history and resetting a reused trail clears its previous path', () => {
  const scene = new THREE.Scene();
  const trail = new RoyalArtifactTrail(scene);
  const geometry = trail.mesh.geometry;
  trail.reset(0.84, 0.54, 'sword', 2, 'high');
  const eye = new THREE.Vector3(1, 3, 0);
  for (let i = 0; i < 78; i++) {
    trail.addPoint(new THREE.Vector3(i, Math.sin(i / 6), i * 0.9));
    trail.update(0.005, eye);
  }
  const highDraw = geometry.drawRange.count;
  assert.ok(trail.isDrawn && highDraw > 240);
  trail.setQuality('lite');
  trail.update(0.005, eye);
  assert.ok(geometry.drawRange.count > 0 && geometry.drawRange.count < highDraw);
  trail.reset(0.5, 0.3, 'spear', 3, 'balanced');
  assert.equal(trail.mesh.geometry, geometry);
  assert.equal(trail.isDrawn, false);
  trail.addPoint(new THREE.Vector3(3, 1, 5));
  trail.update(1 / 60, eye);
  assert.equal(geometry.drawRange.count, 0);
  trail.addPoint(new THREE.Vector3(4, 1, 6));
  trail.update(1 / 60, eye);
  assert.equal(geometry.drawRange.count, 6);
  trail.update(0.4, eye);
  assert.equal(trail.isDrawn, false);
  trail.dispose(scene);
  assert.equal(scene.children.length, 0);
});

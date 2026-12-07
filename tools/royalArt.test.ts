import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { forgeDelugeSword, relicExitClearance, RoyalRelicForge } from '../src/vfx/RoyalRelicForge.ts';
import { RoyalArtifactTrail } from '../src/vfx/RoyalArtifactTrail.ts';
import { RoyalGoldDust } from '../src/vfx/RoyalGoldDust.ts';
import { DelugeStrikeFX } from '../src/vfx/DelugeStrikeFX.ts';
import { DELUGE_FINALE } from '../src/spells/gateOfBabylon/RoyalDelugePlan.ts';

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
  for (const { mesh, clip, frontReach, span } of [sword, spear, axe, crown]) {
    assert.ok(mesh.geometry.attributes.position.count > 300);
    assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite));
    assert.equal(mesh.geometry.attributes.color.count, mesh.geometry.attributes.position.count);
    assert.ok(mesh.geometry.attributes.aPolish.array.some((x) => x > 1));
    assert.ok(frontReach > 0 && span > 4);
    assert.ok(mesh.geometry.boundingBox!.min.z < -1.8);
    const { color, aPolish: polish } = mesh.geometry.attributes;
    for (let i = 0; i < color.count; i++) {
      if (polish.getX(i) > 1) continue; // gemstone accents
      assert.ok(color.getX(i) >= color.getY(i) && color.getY(i) >= color.getZ(i), 'all base metal is warm gold');
    }
    assert.equal(mesh.material.clippingPlanes![0], clip);
  }
  const other = forge.create('sword');
  assert.equal(sword.mesh.geometry, other.mesh.geometry);
  assert.notEqual(sword.clip, other.clip);
});

test('the finale is a separate gilt greatblade with its actual tip at the contact origin', () => {
  const { mesh, clip } = forgeDelugeSword(DELUGE_FINALE.swordLength);
  const box = mesh.geometry.boundingBox!;
  assert.equal(box.max.z, 0);
  assert.ok(Math.abs(-box.min.z * mesh.scale.z - DELUGE_FINALE.swordLength) < 1e-6);
  assert.ok(-box.min.z * mesh.scale.z > 268, 'the greatblade towers above the arena spires');
  assert.ok((box.max.x - box.min.x) * mesh.scale.x > 96, 'the wide sculpted guard is also built at arena scale');
  assert.equal(mesh.material.transparent, false);
  assert.equal(mesh.material.clippingPlanes![0], clip);
  const { position, color, normal, aPolish } = mesh.geometry.attributes;
  assert.ok(position.count > 2200);
  assert.ok(position.array.every(Number.isFinite) && normal.array.every(Number.isFinite));
  assert.equal(position.count, color.count);
  const alloys = new Set<string>();
  let gems = 0;
  for (let i = 0; i < color.count; i++) {
    if (aPolish.getX(i) > 1) gems++;
    else {
      const [r, g, b] = [color.getX(i), color.getY(i), color.getZ(i)];
      assert.ok(r >= g && g >= b);
      alloys.add(`${r},${g},${b}`);
    }
  }
  assert.ok(gems > 100 && alloys.size >= 6, 'faceted hearts and multiple gold finishes survive batching');
  mesh.geometry.dispose();
  mesh.material.dispose();
});

test('the complete gilt hilt clears the portal plane at showcase and release angles', () => {
  const forge = new RoyalRelicForge();
  const direction = new THREE.Vector3(0, 0, 1);
  const outward = new THREE.Vector3(0.35, -0.21, 0.91).normalize();
  for (const id of ['sword', 'spear', 'axe', 'royal'] as const) {
    const { mesh } = forge.create(id);
    const bounds = mesh.geometry.boundingBox!;
    for (const scale of [0.29, 1.12]) {
      for (const rotation of [new THREE.Quaternion(), new THREE.Quaternion().setFromEuler(new THREE.Euler(1.13, 0.41, 0.34))]) {
        const exit = relicExitClearance(bounds, rotation, outward, direction, scale);
        for (const x of [bounds.min.x, bounds.max.x]) {
          for (const y of [bounds.min.y, bounds.max.y]) {
            for (const z of [bounds.min.z, bounds.max.z]) {
              const point = new THREE.Vector3(x, y, z).applyQuaternion(rotation).multiplyScalar(scale).addScaledVector(direction, exit);
              assert.ok(point.dot(outward) >= 0.025 - 1e-8);
            }
          }
        }
      }
    }
  }
});

test('artifact wake quality limits history and resetting a reused trail clears its previous path', () => {
  const scene = new THREE.Scene();
  const trail = new RoyalArtifactTrail(scene);
  const geometry = trail.mesh.geometry;
  trail.reset(0.84, 0.54, 'sword', 2, 'high', true);
  assert.equal(trail.mesh.material.uniforms.uDelugeProfile.value, 2);
  const eye = new THREE.Vector3(1, 3, 0);
  for (let i = 0; i < 78; i++) {
    trail.addPoint(new THREE.Vector3(i, Math.sin(i / 6), i * 0.9));
    trail.update(0.005, eye);
  }
  const highDraw = geometry.drawRange.count;
  assert.ok(trail.isDrawn && highDraw > 240);
  const frustum = new THREE.Frustum();
  const camera = new THREE.PerspectiveCamera(70, 1, .3, 400);
  camera.updateMatrixWorld();
  const inView = () => frustum.setFromProjectionMatrix(camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse))
    .intersectsObject(trail.mesh);
  assert.ok(trail.mesh.frustumCulled && !inView(), 'the Deluge ribbon is bounded offscreen');
  camera.lookAt(geometry.boundingSphere!.center);
  camera.updateMatrixWorld();
  assert.ok(inView(), 'looking back picks up the same live ribbon');
  trail.setQuality('lite');
  trail.update(0.005, eye);
  assert.ok(geometry.drawRange.count > 0 && geometry.drawRange.count < highDraw);
  trail.reset(0.5, 0.3, 'spear', 3, 'balanced');
  assert.equal(trail.mesh.material.uniforms.uDelugeProfile.value, 0, 'Armory never inherits Deluge trails from the pool');
  assert.equal(trail.mesh.frustumCulled, false);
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


test('celestial dust spreads outside the ribbon, drifts after impact, and expires', () => {
  const dust = new RoyalGoldDust(new THREE.Scene());
  const { geometry } = dust.points;
  const from = new THREE.Vector3(0, 16, 0);
  const end = new THREE.Vector3(0, 16, -20);
  dust.burst(from, new THREE.Vector3(0, 0, -1), 0.9);
  dust.emitAlong(from, end, 0.9, 0);
  dust.update(1 / 60);
  const count = geometry.drawRange.count;
  assert.ok(count >= 18);
  const centers = geometry.attributes.position;
  assert.ok(Array.from({ length: count }, (_, i) => Math.hypot(centers.getX(i), centers.getY(i) - 16)).some((r) => r > 0.9));
  const x = centers.getX(0);
  dust.update(1 / 60);
  assert.ok(count === geometry.drawRange.count && x !== centers.getX(0));
  dust.update(0.65);
  assert.equal(dust.points.visible, false);
  assert.equal(geometry.drawRange.count, 0);
});

test('gold emission is spaced along the trace and shares a fixed pool at every graphics quality', () => {
  const scene = new THREE.Scene();
  const dust = new RoyalGoldDust(scene);
  const start = new THREE.Vector3();
  const end = new THREE.Vector3(0, 0, -37);
  const sample = (chunks: number) => {
    dust.clear();
    let next = 0;
    for (let i = 0; i < chunks; i++) {
      next = dust.emitAlong(start.clone().lerp(end, i / chunks), start.clone().lerp(end, (i + 1) / chunks), 0.5, next);
    }
    dust.update(0.01);
    return dust.points.geometry.drawRange.count;
  };
  dust.setQuality('high');
  const high = sample(1);
  assert.equal(sample(11), high);
  dust.setQuality('lite');
  assert.ok(sample(11) < high);
  for (let i = 0; i < 1000; i++) dust.burst(start, new THREE.Vector3(0, 0, -1), 0.5);
  dust.update(0.01);
  assert.ok(dust.points.geometry.drawRange.count <= 208);
  assert.equal(scene.children.length, 1);
  dust.clear();
  assert.equal(dust.points.visible, false);
  assert.equal(dust.points.geometry.drawRange.count, 0);
});


test('the longer Deluge gets its own gold budget, sheds on the aperture rim and keeps Primary gold intact', () => {
  const scene = new THREE.Scene();
  const primary = new RoyalGoldDust(scene);
  const deluge = new RoyalGoldDust(scene, 'deluge');
  const point = new THREE.Vector3(0, 5, 0);
  const normal = new THREE.Vector3(0, 0, -1);
  primary.setQuality('lite');
  primary.burst(point, normal, 1);
  primary.update(.01);
  const count = primary.points.geometry.drawRange.count;
  assert.equal(count, 8);
  deluge.setQuality('high');
  deluge.shedRim(point, normal, 4, .5);
  deluge.update(.01);
  const geo = deluge.points.geometry;
  assert.equal(geo.drawRange.count, 11);
  assert.ok(geo.attributes.position.getX(0) !== 0);
  const rim = geo.attributes.position;
  for (let i = 0; i < geo.drawRange.count; i++) {
    assert.ok(Math.hypot(rim.getX(i), rim.getY(i) - 5) > 2.6);
  }
  for (let i = 0; i < 160; i++) deluge.burst(point, normal, 1);
  deluge.update(.01);
  assert.equal(geo.drawRange.count, 1120);
  deluge.setQuality('lite');
  deluge.update(.01);
  assert.equal(geo.drawRange.count, 352);
  assert.equal(primary.points.geometry.drawRange.count, count);
  assert.equal(scene.children.length, 2, 'one draw per bank, not one mesh per gold mote');
  assert.equal(deluge.points.material.fragmentShader, primary.points.material.fragmentShader);
  deluge.update(.89);
  assert.equal(deluge.points.visible, false);
  primary.clear();
  deluge.clear();
  assert.ok([primary, deluge].every(bank => !bank.points.visible && bank.points.geometry.drawRange.count === 0));
  primary.dispose();
  deluge.dispose();
  assert.equal(scene.children.length, 0);
});


test('Deluge contact flecks originate at the sweep and spear ejects a narrow back-spray', () => {
  const dust = new RoyalGoldDust(new THREE.Scene(), 'deluge');
  const point = new THREE.Vector3(20, 37, -18);
  const normal = new THREE.Vector3(0, 0, 1);
  const incoming = new THREE.Vector3(.18, .11, -1).normalize();
  dust.impact(point, normal, incoming, 'spear');
  const geo = dust.points.geometry;
  const start = point.clone().addScaledVector(normal, .04);
  const sample = new THREE.Vector3();
  dust.update(0);
  assert.ok(geo.drawRange.count > 0);
  for (let i = 0; i < geo.drawRange.count; i++) {
    assert.ok(sample.fromBufferAttribute(geo.attributes.position, i).distanceTo(start) < 1e-5);
  }
  dust.update(.033);
  for (let i = 0; i < geo.drawRange.count; i++) {
    sample.fromBufferAttribute(geo.attributes.position, i).sub(start).normalize();
    assert.ok(sample.dot(incoming) < -.90 && sample.dot(normal) > 0);
  }
  dust.dispose();
});

test('the instanced strike bank stays bounded under multiple surfaces and protects the break beat', () => {
  const scene = new THREE.Scene();
  const fx = new DelugeStrikeFX(scene);
  const point = new THREE.Vector3(0, 32, -35);
  const incoming = new THREE.Vector3(0, 0, -1);
  const normal = incoming.clone().negate();
  for (const [quality, cap] of [['high', 24], ['balanced', 15], ['lite', 9]] as const) {
    fx.clear();
    fx.setQuality(quality);
    fx.emit(point, normal, incoming, 'break', 'body', 0, 1);
    let peak = 0;
    for (let i = 1; i <= 53; i++) {
      const t = i * .005;
      for (const surface of ['body', 'hex', 'stone'] as const) {
        fx.emit(point, normal, incoming, 'sword', surface, t, i);
        fx.emit(point, normal, incoming, 'axe', surface, t, i);
      }
      fx.update(t);
      peak = Math.max(peak, fx.mesh.count);
      const data = fx.mesh.geometry.attributes.aStrike;
      assert.ok(Array.from({ length: fx.mesh.count }, (_, j) => data.getY(j)).includes(3));
    }
    assert.ok(peak >= 7 && peak <= cap);
    assert.equal(scene.children.length, 1);
    fx.update(.6);
    assert.equal(fx.mesh.visible, false);
  }
  fx.dispose();
  assert.equal(scene.children.length, 0);
});

import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { GATE_OF_BABYLON as gate, ROYAL_VARIANT_SPECS as variants } from '../src/spells/gateOfBabylon/GateOfBabylonConfig.ts';
import { buildCascadeFormation, buildFanFormation, sampleRevealPose } from '../src/spells/gateOfBabylon/GateOrbitMath.ts';
import { formationForTrigger, nextRoyalFormation, planRoyalReleases } from '../src/spells/gateOfBabylon/RoyalVolleyMath.ts';
import { sweptContactWindow, sphereEntryFraction } from '../src/combat/FlightContact.ts';
import { apertureReadability, gateLayoutCost, projectGateFootprint, royalRelicDisplayRotation } from '../src/spells/gateOfBabylon/GateView.ts';

const near = (a: number, b: number, epsilon = 1e-8) => assert.ok(Math.abs(a - b) < epsilon, `${a} ≠ ${b}`);

test('next formation points to the same accepted trigger that creates it', () => {
  for (let accepted = 0; accepted < 65; accepted++) {
    const next = nextRoyalFormation(accepted, gate.formationEvery);
    assert.ok(next.remaining > 0 && next.remaining <= gate.formationEvery);
    assert.equal(formationForTrigger(accepted + next.remaining, gate.formationEvery), next.name);
    for (let i = 1; i < next.remaining; i++) assert.equal(formationForTrigger(accepted + i, gate.formationEvery), null);
  }
  assert.deepEqual([8, 16, 24, 32].map((n) => formationForTrigger(n, gate.formationEvery)), ['cascade', 'fan', 'cascade', 'fan']);
});

test('Cascade releases in slot order for every mixture of relics, without moving its opening cues', () => {
  const specs = Object.values(variants);
  const formation = buildCascadeFormation(gate.cascadeShots, gate.cascadeOpenDelay);
  for (let mask = 0; mask < specs.length ** formation.length; mask++) {
    const beats = formation.map((shot, i) => ({ ...specs[(mask >> (2 * i)) & 3], openDelay: shot.delay }));
    const alone = planRoyalReleases(beats, gate.royalRevealDelay, null);
    const cascade = planRoyalReleases(beats, gate.royalRevealDelay, gate.cascadeDelay);
    cascade.forEach((beat, i) => {
      near(beat.start, alone[i].start);
      near(beat.peekStart, alone[i].peekStart);
      assert.ok(beat.launchAt + 1e-8 >= alone[i].launchAt);
      near(beat.launchAt, cascade[0].launchAt + i * gate.cascadeDelay);
      near(beat.launchAt - beat.snapStart, alone[i].launchAt - alone[i].snapStart);
    });
  }
});

test('Fan releases together without collapsing the aim spread', () => {
  const formation = buildFanFormation(gate.fanShots, gate.fanSpreadDeg);
  const fan = planRoyalReleases(formation.map((shot, i) => ({ ...Object.values(variants)[i], openDelay: shot.delay })), gate.royalRevealDelay, 0);
  assert.ok(formation[0].angleOffset < 0 && formation.at(-1)!.angleOffset > 0);
  for (const beat of fan) near(beat.launchAt, fan[0].launchAt);
});

test('common single relics release earlier while rare releases keep a longer silhouette reveal', () => {
  const beats = Object.fromEntries(Object.entries(variants).map(([id, spec]) => [id, planRoyalReleases([{ ...spec, openDelay: 0 }], gate.royalRevealDelay, null)[0]]));
  assert.ok(beats.spear.launchAt < beats.sword.launchAt && beats.sword.launchAt < 0.48);
  assert.ok(beats.axe.launchAt > beats.sword.launchAt && beats.royal.launchAt > beats.axe.launchAt);
});

test('peek, windup, snap and flight hand off without a jump in the staged pose', () => {
  const spec = variants.sword;
  const [timeline] = planRoyalReleases([{ ...spec, openDelay: 0 }], gate.royalRevealDelay, null);
  const pose = (t: number) => sampleRevealPose(t, timeline, { ...spec, releaseDistance: spec.launchOffset });
  for (const boundary of [timeline.drawnStart, timeline.peekStart, timeline.windupStart, timeline.snapStart, timeline.launchAt]) {
    const a = pose(boundary - 1e-7);
    const b = pose(boundary);
    for (const key of ['distance', 'pitch', 'scale', 'profile', 'charge', 'extraction'] as const) near(a[key], b[key], 2e-5);
  }
  assert.equal(pose(timeline.drawnStart).extraction, 0);
  assert.equal(pose(timeline.peekStart + 0.045).extraction, 1);
  assert.equal(pose(timeline.peekStart + 0.045).profile, 1);
  assert.equal(pose(timeline.snapStart).charge, 1);
  assert.equal(pose(timeline.launchAt).profile, 0);
  assert.equal(pose(timeline.launchAt).charge, 0);
});

test('a fast grazing Spear still contacts the boss if both sampled positions lie outside', () => {
  const start = { x: 3, y: 0, z: 4.76 };
  const end = { x: 3, y: 0, z: -4.76 };
  const radius = 3.2 + variants.spear.radius + 1.2;
  const fraction = sphereEntryFraction(start, end, { x: 0, y: 0, z: 0 }, radius);
  assert.ok(fraction !== null && fraction > 0 && fraction < 0.5);
  near(Math.hypot(3, start.z + fraction * (end.z - start.z)), radius);
});

test('swept sphere handles start-overlap, no-motion and a path that misses', () => {
  const center = new THREE.Vector3();
  assert.equal(sphereEntryFraction(center, center, center, 1), 0);
  assert.equal(sphereEntryFraction(new THREE.Vector3(2, 0, 0), new THREE.Vector3(2, 0, 0), center, 1), null);
  assert.equal(sphereEntryFraction(new THREE.Vector3(-6, 2, 0), new THREE.Vector3(6, 2, 0), center, 1), null);
  assert.equal(sphereEntryFraction(new THREE.Vector3(2, 0, 0), new THREE.Vector3(6, 0, 0), center, 1), null);
  near(sphereEntryFraction(new THREE.Vector3(-6, 0, 0), new THREE.Vector3(6, 0, 0), center, 1)!, 5 / 12);
});

test('a moving boss can cross the segment between samples without overlapping either endpoint', () => {
  const from = { x: 0, y: 0, z: 6 };
  const to = { x: 0, y: 0, z: -6 };
  const centerStart = { x: -7, y: 0, z: 0 };
  const centerEnd = { x: 7, y: 0, z: 0 };
  const { bodyFraction, shieldDistance } = sweptContactWindow(from, to, centerStart, centerEnd, 4.74, Infinity);
  assert.ok(bodyFraction !== null && bodyFraction > 0 && bodyFraction < 0.5);
  near(shieldDistance, 12 * bodyFraction);
});

test('only panels before the nearer of body and cover may absorb a relic', () => {
  const from = { x: 0, y: 0, z: 9 };
  const to = { x: 0, y: 0, z: -1 };
  const body = { x: 0, y: 0, z: 0 };
  const clear = sweptContactWindow(from, to, body, body, 4, Infinity);
  near(clear.bodyFraction!, 0.5);
  near(clear.shieldDistance, 5);
  const blocked = sweptContactWindow(from, to, body, body, 4, 3);
  assert.equal(blocked.bodyFraction, null);
  assert.ok(blocked.shieldDistance < 3);
  near(sweptContactWindow(from, to, body, body, 4, 8).shieldDistance, 5);
});

test('the short aperture exit is a shot segment even if no flight time remains this frame', () => {
  const origin = { x: 0, y: 0, z: 0 };
  const release = { x: 0, y: 0, z: 0.22 };
  const body = { x: 0, y: 0, z: 4.86 };
  const clear = sweptContactWindow(origin, release, body, body, 4.74, Infinity);
  near(clear.bodyFraction!, 0.12 / 0.22);
  near(clear.shieldDistance, 0.12);
  assert.equal(sweptContactWindow(origin, release, body, body, 4.74, 0.08).bodyFraction, null);
});

test('reticle protection uses the whole projected aperture, including in portrait', () => {
  const aspect = 390 / 680;
  const center = { x: 0.31, y: 0, radiusX: 0.32, radiusY: 0.18 };
  const side = { ...center, x: 0.67, y: 0.36, radiusX: 0.22, radiusY: 0.13 };
  assert.ok(apertureReadability(center, aspect) <= 0.15);
  assert.equal(apertureReadability(side, aspect), 1);
  assert.ok(gateLayoutCost(center, [], aspect) > gateLayoutCost(side, [], aspect));
  assert.ok(gateLayoutCost(side, [side], aspect) > gateLayoutCost(side, [], aspect));
});

test('projection uses the actual camera matrix, including camera roll and portrait scale', () => {
  const camera = new THREE.PerspectiveCamera(83, 390 / 680, 0.08, 400);
  camera.position.set(1, 8, -4);
  camera.rotation.set(0.17, 0.22, -0.25);
  camera.updateMatrixWorld();
  const point = new THREE.Vector3(1, -2, -10).applyMatrix4(camera.matrixWorld);
  const ndc = point.clone().project(camera);
  const footprint = projectGateFootprint(camera, point, 1)!;
  near(footprint.x, ndc.x);
  near(footprint.y, ndc.y);
  near(footprint.radiusY / footprint.radiusX, camera.aspect);
  assert.equal(projectGateFootprint(camera, new THREE.Vector3(0, 0, 3).applyMatrix4(camera.matrixWorld), 1), null);
});

test('the display pose frames the broad face and points diagonally inboard on either side', () => {
  const camera = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.35, 1.4, 0.18));
  const inverse = camera.clone().invert();
  for (const spec of Object.values(variants)) {
    for (const side of [-1, 1]) {
      const orientation = royalRelicDisplayRotation(camera, side, spec.id);
      const tip = new THREE.Vector3(0, 0, 1).applyQuaternion(orientation).applyQuaternion(inverse);
      const front = new THREE.Vector3(0, 1, 0).applyQuaternion(orientation).applyQuaternion(inverse);
      assert.ok(tip.y > 0.68 && tip.x * side < -0.39 && Math.abs(tip.z) < 0.18);
      assert.ok(front.z > 0.95);
    }
  }
});

import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { RoyalDeluge } from '../src/combat/RoyalDeluge.ts';
import type { MagicBolt, BoltSpawnOptions } from '../src/combat/ProjectileSystem.ts';
import { resolveRevealStage } from '../src/spells/gateOfBabylon/GateOrbitMath.ts';
import {
  buildDelugeCanopy, DELUGE_RELICS, DELUGE_SHOTS, DELUGE_WAVES, ROYAL_DELUGE,
  delugeFrame, delugeFreeHeading, placeDelugeSite,
} from '../src/spells/gateOfBabylon/RoyalDelugePlan.ts';

const near = (a: number, b: number, tolerance = 1e-8) => assert.ok(Math.abs(a - b) <= tolerance, `${a} ≠ ${b}`);

const setup = (aspect = 16 / 9) => {
  const camera = new THREE.PerspectiveCamera(74, aspect, .3, 3200);
  camera.position.set(-120, 218, 92);
  camera.rotation.set(.06, -.19, .015, 'YXZ');
  camera.updateMatrixWorld();
  return camera;
};

test('score has three distinct crossing volleys and one Royal Treasure in two seconds', () => {
  assert.equal(DELUGE_SHOTS.length, 20);
  assert.deepEqual(DELUGE_WAVES.map((_, i) => DELUGE_SHOTS.filter(s => s.wave === i).length), [6, 7, 6, 1]);
  for (let i = 0; i < DELUGE_SHOTS.length; i++) {
    const shot = DELUGE_SHOTS[i];
    assert.ok(shot.fireAt <= 2);
    assert.ok(i === 0 || DELUGE_SHOTS[i - 1].fireAt < shot.fireAt);
    const { drawDelay, drawTime } = DELUGE_WAVES[shot.wave];
    const peak = shot.opensAt + drawDelay + drawTime;
    assert.ok(peak < (shot.wave === 3 ? shot.fireAt - DELUGE_WAVES[3].windUp - DELUGE_WAVES[3].snap : ROYAL_DELUGE.chargeSeconds));
  }
  assert.ok(DELUGE_SHOTS.filter(s => s.wave === 0).every(s => s.variant === 'spear'));
  const swords = DELUGE_SHOTS.filter(s => s.wave === 1);
  assert.ok(swords.every((s, i) => s.variant === 'sword' && (i === 0 || s.x > swords[i - 1].x)));
  assert.ok(DELUGE_SHOTS.filter(s => s.wave === 2).every(s => s.y >= .5));
  assert.equal(DELUGE_SHOTS.at(-1)!.variant, 'royal');
  assert.ok(DELUGE_SHOTS.at(-1)!.radius > Math.max(...DELUGE_SHOTS.slice(0, -1).map(s => s.radius)) * 1.5);
  near(DELUGE_SHOTS.reduce((damage, s) => damage + DELUGE_RELICS[s.variant].damage, 0), 166.25);
});

test('each preset retains both shoulders, an irregular ceiling, and space around the reticle', () => {
  const canopy = buildDelugeCanopy();
  assert.deepEqual(canopy, buildDelugeCanopy());
  for (const quality of Object.keys(ROYAL_DELUGE.portalBudget) as (keyof typeof ROYAL_DELUGE.portalBudget)[]) {
    const subset = canopy.slice(0, ROYAL_DELUGE.portalBudget[quality] - DELUGE_SHOTS.length);
    assert.equal(subset.length + DELUGE_SHOTS.length, ROYAL_DELUGE.portalBudget[quality]);
    assert.ok(subset.filter(s => s.x > .4).length > 8);
    assert.ok(subset.filter(s => s.x < -.4).length > 8);
    assert.ok(subset.filter(s => s.y > .68).length > 8);
    assert.ok(subset.every(s => Math.abs(s.x) >= .27 || s.y >= .38));
    assert.ok(Math.max(...subset.map(s => s.depth)) - Math.min(...subset.map(s => s.depth)) > 55);
  }
  for (const [aspect, fp] of [[16 / 9, false], [16 / 9, true], [390 / 680, true], [360 / 800, false]] as const) {
    const camera = setup(aspect);
    const frame = delugeFrame(camera, fp);
    for (const shot of DELUGE_SHOTS) {
      const world = new THREE.Vector3();
      const radius = placeDelugeSite(shot, frame, world);
      const ndc = world.clone().project(camera);
      near(ndc.x, shot.x); near(ndc.y, shot.y);
      const rim = world.clone().addScaledVector(frame.up, radius * .78).project(camera);
      assert.ok(rim.y < 1.02);
      assert.ok(ndc.z > -1 && ndc.z < 1);
    }
  }
});

test('free directions cross the aimed ray from distinct lanes and do not depend on a live camera', () => {
  const camera = setup();
  const frame = delugeFrame(camera, false);
  const point = frame.eye.clone().addScaledVector(frame.forward, 120);
  const left = DELUGE_SHOTS[0], right = DELUGE_SHOTS[1];
  const a = new THREE.Vector3(), b = new THREE.Vector3();
  placeDelugeSite(left, frame, a); placeDelugeSite(right, frame, b);
  const headingA = delugeFreeHeading(a, point, frame, left);
  const headingB = delugeFreeHeading(b, point, frame, right);
  assert.ok(headingA.dot(frame.right) > 0 && headingB.dot(frame.right) < 0);
  camera.position.addScalar(80);
  camera.rotation.y += Math.PI;
  assert.deepEqual(delugeFreeHeading(a, point, frame, left).toArray(), headingA.toArray());
  const crown = DELUGE_SHOTS.at(-1)!;
  placeDelugeSite(crown, frame, b);
  near(delugeFreeHeading(b, point, frame, crown).dot(point.clone().sub(b).normalize()), 1);
});

function fixture(aspect?: number) {
  const scene = new THREE.Scene();
  const camera = setup(aspect);
  const bolts: MagicBolt[] = [];
  const sounds: number[] = [];
  let aim = (): { mode: 'homing' | 'free'; focus: THREE.Vector3 } => ({ mode: 'homing', focus: target.pos.clone() });
  const target = { pos: camera.position.clone().addScaledVector(camera.getWorldDirection(new THREE.Vector3()), 145), vel: new THREE.Vector3(), radius: 2.64 };
  const deluge = new RoyalDeluge(scene,
    { raycast: () => null, checkSphereHit: () => null },
    {
      spawnBolt: (opts: BoltSpawnOptions) => {
        assert.equal(opts.royalDeluge, true);
        const bolt = {
          ...opts, active: true, pos: opts.origin.clone(), vel: new THREE.Vector3(),
          stagedReveal: { ...opts.royalReveal!, age: 0, hoverRotation: new THREE.Quaternion() },
        } as MagicBolt;
        bolts.push(bolt);
        return bolt;
      },
      removeBoltByRef: (bolt) => { const i = bolts.indexOf(bolt); if (i >= 0) bolts.splice(i, 1); },
      bossTarget: () => target,
    },
    { playRoyalDelugeSeal: beat => sounds.push(beat), playRoyalDelugeWave: wave => sounds.push(10 + wave),
      playGateOfBabylonGlint: () => {}, playGateOfBabylonLaunch: () => {} },
  );
  function step(held = true, legal = true, dt = 1 / 60, mana = true) {
    const fired = deluge.update(dt, 1, held, legal, mana, camera, aspect !== undefined, aim);
    for (const bolt of bolts) {
      const reveal = bolt.stagedReveal;
      if (!reveal) continue;
      reveal.age += dt;
      if (resolveRevealStage(reveal.age + 1e-9, reveal.timeline) === 'flight') {
        const point = reveal.anchor(0)!;
        reveal.onLaunch(point, reveal.aim(point).direction);
        bolt.stagedReveal = null;
      }
    }
    return fired;
  }
  const apertures = scene.getObjectByName('royal-deluge-apertures') as THREE.InstancedMesh;
  const foil = scene.getObjectByName('royal-deluge-foil') as THREE.Mesh<THREE.InstancedBufferGeometry>;
  return { scene, camera, bolts, deluge, sounds, step, apertures, foil, target,
    free: () => { aim = () => ({ mode: 'free', focus: camera.position.clone().addScaledVector(camera.getWorldDirection(new THREE.Vector3()), 200) }); } };
}

test('held presentation is harmless until the four ordered releases, independent of quality and camera', () => {
  for (const dt of [1 / 60, 1 / 25]) {
    const { camera, deluge, bolts, step, sounds, apertures, foil, free } = fixture(390 / 680);
    for (let i = 0; i < 2.5 / dt; i++) assert.equal(step(true, true, dt), false);
    assert.equal(bolts.length, 19);
    assert.ok(bolts.every(b => b.stagedReveal && resolveRevealStage(b.stagedReveal.age, b.stagedReveal.timeline) === 'peek'));
    assert.deepEqual(sounds, [0, 1, 2]);
    assert.equal(deluge.charge, 1);
    assert.ok(step(false, true, dt));
    assert.equal(deluge.hud.cooldown, 9);
    assert.equal(deluge.hud.lockedAim, 'homing');
    assert.equal(bolts.length, 20);
    const origin = bolts[0].stagedReveal!.anchor(0)!.clone();
    const matrix = new THREE.Matrix4();
    apertures.getMatrixAt(0, matrix);
    const frozen = matrix.clone();
    free();
    camera.rotation.y += Math.PI;
    camera.position.x += 250;
    step(false, false, dt);
    assert.equal(bolts[0].stagedReveal!.aim(origin).mode, 'homing');
    for (const [quality, portals] of Object.entries(ROYAL_DELUGE.portalBudget)) {
      deluge.setQuality(quality as keyof typeof ROYAL_DELUGE.portalBudget);
      assert.equal(apertures.count, portals);
      assert.equal(bolts.length, 20);
      assert.ok(foil.geometry.instanceCount <= 296);
      apertures.getMatrixAt(0, matrix);
      assert.ok(matrix.equals(frozen));
      assert.ok(bolts[0].stagedReveal!.anchor(0)!.equals(origin));
    }
    for (let i = 0; i < 2.6 / dt; i++) step(false, false, dt);
    assert.ok(bolts.every(b => !b.stagedReveal));
    assert.deepEqual(sounds, [0, 1, 2, 10, 11, 12, 13]);
    assert.equal(apertures.visible, false);
    assert.equal(foil.visible, false);
    assert.equal(deluge.hud.committed, false);
    assert.equal(step(), false);
    deluge.dispose();
  }
});

test('early release, interruption and reset cannot fire or leave hidden live relics', () => {
  const { deluge, scene, bolts, step, apertures, foil, free } = fixture();
  assert.equal(step(true, true, 1 / 60, false), false);
  assert.equal(bolts.length, 0);
  for (let i = 0; i < 24; i++) step();
  assert.equal(step(false), false);
  assert.equal(deluge.hud.cooldown, 0);
  assert.equal(bolts.length, 0);
  for (let i = 0; i < 60; i++) step();
  assert.equal(deluge.charge, 1);
  deluge.cancelCharge();
  for (let i = 0; i < 20; i++) step();
  assert.equal(deluge.charge, 0, 'interrupted hold needs a new press');
  assert.equal(apertures.visible, false);
  assert.equal(bolts.length, 0);
  assert.equal(step(false), false);
  for (let i = 0; i < 60; i++) step();
  free();
  assert.equal(step(false), true);
  assert.equal(deluge.hud.lockedAim, 'free');
  deluge.reset();
  assert.equal(bolts.length, 0);
  assert.equal(apertures.visible, false);
  assert.equal(foil.visible, false);
  assert.equal(deluge.hud.cooldown, 0);
  deluge.dispose();
  assert.equal(scene.children.length, 0);
});

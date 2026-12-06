import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { RoyalDelugeBurst } from '../src/vfx/RoyalDelugeBurst.ts';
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

test('score releases 48 real relics in three crossing ranks and one earned finisher', () => {
  assert.equal(DELUGE_SHOTS.length, 48);
  assert.deepEqual(DELUGE_WAVES.map((_, i) => DELUGE_SHOTS.filter(s => s.wave === i).length), [12, 16, 19, 1]);
  for (let i = 0; i < DELUGE_SHOTS.length; i++) {
    const shot = DELUGE_SHOTS[i];
    assert.ok(shot.fireAt < 2.2);
    assert.ok(i === 0 || DELUGE_SHOTS[i - 1].fireAt < shot.fireAt);
    const { drawDelay, drawTime } = DELUGE_WAVES[shot.wave];
    const peak = shot.opensAt + drawDelay + drawTime;
    assert.ok(peak < (shot.wave === 3 ? shot.fireAt - DELUGE_WAVES[3].windUp - DELUGE_WAVES[3].snap : ROYAL_DELUGE.chargeSeconds));
  }
  const spears = DELUGE_SHOTS.filter(s => s.wave === 0);
  for (let i = 0; i < spears.length; i += 2) {
    const [a, b] = spears.slice(i, i + 2);
    assert.equal(a.variant, 'spear'); assert.equal(b.variant, 'spear');
    assert.ok(a.x < 0 && b.x > 0);
    assert.ok(Math.abs(a.opensAt - b.opensAt) < .025);
    near(b.fireAt - a.fireAt, DELUGE_WAVES[0].rake);
  }
  assert.equal(DELUGE_SHOTS.filter(s => s.accentPan !== undefined).length, 18, 'score one clang per packet');
  const swords = DELUGE_SHOTS.filter(s => s.wave === 1);
  assert.ok(swords.every((s, i) => s.variant === 'sword' && (i === 0 || s.x > swords[i - 1].x)));
  const overhead = DELUGE_SHOTS.filter(s => s.wave === 2);
  assert.ok(overhead.every(s => s.y >= .6));
  assert.equal(overhead.filter(s => s.variant === 'axe').length, 5);
  const latestRain = overhead.at(-1)!.fireAt;
  assert.ok(latestRain < DELUGE_SHOTS.at(-1)!.fireAt - .45);
  assert.equal(DELUGE_SHOTS.at(-1)!.variant, 'royal');
  assert.ok(DELUGE_SHOTS.at(-1)!.radius > Math.max(...DELUGE_SHOTS.slice(0, -1).map(s => s.radius)) * 1.5);
  near(DELUGE_SHOTS.reduce((damage, s) => damage + DELUGE_RELICS[s.variant].damage, 0), 169.35);
});

test('each preset retains both shoulders, an irregular ceiling, and space around the reticle', () => {
  const canopy = buildDelugeCanopy();
  assert.deepEqual(canopy, buildDelugeCanopy());
  for (const side of [-1, 1]) {
    const onSide = canopy.filter(s => Math.sign(s.x) === side);
    const bottom = onSide.filter(s => s.y < .25);
    const top = onSide.filter(s => s.y > .88);
    assert.ok(Math.min(...top.map(s => s.opensAt)) > Math.min(...bottom.map(s => s.opensAt)) + .19);
  }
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
      near(ndc.x, shot.x);
      near(ndc.y, shot.y * frame.canopyHeight - frame.canopyDrop);
      if (aspect < .65) assert.ok(ndc.y < .64); // Leave room for stacked boss bar on phones.
      assert.ok(Math.abs(ndc.x) > .12 || Math.abs(ndc.y) > .32);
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
  const accents: number[] = [];
  const launched: number[] = [];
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
      playGateOfBabylonGlint: () => {}, playGateOfBabylonLaunch: (_, pan) => accents.push(pan) },
    wave => launched.push(wave),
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
  const opening = scene.getObjectByName('royal-deluge-opening-fronts') as THREE.Mesh<THREE.InstancedBufferGeometry>;
  const muzzle = scene.getObjectByName('royal-deluge-crown-muzzle')!;
  return { scene, camera, bolts, deluge, sounds, accents, launched, step, apertures, opening, foil, muzzle, target,
    free: () => { aim = () => ({ mode: 'free', focus: camera.position.clone().addScaledVector(camera.getWorldDirection(new THREE.Vector3()), 200) }); } };
}

test('held presentation is harmless until the four ordered releases, independent of quality and camera', () => {
  for (const dt of [1 / 60, 1 / 25]) {
    const { camera, deluge, bolts, step, sounds, accents, launched, apertures, opening, foil, muzzle, free } = fixture(390 / 680);
    for (let i = 0; i < 2.5 / dt; i++) assert.equal(step(true, true, dt), false);
    assert.equal(bolts.length, 47);
    assert.ok(bolts.every(b => b.stagedReveal && resolveRevealStage(b.stagedReveal.age, b.stagedReveal.timeline) === 'peek'));
    assert.deepEqual(sounds, [0, 1, 2]);
    assert.equal(deluge.charge, 1);
    assert.equal(deluge.hud.fired, 0);
    assert.equal(muzzle.visible, false);
    assert.ok(step(false, true, dt));
    assert.equal(deluge.hud.cooldown, 9);
    assert.equal(deluge.hud.lockedAim, 'homing');
    assert.equal(bolts.length, 48);
    const origin = bolts[0].stagedReveal!.anchor(0)!.clone();
    const matrix = new THREE.Matrix4();
    apertures.getMatrixAt(0, matrix);
    const frozen = matrix.clone();
    free();
    camera.rotation.y += Math.PI;
    camera.position.x += 250;
    step(false, false, dt);
    assert.equal(bolts[0].stagedReveal!.aim(origin).mode, 'homing');
    for (const [index, [quality, portals]] of Object.entries(ROYAL_DELUGE.portalBudget).entries()) {
      deluge.setQuality(quality as keyof typeof ROYAL_DELUGE.portalBudget);
      assert.equal(apertures.count, portals);
      assert.equal(bolts.length, 48);
      assert.equal(foil.geometry.instanceCount, [600, 116, 35][index]);
      assert.equal(opening.geometry.instanceCount, [6, 4, 2][index]);
      apertures.getMatrixAt(0, matrix);
      assert.ok(matrix.equals(frozen));
      assert.ok(bolts[0].stagedReveal!.anchor(0)!.equals(origin));
    }
    for (let i = 0; i < 1.78 / dt; i++) step(false, false, dt);
    assert.equal(deluge.hud.fired, 47);
    assert.equal(muzzle.visible, false, 'no fake muzzle on the draw');
    for (let i = 0; i < .42 / dt; i++) step(false, false, dt);
    assert.equal(deluge.hud.fired, 48);
    assert.ok(bolts.every(b => !b.stagedReveal));
    assert.ok(muzzle.visible, 'true muzzle on launch');
    assert.deepEqual(sounds, [0, 1, 2, 10, 11, 12, 3, 13]);
    assert.deepEqual(launched, [0, 1, 2, 3]);
    assert.equal(accents.length, 18);
    for (let i = 0; i < 1 / dt; i++) step(false, false, dt);
    assert.equal(muzzle.visible, false);
    assert.equal(apertures.visible, false);
    assert.equal(foil.visible, false);
    assert.equal(deluge.hud.committed, false);
    assert.equal(step(), false);
    deluge.dispose();
  }
});

test('early release, interruption and reset cannot fire or leave hidden live relics', () => {
  const { deluge, scene, bolts, step, apertures, opening, foil, muzzle, free } = fixture();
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
  assert.equal(opening.visible, false);
  assert.equal(muzzle.visible, false);
  assert.equal(deluge.hud.cooldown, 0);
  deluge.dispose();
  assert.equal(scene.children.length, 0);
});


test('crown pressure fronts and light are reusable, contact-aligned, and clear cleanly', () => {
  const scene = new THREE.Scene();
  const burst = new RoyalDelugeBurst(scene, 'crown');
  const halo = scene.getObjectByName('crown') as THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;
  const light = scene.children.find(object => object instanceof THREE.PointLight) as THREE.PointLight;
  const point = new THREE.Vector3(18, 43, -20);
  const normal = new THREE.Vector3(1, 1, 1).normalize();
  assert.equal(light.intensity, 0);
  assert.equal(halo.visible, false);
  burst.ignite(point, normal, 'body', 15);
  assert.ok(halo.visible && light.intensity > 0);
  near(halo.position.clone().sub(point).dot(normal), .23);
  assert.equal(halo.material.uniforms.uMode.value, 1);
  burst.update(.18);
  assert.ok(halo.visible && light.intensity > 0);
  burst.update(.51);
  assert.equal(halo.visible, false);
  assert.equal(light.intensity, 0);
  burst.setQuality('lite');
  burst.ignite(point, normal, 'hex', 11);
  assert.ok(halo.visible);
  assert.equal(halo.material.uniforms.uMode.value, 3);
  assert.equal(halo.geometry.instanceCount, 3);
  assert.equal(light.visible, false);
  burst.clear();
  assert.equal(halo.visible, false);
  assert.equal(light.intensity, 0);
  burst.dispose();
  assert.equal(scene.children.length, 0);
});

import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { RoyalDelugeBurst } from '../src/vfx/RoyalDelugeBurst.ts';
import { RoyalDeluge } from '../src/combat/RoyalDeluge.ts';
import type { MagicBolt, BoltSpawnOptions } from '../src/combat/ProjectileSystem.ts';
import { resolveRevealStage } from '../src/spells/gateOfBabylon/GateOrbitMath.ts';
import {
  DELUGE_DRAW_ORDER, DELUGE_RELICS, DELUGE_SHOTS, DELUGE_SITES, DELUGE_WAVES, ROYAL_DELUGE,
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

test('the 4.5-second score fires every 88 ms, with at most one shot staging or closing in a slot', () => {
  assert.equal(DELUGE_SHOTS.length, 48);
  assert.deepEqual(DELUGE_WAVES.map((_, i) => DELUGE_SHOTS.filter(s => s.wave === i).length), [12, 16, 19, 1]);
  const lastClosing = new Map<number, number>();
  let maxOpen = 0;
  for (const shot of DELUGE_DRAW_ORDER) {
    const beat = DELUGE_WAVES[shot.wave];
    assert.ok(shot.opensAt >= 0 && shot.opensAt < shot.fireAt && shot.fireAt < shot.closesAt);
    assert.ok((lastClosing.get(shot.slot) ?? 0) <= shot.opensAt, 'a reused slot must already be dark');
    near(shot.opensAt + beat.drawDelay + beat.drawTime + beat.peek + beat.windUp + beat.snap, shot.fireAt);
    lastClosing.set(shot.slot, shot.closesAt);
    maxOpen = Math.max(maxOpen, DELUGE_SHOTS.filter(s => s.opensAt <= shot.opensAt && shot.opensAt < s.closesAt).length);
  }
  assert.ok(maxOpen <= 9);
  near(DELUGE_SHOTS[0].fireAt, .36);
  for (let i = 1; i < DELUGE_SHOTS.length; i++) near(DELUGE_SHOTS[i].fireAt - DELUGE_SHOTS[i - 1].fireAt, .088);
  const crown = DELUGE_SHOTS.at(-1)!;
  assert.ok(crown.fireAt >= 4.48 && crown.fireAt <= ROYAL_DELUGE.durationSeconds);
  assert.ok(crown.closesAt <= ROYAL_DELUGE.durationSeconds + ROYAL_DELUGE.settleSeconds);
  assert.equal(crown.variant, 'royal');
  assert.ok(DELUGE_SITES[crown.slot].radius > Math.max(...DELUGE_SITES.slice(0, -1).map(s => s.radius)) * 1.5);
  assert.equal(DELUGE_SHOTS.filter(s => s.variant === 'axe').length, 5);
  assert.deepEqual(DELUGE_SHOTS.slice(0, 12).map(s => Math.sign(DELUGE_SITES[s.slot].x)), Array.from({length: 12}, (_, i) => i % 2 ? 1 : -1));
  near(DELUGE_SHOTS.reduce((damage, s) => damage + DELUGE_RELICS[s.variant].damage, 0), 169.35);
});

test('all portal slots have positive rim-to-rim clearance at the cast view, including portrait and crown', () => {
  for (const [aspect, fp] of [[21/9, false], [16/9, false], [16/9, true], [1, false], [.70, true], [.64, true], [390/680, true], [360/800, false]] as const) {
    const camera = setup(aspect);
    const frame = delugeFrame(camera, fp);
    const disks = DELUGE_SITES.map(site => {
      const point = new THREE.Vector3();
      const radius = placeDelugeSite(site, frame, point);
      const ndc = point.clone().project(camera);
      const rim = point.addScaledVector(frame.up, radius).project(camera);
      near(ndc.x, site.x * frame.widthScale);
      near(ndc.y, site.y * frame.heightScale + frame.heightShift);
      assert.ok(ndc.z > -1 && ndc.z < 1);
      // Include the shader's opening rebound and muzzle kick in the maximum radius.
      const r = (rim.y - ndc.y) * 1.10;
      assert.ok(Math.abs(ndc.y) + r < 1 && Math.abs(ndc.x) + r / aspect < 1);
      if (aspect < .64) assert.ok(ndc.y + r < .37);
      return { x: ndc.x * aspect, y: ndc.y, r };
    });
    for (let i = 0; i < disks.length; i++) {
      for (let j = 0; j < i; j++) {
        const a = disks[i], b = disks[j];
        assert.ok(Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r > .018, `crowded slots ${j} / ${i} at ${aspect}`);
      }
    }
  }
});

test('free directions cross the aimed ray from distinct lanes and do not depend on a live camera', () => {
  const camera = setup();
  const frame = delugeFrame(camera, false);
  const point = frame.eye.clone().addScaledVector(frame.forward, 120);
  const left = DELUGE_SHOTS[0], right = DELUGE_SHOTS[1];
  const a = new THREE.Vector3(), b = new THREE.Vector3();
  placeDelugeSite(DELUGE_SITES[left.slot], frame, a);
  placeDelugeSite(DELUGE_SITES[right.slot], frame, b);
  const headingA = delugeFreeHeading(a, point, frame, left);
  const headingB = delugeFreeHeading(b, point, frame, right);
  assert.ok(headingA.dot(frame.right) > 0 && headingB.dot(frame.right) < 0);
  camera.position.addScalar(80);
  camera.rotation.y += Math.PI;
  assert.deepEqual(delugeFreeHeading(a, point, frame, left).toArray(), headingA.toArray());
  const crown = DELUGE_SHOTS.at(-1)!;
  placeDelugeSite(DELUGE_SITES[crown.slot], frame, b);
  near(delugeFreeHeading(b, point, frame, crown).dot(point.clone().sub(b).normalize()), 1);
});

type World = ConstructorParameters<typeof RoyalDeluge>[1];

function fixture(aspect?: number, world: World = { raycast: () => null, checkSphereHit: () => null }) {
  const scene = new THREE.Scene();
  const camera = setup(aspect);
  const bolts: MagicBolt[] = [];
  const sounds: number[] = [];
  const waves: number[] = [];
  const launches: { bolt: MagicBolt; time: number; point: THREE.Vector3; mode: 'homing' | 'free' }[] = [];
  const target = { pos: camera.position.clone().addScaledVector(camera.getWorldDirection(new THREE.Vector3()), 145), vel: new THREE.Vector3(), radius: 2.64 };
  let reads = 0;
  let mode: 'homing' | 'free' = 'homing';
  let time = 0;
  const deluge = new RoyalDeluge(scene,
    world,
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
      removeBoltByRef: bolt => { const i = bolts.indexOf(bolt); if (i >= 0) bolts.splice(i, 1); },
      bossTarget: () => target,
    },
    { playRoyalDelugeSeal: beat => sounds.push(beat), playRoyalDelugeWave: wave => sounds.push(10 + wave),
      playGateOfBabylonGlint: () => {}, playGateOfBabylonLaunch: () => {} },
    wave => waves.push(wave),
  );
  function step({ pressed = false, legal = true, dt = 1 / 60, mana = true, rate = 1 } = {}) {
    const started = deluge.update(dt, rate, pressed, legal, mana, camera, aspect !== undefined, () => {
      reads++;
      return { mode, focus: mode === 'homing' ? target.pos.clone() : camera.position.clone().addScaledVector(camera.getWorldDirection(new THREE.Vector3()), 200) };
    });
    time += dt;
    for (const bolt of bolts) {
      const reveal = bolt.stagedReveal;
      if (!reveal) continue;
      reveal.age += dt;
      if (resolveRevealStage(reveal.age, reveal.timeline) === 'flight') {
        const point = reveal.anchor(0)!;
        const plan = reveal.aim(point);
        launches.push({ bolt, time: time - (reveal.age - reveal.timeline.launchAt), point, mode: plan.mode });
        reveal.onLaunch(point, plan.direction);
        bolt.stagedReveal = null;
      }
    }
    return started;
  }
  const apertures = scene.getObjectByName('royal-deluge-apertures') as THREE.InstancedMesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  const muzzle = scene.getObjectByName('royal-deluge-crown-muzzle')!;
  return { scene, camera, bolts, deluge, sounds, waves, launches, step, apertures, muzzle,
    readTime: () => time, aimReads: () => reads, aim: (value: typeof mode) => { mode = value; } };
}

test('moving a mouth to the near side of cover keeps its projected center and radius', () => {
  const normal = new THREE.Vector3(0, 0, 1);
  const f = fixture(390 / 680, {
    raycast: (eye, dir) => ({ point: eye.clone().addScaledVector(dir, 8), distance: 8, normal, isGround: false }),
    checkSphereHit: () => null,
  });
  const frame = delugeFrame(f.camera, true);
  assert.ok(f.step({ pressed: true }));
  DELUGE_SHOTS.forEach(({ slot }, i) => {
    const original = new THREE.Vector3();
    const radius = placeDelugeSite(DELUGE_SITES[slot], frame, original);
    const posed = new THREE.Matrix4();
    f.apertures.getMatrixAt(i, posed);
    const nearer = new THREE.Vector3().setFromMatrixPosition(posed);
    const scale = new THREE.Vector3().setFromMatrixScale(posed).x;
    assert.ok(nearer.distanceTo(frame.eye) < 8);
    near(nearer.distanceTo(frame.eye) / original.distanceTo(frame.eye), scale / radius, 5e-6);
    const proj = nearer.project(f.camera), expected = original.project(f.camera);
    near(proj.x, expected.x, 5e-6);
    near(proj.y, expected.y, 5e-6);
  });
  f.deluge.dispose();
});

test('one press commits 48 spaced launches at constant and variable frame rates, independent of view and preset', () => {
  for (const times of [[1 / 60], [1 / 25], [.006, .04, .018, .031]]) {
    const f = fixture(390 / 680);
    const { camera, deluge, bolts, step, apertures, muzzle, launches, sounds, waves } = f;
    assert.ok(step({ pressed: true, dt: times[0] }));
    assert.equal(deluge.hud.cooldown, 9);
    assert.ok(deluge.hud.active);
    assert.equal(launches.length, 0);
    assert.ok(bolts.length <= 1, 'no mass staging at activation');
    const scores = apertures.geometry.getAttribute('aScore');
    const centers = DELUGE_SHOTS.map((s, i) => {
      const matrix = new THREE.Matrix4();
      apertures.getMatrixAt(i, matrix);
      near(scores.getX(i), s.opensAt, 1e-6);
      near(scores.getY(i), s.fireAt, 1e-6);
      near(scores.getZ(i), s.closesAt, 1e-6);
      return new THREE.Vector3().setFromMatrixPosition(matrix);
    });
    camera.rotation.y += Math.PI;
    camera.position.x += 250;
    f.aim('free'); // The new view is FREE and the heavy slot can be unequipped without cancelling the rain.
    let i = 0;
    let stagedMax = 0;
    while (f.readTime() < ROYAL_DELUGE.durationSeconds + .05) {
      deluge.setQuality((['high', 'balanced', 'lite'] as const)[i % 3]);
      assert.equal(apertures.count, 48);
      assert.equal(step({ legal: false, mana: false, dt: times[i++ % times.length] }), false);
      stagedMax = Math.max(stagedMax, bolts.filter(b => b.stagedReveal).length);
      if (launches.length < 48) {
        assert.equal(muzzle.visible, false, 'no muzzle during crown draw');
        assert.equal(deluge.hud.lockedAim, 'homing');
      }
    }
    assert.ok(stagedMax <= 6);
    assert.equal(f.aimReads(), 1);
    assert.equal(launches.length, 48);
    for (let j = 0; j < launches.length; j++) {
      const { bolt, point, mode, time } = launches[j];
      assert.equal(mode, 'homing');
      assert.equal(bolt.weaponVariant, DELUGE_SHOTS[j].variant);
      near(point.distanceTo(centers[j]), 0, 2e-5);
      near(time, DELUGE_SHOTS[j].fireAt);
    }
    assert.ok(muzzle.visible);
    assert.deepEqual(sounds, [0, 10, 11, 12, 3, 13]);
    assert.deepEqual(waves, [0, 1, 2, 3]);
    assert.equal(deluge.hud.active, false);
    assert.equal(deluge.hud.remaining, 0);
    while (f.readTime() < 9.05) step();
    assert.equal(launches.length, 48, 'no edge, no automatic re-cast when cooldown expires');
    assert.equal(deluge.hud.cooldown, 0);
    assert.equal(apertures.visible, false);
    assert.equal(muzzle.visible, false);
    deluge.dispose();
  }
});

test('insufficient mana and cooldown reject presses, abort removes only pending shots, and reset clears all cast visuals', () => {
  const { deluge, scene, bolts, step, apertures, muzzle, launches, aimReads } = fixture();
  assert.equal(step({ pressed: true, legal: false }), false);
  assert.equal(step({ pressed: true, mana: false }), false);
  assert.equal(step(), false);
  assert.equal(aimReads(), 0);
  assert.equal(deluge.hud.cooldown, 0);
  assert.deepEqual(bolts, []);
  assert.ok(step({ pressed: true }));
  for (let i = 0; i < 50; i++) step({ pressed: i % 4 === 0 });
  assert.equal(aimReads(), 1);
  assert.ok(launches.length > 0 && bolts.some(b => b.stagedReveal));
  deluge.abort();
  assert.equal(apertures.visible, false);
  assert.equal(deluge.hud.active, false);
  assert.ok(deluge.hud.cooldown > 0);
  assert.equal(bolts.length, launches.length);
  assert.ok(bolts.every(b => !b.stagedReveal));
  assert.equal(step({ pressed: true }), false);
  deluge.reset();
  assert.equal(deluge.hud.cooldown, 0);
  assert.equal(muzzle.visible, false);
  assert.equal(step(), false);
  assert.ok(step({ pressed: true }));
  step();
  deluge.dispose();
  assert.equal(scene.children.length, 0);
  assert.equal(bolts.length, launches.length);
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

import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { GateOfBabylonVFX } from '../src/vfx/GateOfBabylonVFX.ts';
import { GATE_LENS_EXTENT } from '../src/spells/gateOfBabylon/GateView.ts';
import { GATE_OF_BABYLON, lightBudgetForQuality } from '../src/spells/gateOfBabylon/GateOfBabylonConfig.ts';
import { RoyalDelugeBurst } from '../src/vfx/RoyalDelugeBurst.ts';
import { RoyalDeluge } from '../src/combat/RoyalDeluge.ts';
import type { MagicBolt, BoltSpawnOptions } from '../src/combat/ProjectileSystem.ts';
import { resolveRevealStage } from '../src/spells/gateOfBabylon/GateOrbitMath.ts';
import {
  DELUGE_CROWN, DELUGE_DRAW_ORDER, DELUGE_RELICS, DELUGE_SHOTS, DELUGE_SITES, DELUGE_WAVES, ROYAL_DELUGE,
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

test('the score fires every 64 ms through the open array, without drawing twice from one mouth', () => {
  assert.equal(DELUGE_SHOTS.length, 48);
  assert.equal(DELUGE_SITES.length, 13);
  assert.equal(new Set(DELUGE_SHOTS.map(s => s.slot)).size, DELUGE_SITES.length);
  assert.deepEqual(DELUGE_WAVES.map((_, i) => DELUGE_SHOTS.filter(s => s.wave === i).length), [12, 16, 19, 1]);
  const lastFired = new Map<number, number>();
  for (const shot of DELUGE_DRAW_ORDER) {
    const beat = DELUGE_WAVES[shot.wave];
    assert.ok(shot.drawAt >= 0 && shot.drawAt < shot.fireAt);
    assert.ok((lastFired.get(shot.slot) ?? 0) <= shot.drawAt, 'each mouth finishes its previous shot before drawing');
    assert.ok(beat.peekHold >= 2 / 60, 'show the whole weapon before the next release');
    near(shot.drawAt + beat.drawIn + beat.peekHold + beat.windUp + beat.snap, shot.fireAt);
    lastFired.set(shot.slot, shot.fireAt);
  }
  assert.ok(DELUGE_SHOTS[0].fireAt > .102, 'the shared lens finishes opening before the first release');
  for (let i = 1; i < DELUGE_SHOTS.length; i++) near(DELUGE_SHOTS[i].fireAt - DELUGE_SHOTS[i - 1].fireAt, .064);
  near(DELUGE_CROWN.fireAt, 3.292);
  assert.ok(DELUGE_CROWN.fireAt <= ROYAL_DELUGE.durationSeconds && ROYAL_DELUGE.durationSeconds < 3.35);
  assert.ok(ROYAL_DELUGE.portalTailSeconds < ROYAL_DELUGE.settleSeconds);
  assert.equal(DELUGE_CROWN.variant, 'royal');
  assert.ok(DELUGE_SITES[DELUGE_CROWN.slot].radius > Math.max(...DELUGE_SITES.slice(0, -1).map(s => s.radius)) * 1.5);
  assert.equal(DELUGE_SHOTS.filter(s => s.variant === 'axe').length, 5);
  assert.deepEqual(DELUGE_SHOTS.slice(0, 12).map(s => Math.sign(DELUGE_SITES[s.slot].x)), Array.from({ length: 12 }, (_, i) => i % 2 ? 1 : -1));
  near(DELUGE_SHOTS.reduce((damage, s) => damage + DELUGE_RELICS[s.variant].damage, 0), 169.35);
});

test('the original lens fits all 13 slots at once with recoil clearance in desktop and touch views', () => {
  const layouts = [
    [21 / 9, false, false], [16 / 9, false, false], [16 / 9, true, false], [1, false, false],
    [.70, true, true], [.64, true, true], [390 / 680, true, true], [360 / 800, false, true],
    [1.25, true, true], [680 / 390, true, true], [568 / 320, false, true],
  ] as const;
  for (const [aspect, fp, touch] of layouts) {
    const camera = setup(aspect);
    const frame = delugeFrame(camera, fp, touch);
    const disks = DELUGE_SITES.map(site => {
      const point = new THREE.Vector3();
      const radius = placeDelugeSite(site, frame, point);
      const ndc = point.clone().project(camera);
      const rim = point.addScaledVector(frame.up, radius * GATE_LENS_EXTENT).project(camera);
      const r = rim.y - ndc.y;
      assert.ok(ndc.z > -1 && ndc.z < 1);
      assert.ok(Math.abs(ndc.y) + r < 1 && Math.abs(ndc.x) + r / aspect < 1);
      if (aspect <= .64) assert.ok(ndc.y + r < .45);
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

type World = ConstructorParameters<typeof RoyalDeluge>[2];
type Lens = THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
const lens = (gate: THREE.Group) => gate.children[0] as Lens;

function fixture(aspect?: number, world: World = { raycast: () => null, checkSphereHit: () => null }) {
  const scene = new THREE.Scene();
  const camera = setup(aspect);
  const gates = new GateOfBabylonVFX(scene, DELUGE_SITES.length);
  const armory = scene.getObjectsByProperty('name', 'gate-of-babylon-armory') as THREE.Group[];
  const array = scene.getObjectsByProperty('name', 'gate-of-babylon-deluge') as THREE.Group[];
  const lights = scene.children.filter(c => c instanceof THREE.PointLight) as THREE.PointLight[];
  const bolts: MagicBolt[] = [];
  const sounds: number[] = [];
  const waves: number[] = [];
  const launches: { bolt: MagicBolt; time: number; point: THREE.Vector3; mode: 'homing' | 'free' }[] = [];
  const target = { pos: camera.position.clone().addScaledVector(camera.getWorldDirection(new THREE.Vector3()), 145), vel: new THREE.Vector3(), radius: 2.64 };
  let reads = 0;
  let mode: 'homing' | 'free' = 'homing';
  let time = 0;
  const deluge = new RoyalDeluge(scene, gates,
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
    { playRoyalDelugeSeal: crown => sounds.push(crown ? 3 : 0), playRoyalDelugeWave: wave => sounds.push(10 + wave),
      playGateOfBabylonGlint: () => {}, playGateOfBabylonLaunch: () => {} },
    wave => waves.push(wave),
  );
  function step({ pressed = false, legal = true, dt = 1 / 60, mana = true, rate = 1 } = {}) {
    const view = { camera, firstPerson: aspect !== undefined, touchControls: aspect !== undefined };
    const started = deluge.update(dt, rate, pressed, legal, mana, view, () => {
      reads++;
      return { mode, focus: mode === 'homing' ? target.pos.clone() : camera.position.clone().addScaledVector(camera.getWorldDirection(new THREE.Vector3()), 200) };
    });
    time += dt;
    gates.update(dt);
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
  const muzzle = scene.getObjectByName('royal-deluge-crown-muzzle')!;
  return { scene, camera, bolts, deluge, sounds, waves, launches, step, gates, armory, array, lights, muzzle,
    readTime: () => time, aimReads: () => reads, aim: (value: typeof mode) => { mode = value; },
    dispose: () => { deluge.dispose(); gates.dispose(); },
  };
}

test('all mouths use the Primary lens and spawn on one tick without taking Armory slots or lights', () => {
  const f = fixture();
  const { gates, array, armory, lights, step, deluge, bolts } = f;
  const opening = { scale: 1.2, delay: 0, life: 2, seed: 5, variant: 'spear' as const };
  const normal = new THREE.Vector3(0, 0, 1);
  const primaries = Array.from({ length: GATE_OF_BABYLON.portalPool }, (_, i) => {
    const center = new THREE.Vector3(i * 3, 20, 0);
    return { center, handle: gates.openPortal(center, normal, opening) };
  });
  assert.ok(step({ pressed: true }));
  assert.equal(bolts.length, 0);
  assert.equal(gates.countActivePortals(), GATE_OF_BABYLON.portalPool);
  assert.equal(gates.countActivePortals('deluge'), 13);
  assert.equal(gates.getPlacementSamples().length, GATE_OF_BABYLON.portalPool + 13);
  const primary = lens(armory[0]);
  for (const gate of array) {
    const { geometry, material } = lens(gate);
    assert.equal(geometry, primary.geometry);
    assert.equal(material.fragmentShader, primary.material.fragmentShader);
    assert.equal(material.vertexShader, primary.material.vertexShader);
    assert.equal(material.depthTest, primary.material.depthTest);
    assert.equal(material.blending, primary.material.blending);
    assert.ok(material.uniforms.uOpacity.value > 0);
    near(material.uniforms.uOpen.value, primary.material.uniforms.uOpen.value);
    near(material.uniforms.uTime.value, 1 / 60);
  }
  for (const { center, handle } of primaries) assert.ok(gates.portalPosition(handle, 0)?.equals(center));
  const centers = array.map(g => g.position.clone());
  gates.openPortal(new THREE.Vector3(0, 24, 4), normal, opening);
  for (const quality of ['high', 'balanced', 'lite'] as const) {
    gates.setQuality(quality);
    for (let i = 0; i < 2; i++) step();
    assert.ok(lights.filter(l => l.visible && l.intensity > 0).length <= lightBudgetForQuality(quality));
    assert.equal(gates.countActivePortals('deluge'), 13);
    assert.ok(array.every((g, i) => g.position.equals(centers[i])));
  }
  assert.ok(array.every(g => lens(g).material.uniforms.uOpen.value === 1));
  assert.equal(f.launches.length, 0, 'show the whole array before firing');
  deluge.abort();
  assert.equal(gates.countActivePortals('deluge'), 0);
  assert.equal(gates.countActivePortals(), GATE_OF_BABYLON.portalPool);
  f.dispose();
  assert.equal(f.scene.children.length, 0);
});

test('moving a mouth to the near side of cover keeps its projected center and radius', () => {
  const normal = new THREE.Vector3(0, 0, 1);
  const f = fixture(390 / 680, {
    raycast: (eye, dir) => ({ point: eye.clone().addScaledVector(dir, 8), distance: 8, normal, isGround: false }),
    checkSphereHit: () => null,
  });
  const frame = delugeFrame(f.camera, true);
  assert.ok(f.step({ pressed: true }));
  const samples = f.gates.getPlacementSamples();
  DELUGE_SITES.forEach((site, i) => {
    const original = new THREE.Vector3();
    const radius = placeDelugeSite(site, frame, original);
    const { position: nearer, scale } = samples[i];
    assert.ok(nearer.distanceTo(frame.eye) < 8);
    near(nearer.distanceTo(frame.eye) / original.distanceTo(frame.eye), scale / radius);
    const proj = nearer.clone().project(f.camera), expected = original.project(f.camera);
    near(proj.x, expected.x);
    near(proj.y, expected.y);
  });
  f.dispose();
});

test('one press commits 48 staggered releases on the cast clock at constant and variable frame rates', () => {
  for (const times of [[1 / 60], [1 / 25], [.006, .04, .018, .031]]) {
    const f = fixture(390 / 680);
    const { camera, deluge, bolts, step, gates, array, muzzle, launches, sounds, waves } = f;
    assert.ok(step({ pressed: true, dt: times[0] }));
    assert.equal(deluge.hud.cooldown, 9);
    assert.ok(deluge.hud.active);
    assert.equal(launches.length, 0);
    assert.equal(bolts.length, 0, 'no mass staging at activation');
    assert.ok(array.every(g => g.visible));
    const centers = array.map(g => g.position.clone());
    camera.rotation.y += Math.PI;
    camera.position.x += 250;
    f.aim('free'); // Changing view (or unequipping the heavy slot) does not cancel the rain.
    let i = 0;
    let stagedMax = 0;
    while (f.readTime() < ROYAL_DELUGE.durationSeconds + .05) {
      const quality = (['high', 'balanced', 'lite'] as const)[i % 3];
      gates.setQuality(quality);
      deluge.setQuality(quality);
      const fired = launches.length;
      assert.equal(step({ legal: false, mana: false, dt: times[i++ % times.length] }), false);
      assert.ok(array.every((g, j) => g.visible && g.position.equals(centers[j])));
      stagedMax = Math.max(stagedMax, bolts.filter(b => b.stagedReveal).length);
      if (launches.length > fired) {
        const mouth = lens(array[DELUGE_SHOTS[fired].slot]);
        assert.equal(mouth.material.uniforms.uOpen.value, 1);
        assert.equal(mouth.material.uniforms.uRelease.value, 0, 'only the firing aperture receives a fresh recoil cue');
      }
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
      const shot = DELUGE_SHOTS[j];
      assert.equal(mode, 'homing');
      assert.equal(bolt.weaponVariant, shot.variant);
      near(point.distanceTo(centers[shot.slot]), 0);
      near(time, shot.fireAt);
    }
    assert.ok(muzzle.visible);
    assert.deepEqual(sounds, [0, 10, 11, 12, 3, 13]);
    assert.deepEqual(waves, [0, 1, 2, 3]);
    assert.equal(deluge.hud.active, false);
    assert.equal(deluge.hud.remaining, 0);
    while (f.readTime() < 9.05) step();
    assert.equal(launches.length, 48, 'no edge, no automatic re-cast when cooldown expires');
    assert.equal(deluge.hud.cooldown, 0);
    assert.ok(array.every(g => !g.visible));
    assert.equal(muzzle.visible, false);
    f.dispose();
  }
});

test('insufficient mana and cooldown reject presses, abort removes only pending shots, and reset clears all cast visuals', () => {
  const f = fixture();
  const { deluge, scene, bolts, step, gates, muzzle, launches, aimReads } = f;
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
  assert.equal(gates.countActivePortals('deluge'), 0);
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
  assert.equal(gates.countActivePortals('deluge'), DELUGE_SITES.length);
  f.dispose();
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

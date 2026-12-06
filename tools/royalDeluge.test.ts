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
  delugeFrame, delugeFreeHeading, delugeSiteNormal, placeDelugeSite,
} from '../src/spells/gateOfBabylon/RoyalDelugePlan.ts';

const near = (a: number, b: number, tolerance = 1e-8) => assert.ok(Math.abs(a - b) <= tolerance, `${a} ≠ ${b}`);

const setup = (aspect = 16 / 9) => {
  const camera = new THREE.PerspectiveCamera(74, aspect, .3, 3200);
  camera.position.set(-120, 218, 92);
  camera.rotation.set(.06, -.19, .015, 'YXZ');
  camera.updateMatrixWorld();
  return camera;
};

const casterAt = (camera: THREE.PerspectiveCamera, distance = 21.5) =>
  camera.getWorldDirection(new THREE.Vector3()).multiplyScalar(distance).add(camera.position);

test('each of the 48 portals has a distinct relic and one release on the 64 ms score', () => {
  assert.equal(DELUGE_SHOTS.length, 48);
  assert.equal(DELUGE_SITES.length, 48);
  assert.deepEqual(DELUGE_SHOTS.map(s => s.slot), DELUGE_SITES.map((_, i) => i));
  assert.deepEqual(DELUGE_WAVES.map((_, i) => DELUGE_SHOTS.filter(s => s.wave === i).length), [12, 16, 19, 1]);
  for (const shot of DELUGE_DRAW_ORDER) {
    const beat = DELUGE_WAVES[shot.wave];
    assert.ok(shot.drawAt >= 0 && shot.drawAt < shot.fireAt);
    assert.ok(shot.peekHold >= 2 / 60, 'show the whole weapon before its release');
    near(shot.drawAt + beat.drawIn + shot.peekHold + beat.windUp + beat.snap, shot.fireAt);
    if (shot !== DELUGE_CROWN) {
      assert.ok(shot.drawAt < DELUGE_SHOTS[0].fireAt, 'ordinary weapons load together rather than only at release');
    }
  }
  assert.ok(DELUGE_SHOTS[0].fireAt > .102, 'the shared lens opens before the first release');
  for (let i = 1; i < DELUGE_SHOTS.length; i++) near(DELUGE_SHOTS[i].fireAt - DELUGE_SHOTS[i - 1].fireAt, .064);
  near(DELUGE_CROWN.fireAt, 3.292);
  assert.ok(DELUGE_CROWN.fireAt <= ROYAL_DELUGE.durationSeconds && ROYAL_DELUGE.durationSeconds < 3.35);
  assert.ok(ROYAL_DELUGE.portalTailSeconds < ROYAL_DELUGE.settleSeconds);
  assert.equal(DELUGE_CROWN.variant, 'royal');
  assert.ok(DELUGE_CROWN.drawAt > 2.5, 'leave the throne empty until the finale');
  assert.ok(DELUGE_SITES[DELUGE_CROWN.slot].radius > Math.max(...DELUGE_SITES.slice(0, -1).map(s => s.radius)));
  assert.equal(DELUGE_SHOTS.filter(s => s.variant === 'axe').length, 5);
  assert.deepEqual(DELUGE_SHOTS.slice(0, 12).map(s => Math.sign(DELUGE_SITES[s.slot].x)), Array.from({ length: 12 }, (_, i) => i % 2 ? 1 : -1));
  near(DELUGE_SHOTS.reduce((damage, s) => damage + DELUGE_RELICS[s.variant].damage, 0), 169.35);
});

test('the tilted curtain stays spaced even at full recoil, with a usable aim lane and offscreen wings', () => {
  const layouts = [
    [21 / 9, 78, 21.5], [16 / 9, 74, 21.5], [16 / 9, 48, 21.5], [1, 108, 20],
    [390 / 680, 86, 0], [360 / 800, 86, 0], [680 / 390, 82, 0], [568 / 320, 78, 25],
  ] as const;
  for (const [aspect, fov, depth] of layouts) {
    const camera = setup(aspect);
    camera.fov = fov;
    camera.updateProjectionMatrix();
    const frame = delugeFrame(camera, casterAt(camera, depth));
    const disks = DELUGE_SITES.map(site => {
      const point = new THREE.Vector3();
      const radius = placeDelugeSite(site, frame, point) * GATE_LENS_EXTENT;
      const ndc = point.clone().project(camera);
      const rotation = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), delugeSiteNormal(site, frame));
      let r = 0;
      for (let i = 0; i < 48; i++) {
        const theta = i * Math.PI / 24;
        const rim = new THREE.Vector3(Math.cos(theta), Math.sin(theta), 0).multiplyScalar(radius)
          .applyQuaternion(rotation).add(point).project(camera);
        r = Math.max(r, Math.hypot((rim.x - ndc.x) * aspect, rim.y - ndc.y));
      }
      assert.ok(ndc.z > -1 && ndc.z < 1);
      assert.ok(Math.hypot(ndc.x * aspect, ndc.y) - r > .06, 'the centre stays clear for aim');
      return { x: ndc.x * aspect, y: ndc.y, r };
    });
    for (let i = 0; i < disks.length; i++) {
      for (let j = 0; j < i; j++) {
        const a = disks[i], b = disks[j];
        assert.ok(Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r > .01, `crowded slots ${j} / ${i} at ${aspect}, FOV ${fov}`);
      }
    }
    const framed = disks.filter(d => Math.abs(d.x) < aspect && Math.abs(d.y) < 1).length;
    assert.ok(framed >= 14 && framed < DELUGE_SITES.length, `unexpected visible count ${framed} at ${aspect}, FOV ${fov}`);
  }
});

test('portrait and narrower FOV crop the same world curtain instead of moving its portals', () => {
  const camera = setup();
  const caster = casterAt(camera);
  const pose = () => {
    const frame = delugeFrame(camera, caster);
    return DELUGE_SITES.map(site => {
      const center = new THREE.Vector3();
      const radius = placeDelugeSite(site, frame, center);
      return { center, radius, facing: delugeSiteNormal(site, frame) };
    });
  };
  const wide = pose();
  camera.aspect = 390 / 680;
  camera.fov = 86;
  camera.updateProjectionMatrix();
  assert.deepEqual(pose(), wide);
  assert.ok(wide.some(slot => Math.abs(slot.center.clone().project(camera).x) > 2));
  assert.ok(new Set(wide.map(slot => slot.facing.toArray().join(','))).size > 40);
});

test('free directions cross the aimed ray from distinct lanes and do not depend on a live camera', () => {
  const camera = setup();
  const frame = delugeFrame(camera, casterAt(camera));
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
  const caster = casterAt(camera, aspect === undefined ? 21.5 : 0);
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
    const started = deluge.update(dt, rate, pressed, legal, mana, camera, caster, () => {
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
  return { scene, camera, caster, bolts, deluge, sounds, waves, launches, step, gates, armory, array, lights, muzzle,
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
  assert.equal(gates.countActivePortals('deluge'), DELUGE_SITES.length);
  assert.equal(gates.getPlacementSamples().length, GATE_OF_BABYLON.portalPool + DELUGE_SITES.length);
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
    assert.equal(gates.countActivePortals('deluge'), DELUGE_SITES.length);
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
  const frame = delugeFrame(f.camera, f.caster);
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
    assert.equal(stagedMax, DELUGE_SHOTS.length - 1, 'ordinary relics wait at the aperture without flight or collision');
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

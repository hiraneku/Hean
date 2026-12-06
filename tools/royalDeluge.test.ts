import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { GateOfBabylonVFX } from '../src/vfx/GateOfBabylonVFX.ts';
import { GATE_LENS_EXTENT } from '../src/spells/gateOfBabylon/GateView.ts';
import { GATE_OF_BABYLON, GATE_OPEN_SECONDS, lightBudgetForQuality } from '../src/spells/gateOfBabylon/GateOfBabylonConfig.ts';
import { RoyalDelugeBurst } from '../src/vfx/RoyalDelugeBurst.ts';
import { RoyalDeluge } from '../src/combat/RoyalDeluge.ts';
import type { MagicBolt, BoltSpawnOptions } from '../src/combat/ProjectileSystem.ts';
import { resolveRevealStage } from '../src/spells/gateOfBabylon/GateOrbitMath.ts';
import {
  DELUGE_CROWN_DRAW_AT, DELUGE_CROWN_WAVE, DELUGE_PASSES, DELUGE_RELIC_COUNTS, DELUGE_RELICS, DELUGE_SHOT_COUNT, DELUGE_SITES, DELUGE_WAVES, ROYAL_DELUGE,
  delugeFrame, delugeFreeHeading, delugeSiteNormal, placeDelugeSite, planDelugeOpenings, planDelugeShots,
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

const layoutScore = (camera: THREE.PerspectiveCamera, caster = casterAt(camera)) => {
  const frame = delugeFrame(camera, caster);
  const anchors = DELUGE_SITES.map(site => {
    const center = new THREE.Vector3();
    const radius = placeDelugeSite(site, frame, center);
    return { center, radius };
  });
  const openings = planDelugeOpenings(anchors, caster);
  return { frame, anchors, openings, shots: planDelugeShots(openings) };
};

test('100 apertures awaken closest-first with no ties, and the last lens expands on the first launch beat', () => {
  for (const depth of [0, 21.5, 38]) {
    const camera = setup();
    const caster = casterAt(camera, depth);
    const { anchors, openings } = layoutScore(camera, caster);
    assert.equal(openings.length, 100);
    assert.equal(new Set(openings.map(o => o.slot)).size, 100);
    near(openings[0].at, 0);
    near(openings.at(-1)!.at + GATE_OPEN_SECONDS, ROYAL_DELUGE.firstFireAt);
    for (let i = 1; i < openings.length; i++) {
      const before = openings[i - 1], after = openings[i];
      assert.ok(before.at < after.at);
      assert.ok(anchors[before.slot].center.distanceTo(caster) <= anchors[after.slot].center.distanceTo(caster));
    }
    assert.ok(openings[1].at > openings.at(-1)!.at - openings.at(-2)!.at, 'the wave builds pace toward the far ranks');
  }
});

test('100 portals each fire seven relics in paired beats, with a solo Crown as the last release', () => {
  const camera = setup();
  const base = layoutScore(camera).openings;
  // Also force a different readiness order (as covered sites can move inward).
  for (const openings of [base, base.map((o, i) => ({ ...o, slot: base[base.length - 1 - i].slot })),
    base.map((o, i) => ({ ...o, slot: (i * 17) % base.length }))]) {
    const shots = planDelugeShots(openings);
    const openAt = new Map(openings.map(o => [o.slot, o.at]));
    const bySlot = new Map<number, number>();
    assert.equal(shots.length, DELUGE_SHOT_COUNT);
    assert.equal(shots.length, 700);
    assert.deepEqual(DELUGE_WAVES.map((_, i) => shots.filter(s => s.wave === i).length), [20, 180, 200, 299, 1]);
    near(shots[0].fireAt, 1.42);
    for (const [i, shot] of shots.entries()) {
      const beat = DELUGE_WAVES[shot.wave], previous = bySlot.get(shot.slot);
      assert.ok(shot.drawAt >= openAt.get(shot.slot)! + GATE_OPEN_SECONDS);
      if (previous !== undefined) {
        assert.ok(shot.drawAt >= previous + ROYAL_DELUGE.refillSeconds);
        assert.ok(shot.fireAt - shot.drawAt < 1.3, 'returns are staged in a rolling window');
      }
      assert.ok(shot.peekHold + 1e-8 >= beat.peekHold);
      near(shot.drawAt + beat.drawIn + shot.peekHold + beat.windUp + beat.snap, shot.fireAt);
      const crown = i === shots.length - 1;
      assert.equal(shot.lead, crown || i % 2 === 0);
      if (i > 0) near(shot.fireAt - shots[i - 1].fireAt, crown || i % 2 === 0 ? .044 : 0);
      bySlot.set(shot.slot, shot.fireAt);
    }
    const size = DELUGE_SITES.length;
    for (let pass = 0; pass < DELUGE_PASSES; pass++) {
      const releases = shots.slice(pass * size, (pass + 1) * size);
      assert.ok(releases.every(shot => shot.pass === pass));
      assert.equal(new Set(releases.map(s => s.slot)).size, size);
    }
    const crown = shots.at(-1)!;
    assert.equal(crown.variant, 'royal');
    assert.equal(crown.wave, DELUGE_CROWN_WAVE);
    assert.equal(shots.slice(0, size).find(s => s.slot === crown.slot)!.variant, 'sword');
    assert.equal(shots.filter(s => s.variant === 'royal').length, 1);
    near(crown.drawAt, DELUGE_CROWN_DRAW_AT);
    near(crown.fireAt, 16.82);
    near(ROYAL_DELUGE.durationSeconds, 16.828);
    assert.ok(ROYAL_DELUGE.durationSeconds - 14.772 < 2.2, 'only a small extension over Goldfall');
    assert.ok(ROYAL_DELUGE.portalTailSeconds + ROYAL_DELUGE.closingSweepSeconds < ROYAL_DELUGE.settleSeconds);
    assert.ok(DELUGE_SITES[crown.slot].radius > Math.max(...DELUGE_SITES.slice(0, -1).map(s => s.radius)));
    assert.deepEqual(DELUGE_RELIC_COUNTS, { spear: 74, sword: 559, axe: 66, royal: 1 });
    near(shots.reduce((damage, s) => damage + DELUGE_RELICS[s.variant].damage, 0), 1486.25);
  }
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
    assert.ok(framed >= 18 && framed < DELUGE_SITES.length, `unexpected visible count ${framed} at ${aspect}, FOV ${fov}`);
    if (fov === 74) assert.ok(framed >= 50, 'the new curtain is fuller even without opening the camera');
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
  const { frame, shots } = layoutScore(camera);
  const point = frame.eye.clone().addScaledVector(frame.forward, 120);
  const left = shots[0], right = shots[1];
  const a = new THREE.Vector3(), b = new THREE.Vector3();
  placeDelugeSite(DELUGE_SITES[left.slot], frame, a);
  placeDelugeSite(DELUGE_SITES[right.slot], frame, b);
  const headingA = delugeFreeHeading(a, point, frame, left);
  const headingB = delugeFreeHeading(b, point, frame, right);
  assert.ok(headingA.dot(frame.right) > 0 && headingB.dot(frame.right) < 0);
  camera.position.addScalar(80);
  camera.rotation.y += Math.PI;
  assert.deepEqual(delugeFreeHeading(a, point, frame, left).toArray(), headingA.toArray());
  const crown = shots.at(-1)!;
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
  const fireSounds: string[] = [];
  const waves: number[] = [];
  let rimCues = 0;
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
      spawnDelugeRim: () => { rimCues++; },
    },
    { playRoyalDelugeSeal: crown => sounds.push(crown ? 3 : 0), playRoyalDelugeWave: wave => sounds.push(10 + wave),
      playRoyalDelugeRipple: () => {}, playGateOfBabylonGlint: () => {}, playGateOfBabylonLaunch: variant => fireSounds.push(variant) },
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
  return { scene, camera, caster, bolts, deluge, sounds, fireSounds, waves, launches, step, gates, armory, array, lights, muzzle, rimCues: () => rimCues,
    readTime: () => time, aimReads: () => reads, aim: (value: typeof mode) => { mode = value; },
    dispose: () => { deluge.dispose(); gates.dispose(); },
  };
}

test('the staggered bank uses the Primary lens, does not consume Armory slots, and shares the light budget', () => {
  const f = fixture();
  const { gates, array, armory, lights, step, deluge, bolts } = f;
  const opening = { scale: 1.2, delay: 0, life: 3, seed: 5, variant: 'spear' as const };
  const normal = new THREE.Vector3(0, 0, 1);
  const primaries = Array.from({ length: GATE_OF_BABYLON.portalPool }, (_, i) => {
    const center = new THREE.Vector3(i * 3, 20, 0);
    return { center, handle: gates.openPortal(center, normal, opening) };
  });
  assert.ok(step({ pressed: true }));
  assert.equal(bolts.length, 0);
  assert.equal(gates.countActivePortals(), GATE_OF_BABYLON.portalPool);
  assert.equal(gates.countActivePortals('deluge'), 1);
  assert.equal(deluge.hud.opened, 1);
  assert.equal(gates.getPlacementSamples().length, GATE_OF_BABYLON.portalPool + DELUGE_SITES.length);
  const primary = lens(armory[0]);
  for (const gate of array) {
    const { geometry, material } = lens(gate);
    assert.equal(geometry, primary.geometry);
    assert.equal(material.fragmentShader, primary.material.fragmentShader);
    assert.equal(material.vertexShader, primary.material.vertexShader);
    assert.equal(material.depthTest, primary.material.depthTest);
    assert.equal(material.blending, primary.material.blending);
  }
  assert.equal(primary.material.uniforms.uAwaken.value, 1, 'Armory lens has no Deluge ignition');
  assert.equal(primary.material.uniforms.uDeluge.value, 0);
  assert.equal(primary.material.uniforms.uRefill.value, 1);
  assert.ok(lens(array[0]).material.uniforms.uAwaken.value < 1);
  near(lens(array[0]).material.uniforms.uOpen.value, primary.material.uniforms.uOpen.value);
  for (const { center, handle } of primaries) assert.ok(gates.portalPosition(handle, 0)?.equals(center));
  const centers = array.map(g => g.position.clone());
  const distances = centers.map(p => p.distanceTo(f.caster));
  assert.deepEqual(distances, distances.slice().sort((a, b) => a - b));
  gates.openPortal(new THREE.Vector3(0, 24, 4), normal, opening);
  for (const [i, quality] of (['high', 'balanced', 'lite'] as const).entries()) {
    gates.setQuality(quality);
    for (let j = 0; j < 24; j++) step();
    assert.ok(lights.filter(l => l.visible && l.intensity > 0).length <= lightBudgetForQuality(quality));
    assert.ok(array.every((g, j) => g.position.equals(centers[j])));
    assert.equal(gates.countActivePortals('deluge'), deluge.hud.opened);
    assert.ok(deluge.hud.opened > 14 * (i + 1) && deluge.hud.opened < DELUGE_SITES.length);
    assert.ok(array.slice(0, deluge.hud.opened).every(g => g.visible));
    assert.ok(array.slice(deluge.hud.opened).every(g => !g.visible));
  }
  assert.equal(f.launches.length, 0, 'opening ends before the first launch');
  deluge.abort();
  assert.equal(gates.countActivePortals('deluge'), 0);
  assert.equal(gates.countActivePortals(), GATE_OF_BABYLON.portalPool);
  assert.equal(bolts.length, 0, 'abort during opening drops the armed weapons as well');
  step({ dt: .04 });
  assert.equal(gates.getPlacementSamples().length, GATE_OF_BABYLON.portalPool, 'even unopened reservations are freed');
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
  const correctedDistances = samples.map(({ position }) => position.distanceToSquared(f.caster));
  assert.deepEqual(correctedDistances, correctedDistances.slice().sort((a, b) => a - b));
  DELUGE_SITES.forEach(site => {
    const original = new THREE.Vector3();
    const radius = placeDelugeSite(site, frame, original);
    const expected = original.clone().project(f.camera);
    const match = samples.find(sample => {
      const proj = sample.position.clone().project(f.camera);
      return Math.hypot(proj.x - expected.x, proj.y - expected.y) < 1e-8;
    });
    assert.ok(match);
    const { position: nearer, scale } = match;
    assert.ok(nearer.distanceTo(frame.eye) < 8);
    near(nearer.distanceTo(frame.eye) / original.distanceTo(frame.eye), scale / radius);
  });
  f.dispose();
});

test('a tap commits the same release and refill rhythm at variable dt, even after looking away', () => {
  for (const times of [[1 / 60], [1 / 25], [.006, .04, .018, .031]]) {
    const f = fixture(390 / 680);
    const { camera, deluge, bolts, step, array, muzzle, launches, sounds, waves } = f;
    const { openings, shots } = layoutScore(camera, f.caster);
    const mouths = new Map(openings.map(({ slot }, index) => [slot, array[index]]));
    assert.ok(step({ pressed: true, dt: times[0] }));
    assert.equal(deluge.hud.cooldown, ROYAL_DELUGE.cooldownSeconds);
    assert.ok(deluge.hud.active);
    assert.equal(launches.length, 0);
    assert.equal(bolts.length, 0, 'no mass staging at activation');
    assert.ok(deluge.hud.opened > 0 && deluge.hud.opened < 4);
    const centers = array.map(g => g.position.clone());
    camera.rotation.y += Math.PI;
    camera.position.x += 250;
    f.aim('free');
    let i = 0;
    let stagedMax = 0;
    let observedRefill = false;
    while (f.readTime() < ROYAL_DELUGE.durationSeconds + .04) {
      const quality = (['high', 'balanced', 'lite'] as const)[i % 3];
      f.gates.setQuality(quality);
      deluge.setQuality(quality);
      const fired = launches.length;
      assert.equal(step({ legal: false, mana: false, dt: times[i++ % times.length] }), false);
      assert.ok(array.every((g, j) => g.position.equals(centers[j])));
      observedRefill ||= array.some(g => lens(g).material.uniforms.uRefill.value < 1);
      const staged = bolts.filter(b => b.stagedReveal);
      stagedMax = Math.max(stagedMax, staged.length);
      assert.equal(new Set(staged.map(b => b.pos.toArray().join(','))).size, staged.length, 'one armed relic per mouth');
      if (launches.length > fired) {
        assert.ok(array.every(g => g.visible && lens(g).material.uniforms.uOpen.value > .999999));
        for (const { point } of launches.slice(fired)) {
          const mouth = lens(array.find(g => g.position.equals(point))!);
          assert.equal(mouth.material.uniforms.uRelease.value, 0, 'firing pulses this aperture on every pass');
        }
      }
      if (launches.length < DELUGE_SHOT_COUNT) {
        assert.equal(muzzle.visible, false, 'no muzzle during crown draw');
        assert.equal(deluge.hud.lockedAim, 'homing');
      }
    }
    assert.ok(stagedMax > 90 && stagedMax <= DELUGE_SITES.length);
    assert.ok(observedRefill && f.rimCues() >= DELUGE_SITES.length * DELUGE_PASSES);
    assert.equal(f.aimReads(), 1);
    assert.equal(launches.length, DELUGE_SHOT_COUNT);
    const matched = new Set<number>();
    for (const { bolt, point, mode, time } of launches) {
      const index = shots.findIndex(s => Math.abs(s.fireAt - time) < 1e-8 && point.equals(mouths.get(s.slot)!.position));
      assert.ok(index >= 0 && !matched.has(index), 'both members of a pair must fire at their assigned mouths and time');
      matched.add(index);
      assert.equal(mode, 'homing');
      assert.equal(bolt.weaponVariant, shots[index].variant);
    }
    assert.equal(launches.at(-1)!.bolt.weaponVariant, 'royal');
    assert.equal(f.fireSounds.length, 351, 'one audio transient per beat, including Crown');
    assert.equal(f.fireSounds.at(-1), 'royal');
    assert.ok(muzzle.visible);
    assert.deepEqual(sounds, [0, 10, 11, 12, 13, 3, 14]);
    assert.deepEqual(waves, [0, 1, 2, 3, 4]);
    assert.equal(deluge.hud.active, false);
    assert.equal(deluge.hud.remaining, 0);
    while (f.readTime() < ROYAL_DELUGE.durationSeconds + ROYAL_DELUGE.portalTailSeconds + .08) step();
    assert.ok(array[0].visible && !array.at(-1)!.visible, 'after the finale the far mouths retire first');
    while (f.readTime() < ROYAL_DELUGE.cooldownSeconds + .05) step();
    assert.equal(launches.length, DELUGE_SHOT_COUNT, 'no edge, no automatic re-cast when cooldown expires');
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
  for (let i = 0; i < 175; i++) step({ pressed: i % 4 === 0 });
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
  assert.ok(gates.countActivePortals('deluge') > 0 && gates.countActivePortals('deluge') < 4);
  f.dispose();
  assert.equal(scene.children.length, 0);
  assert.equal(bolts.length, launches.length);
});

test('accelerated cooldown still waits for the last portals to retire before reusing the bank', () => {
  const f = fixture();
  assert.ok(f.step({ pressed: true }));
  while (f.readTime() < ROYAL_DELUGE.durationSeconds + .05) {
    assert.equal(f.step({ dt: .025, rate: 3, pressed: true }), false);
  }
  assert.equal(f.launches.length, DELUGE_SHOT_COUNT);
  assert.equal(f.deluge.hud.active, false);
  assert.ok(f.deluge.hud.cooldown > 0);
  assert.ok(f.gates.countActivePortals('deluge') > 0);
  while (f.readTime() < ROYAL_DELUGE.durationSeconds + ROYAL_DELUGE.settleSeconds + .04) f.step({ dt: .025, rate: 3 });
  assert.equal(f.deluge.hud.cooldown, 0);
  assert.equal(f.gates.countActivePortals('deluge'), 0);
  assert.ok(f.step({ pressed: true }));
  assert.equal(f.aimReads(), 2);
  f.dispose();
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

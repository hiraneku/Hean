import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { GateOfBabylonVFX } from '../src/vfx/GateOfBabylonVFX.ts';
import { GATE_LENS_EXTENT } from '../src/spells/gateOfBabylon/GateView.ts';
import { GATE_OF_BABYLON, GATE_OPEN_SECONDS, lightBudgetForQuality } from '../src/spells/gateOfBabylon/GateOfBabylonConfig.ts';
import { delugeContactAge, delugeTipY, lockDelugeSword } from '../src/combat/DelugeSwordFall.ts';
import type { DelugeSwordImpact } from '../src/combat/DelugeSwordFall';
import { RoyalDeluge } from '../src/combat/RoyalDeluge.ts';
import type { MagicBolt, BoltSpawnOptions } from '../src/combat/ProjectileSystem.ts';
import { resolveRevealStage } from '../src/spells/gateOfBabylon/GateOrbitMath.ts';
import {
  DELUGE_FINALE, DELUGE_PASSES, DELUGE_RELIC_COUNTS, DELUGE_RELICS, DELUGE_RELIC_TOTAL, DELUGE_SHOT_COUNT, DELUGE_SITES, DELUGE_WAVES, ROYAL_DELUGE,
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

test('the seven-pass score reserves slot 700 for a sword, keeping the first 699 releases unchanged', () => {
  const camera = setup();
  const base = layoutScore(camera).openings;
  // Also force a different readiness order (as covered sites can move inward).
  for (const openings of [base, base.map((o, i) => ({ ...o, slot: base[base.length - 1 - i].slot })),
    base.map((o, i) => ({ ...o, slot: (i * 17) % base.length }))]) {
    const shots = planDelugeShots(openings);
    const openAt = new Map(openings.map(o => [o.slot, o.at]));
    const bySlot = new Map<number, number>();
    assert.equal(shots.length, DELUGE_SHOT_COUNT);
    assert.equal(shots.length, 699);
    assert.equal(DELUGE_RELIC_TOTAL, 700);
    assert.deepEqual(DELUGE_WAVES.map((_, i) => shots.filter(s => s.wave === i).length), [20, 180, 200, 299]);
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
      assert.equal(shot.lead, i % 2 === 0);
      if (i > 0) near(shot.fireAt - shots[i - 1].fireAt, i % 2 === 0 ? .044 : 0);
      bySlot.set(shot.slot, shot.fireAt);
    }
    const size = DELUGE_SITES.length;
    for (let pass = 0; pass < DELUGE_PASSES; pass++) {
      const releases = shots.slice(pass * size, (pass + 1) * size);
      assert.ok(releases.every(shot => shot.pass === pass));
      assert.equal(new Set(releases.map(s => s.slot)).size, pass === DELUGE_PASSES - 1 ? size - 1 : size);
    }
    const central = DELUGE_SITES.length - 1;
    assert.equal(shots.slice(0, size).find(s => s.slot === central)!.variant, 'sword');
    assert.equal(shots.filter(s => s.slot === central).length, 6);
    near(shots.at(-1)!.fireAt, 16.776);
    near(DELUGE_FINALE.gateAt, 17.096);
    near(ROYAL_DELUGE.durationSeconds, 20.936);
    assert.ok(DELUGE_FINALE.gateLead - DELUGE_FINALE.gateOpenSeconds >= .35, 'the fully open portal has a readable hold before the blade');
    assert.ok(ROYAL_DELUGE.lastFireAt + ROYAL_DELUGE.portalTailSeconds + ROYAL_DELUGE.closingSweepSeconds <= DELUGE_FINALE.gateAt + 1e-8);
    assert.deepEqual(DELUGE_RELIC_COUNTS, { spear: 74, sword: 559, axe: 66 });
    near(shots.reduce((damage, s) => damage + DELUGE_RELICS[s.variant].damage, DELUGE_FINALE.damage), 1486.25);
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
});

type World = ConstructorParameters<typeof RoyalDeluge>[2];
type Lens = THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
const lens = (gate: THREE.Group) => gate.children[0] as Lens;

function fixture(aspect?: number, world: Pick<World, 'raycast' | 'checkSphereHit'> = { raycast: () => null, checkSphereHit: () => null }) {
  const scene = new THREE.Scene();
  const camera = setup(aspect);
  const caster = casterAt(camera, aspect === undefined ? 21.5 : 0);
  const gates = new GateOfBabylonVFX(scene, DELUGE_SITES.length);
  const armory = scene.getObjectsByProperty('name', 'gate-of-babylon-armory') as THREE.Group[];
  const array = scene.getObjectsByProperty('name', 'gate-of-babylon-deluge') as THREE.Group[];
  const lights = scene.children.filter(c => c instanceof THREE.PointLight) as THREE.PointLight[];
  const bolts: MagicBolt[] = [];
  const sounds: (number | string)[] = [];
  const impacts: { time: number; hit: DelugeSwordImpact; tip: THREE.Vector3 }[] = [];
  const fireSounds: string[] = [];
  const waves: number[] = [];
  let rimCues = 0;
  const launches: { bolt: MagicBolt; time: number; point: THREE.Vector3; mode: 'homing' | 'free' }[] = [];
  const target = { pos: camera.position.clone().addScaledVector(camera.getWorldDirection(new THREE.Vector3()), 145), vel: new THREE.Vector3(), radius: 2.64 };
  let reads = 0;
  let mode: 'homing' | 'free' = 'homing';
  let time = 0;
  const deluge = new RoyalDeluge(scene, gates,
    { ...world, maxAltitude: 320, arenaHalfSize: 560 },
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
    { playRoyalDelugeSeal: () => sounds.push(0), playRoyalDelugeWave: wave => sounds.push(10 + wave),
      playRoyalDelugeRipple: () => {}, playGateOfBabylonGlint: () => {}, playGateOfBabylonLaunch: variant => fireSounds.push(variant),
      playDelugeSwordSeal: () => sounds.push('gate'), playDelugeSwordDescent: () => sounds.push('descent'),
      playDelugeSwordAirContact: () => sounds.push('air contact'), playDelugeSwordImpact: () => sounds.push('landing'), cancelDelugeSword: () => sounds.push('cancel') },
    { onWave: wave => waves.push(wave), onSwordImpact: hit => impacts.push({ time, hit, tip: sword.position.clone() }) },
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
    deluge.stepFinisher(dt, camera, caster);
    return started;
  }
  const get = (name: string) => scene.getObjectByName(`royal-deluge-${name}`) as THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  const sword = get('sword'), gate = get('sky-gate'), front = get('ground-front'), seal = get('drop-seal');
  const dome = get('burst-dome'), crest = get('dust-crest');
  const light = scene.getObjectByName('royal-deluge-finale')!.getObjectByProperty('type', 'PointLight') as THREE.PointLight;
  return { scene, camera, caster, bolts, deluge, sounds, fireSounds, waves, launches, step, gates, armory, array, lights, sword, gate, front, seal, dome, crest, light, impacts, target, rimCues: () => rimCues,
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
    const opened = gates.countActivePortals('deluge');
    assert.ok(opened > 14 * (i + 1) && opened < DELUGE_SITES.length);
    assert.ok(array.slice(0, opened).every(g => g.visible));
    assert.ok(array.slice(opened).every(g => !g.visible));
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
    const { camera, deluge, bolts, step, array, sword, front, impacts, launches, sounds, waves } = f;
    const { openings, shots } = layoutScore(camera, f.caster);
    const mouths = new Map(openings.map(({ slot }, index) => [slot, array[index]]));
    assert.ok(step({ pressed: true, dt: times[0] }));
    assert.ok(deluge.status.cooldown >= ROYAL_DELUGE.cooldownSeconds);
    assert.ok(deluge.status.active);
    assert.equal(launches.length, 0);
    assert.equal(bolts.length, 0, 'no mass staging at activation');
    const opened = f.gates.countActivePortals('deluge');
    assert.ok(opened > 0 && opened < 4);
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
        assert.ok(!sword.visible && !front.visible, 'no finisher during the curtain');
      }
    }
    assert.ok(stagedMax > 90 && stagedMax <= DELUGE_SITES.length);
    assert.ok(observedRefill && f.rimCues() >= DELUGE_SHOT_COUNT);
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
    assert.equal(f.fireSounds.length, 350, 'one audio transient per barrage beat');
    assert.ok(sword.visible && front.visible);
    assert.equal(impacts.length, 1);
    assert.ok(impacts[0].tip.equals(impacts[0].hit.point));
    assert.ok(impacts[0].time >= ROYAL_DELUGE.durationSeconds && impacts[0].time < ROYAL_DELUGE.durationSeconds + .041);
    assert.deepEqual(sounds, [0, 10, 11, 12, 13, 'gate', 'descent', 'landing']);
    assert.deepEqual(waves, [0, 1, 2, 3]);
    assert.equal(deluge.status.active, false);
    assert.ok(array.every(g => !g.visible), 'the curtain has retired by the descent');
    const clearAt = Math.max(ROYAL_DELUGE.cooldownSeconds, impacts[0].time + DELUGE_FINALE.aftermathSeconds);
    while (f.readTime() < clearAt + .05) step();
    assert.equal(launches.length, DELUGE_SHOT_COUNT, 'no edge, no automatic re-cast when cooldown expires');
    assert.equal(deluge.status.cooldown, 0);
    assert.ok(array.every(g => !g.visible));
    assert.equal(sword.visible, false);
    f.dispose();
  }
});

test('insufficient mana and cooldown reject presses, abort removes only pending shots, and reset clears all cast visuals', () => {
  const f = fixture();
  const { deluge, scene, bolts, step, gates, sword, launches, aimReads } = f;
  assert.equal(step({ pressed: true, legal: false }), false);
  assert.equal(step({ pressed: true, mana: false }), false);
  assert.equal(step(), false);
  assert.equal(aimReads(), 0);
  assert.equal(deluge.status.cooldown, 0);
  assert.deepEqual(bolts, []);
  assert.ok(step({ pressed: true }));
  for (let i = 0; i < 175; i++) step({ pressed: i % 4 === 0 });
  assert.equal(aimReads(), 1);
  assert.ok(launches.length > 0 && bolts.some(b => b.stagedReveal));
  deluge.abort();
  assert.equal(gates.countActivePortals('deluge'), 0);
  assert.equal(deluge.status.active, false);
  assert.ok(deluge.status.cooldown > 0);
  assert.equal(bolts.length, launches.length);
  assert.ok(bolts.every(b => !b.stagedReveal));
  assert.equal(step({ pressed: true }), false);
  deluge.reset();
  assert.equal(deluge.status.cooldown, 0);
  assert.equal(sword.visible, false);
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
  assert.equal(f.deluge.status.active, false);
  assert.ok(f.deluge.status.cooldown > 0);
  assert.equal(f.gates.countActivePortals('deluge'), 0);
  while (f.readTime() < ROYAL_DELUGE.durationSeconds + ROYAL_DELUGE.settleSeconds + .06) f.step({ dt: .025, rate: 3 });
  assert.equal(f.deluge.status.cooldown, 0);
  assert.equal(f.gates.countActivePortals('deluge'), 0);
  assert.ok(f.step({ pressed: true }));
  assert.equal(f.aimReads(), 2);
  f.dispose();
});

test('the sky portal overhangs half of the playable map even on edge and corner locks', () => {
  const half = 560;
  const world = { arenaHalfSize: half, maxAltitude: 320, raycast: () => null };
  const caster = new THREE.Vector3(0, 1, 76);
  const forward = new THREE.Vector3(0, 0, -1);
  for (const [x, z] of [[0, 0], [300, -250], [-559, 0], [559, -559], [800, 850]]) {
    const { gate, gateRadius: r } = lockDelugeSword(world, new THREE.Vector3(x, 34, z), caster, forward, { barrageTop: 142 });
    near(gate.y, DELUGE_FINALE.swordLength + DELUGE_FINALE.hiltClearance);
    near(gate.x, THREE.MathUtils.clamp(x, -559, 559));
    near(gate.z, THREE.MathUtils.clamp(z, -559, 559));
    assert.ok(gate.y > world.maxAltitude && gate.y >= 34 + DELUGE_FINALE.targetClearance);
    // Independent midpoint integral over the map's strips (including clipped edges).
    const dx = 2 * half / 4096;
    let area = 0;
    for (let i = 0; i < 4096; i++) {
      const offset = -half + dx * (i + .5) - gate.x;
      if (Math.abs(offset) >= r) continue;
      const width = Math.sqrt(r ** 2 - offset ** 2);
      area += Math.max(0, Math.min(half, gate.z + width) - Math.max(-half, gate.z - width)) * dx;
    }
    near(area / (2 * half) ** 2, .5, .00015);
  }
});

test('even the highest roofs leave room for the colossal blade to fully clear the sky', () => {
  const roofY = 260;
  const world = {
    arenaHalfSize: 560, maxAltitude: 320,
    raycast: (top: THREE.Vector3) => ({ point: top.clone().setY(roofY), normal: new THREE.Vector3(0, 1, 0), distance: top.y - roofY }),
  };
  const fall = lockDelugeSword(world, new THREE.Vector3(255, 280, -410), new THREE.Vector3(), new THREE.Vector3(0, 0, -1));
  near(fall.gate.y, roofY + DELUGE_FINALE.swordLength + DELUGE_FINALE.hiltClearance);
  const contact = delugeContactAge(fall);
  near(contact, DELUGE_FINALE.gateLead + DELUGE_FINALE.descentSeconds);
  near(delugeTipY(fall, contact), roofY);
  const beforeContact = delugeTipY(fall, contact - .1);
  assert.ok(beforeContact > roofY && beforeContact + DELUGE_FINALE.swordLength < fall.gate.y);
});

test('the tip emerges deliberately, accelerates continuously, and contacts a changed surface on the same path', () => {
  const world = { arenaHalfSize: 560, maxAltitude: 320, raycast: () => null };
  const fall = lockDelugeSword(world, new THREE.Vector3(21, 53, -116), new THREE.Vector3(0, 0, 198), new THREE.Vector3(0, 0, -1));
  const { gateLead, descentSeconds } = DELUGE_FINALE;
  const heightAt = (fraction: number) => delugeTipY(fall, gateLead + descentSeconds * fraction);
  near(heightAt(0), fall.gate.y);
  assert.ok(DELUGE_FINALE.swordLength > 288 && DELUGE_FINALE.swordLength < 320);
  assert.ok(descentSeconds >= 2.5);
  assert.ok(heightAt(.30) > fall.gate.y - fall.dropDistance * .26, 'only the forward blade emerges first');
  assert.ok(heightAt(.20) - heightAt(.30) < heightAt(.85) - heightAt(.95), 'the last stretch is heavier');
  for (let i = 1; i <= 240; i++) assert.ok(heightAt(i / 200) < heightAt((i - 1) / 200));
  near(heightAt(1), 0);
  near(delugeContactAge(fall), gateLead + descentSeconds);
  fall.surface.point.y = 96;
  const roofContact = delugeContactAge(fall);
  assert.ok(roofContact < gateLead + descentSeconds);
  near(delugeTipY(fall, roofContact), 96, 1e-6);
  assert.ok(delugeTipY(fall, roofContact - .01) > 96);
});

test('high above the live target, the sky gate locks one column; the wide impact follows only on contact', () => {
  const f = fixture();
  const { deluge, step, sword, gate, front, seal, dome, crest, target, impacts, sounds, readTime } = f;
  assert.ok(step({ pressed: true }));
  while (readTime() < DELUGE_FINALE.gateAt - .08) step();
  target.pos.set(71, 264, -83);
  while (readTime() < DELUGE_FINALE.gateAt + .10) step();
  assert.ok(gate.visible && !sword.visible && seal.visible && !crest.visible && !dome.visible);
  assert.deepEqual(gate.position.toArray(), [71, 264 + DELUGE_FINALE.targetClearance, -83]);
  const seedRadius = gate.scale.x;
  assert.ok(seedRadius > 0 && gate.material.uniforms.uIris.value < .2);
  assert.equal(gate.layers.mask, 1, 'the finisher needs only the arena render');
  assert.equal(sword.layers.mask, 1);
  assert.equal(f.launches.length, DELUGE_SHOT_COUNT);
  assert.equal(f.gates.countActivePortals('deluge'), 0);
  target.pos.set(-24, 57, -18);
  f.camera.position.set(-220, 59, -42);
  const rotation = f.camera.quaternion.clone();
  while (readTime() < DELUGE_FINALE.gateAt + DELUGE_FINALE.gateOpenSeconds + .01) step();
  assert.ok(gate.scale.x > seedRadius * 3 && gate.material.uniforms.uIris.value === 1);
  assert.ok(!sword.visible, 'hold the full iris before revealing any metal');
  while (readTime() < DELUGE_FINALE.gateAt + DELUGE_FINALE.gateLead + .33) step();
  const before = sword.position.clone();
  assert.ok(f.camera.quaternion.equals(rotation), 'no automatic camera steering');
  assert.ok(before.y > 0 && before.y < gate.position.y && sword.visible);
  assert.equal(gate.position.x, before.x);
  assert.equal(gate.position.z, before.z);
  near(Math.PI * gate.scale.x ** 2 / 1120 ** 2, .5);
  assert.ok(!front.visible && !crest.visible && !dome.visible);
  const until = ROYAL_DELUGE.durationSeconds - .042;
  while (readTime() < until) step();
  assert.ok(sword.position.y < before.y && sword.position.y > 0);
  assert.deepEqual(sounds.slice(-2), ['gate', 'descent']);
  assert.equal(impacts.length, 0);
  while (!impacts.length) step();
  assert.deepEqual(impacts[0].hit.point.toArray(), [71, 0, -83]);
  assert.deepEqual(sword.position.toArray(), [71, 0, -83]);
  for (const layer of [front, dome, crest]) {
    assert.ok(layer.visible);
    assert.equal(layer.material.uniforms.uAge.value, 0, 'all impact layers start on the first contact frame');
  }
  assert.ok(front.scale.x >= DELUGE_FINALE.waveReach && crest.scale.x === front.scale.x);
  assert.equal(deluge.status.landed, true);
  assert.equal(deluge.status.active, false);
  assert.deepEqual(sounds.slice(-3), ['gate', 'descent', 'landing']);
  deluge.abort(true);
  assert.ok(front.visible && sword.visible, 'a finishing KO keeps the aftermath, not the active cast');
  deluge.updateAftermath(.24);
  near(sword.position.y, -DELUGE_FINALE.embedDepth);
  const scar = f.scene.getObjectByName('royal-deluge-pierce-scar') as Lens;
  assert.ok(scar?.visible);
  assert.ok(sword.material.clippingPlanes![1].distanceToPoint(sword.position) < 0, 'buried metal is clipped under the surface');
  assert.ok(front.visible && crest.visible && dome.scale.x > 90 && impacts.length === 1);
  deluge.setQuality('lite');
  deluge.setFlashScale(0);
  assert.ok(front.visible && crest.visible && f.light.intensity === 0);
  deluge.updateAftermath(DELUGE_FINALE.aftermathSeconds);
  assert.ok(!sword.visible && !front.visible && !crest.visible && !gate.visible);
  deluge.updateAftermath(20);
  assert.equal(scar.material.uniforms.uHeat.value, 0);
  assert.equal(f.scene.getObjectByName('royal-deluge-pierce-scar'), scar, 'the cooled cut remains indefinitely');
  f.deluge.reset();
  assert.equal(f.scene.getObjectByName('royal-deluge-pierce-scar'), undefined);
  f.dispose();
  assert.equal(f.scene.children.length, 0);
});

test('free columns stay at the committed ray and resetting a pending descent cannot leave a blast', () => {
  const f = fixture();
  f.aim('free');
  const focus = f.camera.position.clone().addScaledVector(f.camera.getWorldDirection(new THREE.Vector3()), 200);
  f.step({ pressed: true });
  f.camera.position.addScalar(50);
  f.camera.rotation.y += Math.PI;
  while (f.readTime() < DELUGE_FINALE.gateAt + DELUGE_FINALE.gateLead + .35) f.step({ dt: .04 });
  assert.ok(f.sword.visible && !f.front.visible);
  near(f.gate.position.x, focus.x);
  near(f.gate.position.z, focus.z);
  f.deluge.reset();
  for (let i = 0; i < 90; i++) f.step({ dt: .025 });
  assert.deepEqual(f.sounds.slice(-3), ['gate', 'descent', 'cancel']);
  assert.equal(f.impacts.length, 0);
  assert.ok(!f.sword.visible && !f.front.visible && !f.gate.visible);
  assert.equal(f.scene.getObjectByName('royal-deluge-pierce-scar'), undefined);
  assert.equal(f.deluge.status.cooldown, 0);
  f.dispose();
});

test('the single downward-facing sky mouth is above the entire high-altitude barrage, not mounted on the caster', () => {
  const f = fixture();
  const { camera, caster, target, scene, gate, sword, array, gates, deluge, impacts } = f;
  camera.position.set(78, 318, 97);
  camera.rotation.set(1.10, -.36, .31, 'YXZ');
  camera.updateMatrixWorld();
  caster.copy(camera.position).addScaledVector(camera.getWorldDirection(new THREE.Vector3()), 21.5).setY(320);
  target.pos.set(138, 28, -159);
  assert.ok(f.step({ pressed: true }));
  let barrageTop = -Infinity;
  while (f.readTime() < DELUGE_FINALE.gateAt - .07) {
    f.step({ dt: 1 / 40 });
    for (const group of array) {
      if (!group.visible) continue;
      group.updateMatrixWorld();
      // Highest point of the actual transformed lens disc at this sample.
      const m = lens(group).matrixWorld.elements;
      barrageTop = Math.max(barrageTop, m[13] + Math.hypot(m[1], m[5]));
    }
  }
  assert.ok(barrageTop + DELUGE_FINALE.barrageClearance > DELUGE_FINALE.swordLength + DELUGE_FINALE.hiltClearance,
    'the back of the barrage, not the minimum floor drop, determines the sky height');
  assert.ok(!gate.visible && !sword.visible);
  assert.equal(f.launches.length, DELUGE_SHOT_COUNT);
  gates.openPortal(caster, new THREE.Vector3(0, 0, 1), { scale: 1.2, life: 3, delay: 0, seed: 61, variant: 'sword' });

  // The caster (and camera) have moved elsewhere; the Homing column comes from
  // the live Boss, and the height still clears the original barrage.
  caster.set(-190, 155, 83);
  camera.position.set(-200, 161, 102);
  camera.lookAt(-250, 140, 100);
  target.pos.set(146, 32, -120);
  while (f.readTime() < DELUGE_FINALE.gateAt + .08) f.step();
  assert.ok(gate.visible);
  assert.equal(gate.position.x, 146);
  assert.equal(gate.position.z, -120);
  assert.ok(gate.position.y >= barrageTop + DELUGE_FINALE.barrageClearance);
  assert.ok(gate.position.y >= 320 + DELUGE_FINALE.flightClearance);
  assert.equal(gates.countActivePortals('deluge'), 0);
  assert.equal(gates.countActivePortals('armory'), 1);
  assert.equal(scene.getObjectsByProperty('name', 'royal-deluge-sky-gate').length, 1);

  const halo = scene.getObjectByName('royal-deluge-sky-halo') as typeof gate;
  const throat = scene.getObjectByName('royal-deluge-sky-throat') as typeof gate;
  const down = new THREE.Vector3(0, -1, 0);
  const frontOf = (mesh: THREE.Mesh) => new THREE.Vector3(0, 0, 1).applyQuaternion(mesh.getWorldQuaternion(new THREE.Quaternion()));
  const assertFace = () => {
    for (const mouth of [gate, halo]) {
      assert.equal(mouth.material.side, THREE.FrontSide);
      near(frontOf(mouth).distanceTo(down), 0);
    }
  };
  assertFace();
  assert.ok(!throat.visible && !sword.visible, 'the mouth ignites only after the aperture is established');
  while (f.readTime() < DELUGE_FINALE.gateAt + DELUGE_FINALE.gateLead - .05) f.step();
  assert.ok(throat.visible && !sword.visible);
  assert.equal(throat.position.x, gate.position.x);
  assert.equal(throat.position.z, gate.position.z);
  near(throat.position.y + throat.scale.y / 2, gate.position.y);
  near(throat.scale.x / gate.scale.x, gate.material.uniforms.uMouth.value);
  assert.ok(throat.position.y < gate.position.y);

  target.pos.set(-150, 57, 11);
  while (!sword.visible && f.readTime() < DELUGE_FINALE.gateAt + DELUGE_FINALE.gateLead + .015) f.step({ dt: .01 });
  assert.ok(sword.visible && sword.position.y < gate.position.y && sword.position.y > throat.position.y - throat.scale.y / 2);
  assert.equal(sword.position.x, gate.position.x);
  assert.equal(sword.position.z, gate.position.z);
  near(frontOf(sword).distanceTo(down), 0);
  const clip = sword.material.clippingPlanes![0];
  near(clip.distanceToPoint(gate.position), 0);
  assert.ok(clip.distanceToPoint(gate.position.clone().addScaledVector(down, 1)) > 0);
  assert.ok(clip.distanceToPoint(gate.position.clone().addScaledVector(down, -1)) < 0);

  const lockedGate = gate.position.clone();
  caster.set(220, 314, 307);
  camera.position.set(231, 317, 326);
  let previousY = sword.position.y;
  while (!impacts.length && f.readTime() < ROYAL_DELUGE.durationSeconds + .08) {
    f.step({ dt: .027 });
    assertFace();
    assert.ok(gate.position.equals(lockedGate));
    assert.equal(sword.position.x, gate.position.x);
    assert.equal(sword.position.z, gate.position.z);
    assert.ok(sword.position.y < previousY);
    previousY = sword.position.y;
  }
  assert.equal(impacts.length, 1);
  assert.ok(impacts[0].tip.equals(gate.position.clone().setY(0)));
  assert.ok(impacts[0].tip.equals(impacts[0].hit.point));
  f.dispose();
});

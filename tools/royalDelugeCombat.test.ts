import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { createServer } from 'vite';
import type { MagicBolt, BoltSpawnOptions, PlayerSweepResolver } from '../src/combat/ProjectileSystem';
import type { BoxObstacle, SandboxConfig } from '../src/types/game';
import { playerBoltContactRadius } from '../src/combat/FlightContact.ts';
import type { DelugeRelic } from '../src/spells/gateOfBabylon/RoyalDelugePlan';
import { gateVariantSpec } from '../src/spells/gateOfBabylon/GateOfBabylonConfig.ts';
import { GateOfBabylonVFX } from '../src/vfx/GateOfBabylonVFX.ts';
import { RoyalDeluge } from '../src/combat/RoyalDeluge.ts';
import { Enkidu } from '../src/combat/Enkidu.ts';
import { ENKIDU } from '../src/spells/EnkiduConfig.ts';
import { EA } from '../src/spells/EaConfig.ts';
import { CURSED_SPEECH, SPEECH_COMMANDS, SPEECH_BOSS_WORDS, type SpeechCommand, type SpeechProjectileCommand, type SpeechSlam } from '../src/spells/CursedSpeechConfig.ts';
import { JugonDeck, jugonRepeat, type JugonSlot } from '../src/spells/JugonDeck.ts';
import { CursedSpeech, type SpeechRedirect } from '../src/combat/CursedSpeech.ts';
import { FUGA_ARROW_SPEED, resolveFugaImpact } from '../src/combat/FugaFlight.ts';
import { clipEaPath, lockEaPath, eaObstacleContacts } from '../src/combat/EaSweep.ts';
import { DELUGE_BOLT_BUDGET, DELUGE_FINALE, DELUGE_PASSES, DELUGE_PRESSURE, DELUGE_RELICS, DELUGE_SHOT_COUNT, DELUGE_SITES, ROYAL_DELUGE } from '../src/spells/gateOfBabylon/RoyalDelugePlan.ts';

import { delugeContactAge, delugeTipY, lockDelugeSword } from '../src/combat/DelugeSwordFall.ts';

// Load the runtime's extensionless imports without opening a port or a browser.
const vite = await createServer({
  configFile: false, appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
});
const [{ BossAI }, { ProjectileSystem }, { HexShieldSystem }, { ArenaWorld }, { DestructionSystem }, { AudioSystem }, { MonolithSlicer }, { PlayerController }, { GameEngine }, { FugaVFX }] = await Promise.all(
  ['combat/BossAI', 'combat/ProjectileSystem', 'vfx/HexShieldSystem', 'world/ArenaWorld', 'world/DestructionSystem', 'engine/AudioSystem', 'world/MonolithSlicer', 'combat/PlayerController', 'engine/GameEngine', 'vfx/FugaVFX']
    .map(path => vite.ssrLoadModule(`/src/${path}.ts`)),
).finally(() => vite.close());

function fixture() {
  const scene = new THREE.Scene();
  const player = new THREE.Vector3(0, 220, 0);
  const forward = new THREE.Vector3(0, 0, -1);
  // Real raycasts and breakable HP, no procedural level decoration.
  const world = Object.assign(Object.create(ArenaWorld.prototype), {
    obstacles: [], maxAltitude: 600, arenaHalfSize: 1200, meshRaycaster: new THREE.Raycaster(), tmpNormMat: new THREE.Matrix3(),
    tmpInvMat: new THREE.Matrix4(), tmpInvQuat: new THREE.Quaternion(),
    tmpRayOriginLocal: new THREE.Vector3(), tmpRayDirLocal: new THREE.Vector3(), tmpRayNormLocal: new THREE.Vector3(),
    tmpLocalPos: new THREE.Vector3(), tmpLocalClosest: new THREE.Vector3(), tmpLocalDiff: new THREE.Vector3(), tmpWorldDiff: new THREE.Vector3(),
  });
  const audio = new AudioSystem();
  const explosions = { spawn() {} };
  const craters: number[] = [], breaks: THREE.Vector3[] = [];
  const speechSlams: { word: SpeechSlam; point: THREE.Vector3; normal: THREE.Vector3; power: number }[] = [];
  const destruction = {
    spawnDust() {}, spawnSkimDebris() {},
    spawnCrater: (_point: THREE.Vector3, _normal: THREE.Vector3, radius: number) => craters.push(radius),
    shatterPillar: (center: THREE.Vector3) => breaks.push(center),
  };
  const canvas = { getContext: () => ({ clearRect() {}, beginPath() {}, arc() {}, fill() {}, createRadialGradient: () => ({ addColorStop() {} }) }) };
  const documentStub = Object.getOwnPropertyDescriptor(globalThis, 'document');
  Object.defineProperty(globalThis, 'document', { configurable: true, value: { createElement: () => canvas } });
  let hex;
  try { hex = new HexShieldSystem(scene); }
  finally {
    if (documentStub) Object.defineProperty(globalThis, 'document', documentStub);
    else Reflect.deleteProperty(globalThis, 'document');
  }
  const projectiles = new ProjectileSystem(scene, world, destruction, explosions, audio);
  const freezes: number[] = [], notices: string[] = [], frames: string[] = [], shakes: number[] = [], sounds: string[] = [];
  audio.playDelugeBreak = surface => sounds.push(`break:${surface}`);
  let marks = 0;
  let observedEnkidu: Enkidu | null = null;
  let burstAt = Infinity;
  const chainBreaks: THREE.Vector3[] = [];
  const boss = new BossAI(scene, world, destruction, audio, hex, explosions, projectiles, {
    onRoyalTreasuryHit: () => ({ stacks: ++marks, max: burstAt, burst: marks === burstAt ? 34 : null }),
    onEnkiduImpact: (point: THREE.Vector3, direction: THREE.Vector3) => {
      chainBreaks.push(point.clone());
      observedEnkidu?.breakOnImpact(point, direction);
    },
    onHitstop: (time: number) => freezes.push(time),
    onSpeechSlam: (word, point, normal, power) => speechSlams.push({ word, point: point.clone(), normal: normal.clone(), power }),
    onCameraShake: (amount: number) => shakes.push(amount), onFlash() {}, onImpactFrame: (style: string) => frames.push(style),
    onEpicNotice: (label: string) => notices.push(label),
  });
  boss.pos.copy(player).addScaledVector(forward, 40);
  boss.group.position.copy(boss.pos);
  boss.shieldCooldown = 30; // only the panels explicitly placed by a test
  projectiles.resolvePlayerContact = (bolt: MagicBolt, end: THREE.Vector3, wall: number) =>
    boss.resolvePlayerBoltSweep(bolt, end, wall, boss.pos);
  const advance = (steps: number, dt = .04) => {
    for (let i = 0; i < steps; i++) {
      projectiles.update(dt, player, player, null);
      hex.update(dt);
    }
  };
  const spawnRelic = (weaponVariant: DelugeRelic, royalDeluge = true, origin = player, withTrail = false) => {
    const relic = DELUGE_RELICS[weaponVariant];
    return projectiles.spawnBolt({
      team: 'player', style: 'royal_weapon', weaponVariant, royalDeluge, origin, direction: forward,
      speed: relic.speed, damage: relic.damage, knockbackForce: relic.knockback, radius: gateVariantSpec(weaponVariant).radius,
      explosiveScale: 1.15, withTrail,
    });
  };
  const shoot = (weaponVariant: DelugeRelic, royalDeluge = true) => {
    const bolt = spawnRelic(weaponVariant, royalDeluge);
    advance(6);
    return bolt;
  };
  const bossStep = (dt: number, bossActive = false, realDt = dt) => boss.update(dt, player, player, new THREE.Vector3(), { bossActive, bossDifficulty: 'normal' } as SandboxConfig, realDt);
  const centerAt = (distance: number) => player.clone().addScaledVector(forward, distance);
  const panel = (distance: number) => hex.spawnCluster(centerAt(distance), forward.clone().negate(), { team: 'boss', scale: 10, duration: 5 });
  const wall = (distance: number) => {
    const center = centerAt(distance), size = new THREE.Vector3(12, 12, 2);
    const obs = { center, size, hp: 110, intact: true, breakable: true, mesh: new THREE.Mesh(), box: new THREE.Box3().setFromCenterAndSize(center, size) };
    world.obstacles.push(obs);
    return obs;
  };
  const strikes = scene.getObjectByName('royal-deluge-relic-contacts') as THREE.InstancedMesh;
  const cracks = scene.getObjectByName('royal-deluge-pressure-cracks') as THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  const pivot = scene.getObjectByName('royal-deluge-body-recoil') as THREE.Group;
  return { scene, projectiles, audio, world, player, forward, boss, hex, advance, spawnRelic, shoot, bossStep, panel, wall, freezes, notices, frames, shakes, sounds, craters, breaks, speechSlams, marks: () => marks, strikes, cracks, pivot, chainBreaks,
    observeEnkidu: (spell: Enkidu) => { observedEnkidu = spell; }, setBurstAt: (hit: number) => { burstAt = hit; },
  };
}

test('the real projectile bank releases and retains all seven passes under saturation, including shots that miss', () => {
  const { scene, projectiles, audio, world, player, forward } = fixture();
  const camera = new THREE.PerspectiveCamera(86, 390 / 680, .3, 3200);
  camera.position.copy(player);
  camera.updateMatrixWorld();
  // With no possible contact, all flying shots must finish their flight.
  world.raycast = world.checkSphereHit = () => null;
  projectiles.resolvePlayerContact = undefined;
  projectiles.setRoyalQuality('lite');
  const gates = new GateOfBabylonVFX(scene, DELUGE_SITES.length);
  const deluge = new RoyalDeluge(scene, gates, world, projectiles, audio);
  const launched: number[] = [];
  const originById = new Map<number, string>();
  const spawn = projectiles.spawnBolt.bind(projectiles);
  projectiles.spawnBolt = (opts: BoltSpawnOptions) => {
    const bolt: MagicBolt = spawn(opts);
    if (bolt.royalDeluge && bolt.stagedReveal) {
      originById.set(bolt.id, opts.origin.toArray().join(','));
      const release = bolt.stagedReveal.onLaunch;
      bolt.stagedReveal.onLaunch = (point, dir) => { launched.push(bolt.id); release(point, dir); };
    }
    return bolt;
  };
  const standard = { team: 'boss' as const, origin: player, direction: forward, speed: 1, withTrail: false, maxAge: 28 };
  for (let i = 0; i < 200; i++) spawn(standard);
  const sentinel: MagicBolt = projectiles.bolts.at(-1);
  let peakDeluge = 0;
  const previousBolts = new Set<MagicBolt>();
  for (let i = 0; i < 570; i++) {
    const dt = .04;
    deluge.update(dt, 1, i === 0, true, true, camera, player, () => ({ mode: 'free', focus: player.clone().addScaledVector(forward, 480) }));
    gates.update(dt);
    projectiles.update(dt, player, player, null);
    deluge.stepFinisher(dt, camera, player);
    const live = new Set<MagicBolt>(projectiles.bolts.filter((b: MagicBolt) => b.royalDeluge));
    for (const bolt of previousBolts) {
      if (live.has(bolt)) continue;
      assert.ok(bolt.age >= bolt.maxAge || bolt.pos.lengthSq() > 1400 ** 2, `relic ${bolt.id} was evicted early`);
    }
    previousBolts.clear();
    for (const b of live) previousBolts.add(b);
    peakDeluge = Math.max(peakDeluge, live.size);
  }
  assert.equal(launched.length, DELUGE_SHOT_COUNT);
  assert.equal(new Set(launched).size, DELUGE_SHOT_COUNT);
  const fromMouth = new Map<string, number>();
  for (const id of launched) {
    const mouth = originById.get(id)!;
    fromMouth.set(mouth, (fromMouth.get(mouth) ?? 0) + 1);
  }
  assert.equal(fromMouth.size, 100);
  assert.equal([...fromMouth.values()].filter(n => n === DELUGE_PASSES).length, 99);
  assert.equal([...fromMouth.values()].filter(n => n === DELUGE_PASSES - 1).length, 1);
  assert.ok(peakDeluge > 181 && peakDeluge <= DELUGE_BOLT_BUDGET);
  assert.equal(projectiles.bolts.length, 181);
  assert.ok(projectiles.bolts.includes(sentinel));
  assert.equal(gates.countActivePortals('deluge'), 0);
  deluge.dispose();
  gates.dispose();
  projectiles.reset();
  assert.equal(projectiles.bolts.length, 0);
});

test('Hex gets real pressure only from intercepted Deluge relics, and the breaking hit stays blocked', () => {
  const { boss, panel, shoot, hex, player, forward, freezes, notices, marks } = fixture();
  panel(24);
  for (let i = 0; i < 9; i++) assert.equal(shoot('sword', false).dispersed, true);
  assert.ok(hex.interceptBeam(player, forward, 42, 'boss'), 'normal Armory does not spend panel integrity');
  for (let i = 0; i < 9; i++) {
    assert.equal(shoot('sword').dispersed, true);
    assert.equal(!!hex.interceptBeam(player, forward, 42, 'boss'), i < 8);
    assert.equal(boss.hp, boss.maxHp);
  }
  assert.deepEqual(notices, ['ROYAL DELUGE · HEX BREAK']);
  shoot('axe');
  assert.ok(Math.abs(boss.hp - (boss.maxHp - DELUGE_RELICS.axe.damage)) < 1e-8);
  assert.deepEqual(freezes, []);
  assert.equal(marks(), 0);
});

test('stone ahead of a panel or body absorbs the full barrage contact until the wall breaks', () => {
  const { boss, panel, wall, shoot, hex, player, forward, freezes, breaks, craters, cracks, pivot, sounds, frames } = fixture();
  const cover = wall(11);
  panel(24);
  for (let i = 0; i < 3; i++) shoot('axe');
  assert.equal(cover.hp, 26);
  assert.equal(cover.intact, true);
  assert.ok(hex.interceptBeam(player, forward, 40, 'boss'));
  assert.equal(boss.hp, boss.maxHp);
  shoot('axe');
  assert.equal(cover.intact, false);
  assert.equal(breaks.length, 1);
  assert.ok(hex.interceptBeam(player, forward, 40, 'boss'), 'the shattering bolt does not cross the wall');
  assert.equal(shoot('axe').dispersed, true, 'only the next shot reaches Hex');
  assert.equal(boss.hp, boss.maxHp);
  assert.equal(cracks.visible, false);
  assert.equal(pivot.position.length(), 0);
  assert.deepEqual([freezes, frames, craters, sounds], [[], [], [], []]);
});

test('each relic marks its swept trail endpoint with a distinct, bounded strike, without flashing the whole body', () => {
  for (const [mode, kind] of (['sword', 'spear', 'axe'] as const).entries()) {
    const { boss, projectiles, spawnRelic, advance, forward, strikes, shakes, freezes, frames, pivot } = fixture();
    let tailEnd = new THREE.Vector3();
    const trace = projectiles.traceBoltTrail.bind(projectiles);
    projectiles.traceBoltTrail = (b: MagicBolt, from: THREE.Vector3, to: THREE.Vector3, dt: number, camera: THREE.Vector3) => {
      trace(b, from, to, dt, camera);
      tailEnd = to.clone();
    };
    const bolt = spawnRelic(kind, true, undefined, true);
    for (let i = 0; i < 7 && projectiles.bolts.length; i++) advance(1, .028);
    assert.equal(projectiles.bolts.length, 0);
    assert.ok(Math.abs(tailEnd.distanceTo(boss.pos) - playerBoltContactRadius(boss.radius, bolt.radius)) < 1e-8);
    const m = new THREE.Matrix4();
    strikes.getMatrixAt(0, m);
    const point = new THREE.Vector3().setFromMatrixPosition(m).addScaledVector(forward, .09);
    assert.ok(point.distanceTo(tailEnd) < 1e-5, 'strike matches the true stopped trail');
    if (kind === 'spear') assert.ok(new THREE.Vector3().setFromMatrixColumn(m, 0).normalize().dot(forward) < -.999);
    assert.equal(strikes.geometry.getAttribute('aStrike').getY(0), mode);
    assert.equal(boss.hp, boss.maxHp - DELUGE_RELICS[kind].damage);
    assert.equal(boss.hurtFlash, 0);
    assert.equal(projectiles.royalImpactEffects.length, 0, 'Deluge never spends the Primary ring pool');
    assert.ok(pivot.position.length() > .1 && pivot.position.length() < .3);
    assert.deepEqual([shakes, freezes, frames], [[], [], []]);
  }
});

test('a paired light flash may be shared without merging body damage or pressure', () => {
  const { boss, spawnRelic, advance, projectiles, strikes, marks, cracks } = fixture();
  projectiles.setRoyalQuality('lite');
  spawnRelic('sword');
  spawnRelic('sword');
  advance(4);
  assert.equal(strikes.count, 1);
  assert.ok(Math.abs(boss.hp - (boss.maxHp - 2 * DELUGE_RELICS.sword.damage)) < 1e-8);
  assert.equal(cracks.material.uniforms.uPressure.value, 2 * DELUGE_RELICS.sword.stagger / DELUGE_PRESSURE.staggerThreshold);
  assert.equal(marks(), 0);
  advance(7);
  assert.equal(strikes.visible, false);
});

test('real pressure grows on the body, then breaks the active beam wind-up with one pose, snuff and crack', () => {
  const { boss, player, panel, shoot, bossStep, freezes, notices, shakes, sounds, cracks, pivot, projectiles } = fixture();
  panel(50); // behind the body
  boss.startBeamCharge(false);
  boss.updateAttacks(.65, player, new THREE.Vector3());
  assert.ok(boss.isTelegraphingBigAttack && boss.telegraphLine.visible && boss.mainSigil.mesh.visible);
  const axesToBreak = Math.ceil(DELUGE_PRESSURE.staggerThreshold / DELUGE_RELICS.axe.stagger);
  const pressure = cracks.material.uniforms.uPressure;
  let last = 0;
  for (let i = 0; i < axesToBreak - 1; i++) {
    shoot('axe');
    assert.ok(pressure.value > last, 'each landed axe raises the amount shown, before the break');
    last = pressure.value;
  }
  assert.ok(cracks.visible && cracks.parent === boss.bodyMesh && boss.bodyMesh.parent === pivot);
  assert.equal(boss.isTelegraphingBigAttack, true);
  assert.deepEqual(sounds, []);
  shoot('axe');
  assert.equal(boss.isTelegraphingBigAttack, false);
  assert.equal(boss.telegraphLine.visible, false);
  assert.equal(boss.mainSigil.getOpacity(), 0);
  assert.equal(boss.mainSigil.frontMat.uniforms.uCharge.value, 0);
  assert.ok(pivot.position.length() > .7 && boss.vel.length() > 40);
  assert.equal(pressure.value, 0);
  assert.equal(cracks.material.uniforms.uBreak.value, 1);
  for (let i = 0; i < 24; i++) shoot('axe');
  assert.deepEqual(notices, ['ROYAL DELUGE · STAGGER BREAK']);
  assert.deepEqual(sounds, ['break:body']);
  assert.deepEqual(shakes, [.43]);
  assert.deepEqual(freezes, []);
  for (let i = 0; i < 28; i++) bossStep(.025);
  assert.equal(projectiles.beams.length, 0, 'no beam after the elapsed wind-up');
  assert.equal(boss.mainSigil.getOpacity(), 1);
  assert.equal(cracks.visible, false);
  assert.equal(pivot.position.length(), 0);
});

test('pressure cools with gameplay time; reset clears the skin and the last visual beat', () => {
  const { boss, shoot, bossStep, projectiles, cracks, strikes, pivot } = fixture();
  for (let i = 0; i < 4; i++) shoot('axe');
  const before = cracks.material.uniforms.uPressure.value;
  bossStep(.04);
  assert.ok(Math.abs(cracks.material.uniforms.uPressure.value - (before - .04 * DELUGE_PRESSURE.staggerDecay / DELUGE_PRESSURE.staggerThreshold)) < 1e-8);
  boss.reset();
  projectiles.reset();
  assert.equal(boss.delugePressure, 0);
  assert.equal(cracks.visible, false);
  assert.equal(strikes.visible, false);
  assert.equal(pivot.position.length(), 0);
});

test('stagger snuffs Cage and unsent Skyfall sigils without letting their queued attacks fire', () => {
  for (const special of ['cage', 'sky'] as const) {
    const { boss, player, shoot, bossStep, projectiles } = fixture();
    const idle = new THREE.Vector3();
    if (special === 'cage') {
      boss.startCrossLaserCage(player);
      boss.updateAttacks(.63, player, idle);
      assert.ok(boss.cageNodes.every(n => n.sigil.mesh.visible));
    } else {
      boss.startSkyfallMeteorRain(player);
      boss.updateAttacks(.86, player, idle);
      boss.scheduleSkyfallMeteor(player, idle, true, false);
      assert.ok(boss.skySigilMain.mesh.visible && boss.skySlots.some(s => s.active && !s.fired));
    }
    for (let i = 0; i < Math.ceil(DELUGE_PRESSURE.staggerThreshold / DELUGE_RELICS.axe.stagger); i++) shoot('axe');
    assert.ok(boss.cageNodes.every(n => !n.sigil.mesh.visible && !n.line.visible));
    assert.ok(!boss.skySigilMain.mesh.visible && boss.skySlots.every(s => !s.portalSigil.mesh.visible && !s.beam.visible));
    for (let i = 0; i < 38; i++) bossStep(.025);
    assert.ok(!projectiles.bolts.some((bolt: MagicBolt) => bolt.team === 'boss'));
    assert.equal(projectiles.beams.length, 0);
  }
});

test('the terrain explosion checks a finite footprint and height, independently of a Hex panel', () => {
  const { boss, player, panel, hex, forward, marks, frames, freezes } = fixture();
  const point = boss.pos.clone().setY(boss.pos.y - 15);
  const impact = { point, normal: new THREE.Vector3(0, 1, 0), heading: forward, airHit: false };
  const hp = boss.hp;
  panel(23);
  boss.pos.x += DELUGE_FINALE.radius + boss.radius + .5;
  assert.equal(boss.takeDelugeSwordHit(impact), false);
  boss.pos.copy(point).setY(point.y + DELUGE_FINALE.height + boss.radius + .5);
  assert.equal(boss.takeDelugeSwordHit(impact), false, 'too high above the wave');
  boss.pos.copy(point).setY(point.y - boss.radius - .1);
  assert.equal(boss.takeDelugeSwordHit(impact), false, 'a roof blast does not reach the floor below');
  assert.equal(boss.hp, hp);
  boss.pos.copy(point).add(new THREE.Vector3(82, 56, 0));
  boss.startBeamCharge(false);
  boss.updateAttacks(.65, player, new THREE.Vector3());
  assert.equal(boss.isTelegraphingBigAttack, true);
  assert.ok(boss.takeDelugeSwordHit(impact));
  assert.equal(boss.hp, hp - DELUGE_FINALE.damage);
  assert.equal(boss.isTelegraphingBigAttack, false);
  assert.equal(boss.mainSigil.getOpacity(), 0);
  assert.deepEqual(boss.vel.toArray(), [DELUGE_FINALE.knockback, DELUGE_FINALE.lift, 0]);
  assert.equal(boss.pendingLaunchVel, null, 'the launch does not wait on hitstop');
  assert.equal(!!hex.interceptBeam(player, forward, 40, 'boss'), true, 'the sky sword is not a projectile for Hex');
  assert.deepEqual([frames, freezes, marks()], [[], [], 0]);
});

test('sword KO and phase crossing leave the landing as the sole payoff', () => {
  for (const lethal of [false, true]) {
    const { boss, frames, shakes, freezes, sounds, craters, forward } = fixture();
    boss.hp = lethal ? 100 : boss.maxHp * .65 + 2;
    const impact = { point: boss.pos.clone().add(new THREE.Vector3(0, -8, 0)), normal: new THREE.Vector3(0, 1, 0), heading: forward, airHit: false };
    assert.ok(boss.takeDelugeSwordHit(impact));
    assert.equal(boss.isDefeated(), lethal);
    assert.equal(boss.phase, lethal ? 1 : 2);
    assert.equal(boss.group.visible, !lethal);
    assert.deepEqual([craters, frames, freezes, sounds, shakes], [[], [], [], [], []]);
    if (lethal) assert.equal(boss.takeDelugeSwordHit(impact), false);
    else {
      assert.equal(boss.vel.z, -DELUGE_FINALE.knockback);
      assert.ok(boss.hasSlammedThisLaunch, 'nearby scenery cannot trigger a second impact frame immediately');
    }
  }
});

test('a sliced roof uses the real contact triangle; if removed mid-drop, the tip continues below it', () => {
  for (const destroyRoof of [false, true]) {
    const { scene, projectiles, audio, world, player } = fixture();
    const roof = new THREE.Mesh(new THREE.BoxGeometry(34, 3, 24), new THREE.MeshBasicMaterial());
    roof.position.set(20, 26, -30);
    roof.rotation.z = -.30;
    roof.geometry.computeBoundingBox();
    roof.updateMatrixWorld();
    const target = new THREE.Vector3(25, 40, -30);
    const box = new THREE.Box3().setFromObject(roof);
    world.obstacles.push({ mesh: roof, intact: true, box, isSlicedChunk: true });
    const analytic = new THREE.Raycaster(new THREE.Vector3(target.x, 90, target.z), new THREE.Vector3(0, -1, 0));
    const intersection = analytic.intersectObject(roof)[0];
    assert.ok(intersection && intersection.point.y + 1 < box.max.y);
    const plan = lockDelugeSword(world, target, player, new THREE.Vector3(0, 0, -1));
    assert.ok(plan.surface.point.distanceTo(intersection.point) < 1e-6);
    assert.ok(Math.abs(delugeTipY(plan, delugeContactAge(plan)) - intersection.point.y) < 1e-6);
    const camera = new THREE.PerspectiveCamera(75, 1, .3, 3200);
    camera.position.copy(player);
    camera.updateMatrixWorld();
    const gates = new GateOfBabylonVFX(scene, DELUGE_SITES.length);
    let landing;
    let impacts = 0;
    const deluge = new RoyalDeluge(scene, gates, world, projectiles, audio, { onSwordImpact: hit => { landing = hit; impacts++; } });
    const blade = scene.getObjectByName('royal-deluge-sword')!;
    const lip = scene.getObjectByName('royal-deluge-sky-gate')!;
    const dt = .02;
    const run = (pressed = false) => {
      deluge.update(dt, 1, pressed, true, true, camera, player, () => ({ mode: 'free', focus: target }));
      gates.update(dt);
      projectiles.update(dt, player, player, null);
      deluge.stepFinisher(dt, camera, player);
    };
    run(true);
    const beforeContact = Math.floor((ROYAL_DELUGE.durationSeconds - .29) / dt);
    for (let i = 1; i < beforeContact; i++) run();
    assert.ok(deluge.status.active && blade.visible && impacts === 0);
    const gateY = lip.position.y;
    const y = blade.position.y;
    let expectedContact = DELUGE_FINALE.gateAt + delugeContactAge(plan);
    if (destroyRoof) world.obstacles[0].intact = false;
    run();
    assert.equal(lip.position.y, gateY);
    const expectedY = delugeTipY(plan, (beforeContact + 1) * dt - DELUGE_FINALE.gateAt);
    assert.ok(blade.position.y < y && Math.abs(blade.position.y - expectedY) < 1e-6, 'unchanged path when the surface moves');
    if (destroyRoof) {
      const extended = delugeContactAge({ ...plan, surface: { ...plan.surface, point: target.clone().setY(0) } });
      expectedContact = DELUGE_FINALE.gateAt + extended;
    }
    let ticks = beforeContact + 1;
    for (; ticks < beforeContact + 150 && !landing; ticks++) run();
    assert.ok(ticks * dt >= expectedContact - 1e-8 && ticks * dt < expectedContact + dt);
    assert.ok(landing && impacts === 1);
    assert.ok(blade.position.equals(landing.point), 'exact endpoint on the first impact frame');
    const expected = destroyRoof ? 0 : intersection.point.y;
    assert.ok(Math.abs(landing.point.y - expected) < 1e-6);
    const normal = destroyRoof ? new THREE.Vector3(0, 1, 0) : intersection.face!.normal.clone().applyQuaternion(roof.quaternion);
    assert.ok(landing.normal.distanceTo(normal) < 1e-8);
    assert.equal(deluge.status.active, false);
    assert.equal(deluge.status.landed, true);
    for (let i = 0; i < 20; i++) run();
    assert.equal(impacts, 1);
    assert.equal(ROYAL_DELUGE.manaCost, 40);
    deluge.dispose();
    gates.dispose();
    projectiles.disposeRoyalEffects();
  }
});

test('the air strike launches once; the uninterrupted tip lands for one damage and FX beat', () => {
  const { scene, projectiles, audio, world, player, boss, bossStep, frames, freezes, shakes, sounds, craters } = fixture();
  world.maxAltitude = 320;
  projectiles.resolvePlayerContact = undefined;
  const focus = new THREE.Vector3(0, 0, -40);
  boss.pos.copy(focus).setY(145);
  const hp = boss.hp;
  const dt = .04;
  let age = 0, airAge = 0, landAge = 0, airY = 0;
  const events: string[] = [];
  audio.playDelugeSwordSeal = () => events.push('gate');
  audio.playDelugeSwordDescent = () => events.push('descent');
  audio.playDelugeSwordAirContact = () => events.push('clang');
  audio.playDelugeSwordImpact = () => events.push('boom');
  const camera = new THREE.PerspectiveCamera(75, 1, .3, 3200);
  camera.position.copy(player);
  camera.updateMatrixWorld();
  const gates = new GateOfBabylonVFX(scene, DELUGE_SITES.length);
  const deluge = new RoyalDeluge(scene, gates, world, projectiles, audio, {
    onSwordAirHit: point => {
      events.push('air');
      airAge = age;
      airY = boss.pos.y;
      assert.deepEqual([front.visible, dome.visible], [false, false]);
      assert.ok(point.distanceTo(boss.pos) <= boss.radius + .01);
      assert.ok(glint.visible && glint.position.equals(point), 'air FX is on the first blade contact');
      boss.launchBoss(new THREE.Vector3(100, 20, -50), .2, true);
      boss.takeDelugeSwordAirHit(point);
      assert.equal(boss.vel.y, -DELUGE_FINALE.airDropSpeed);
      assert.equal(Math.hypot(boss.vel.x, boss.vel.z), 0);
      assert.equal(boss.pendingLaunchVel, null);
      assert.equal(boss.hp, hp, 'air contact has no extra damage tick');
    },
    onSwordImpact: impact => {
      events.push('land');
      landAge = age;
      assert.ok(impact.airHit);
      assert.ok(blade.position.equals(impact.point));
      assert.ok(front.visible && dome.visible);
      assert.ok(boss.takeDelugeSwordHit(impact));
      assert.ok(boss.vel.y <= 0, 'the wave does not bounce the Boss back up');
    },
  });
  const blade = scene.getObjectByName('royal-deluge-sword')!;
  const front = scene.getObjectByName('royal-deluge-ground-front')!;
  const dome = scene.getObjectByName('royal-deluge-burst-dome')!;
  const glint = scene.getObjectByName('royal-deluge-blade-hit')!;
  const count = Math.ceil((ROYAL_DELUGE.durationSeconds + .8) / dt);
  for (let i = 0; i < count; i++) {
    age = (i + 1) * dt;
    deluge.update(dt, 1, i === 0, true, true, camera, player, () => ({ mode: 'free', focus }));
    const before = boss.pos.clone();
    bossStep(dt);
    gates.update(dt);
    projectiles.update(dt, player, player, null);
    if (age > airAge && airAge > 0 && !landAge) {
      assert.equal(boss.pos.x, focus.x);
      assert.equal(boss.pos.z, focus.z);
      if (age - airAge < .055) assert.ok(airY - boss.pos.y > 21, 'the first step after contact is a fast vertical drop');
    }
    const lastTip = blade.position.y;
    deluge.stepFinisher(dt, camera, player, { from: before, to: boss.pos, radius: boss.radius });
    if (airAge > 0 && age > airAge && !landAge) assert.ok(blade.position.y < lastTip, 'no hold after air contact');
  }
  assert.ok(airAge > DELUGE_FINALE.gateAt + DELUGE_FINALE.gateLead);
  assert.ok(landAge > airAge && landAge - ROYAL_DELUGE.durationSeconds < dt);
  assert.deepEqual(events, ['gate', 'descent', 'clang', 'air', 'boom', 'land']);
  assert.equal(boss.hp, hp - DELUGE_FINALE.damage);
  assert.equal(boss.pos.y, boss.radius);
  assert.deepEqual([frames, freezes, shakes, sounds, craters], [[], [], [], [], []], 'no Boss slam FX when he hits the floor first');
  deluge.dispose();
  gates.dispose();
  projectiles.disposeRoyalEffects();
});

test('a high-speed Deluge drop cannot tunnel through a thin floating slab', () => {
  const { boss, bossStep, world, projectiles, frames, freezes, shakes, craters, breaks } = fixture();
  projectiles.isBeamClashActive = () => true; // the clash's hover lock must not cancel a confirmed plunge
  const center = boss.pos.clone().setY(90);
  const size = new THREE.Vector3(20, .5, 20);
  const box = new THREE.Box3().setFromCenterAndSize(center, size);
  world.obstacles.push({ center, box, mesh: new THREE.Mesh(), size, breakable: true, intact: true, hp: 100 });
  boss.pos.copy(center).setY(107);
  boss.takeDelugeSwordAirHit(boss.pos);
  bossStep(.04); // the full step would put even the top of the body below the slab
  assert.ok(Math.abs(boss.pos.y - box.max.y - boss.radius) < 1e-9);
  assert.equal(boss.vel.lengthSq(), 0);
  bossStep(.04);
  assert.ok(Math.abs(boss.pos.y - box.max.y - boss.radius) < 1e-9);
  assert.equal(world.obstacles[0].hp, 100);
  assert.deepEqual([frames, freezes, shakes, craters, breaks], [[], [], [], [], []]);
});

// Real Boss/flight integration: Enkidu must not become a second projectile
// bank, or interfere with how the existing spells resolve their contacts.
function aimAtBoss(f: ReturnType<typeof fixture>): THREE.PerspectiveCamera {
  const camera = new THREE.PerspectiveCamera(80, 390 / 680, .3, 3200);
  camera.position.copy(f.player);
  camera.lookAt(f.boss.pos);
  return camera;
}

test('the real Boss can move during opening; a lock cancels a beam windup and leaves existing fire intact', () => {
  const f = fixture();
  const { boss, world, player, projectiles } = f;
  const ai = boss as unknown as {
    attackMode: string; attackTimer: number; targetPos: THREE.Vector3; smoothTarget: THREE.Vector3;
    startBeamCharge: (massive: boolean) => void;
  };
  ai.targetPos.copy(boss.pos).add(new THREE.Vector3(12, 5, 0));
  ai.smoothTarget.copy(boss.pos);
  ai.startBeamCharge(false);
  const liveBolt = projectiles.spawnBolt({ team: 'boss', origin: boss.pos, direction: new THREE.Vector3(1, 0, 0), speed: 12, maxAge: 5 });
  const liveBeam = projectiles.spawnBeam({ team: 'boss', origin: boss.pos, direction: new THREE.Vector3(0, 1, 0), duration: 3.3 });
  const cues: string[] = [];
  const spell = new Enkidu(world, boss, cue => cues.push(cue));
  const update = (dt: number) => {
    boss.update(dt, player, player, new THREE.Vector3(), { bossActive: true, bossDifficulty: 'normal' } as SandboxConfig);
    projectiles.update(dt, player, player, null);
    spell.update(dt);
  };
  assert.ok(spell.tryCast(player, aimAtBoss(f)));
  const start = boss.pos.clone();
  for (let i = 0; i < 20; i++) update(.02);
  assert.ok(!boss.pos.equals(start));
  assert.equal(boss.isEnkiduBound(), false);
  assert.equal(ai.attackMode, 'beam_charge');
  for (let i = 0; i < 10; i++) update(.02);
  assert.equal(boss.isEnkiduBound(), true);
  assert.equal(ai.attackMode, 'idle');
  assert.equal(boss.isTelegraphingBigAttack, false);
  const frozen = boss.pos.clone();
  const shotAtLock = liveBolt.pos.clone();
  const timerAtLock = ai.attackTimer;
  for (let i = 0; i < 60; i++) update(.02);
  assert.ok(boss.pos.equals(frozen));
  assert.deepEqual(boss.vel.toArray(), [0, 0, 0]);
  assert.equal(ai.attackTimer, timerAtLock);
  assert.ok(projectiles.bolts.includes(liveBolt) && !liveBolt.pos.equals(shotAtLock));
  assert.deepEqual(projectiles.beams.filter((b: { active: boolean }) => b.active), [liveBeam]);
  assert.equal(boss.hp, boss.maxHp);
  assert.deepEqual(cues, ['open', 'lash', 'lock']);
  for (let i = 0; i < 320; i++) update(.02);
  assert.ok(boss.isEnkiduBound() && boss.pos.equals(frozen));
  assert.ok(spell.deactivate());
  for (let i = 0; i < 6; i++) update(.02);
  assert.ok(!boss.isEnkiduBound() && !boss.pos.equals(frozen));
  assert.equal(cues.at(-1), 'retract');
});

test('bind snuffs a Cage and the last unlaunched Skyfall slot even while the main sky seal fades', () => {
  const f = fixture();
  const { boss, player, projectiles } = f;
  const ai = boss as unknown as {
    startCrossLaserCage: (target: THREE.Vector3) => void;
    scheduleSkyfallMeteor: (target: THREE.Vector3, velocity: THREE.Vector3, direct: boolean, grand: boolean) => void;
    skyPhase: string; skyTimer: number; cagePhase: string;
    skySlots: { active: boolean; fired: boolean; age: number; telegraphDur: number; portalSigil: { mesh: THREE.Object3D } }[];
    cageNodes: { line: THREE.Object3D }[];
  };
  ai.startCrossLaserCage(player);
  ai.scheduleSkyfallMeteor(player, new THREE.Vector3(), true, true);
  ai.skyPhase = 'fade';
  ai.skyTimer = .7;
  assert.ok(ai.skySlots.some(s => s.active && !s.fired));
  for (const slot of ai.skySlots) if (slot.active) slot.age = slot.telegraphDur - .005;
  assert.ok(boss.tryEnkiduBind());
  assert.equal(ai.cagePhase, 'inactive');
  assert.ok(ai.cageNodes.every(n => !n.line.visible));
  assert.ok(ai.skySlots.every(s => !s.active || s.fired));
  f.bossStep(.05);
  assert.equal(projectiles.bolts.length, 0);
  assert.equal(projectiles.beams.filter((b: { active: boolean }) => b.active).length, 0);
});

test('non-impact hits still damage and change phase without shaking the Boss loose or raising new guards', () => {
  const f = fixture();
  const { boss, world, player, forward, hex } = f;
  boss.hp = boss.maxHp * .65 + 1;
  const spell = new Enkidu(world, boss, () => {});
  assert.ok(spell.tryCast(player, aimAtBoss(f)));
  spell.update(ENKIDU.contactAt + .001);
  assert.equal(spell.frame?.rank, 1);
  assert.ok(boss.isEnkiduBound());
  const contact = boss.pos.clone();
  let newGuards = 0;
  boss.shieldCooldown = 0;
  hex.planDefenseForThreat = () => { newGuards++; return false; };
  f.panel(23);
  assert.ok(f.shoot('sword', false).dispersed, 'an already deployed guard still intercepts');
  assert.equal(f.marks(), 0);
  f.advance(130, .04);
  boss.shieldCooldown = 0;
  f.shoot('sword', false);
  f.shoot('axe');
  boss.takeCleaveHit(12, forward, true, false);
  boss.takeFugaHit(5, forward, true);
  boss.onBeamClashOutcome('draw', contact, player);
  boss.onBeamClashOutcome('boss_win', contact, player);
  boss.releaseQueuedLaunch();
  assert.ok(boss.pos.equals(contact));
  assert.deepEqual(boss.vel.toArray(), [0, 0, 0]);
  assert.equal(newGuards, 0);
  assert.equal(f.marks(), 1);
  assert.ok(boss.hp < boss.maxHp * .65);
  f.bossStep(.016);
  assert.equal(boss.phase, 2);
  assert.equal(spell.frame?.rank, 1);
  assert.ok(boss.isEnkiduBound() && boss.pos.equals(contact));

  assert.equal(f.chainBreaks.length, 0);
  boss.takeFugaHit(boss.maxHp, forward, true);
  spell.update(.016);
  assert.equal(boss.isEnkiduBound(), false);
  assert.equal(spell.status, 'retract');
  spell.update(ENKIDU.releaseSeconds.retract);
  assert.equal(spell.frame, null);
  assert.equal(boss.canEnkiduBind(), false);
});

test('a stationary Boss with leftover forward or backward velocity still binds at its actual position', () => {
  for (const direction of [1, -1]) {
    const f = fixture();
    const { boss } = f;
    const at = boss.pos.clone();
    boss.vel.z = direction * 42;
    f.bossStep(.016); // Standby does not move the Boss, even though it retains its last velocity.
    assert.ok(boss.pos.equals(at));
    assert.equal(boss.vel.z, direction * 42);
    const spell = bindBoss(f);
    assert.ok(spell.frame?.focus.equals(at));
    assert.ok(spell.frame?.aim.equals(at));
  }
});

test('a confirmed launch still leads with sandbox AI off and can escape the fixed formation', () => {
  const f = fixture();
  const { boss, player, forward } = f;
  assert.ok(boss.takeDismantleHit(40, forward));
  boss.releaseQueuedLaunch();
  const start = boss.pos.clone();
  const spell = new Enkidu(f.world, boss, () => {});
  assert.ok(spell.tryCast(player, aimAtBoss(f), boss.getEnkiduLeadVelocity(false)));
  assert.ok(spell.frame!.focus.clone().sub(start).dot(forward) > 15);
  for (let i = 0; i < 36; i++) {
    f.bossStep(1 / 60);
    spell.update(1 / 60);
  }
  assert.ok(boss.pos.distanceTo(spell.frame!.focus) > ENKIDU.captureRadius);
  assert.equal(spell.status, 'miss');
  assert.ok(!boss.isEnkiduBound());
});

test('Enkidu can bind the real Boss on the arena floor without lifting it', () => {
  const f = fixture();
  const { boss, player } = f;
  player.y = 7;
  boss.pos.y = boss.radius;
  const spell = bindBoss(f);
  const locked = boss.pos.clone();
  for (let i = 0; i < 45; i++) {
    boss.update(.1, player, player, new THREE.Vector3(), { bossActive: true, bossDifficulty: 'normal' } as SandboxConfig);
    spell.update(.1);
  }
  assert.equal(spell.status, 'bound');
  assert.ok(boss.pos.equals(locked) && boss.vel.lengthSq() === 0);
  assert.equal(boss.hp, boss.maxHp);
  boss.takeDismantleHit(40, f.forward);
  boss.releaseQueuedLaunch();
  assert.equal(spell.status, 'shatter');
  assert.ok(boss.vel.y > 0, 'the ground bind does not swallow a real launch');
});

test('an angled monolith roof can be bound and the Deluge blade has priority over an active bind', () => {
  const f = fixture();
  const { boss, player } = f;
  const roof = f.wall(40);
  const t = .2;
  roof.mesh.geometry = new THREE.BoxGeometry(24, 10, 24);
  roof.mesh.geometry.computeBoundingBox();
  roof.mesh.position.copy(boss.pos).add(new THREE.Vector3(0, -16, 0));
  roof.mesh.rotation.z = t;
  roof.mesh.updateMatrixWorld(true);
  Object.assign(roof, { isRotated: true });
  roof.box.setFromObject(roof.mesh);
  roof.box.getCenter(roof.center);
  boss.pos.y = roof.center.y + (5 + boss.radius) / Math.cos(t);
  const spell = bindBoss(f);
  assert.ok(spell.frame?.aim.equals(boss.pos));
  for (const lane of spell.frame!.lanes) {
    assert.equal(f.world.checkSphereHit(lane.mouth, lane.size), null);
    assert.equal(lane.clearLength, lane.length, 'the wrap follows the true tilted surface');
  }
  const oldHp = boss.hp;
  boss.takeDelugeSwordAirHit(boss.pos.clone());
  spell.update(.02);
  assert.equal(spell.status, 'shatter');
  assert.equal(f.chainBreaks.length, 1);
  assert.equal(boss.hp, oldHp);
  assert.equal(boss.canEnkiduBind(), false);
  assert.ok(boss.vel.equals(new THREE.Vector3(0, -DELUGE_FINALE.airDropSpeed, 0)));
});

function bindBoss(f: ReturnType<typeof fixture>): Enkidu {
  const spell = new Enkidu(f.world, f.boss, () => {});
  f.observeEnkidu(spell);
  assert.ok(spell.tryCast(f.player, aimAtBoss(f), f.boss.getEnkiduLeadVelocity(false)));
  spell.update(ENKIDU.contactAt + .001);
  assert.ok(f.boss.isEnkiduBound());
  return spell;
}

test('tight Gate hits hold until the actual stagger break; a shot stopped by terrain cannot break chains', () => {
  const f = fixture();
  const spell = bindBoss(f);
  const anchor = f.boss.pos.clone();
  const cover = f.wall(15);
  for (let i = 0; i < 2; i++) f.shoot('axe', false);
  assert.equal(f.boss.hp, f.boss.maxHp);
  assert.ok(f.boss.isEnkiduBound());
  cover.intact = false;
  for (let i = 0; i < 5; i++) {
    f.shoot('sword', false);
    assert.ok(f.boss.isEnkiduBound());
    assert.ok(f.boss.pos.equals(anchor));
  }
  assert.equal(f.frames.length, 0, 'a regular royal contact spark is not an impact frame');
  f.shoot('sword', false);
  assert.equal(spell.status, 'shatter');
  assert.equal(f.chainBreaks.length, 1);
  assert.deepEqual(f.frames, ['silhouette']);
  assert.equal(f.boss.isEnkiduBound(), false);
  f.boss.releaseQueuedLaunch();
  assert.ok(f.boss.vel.z < -100, 'the breaking hit still launches the Boss');
});

test('a real Treasury detonation breaks chains even if its stagger meter is below the launch threshold', () => {
  const f = fixture();
  const spell = bindBoss(f);
  f.setBurstAt(1);
  f.shoot('spear', false);
  assert.deepEqual(f.frames, ['halftone']);
  assert.equal(spell.status, 'shatter');
  assert.equal(f.chainBreaks.length, 1);
});

test('the Deluge barrage only breaks chains when real pressure crosses its stagger threshold', () => {
  const f = fixture();
  const spell = bindBoss(f);
  const strikes = Math.ceil(DELUGE_PRESSURE.staggerThreshold / DELUGE_RELICS.axe.stagger);
  for (let i = 1; i < strikes; i++) {
    f.shoot('axe');
    assert.equal(spell.status, 'bound');
  }
  f.shoot('axe');
  assert.equal(spell.status, 'shatter');
  assert.equal(f.chainBreaks.length, 1);
  assert.ok(f.boss.vel.length() > 2);
  assert.equal(f.frames.length, 0, 'breaks are gameplay events, not visual flags');
});

test('a beam that misses has no effect; confirmed Beam, Dismantle, and Fuga blast shatter before applying the launch', () => {
  const f = fixture();
  let spell = bindBoss(f);
  const opts = { team: 'player', origin: f.player, duration: 2, damagePerSecond: 90, knockbackForce: 100 };
  f.projectiles.spawnBeam({ ...opts, direction: new THREE.Vector3(1, 0, 0) });
  f.bossStep(.016);
  assert.equal(spell.status, 'bound');
  f.projectiles.spawnBeam({ ...opts, direction: f.forward });
  f.bossStep(.016);
  assert.equal(spell.status, 'shatter');
  assert.equal(f.chainBreaks.length, 1);
  f.boss.releaseQueuedLaunch();
  assert.ok(f.boss.vel.z < -80);

  for (const strike of ['dismantle', 'fuga', 'clash'] as const) {
    const next = fixture();
    spell = bindBoss(next);
    if (strike === 'dismantle') next.boss.takeDismantleHit(40, next.forward);
    if (strike === 'fuga') next.boss.takeFugaHit(40, next.forward, false);
    if (strike === 'clash') next.boss.onBeamClashOutcome('player_win', next.boss.pos, next.player);
    assert.equal(spell.status, 'shatter', strike);
    assert.equal(next.chainBreaks.length, 1, strike);
    next.boss.releaseQueuedLaunch();
    assert.ok(next.boss.vel.length() > 100, strike);
  }
});


test('Ea resolves opposing bolts on their real flight segments and leaves friendly/off-axis bolts in flight', () => {
  const { projectiles, player, forward } = fixture();
  const path = lockEaPath(player, forward);
  const field = { path, front: 54, previousFront: 54, previousOrigin: path.origin, radiusScale: 1, startTime: 0, endTime: 1 };
  projectiles.resolvePlayerContact = undefined; // isolate the storm from normal Boss contact
  const spawn = (team: 'player' | 'boss', x: number, z: number) => projectiles.spawnBolt({
    team, origin: player.clone().setX(x).setZ(z), direction: forward.clone().negate(),
    speed: 950, damage: 1, knockbackForce: 1, radius: .5, maxAge: 2, withTrail: false,
  });
  const inPath = spawn('boss', 0, -63), outOfPath = spawn('boss', 35, -63), ally = spawn('player', 0, -63);
  projectiles.update(.04, player, player, null, undefined, undefined, field);
  assert.ok(!projectiles.bolts.includes(inPath));
  assert.ok(projectiles.bolts.includes(outOfPath));
  assert.ok(projectiles.bolts.includes(ally));
});

test('a turning Ea intercepts a hostile bolt only where the swept volume reaches', () => {
  const { projectiles, player, world, forward } = fixture();
  const up = new THREE.Vector3(0, 1, 0);
  const oldDir = forward.clone().applyAxisAngle(up, -.23);
  const newDir = forward.clone().applyAxisAngle(up, .23);
  const current = lockEaPath(player, newDir);
  const turn = new THREE.Quaternion().setFromUnitVectors(oldDir, newDir);
  projectiles.resolvePlayerContact = undefined;
  const at = player.clone().addScaledVector(forward, 180);
  const spawn = () => projectiles.spawnBolt({
    origin: at, direction: up, team: 'boss', speed: .5, damage: 1,
    knockbackForce: 0, radius: .5, maxAge: 2, withTrail: false,
  });
  const update = (path: typeof current, front: number, rotating: boolean) => projectiles.update(.04,
    player, player, null, undefined, undefined, { path, front, previousFront: front, previousOrigin: path.origin,
      ...(rotating ? { turn } : {}), radiusScale: 1, startTime: 0, endTime: 1 });
  const hostile = spawn();
  update(current, 200, false);
  assert.ok(projectiles.bolts.includes(hostile), 'the new bearing alone misses');

  const mesh = new THREE.Mesh(new THREE.BoxGeometry(80, 25, 3));
  mesh.position.copy(player).addScaledVector(newDir, 90);
  mesh.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(mesh);
  const cover = { mesh, box, center: box.getCenter(new THREE.Vector3()), size: box.getSize(new THREE.Vector3()), intact: true };
  world.obstacles.push(cover);
  const clipped = clipEaPath(current, 200, 1, [cover]);
  assert.equal(clipped.stop?.kind, 'terrain');
  assert.ok(clipped.length < 100);
  update(clipped, clipped.length, true);
  assert.ok(projectiles.bolts.includes(hostile), 'the swept cap cannot affect a bolt behind the rock');
  cover.intact = false;
  update(clipEaPath(current, 200, 1, [cover]), 200, true);
  assert.ok(!projectiles.bolts.includes(hostile), 'the turn catches it before reaching the end bearing');
});

test('a live Ea volume does not consume ordinary beams or enter their Beam Clash', () => {
  const { projectiles, player, forward, boss } = fixture();
  const path = lockEaPath(player, forward);
  const field = { path, front: 54, previousFront: 54, previousOrigin: path.origin, radiusScale: 1, startTime: 0, endTime: 1 };
  const enemy = projectiles.spawnBeam({ team: 'boss', origin: boss.pos, direction: forward.clone().negate(), maxLength: 80 });
  const clash = (tap = false) => projectiles.stepBeamClash(.04, true, tap, 1, player, boss.pos);
  const tick = () => projectiles.update(.04, player, player, null, undefined, undefined, field);
  tick();
  assert.deepEqual(projectiles.beams, [enemy]);
  assert.equal(clash().active, false, 'Ea alone is not a contender');

  const zoltraak = projectiles.spawnBeam({ team: 'player', origin: player, direction: forward, maxLength: 80 });
  assert.equal(clash().justStarted, true);
  tick();
  assert.ok(enemy.inClash && zoltraak.inClash);
  assert.ok(enemy.endPoint.equals(zoltraak.endPoint));
  let result = clash(true);
  for (let i = 0; i < 8 && result.active; i++) {
    tick();
    result = clash(true);
  }
  assert.equal(result.outcome, 'player_win');
  assert.equal(projectiles.isBeamClashActive(), false);
  assert.equal(projectiles.beams.length, 0);
});

test('pulverizing true solid cover removes ray, body and slice collision, then restores the original monolith', () => {
  const { scene, world, audio } = fixture();
  const dust = { spawnSkimDebris() {} };
  const slicer = new MonolithSlicer(scene, dust, audio);
  const geometry = new THREE.BoxGeometry(12, 24, 12);
  const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ side: THREE.DoubleSide }));
  mesh.position.set(0, 12, -46);
  mesh.updateMatrixWorld();
  geometry.computeBoundingBox();
  scene.add(mesh);
  const box = new THREE.Box3().setFromObject(mesh);
  const original = { mesh, box: box.clone(), center: box.getCenter(new THREE.Vector3()), size: box.getSize(new THREE.Vector3()) };
  world.obstacles.push(original);
  const at = new THREE.Vector3(0, 12, 0), dir = new THREE.Vector3(0, 0, -1);
  const testRay = () => world.raycast(at, dir, 80);
  assert.equal(testRay()?.obstacle, original);
  assert.equal(slicer.sliceObstaclesAlongBlade(world.obstacles, at, dir, new THREE.Vector3(0, 1, 0)).slicedCount, 1);
  assert.equal(world.obstacles.length, 2);
  const path = lockEaPath(at, dir);
  const field = { path, front: 70, previousFront: 70, previousOrigin: path.origin, radiusScale: 1, startTime: 0, endTime: 1 };
  const hits = eaObstacleContacts(field, world.obstacles);
  assert.equal(hits.length, 2);
  for (const h of hits) slicer.pulverize(h.obstacle, world.obstacles);
  assert.equal(world.obstacles.length, 1, 'the dynamic slice leaves the world, not just the render list');
  assert.ok(!original.mesh.visible);
  assert.equal(testRay(), null);
  assert.equal(world.checkSphereHit(at.clone().addScaledVector(dir, 46), 1), null);
  assert.equal(world.resolveSphereCollision(at.clone().addScaledVector(dir, 46), new THREE.Vector3(), 1), false);
  assert.equal(eaObstacleContacts(field, world.obstacles).length, 0);
  slicer.reset(world.obstacles);
  assert.deepEqual(world.obstacles, [original]);
  assert.equal(original.mesh.geometry, geometry);
  assert.ok(original.mesh.visible);
  assert.equal(testRay()?.obstacle, original);
  assert.ok(world.resolveSphereCollision(at.clone().addScaledVector(dir, 46), new THREE.Vector3(), 1));
});

test('Ea pushes in the struck bearing, pins the live Boss until release, and only damages on later pulses', () => {
  const { boss, bossStep, forward, chainBreaks, projectiles } = fixture();
  assert.ok(boss.tryEnkiduBind());
  const before = boss.pos.clone(), hp = boss.hp;
  const axis = forward.clone().setX(.25).setY(.13).normalize();
  boss.takeEaHit(boss.pos, axis, true);
  assert.equal(boss.hp, hp - EA.damagePerPulse);
  assert.equal(boss.isEnkiduBound(), false);
  assert.ok(boss.isEaPinned());
  assert.equal(chainBreaks.length, 1);
  for (let i = 0; i < 14; i++) bossStep(.04, true);
  const resting = boss.pos.clone();
  assert.ok(resting.distanceTo(before.addScaledVector(axis, EA.pushSpeed * EA.pushTime * .5)) < 1e-6);
  assert.equal(boss.vel.lengthSq(), 0);
  assert.match(boss.stateLabel, /TERTAHAN/);
  assert.equal(boss.tryEnkiduBind(), false);
  boss.takeEaHit(boss.pos, forward, false);
  assert.equal(boss.hp, hp - 2 * EA.damagePerPulse);
  boss.takeBlackFlashHit(4, forward);
  boss.releaseQueuedLaunch();
  assert.equal(boss.vel.lengthSq(), 0);
  // No pulses during this time, as if the player aimed away from the Boss.
  for (let i = 0; i < 140; i++) bossStep(.04, true);
  assert.ok(boss.isEaPinned());
  assert.equal(boss.pos.distanceTo(resting), 0);
  assert.equal(boss.isTelegraphingBigAttack, false);
  assert.equal(projectiles.bolts.length + projectiles.beams.length, 0, 'no attacks while restrained');
  boss.releaseEaPin();
  assert.ok(!boss.isEaPinned() && boss.canEnkiduBind());
  assert.equal(boss.vel.lengthSq(), 0, 'no stored launch');
  for (let i = 0; i < 25; i++) bossStep(.04, true);
  assert.ok(boss.pos.distanceTo(resting) > .5, 'AI resumes after the beam disappears');
  assert.equal(chainBreaks.length, 1);
});

test('the Ea push cannot tunnel through cover, and reset clears a pinned Boss', () => {
  const { boss, bossStep, wall, forward } = fixture();
  const rock = wall(48);
  boss.takeEaHit(boss.pos, forward, true);
  bossStep(.35);
  const stop = rock.box.max.z + boss.radius;
  assert.ok(Math.abs(boss.pos.z - stop) < 1e-6);
  assert.ok(boss.isEaPinned() && boss.vel.lengthSq() === 0);
  boss.reset();
  assert.ok(!boss.isEaPinned());
  assert.equal(boss.hp, boss.maxHp);
});

test('defeating the Boss before the beam ends clears the Ea restraint immediately', () => {
  const { boss, forward } = fixture();
  boss.takeEaHit(boss.pos, forward, true);
  assert.ok(boss.isEaPinned());
  boss.hp = EA.damagePerPulse;
  boss.takeCleaveHit(100, forward, true);
  assert.ok(boss.isDefeated());
  assert.ok(!boss.isEaPinned());
  assert.equal(boss.vel.lengthSq(), 0);
});

test('Jugon Stop parks hostile flight and clash state, including the early player threat pass', () => {
  const { boss, projectiles: q, advance, player, forward, hex } = fixture();
  const beam = (team: 'boss' | 'player', origin: THREE.Vector3, direction: THREE.Vector3) => q.spawnBeam({
    team, origin, direction, maxLength: 200, duration: .6, radius: 2, damagePerSecond: 70,
    knockbackForce: 120, massive: true, colorCore: 0xffffff, colorOuter: 0xbe90ff,
  });
  const hostile = q.spawnBolt({ team: 'boss', origin: player.clone().addScaledVector(forward, 8), direction: forward.clone().negate(),
    style: 'arcane_lance', maxAge: .25, speed: 110, damage: 10, knockbackForce: 95 });
  const friendly = q.spawnBolt({ team: 'player', origin: player.clone().setX(45), direction: forward,
    style: 'arcane_lance', maxAge: 2, speed: 60, damage: 10, knockbackForce: 95 });
  const pb = beam('player', player, forward), bb = beam('boss', boss.pos, forward.clone().negate());
  const clash = () => q.stepBeamClash(.016, true, false, 1, player, boss.pos);
  assert.ok(clash().active, 'clash can start while a word is already in flight');
  assert.ok(boss.trySpeechBind('stop', player, forward));
  assert.ok(!q.isBeamClashActive() && !pb.inClash && !bb.inClash);
  assert.equal(clash().outcome, 'none');
  assert.ok(q.areBossProjectilesFrozen);
  const stalledPos = hostile.pos.clone(), stalledDir = hostile.vel.clone(), stalledAge = hostile.age;
  const beamState = () => [bb.age, bb.length, ...bb.origin.toArray(), ...bb.endPoint.toArray()];
  const stalledBeam = beamState();
  const sampleClock = (b: MagicBolt) => (b.mesh.children[1] as THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>).material.uniforms.uTime.value;
  const stoppedTime = sampleClock(hostile), runningTime = sampleClock(friendly);
  const p = Object.assign(Object.create(PlayerController.prototype), { projectiles: q, hexShields: hex, hp: 100, mana: 100 });
  const sandbox = { autoDefense: true } as SandboxConfig;
  for (let i = 0; i < 25; i++) {
    // This fixture intentionally supplies no remaining PlayerController state:
    // the early invulnerability check must precede any shield/amp/damage logic.
    p.processIncomingThreats(.04, sandbox);
    p.interceptIncomingBeamsImmediate(sandbox);
    assert.equal(p.checkPerfectDodgeThreat(), false);
    advance(1);
  }
  assert.deepEqual([p.hp, p.mana], [100, 100]);
  assert.equal(q.deflectEnemyProjectilesInSphere(player, 40), 0);
  assert.equal(q.severEnemyProjectilesAlongPlane(player, forward, new THREE.Vector3(0, 1, 0)), 0);
  const path = lockEaPath(player, forward);
  advance(1);
  q.update(.04, player, player, null, hostile.pos, undefined, { path, front: 70, previousFront: 70,
    previousOrigin: path.origin, radiusScale: 1, startTime: 0, endTime: 1 });
  assert.ok(q.bolts.includes(hostile) && hostile.pos.equals(stalledPos) && hostile.vel.equals(stalledDir));
  assert.equal(hostile.age, stalledAge);
  assert.equal(sampleClock(hostile), stoppedTime);
  assert.ok(sampleClock(friendly) > runningTime && friendly.age > 1);
  assert.deepEqual(beamState(), stalledBeam);
  const hp = boss.hp;
  assert.equal(boss.takeDismantleHit(24, forward), false);
  assert.equal(boss.hp, hp - 24);
  assert.ok(boss.speechBinding && boss.vel.lengthSq() === 0 && boss.launchTimer === 0);
  const close = boss.pos.clone();
  close.z += CURSED_SPEECH.stopRange - .001;
  boss.checkSpeechDistance(close);
  assert.ok(q.areBossProjectilesFrozen);
  close.z += .01;
  boss.checkSpeechDistance(close);
  assert.ok(!q.areBossProjectilesFrozen);
  advance(1);
  assert.ok(hostile.age > stalledAge && !hostile.pos.equals(stalledPos) && bb.age > stalledBeam[0]);
  assert.ok(boss.trySpeechBind('stop', player, forward));
  boss.reset();
  assert.equal(q.areBossProjectilesFrozen, false);
  assert.equal(boss.speechBinding, null);
  q.disposeBossShaderClocks();
});

test('Jugon casts use the current preset’s slots and share a single cooldown per word', () => {
  const { boss, projectiles, world, player: pos, forward } = fixture();
  const jugonDeck = new JugonDeck(null), speech = new CursedSpeech();
  const slots = new Set<JugonSlot>(), voiced: SpeechCommand[] = [];
  let repeat = false, equipped = false;
  const p = { pos, hp: 100, mana: 100, isLaunched: () => false, getCameraForward: () => forward.clone() };
  const engine = Object.assign(Object.create(GameEngine.prototype), {
    boss, projectiles, world, player: p, jugonDeck, speech, sandbox: { infiniteMana: false, targetLock: false },
    grimoire: { getActiveSlotSpellId: () => equipped ? 'cursed_speech' : 'world_cutting_slash' },
    input: { speechSlotsPressed: () => slots, wasSalvoPressed: () => repeat },
    audio: { playCursedSpeech: (_cue: string, word: SpeechCommand) => voiced.push(word) },
  });
  const cast = (...keys: JugonSlot[]) => {
    slots.clear();
    for (const key of keys) slots.add(key);
    engine.handleSpeechInput();
  };
  cast(1);
  assert.deepEqual(voiced, []);
  equipped = true;
  cast(1);
  assert.deepEqual(voiced, ['stop']);
  const [windup] = speech.waves;
  jugonDeck.assign('J2', 0, 'sleep');
  assert.equal(jugonDeck.swap(), 'J2');
  cast();
  assert.equal(speech.waves[0], windup);
  assert.equal(p.mana, 100 - SPEECH_COMMANDS.stop.mana);
  // Stop is in another slot in J2, but its flight and cooldown are the same.
  cast(2);
  assert.deepEqual(voiced, ['stop']);
  assert.equal(jugonDeck.getActivePreset().lastCast, null);
  assert.equal(jugonRepeat(jugonDeck.getActivePreset()), 'sleep');
  repeat = true;
  cast();
  assert.deepEqual(voiced, ['stop', 'sleep']);
  assert.equal(p.mana, 100 - SPEECH_COMMANDS.stop.mana - SPEECH_COMMANDS.sleep.mana);
  repeat = false;
  p.mana = 0;
  cast(3);
  assert.equal(jugonDeck.getActivePreset().lastCast, 'sleep', 'a failed cast is not remembered');
  jugonDeck.swap();
  assert.equal(jugonRepeat(jugonDeck.getActivePreset()), 'stop');
  assert.equal(speech.status('stop', false, null, 40, 0).cooldowns.stop, SPEECH_COMMANDS.stop.cooldown);
});

test('Jugon Sleep cuts pending attacks, ignores light hits and falls until natural wake', () => {
  const { boss, bossStep, projectiles: q, player, forward, shoot, freezes, frames, shakes, sounds } = fixture();
  const slot = boss.skySlots[0];
  slot.active = true;
  slot.fired = false;
  slot.age = slot.telegraphDur - .01;
  boss.skyPhase = 'rain';
  boss.attackMode = 'skyfall_meteor_rain';
  assert.ok(boss.trySpeechBind('sleep', player, forward));
  assert.equal(slot.active, false);
  // Even phase/VFX updates arriving after the cast may not fire a meteor.
  slot.active = true;
  slot.age = slot.telegraphDur;
  const hp = boss.hp;
  assert.equal(boss.takeCleaveHit(15, forward, false, false).hit, false);
  assert.equal(boss.takeFugaHit(hp + 1, forward, true), false, 'even a large burn tick is not an impact');
  assert.equal(boss.takeEaHit(boss.pos, forward, false), false, 'sustained Ea pulse is not a fresh impact');
  assert.equal(boss.canEnkiduBind(), false);
  shoot('axe');
  for (let i = 0; i < 149; i++) bossStep(.04, true);
  assert.ok(boss.speechBinding?.command === 'sleep' && boss.speechBinding.landed);
  assert.equal(boss.pos.y, boss.radius);
  assert.equal(boss.vel.lengthSq(), 0);
  assert.equal(boss.hp, hp);
  assert.equal(slot.fired, false);
  assert.ok(!q.areBossProjectilesFrozen && !boss.isEaPinned());
  assert.deepEqual([freezes, frames, shakes, sounds], [[], [], [], []]);
  slot.active = false;
  bossStep(.04, true);
  assert.equal(boss.speechBinding, null);
  assert.ok(boss.takeDismantleHit(24, forward));
  assert.equal(boss.hp, hp - 24);
});

test('Nemure breaks on the very same hard hit, without swallowing its damage or knockback', () => {
  const { boss, bossStep, player, forward } = fixture();
  assert.ok(boss.trySpeechBind('sleep', player, forward));
  for (let i = 0; i < 77; i++) bossStep(.04, true);
  assert.ok(boss.speechBinding?.landed);
  const hp = boss.hp;
  assert.ok(boss.takeDismantleHit(180, forward));
  assert.equal(boss.speechBinding, null);
  assert.equal(boss.hp, hp - 180);
  assert.ok(boss.launchTimer > 0 && boss.pendingLaunchVel, 'the waking blow still launches');
  assert.ok(boss.trySpeechBind('sleep', player, forward));
  assert.ok(boss.takeEaHit(boss.pos, forward, true));
  assert.ok(!boss.speechBinding && boss.isEaPinned());
  assert.equal(boss.hp, hp - 180 - EA.damagePerPulse);
});

test('a fresh beam hit wakes Nemure but a beam that is only ticking does not', () => {
  const { boss, bossStep, projectiles, player, forward, frames } = fixture();
  const beam = () => projectiles.spawnBeam({ team: 'player', origin: player, direction: forward,
    maxLength: 150, duration: .6, radius: 3, damagePerSecond: 75,
    knockbackForce: 120, massive: true, colorCore: 0xeaffff, colorOuter: 0x3399ff });
  const lingering = beam(); lingering.hasTriggeredImpact = true;
  assert.ok(boss.trySpeechBind('sleep', player, forward));
  const hp = boss.hp;
  bossStep(.016, true);
  assert.ok(boss.speechBinding && boss.hp === hp);
  assert.deepEqual(frames, []);
  const fresh = beam();
  bossStep(.016, true);
  assert.equal(boss.speechBinding, null);
  assert.equal(boss.hp, hp - 12);
  assert.ok(fresh.hasTriggeredImpact);
  assert.deepEqual(frames, ['halftone']);
});

test('a new Jugon command replaces the previous word and thaws Stop without removing its shots', () => {
  const { boss, projectiles: q, player, forward, advance } = fixture();
  const bolt = q.spawnBolt({ team: 'boss', origin: player.clone().setX(11), direction: forward, speed: 20 });
  assert.ok(boss.trySpeechBind('stop', player, forward));
  advance(3);
  assert.equal(bolt.age, 0);
  assert.ok(!boss.trySpeechBind('stop', player, forward));
  assert.ok(boss.trySpeechBind('sleep', player, forward));
  assert.equal(q.areBossProjectilesFrozen, false);
  advance(1);
  assert.ok(q.bolts.includes(bolt) && bolt.age > 0);
  assert.ok(boss.trySpeechBind('run_away', player, forward));
  assert.equal(boss.speechBinding?.command, 'run_away');
  const before = boss.pos.clone();
  boss.stepSpeechBinding(.2, .2);
  assert.ok(boss.pos.distanceTo(before) > 1 && boss.pos.y === before.y);
  assert.ok(boss.trySpeechBind('dont_move', player, forward));
  assert.equal(boss.vel.lengthSq(), 0);
  assert.equal(boss.hp, boss.maxHp);
});

test('Jugon Don’t Move gives way to confirmed impacts without replacing Ea or Enkidu', () => {
  const { boss, bossStep, forward, player, projectiles: q } = fixture();
  assert.ok(boss.tryEnkiduBind());
  assert.equal(boss.trySpeechBind('dont_move', player, forward), false);
  boss.releaseEnkidu();
  assert.ok(boss.trySpeechBind('dont_move', player, forward));
  const before = boss.pos.clone(), hp = boss.hp;
  boss.takeFugaHit(5, forward, true);
  bossStep(.04, true);
  assert.ok(boss.speechBinding && boss.pos.equals(before));
  assert.equal(boss.hp, hp - 5);
  assert.equal(q.areBossProjectilesFrozen, false);
  assert.ok(boss.takeEaHit(boss.pos, forward, true));
  assert.ok(!boss.speechBinding && boss.isEaPinned());
  assert.equal(boss.trySpeechBind('run_away', player, forward), false);
});


test('Jugon Stop protects a saturated frozen bank and immediately thaws the shots on KO', () => {
  const { boss, projectiles: q, advance, player, forward } = fixture();
  const opts = { origin: player, direction: forward, speed: 1, withTrail: false, maxAge: 28 };
  for (let i = 0; i < 200; i++) q.spawnBolt({ ...opts, team: 'boss' });
  assert.ok(q.bolts.length < 200, 'fixture saturated the standard bank');
  const hostile = q.bolts.slice();
  assert.ok(boss.trySpeechBind('stop', player, forward));
  const first = q.spawnBolt({ ...opts, team: 'player' });
  const last = q.spawnBolt({ ...opts, team: 'player' });
  assert.ok(!q.bolts.includes(first), 'the moving shot is replaced before a frozen shot');
  assert.deepEqual(q.bolts.map(b => b.id), [...hostile, last].map(b => b.id));
  assert.equal(boss.takeDismantleHit(boss.hp, forward), false, 'no impact even when lethal');
  assert.ok(boss.isDefeated() && !boss.group.visible && !boss.speechBinding && !q.areBossProjectilesFrozen);
  advance(1);
  assert.ok(hostile.every(b => b.age > 0));
});

test('Shrine ticks neither damage a sleeping Boss nor play a false execution sequence', () => {
  const { boss, projectiles, world, player, forward } = fixture();
  const effects: string[] = [];
  const game = Object.assign(Object.create(GameEngine.prototype), {
    boss, projectiles, world, player: { pos: player, setInShrineDomain() {} },
    shrineVfx: {
      active: true, center: player, radius: 260, isPointInside: () => true, getRemainingRatio: () => 1,
      pulseSlashHeartbeat: () => effects.push('heartbeat'),
    },
    cleaveVfx: {
      spawnMalevolentSlashBurst: () => effects.push('slash'), spawnCubeShatter: () => effects.push('shatter'),
    },
    audio: { playShrineSlashPulse: () => effects.push('audio') },
    post: { setShrineDomainTint() {}, triggerShrineImpact: () => effects.push('frame') },
    sandbox: { impactFrames: true },
    shrineAftershockTimer: 0, shrineInterceptTimer: 1, shrineMonolithTickTimer: 1,
    cameraShake: 0, hitstopTimer: 0, pushEpicNotice: () => effects.push('notice'),
  });
  const tick = () => { game.shrineBossTickTimer = 0; game.stepMalevolentShrine(.016); };
  assert.ok(boss.trySpeechBind('sleep', player, forward));
  for (const hp of [boss.maxHp, 90]) {
    boss.hp = hp;
    tick();
    assert.equal(boss.hp, hp);
    assert.deepEqual(effects, []);
    assert.equal(game.hitstopTimer, 0);
  }
  boss.stepSpeechBinding(0, CURSED_SPEECH.sleepTime);
  tick();
  assert.ok(boss.isDefeated());
  assert.deepEqual(effects, ['heartbeat', 'slash', 'shatter', 'audio', 'frame', 'notice']);
  assert.ok(game.hitstopTimer > 0);
});

test('Silence shuts down all Boss attack paths for seven active seconds without touching locomotion or old shots', () => {
  const { boss, bossStep, projectiles: q, player, forward, advance, frames, notices } = fixture();
  boss.phase = 3;
  boss.vel.set(8, 3, -2);
  boss.targetPos.copy(boss.pos).add(new THREE.Vector3(42, 18, 0));
  boss.smoothTarget.copy(boss.targetPos);
  const startedAt = boss.pos.clone();
  const velocity = boss.vel.clone(), waypoint = boss.targetPos.clone();
  for (const funnel of boss.funnels) {
    funnel.active = true;
    funnel.fireTimer = funnel.beamCooldown = 0;
  }
  const old = q.spawnBolt({ team: 'boss', origin: player.clone().setX(90), direction: forward, speed: 14, maxAge: 12 });
  const beam = q.spawnBeam({ team: 'boss', origin: player.clone().setX(90), direction: forward, duration: 12, maxLength: 80 });
  const [slot, fired] = boss.skySlots;
  Object.assign(slot, { active: true, fired: false, age: slot.telegraphDur - .01 });
  Object.assign(fired, { active: true, fired: true, age: fired.telegraphDur + .01, totalDur: fired.telegraphDur + 1 });
  boss.attackMode = 'skyfall_meteor_rain';
  boss.skyPhase = 'fade'; // the last meteor can still be unreleased during the outro
  boss.isTelegraphingBigAttack = boss.telegraphLine.visible = true;
  const skills: string[] = [];
  const spawnBolt = q.spawnBolt.bind(q), spawnBeam = q.spawnBeam.bind(q);
  q.spawnBolt = options => { skills.push(options.style ?? 'bolt'); return spawnBolt(options); };
  q.spawnBeam = options => { skills.push('beam'); return spawnBeam(options); };

  assert.ok(boss.trySpeechBind('silence', player, forward));
  assert.equal(boss.speechSilenceLeft, 7);
  assert.equal(boss.speechBinding, null);
  assert.equal(q.areBossProjectilesFrozen, false);
  assert.equal(boss.isTelegraphingBigAttack, false);
  assert.deepEqual([slot.active, fired.active], [false, true]);
  assert.ok(boss.vel.equals(velocity) && boss.targetPos.equals(waypoint));
  assert.ok(!boss.trySpeechBind('silence', player, forward), 'reapplying cannot refresh the clock');
  for (let i = 0; i < 174; i++) {
    // Real active time is intentionally faster than the motion clock.
    bossStep(.012, true, .04);
    advance(1, .012);
  }
  assert.deepEqual(skills, []);
  assert.ok(boss.pos.x - startedAt.x > 20 && boss.pos.y - startedAt.y > 12);
  assert.ok(old.age > 2 && beam.age > 2 && q.bolts.includes(old) && q.beams.includes(beam));
  assert.equal(boss.stateLabel, 'JUGON · BUNGKAM');
  assert.ok(Math.abs(boss.speechSilenceLeft - .04) < 1e-7);
  assert.equal(boss.hp, boss.maxHp);
  assert.deepEqual([frames, notices], [[], []]);
  bossStep(.012, true, .04);
  assert.equal(boss.speechSilenceLeft, 0);
  assert.ok(skills.length > 0, 'the ready funnels can fire after the full seven seconds');
  let resumed = false;
  for (let i = 0; i < 90; i++) {
    bossStep(.016, true);
    resumed ||= boss.attackMode !== 'idle';
  }
  assert.ok(resumed, 'the main attack scheduler also resumes');
});

test('Silence retires existing Hex panels for the Boss only and blocks fresh reactive defense until expiry', () => {
  const { boss, hex, player, forward, panel, projectiles: q, advance } = fixture();
  panel(20);
  hex.spawnCluster(player.clone().addScaledVector(forward, 20), forward.clone().negate(), { team: 'player', scale: 10, duration: 4 });
  const intercept = (team: 'boss' | 'player') => hex.interceptBeam(player, forward, 50, team);
  assert.ok(intercept('boss') && intercept('player'));
  assert.ok(boss.trySpeechBind('silence', player, forward));
  assert.equal(intercept('boss'), null);
  assert.ok(intercept('player'));
  boss.shieldCooldown = 0;
  const plan = hex.planDefenseForThreat.bind(hex);
  let newPlans = 0;
  hex.planDefenseForThreat = (...args) => { if (args[4] === 'boss') newPlans++; return plan(...args); };
  const shoot = () => {
    const hp = boss.hp;
    q.spawnBolt({ team: 'player', origin: player, direction: forward, speed: 100, damage: 14, radius: 1, knockbackForce: 0 });
    advance(12);
    return hp - boss.hp;
  };
  assert.equal(shoot(), 14);
  assert.equal(newPlans, 0);
  assert.ok(intercept('player'));
  boss.stepSpeechSilence(CURSED_SPEECH.silenceTime); // also runs through an engine hitstop
  assert.equal(shoot(), 0, 'reactive defense is restored');
  assert.ok(newPlans > 0 && intercept('player'));
});

test('Silence is independent of Stop, pinning, and launch, and clears cleanly on reset or defeat', () => {
  const { boss, player, forward, projectiles: q } = fixture();
  assert.ok(boss.trySpeechBind('stop', player, forward));
  assert.ok(boss.trySpeechBind('silence', player, forward));
  assert.ok(q.areBossProjectilesFrozen && boss.speechMotion === 'stop');
  boss.stepSpeechSilence(4.5);
  assert.ok(boss.trySpeechBind('launch', player, forward));
  assert.ok(!q.areBossProjectilesFrozen && boss.speechMotion === 'launch');
  assert.equal(boss.speechSilenceLeft, 2.5);
  assert.ok(boss.takeEaHit(boss.pos, forward, true));
  assert.equal(boss.speechMotion, null);
  assert.equal(boss.speechSilenceLeft, 2.5);
  assert.ok(boss.isEaPinned());
  for (const word of SPEECH_BOSS_WORDS.slice(4)) assert.equal(boss.trySpeechBind(word, player, forward), false);
  boss.reset();
  assert.equal(boss.speechSilenceLeft, 0);
  assert.ok(boss.tryEnkiduBind());
  for (const word of SPEECH_BOSS_WORDS.slice(4)) assert.equal(boss.trySpeechBind(word, player, forward), false);
  boss.releaseEnkidu();
  assert.ok(boss.trySpeechBind('silence', player, forward));
  assert.ok(boss.trySpeechBind('stop', player, forward));
  boss.takeDismantleHit(boss.hp, forward);
  assert.deepEqual([boss.hp, boss.speechMotion, boss.speechSilenceLeft, q.areBossProjectilesFrozen], [0, null, 0, false]);
});

test('Launch has no damage or impact pause and returns control on an actual rooftop', () => {
  const { boss, bossStep, world, player, forward, craters, frames, freezes } = fixture();
  const roof = new THREE.Vector3(0, 9, -40), size = new THREE.Vector3(22, 18, 24);
  world.obstacles.push({ center: roof, size, intact: true, breakable: false, mesh: new THREE.Mesh(),
    box: new THREE.Box3().setFromCenterAndSize(roof, size) });
  boss.pos.setY(35);
  boss.vel.set(18, -9, 67);
  const start = boss.pos.clone();
  assert.ok(boss.trySpeechBind('launch', player, forward));
  assert.equal(boss.vel.y, CURSED_SPEECH.launchSpeed);
  let peak = boss.pos.y;
  for (let i = 0; i < 96 && boss.speechMotion; i++) {
    bossStep(.04, true);
    peak = Math.max(peak, boss.pos.y);
    assert.equal(boss.pos.x, start.x);
    assert.equal(boss.pos.z, start.z);
  }
  assert.ok(peak - start.y > 132 && peak - start.y < 133 && boss.speechMotion === null);
  assert.ok(Math.abs(boss.pos.y - (18 + boss.radius)) < 1e-8);
  assert.equal(boss.hp, boss.maxHp);
  assert.deepEqual([craters, frames, freezes], [[], [], []]);
});

test('Launch hits the arena ceiling without releasing the body or passing through it', () => {
  const { boss, bossStep, world, player, forward, speechSlams } = fixture();
  world.maxAltitude = 320;
  boss.pos.setY(311);
  assert.ok(boss.trySpeechBind('launch', player, forward));
  bossStep(.04);
  assert.equal(boss.speechMotion, 'launch');
  bossStep(.04);
  assert.ok(boss.pos.y <= world.maxAltitude && boss.pos.y > 319);
  assert.equal(boss.speechMotion, 'launch');
  for (let i = 0; i < 100 && boss.speechMotion; i++) {
    bossStep(.04);
    assert.ok(boss.pos.y <= world.maxAltitude && boss.pos.y >= boss.radius);
  }
  assert.deepEqual([boss.pos.y, boss.speechMotion, boss.hp, speechSlams], [boss.radius, null, boss.maxHp, []]);
});

test('Come Here carries no damage and stops on the surface of an intact turned monolith', () => {
  const { boss, bossStep, world, player, forward, craters, frames } = fixture();
  boss.pos.copy(player).addScaledVector(forward, 110);
  assert.ok(boss.trySpeechBind('come_here', player, forward));
  // The player moves behind cover after the wave made contact. Give the
  // collider the real OBB, not the broadphase AABB.
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(35, 24, .9));
  mesh.position.copy(player).addScaledVector(forward, 55);
  mesh.rotation.y = -.43;
  mesh.geometry.computeBoundingBox();
  mesh.updateMatrixWorld();
  world.obstacles.push({ intact: true, isRotated: true, mesh, box: new THREE.Box3().setFromObject(mesh) });
  player.x = 10;
  for (let i = 0; i < 100 && boss.speechMotion; i++) bossStep(.04, true);
  const localHit = mesh.worldToLocal(boss.pos.clone());
  assert.ok(Math.abs(localHit.z - (-.45 - boss.radius)) < .005, localHit.toArray().join(','));
  assert.ok(boss.pos.distanceTo(player) > 16);
  assert.deepEqual([boss.speechMotion, boss.vel.lengthSq(), boss.hp, craters, frames], [null, 0, boss.maxHp, [], []]);
});

test('Blast Away deals exactly one hit and throws much farther than harmless Run Away in open air', () => {
  for (const dt of [1 / 60, .04]) {
    const demo = (word: 'run_away' | 'blast_away') => {
      const { boss, bossStep, player, forward, freezes, speechSlams, craters } = fixture();
      const start = boss.pos.clone();
      assert.ok(boss.trySpeechBind(word, player, forward));
      assert.equal(boss.speechMotion, word);
      const loss = boss.maxHp - boss.hp;
      assert.ok(!boss.trySpeechBind(word, player, forward));
      if (word === 'blast_away') assert.ok(boss.pendingLaunchVel && boss.pos.equals(start));
      boss.releaseQueuedLaunch();
      if (word === 'blast_away') assert.ok(boss.vel.dot(forward) > 440);
      for (let i = 0; i < 180 && boss.speechMotion; i++) bossStep(dt);
      assert.equal(boss.speechMotion, null);
      assert.equal(boss.maxHp - boss.hp, loss);
      if (word === 'blast_away') assert.ok(boss.vel.length() <= CURSED_SPEECH.blastReleaseSpeed + 1e-6);
      return { distance: start.z - boss.pos.z, lift: boss.pos.y - start.y, loss, freezes, speechSlams, craters };
    };
    const run = demo('run_away'), blast = demo('blast_away');
    assert.ok(Math.abs(run.distance - CURSED_SPEECH.retreatDistance) < .001);
    assert.deepEqual([run.loss, run.lift, run.speechSlams, run.freezes], [0, 0, [], []]);
    assert.ok(blast.distance > 550 && blast.distance < 564 && blast.lift > 0, `open air: ${blast.distance} m`);
    assert.deepEqual([blast.loss, blast.speechSlams, blast.freezes, blast.craters], [CURSED_SPEECH.blastDamage, [], [CURSED_SPEECH.blastHitstop], []]);
  }
});

test('Blast Away can slam into a real thin wall once, without ghosting through or applying another Boss hit', () => {
  const { boss, bossStep, player, forward, wall, craters, speechSlams, freezes } = fixture();
  const cover = wall(85);
  cover.breakable = false;
  cover.size.z = .28;
  cover.box.setFromCenterAndSize(cover.center, cover.size);
  assert.ok(boss.trySpeechBind('blast_away', player, forward));
  assert.deepEqual(speechSlams, []);
  boss.releaseQueuedLaunch();
  for (let i = 0; i < 85 && boss.speechMotion; i++) {
    bossStep(.04);
    assert.ok(boss.pos.z - boss.radius >= cover.box.max.z - 1e-6);
  }
  assert.equal(boss.hp, boss.maxHp - CURSED_SPEECH.blastDamage);
  assert.deepEqual([craters.length, speechSlams.length, freezes], [1, 1, [CURSED_SPEECH.blastHitstop, CURSED_SPEECH.blastSlamHitstop]]);
  const [slam] = speechSlams;
  assert.equal(slam.word, 'blast_away');
  assert.ok(Math.abs(slam.point.z - cover.box.max.z) < 1e-8 && slam.power > .9);
  assert.deepEqual(slam.normal.toArray(), [0, 0, 1]);
});

test('Crush slams once on the floor or a thin solid roof, not at word contact or on DOT ticks', () => {
  const S = CURSED_SPEECH;
  for (const surface of [0, 76]) {
    const { boss, bossStep, player, forward, world, craters, speechSlams, freezes, breaks } = fixture();
    const support = boss.pos.clone().setY(surface - .14), size = new THREE.Vector3(22, .28, 26);
    if (surface) world.obstacles.push({ center: support, size, hp: 110, intact: true, breakable: true, mesh: new THREE.Mesh(),
      box: new THREE.Box3().setFromCenterAndSize(support, size) });
    boss.pos.y = surface + 104;
    assert.ok(boss.trySpeechBind('crush', player, forward));
    assert.equal(boss.vel.y, -S.crushStartFall);
    assert.deepEqual([craters, speechSlams, freezes], [[], [], []]);
    let when = -1;
    for (let i = 1; i <= 80; i++) {
      bossStep(.04, true);
      assert.ok(boss.pos.y + 1e-6 >= surface + boss.radius, 'no tunneling into the support');
      if (when < 0 && boss.speechBinding?.landed) {
        when = i * .04;
        assert.equal(speechSlams.length, 1, 'the same step as surface contact');
        assert.equal(boss.hp, boss.maxHp, 'no bonus damage on landing');
        assert.equal(boss.vel.y, 0);
      }
      assert.equal(speechSlams.length, when < 0 ? 0 : 1);
      assert.equal(boss.hp, boss.maxHp - Math.floor(i / 10) * S.crushDamage);
    }
    assert.ok(when >= .20 && when <= .28, `landing time ${when}`);
    const [slam] = speechSlams;
    assert.equal(slam.word, 'crush');
    assert.ok(Math.abs(slam.point.y - surface) < 1e-8);
    assert.deepEqual(slam.normal.toArray(), [0, 1, 0]);
    assert.ok(slam.power > .75);
    assert.ok(craters[0] > 20);
    assert.deepEqual([boss.speechMotion, craters.length, freezes, breaks.length], [null, 1, [S.crushSlamHitstop], 0]);
    bossStep(.04, true);
    assert.equal(boss.hp, boss.maxHp - 8 * S.crushDamage);
  }
});

test('a replaced Crush cannot fire a late impact frame or crater', () => {
  const { boss, bossStep, player, forward, craters, speechSlams, freezes } = fixture();
  assert.ok(boss.trySpeechBind('crush', player, forward));
  bossStep(.04);
  assert.ok(boss.pos.y > boss.radius);
  assert.ok(boss.trySpeechBind('stop', player, forward));
  for (let i = 0; i < 100; i++) bossStep(.04);
  assert.deepEqual([boss.speechMotion, boss.hp, craters, speechSlams, freezes], ['stop', boss.maxHp, [], [], []]);
});

test('a genuine sideways hit can drive a crushed Boss out of its fixed column and stop subsequent damage', () => {
  const { boss, bossStep, player, forward } = fixture();
  const origin = boss.pos.clone();
  assert.ok(boss.trySpeechBind('crush', player, forward));
  for (let i = 0; i < 11; i++) bossStep(.04);
  assert.equal(boss.hp, boss.maxHp - CURSED_SPEECH.crushDamage);
  assert.ok(boss.takeDismantleHit(180, forward));
  assert.equal(boss.speechMotion, 'crush', 'the sideways hit must actually exit the zone to stop pressure');
  for (let i = 0; i < 32 && boss.speechMotion; i++) bossStep(.04);
  assert.ok(origin.z - boss.pos.z >= CURSED_SPEECH.crushRadius);
  assert.equal(boss.speechMotion, null);
  assert.ok(boss.vel.z < 0, 'no invisible stop at the rim');
  for (let i = 0; i < 90; i++) bossStep(.04);
  assert.equal(boss.hp, boss.maxHp - CURSED_SPEECH.crushDamage - 180);
});

function pickCover(f: ReturnType<typeof fixture>, x: number, depth: number, size: THREE.Vector3, breakable: boolean, dy = 0, eaBedrock = false) {
  const center = f.player.clone().addScaledVector(f.forward, depth).add(new THREE.Vector3(x, dy, 0));
  const geo = new THREE.BoxGeometry(size.x, size.y, size.z);
  geo.computeBoundingBox();
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial());
  mesh.position.copy(center);
  mesh.updateMatrixWorld(true);
  const cover: BoxObstacle = { center, size, breakable, eaBedrock, intact: true, hp: 120, maxHp: 120,
    mesh, box: new THREE.Box3().setFromCenterAndSize(center, size) };
  f.world.obstacles.push(cover);
  return cover;
}

function speechFlight(f: ReturnType<typeof fixture>, command: SpeechProjectileCommand) {
  const speech = new CursedSpeech(), events: SpeechRedirect[] = [];
  const aim = { origin: f.player, dir: f.forward };
  const ray = (o: THREE.Vector3, d: THREE.Vector3, l: number) => f.world.raycast(o, d, l);
  assert.ok(speech.tryCast(command, aim));
  const pulse = (dt: number) => {
    const target = { from: f.boss.pos, to: f.boss.pos, radius: 3.2, vel: f.boss.vel };
    const waves = speech.stepWaves(dt, () => aim, target, ray, f.world.obstacles);
    assert.ok(waves.every(e => !e.hit), 'projectile words do not contact the Boss binding');
    return speech.projectileProbe(ray, e => events.push(e));
  };
  const step = (dt: number, resolveBossContact?: PlayerSweepResolver) => {
    const probe = pulse(dt);
    const bossTarget = f.boss.hp > 0 ? { pos: f.boss.pos, vel: f.boss.vel, radius: f.boss.radius } : null;
    f.projectiles.update(dt, f.player, f.player, bossTarget, undefined, undefined, undefined, probe && { probe, resolveBossContact });
    speech.finishProjectileStep();
  };
  return { speech, step, pulse, events, aim };
}

test('Break shatters exposed pillars, solid monolith rocks, and sliced slabs on arrival, while bedrock and cover hold', () => {
  const f = fixture(), { scene, boss, player, world, projectiles, forward, audio } = f;
  const size = (w: number, h: number, d: number) => new THREE.Vector3(w, h, d);
  // Real Dismantle-sliced rock slab (upper detached chunk + standing lower half): slice first in isolation so both halves exist!
  const slicedBase = pickCover(f, 4.5, 32, size(3.6, 22, 3.6), false);
  scene.add(slicedBase.mesh);
  const slicer = new MonolithSlicer(scene, {
    spawnFlyingChunk() {}, spawnDust() {}, spawnCrater() {}, spawnSkimDebris() {}, spawnMonolithEdgeCollapse() {}, shatterPillar() {},
  }, audio);
  const cut = slicer.sliceObstaclesAlongBlade(world.obstacles, player.clone().add(new THREE.Vector3(4.5, 2, 0)),
    forward, new THREE.Vector3(0, 1, 0), 80, 10, 4);
  assert.equal(cut.slicedCount, 1);
  const slicedChunk = world.obstacles.find((o: BoxObstacle) => o.isSlicedChunk)!;
  assert.ok(slicedChunk);

  const main = pickCover(f, 0, 42, size(5, 34, 2), true, 12);
  // Solid non-pillar arena monolith rock (breakable: false, eaBedrock: false): must also shatter!
  const monolithRock = pickCover(f, 10.5, 36, size(5, 28, 4), false);

  const adjacent = pickCover(f, 0, 44.2, size(5, 27, 2), true);
  const bedrockWall = pickCover(f, -6, 25, size(8, 35, .28), false, 0, true);
  const sheltered = pickCover(f, -9.5, 35, size(5, 18, 2), false);
  const high = pickCover(f, 7, 30, size(4, 5, 2), false, 32);
  const outOfRange = pickCover(f, 0, 191.5, size(2, 30, .3), false);
  const speech = new CursedSpeech(), fractures: THREE.Vector3[] = [], pulverized: BoxObstacle[] = [], cues: string[] = [];
  audio.playCursedSpeech = (cue, word) => cues.push(`${cue}:${word}`);
  // Expose the Boss within the wave, to ensure no damage or binding call leaks.
  boss.pos.copy(player).addScaledVector(forward, 12);
  assert.ok(boss.trySpeechBind('dont_move', player, forward));
  const binding = boss.speechBinding, hp = boss.hp;
  boss.trySpeechBind = () => assert.fail('Break is not a Boss command');
  const p = {
    pos: player, hp: 100, isLaunched: () => false, getCameraForward: () => forward.clone(), getCameraRight: () => new THREE.Vector3(1, 0, 0),
  };
  const engine = Object.assign(Object.create(GameEngine.prototype), {
    world, boss, projectiles, speech, audio, player: p, bossFlight: { pos: boss.pos.clone() }, camera: { position: player },
    monolithSlicer: slicer,
    post: { addImpactDust() {} }, addCameraShake() {}, sandbox: { targetLock: true },
    grimoire: { getActiveSlotSpellId: () => 'cursed_speech' },
    destruction: {
      shatterPillar: (center: THREE.Vector3) => f.breaks.push(center),
      spawnEaPulverization: (obs: BoxObstacle) => pulverized.push(obs),
      spawnCrater() {},
    },
    speechVfx: { echo() {}, fracture: (point: THREE.Vector3) => fractures.push(point.clone()) },
    speechRay: world.raycast.bind(world),
  });
  const aim = engine.speechAim('break');
  assert.ok(aim.dir.equals(forward), 'utility words do not snap to the Boss');
  assert.ok(speech.tryCast('break', aim));
  engine.stepSpeech(.18);
  assert.deepEqual(fractures, []);
  engine.stepSpeech(.08);
  assert.deepEqual(fractures, []);
  engine.stepSpeech(.10);
  assert.deepEqual(f.breaks, [main.center]);
  assert.ok(pulverized.includes(monolithRock) && pulverized.includes(slicedBase) && pulverized.includes(slicedChunk));
  assert.equal(speech.status('break', true, boss.speechMotion, 12, 0).contactCount, 4);
  for (const r of [main, monolithRock, slicedBase, slicedChunk]) assert.deepEqual([r.intact, r.mesh.visible], [false, false]);
  assert.ok(!world.obstacles.includes(slicedChunk), 'dynamic sliced chunk is disposed and removed from obstacles');
  for (const r of [adjacent, bedrockWall, sheltered, high, outOfRange]) assert.deepEqual([r.intact, r.mesh.visible], [true, true]);
  assert.equal(world.raycast(player, forward, 100)?.obstacle, adjacent, 'cover collider disappears along with its mesh');
  engine.stepSpeech(1);
  assert.equal(f.breaks.length, 1);
  assert.deepEqual(cues, ['word:break', 'fracture:break']);
  assert.deepEqual([boss.speechBinding, boss.hp], [binding, hp]);
  slicer.reset(world.obstacles);
  world.resetBreakables();
  for (const r of [main, monolithRock, slicedBase]) assert.deepEqual([r.intact, r.mesh.visible], [true, true]);
  assert.equal(world.raycast(player, forward, 100)?.obstacle, main);
});

test('Break cannot shatter a rock around 190 m away just because its bounding sphere reaches the pulse', () => {
  const f = fixture();
  const far = pickCover(f, 0, CURSED_SPEECH.range + 1, new THREE.Vector3(4, 30, .3), false);
  const speech = new CursedSpeech(), aim = { origin: f.player, dir: f.forward };
  assert.ok(speech.tryCast('break', aim));
  const events = speech.stepWaves(1.1, () => aim, { from: f.boss.pos, to: f.boss.pos, radius: f.boss.radius },
    f.world.raycast.bind(f.world), f.world.obstacles);
  assert.deepEqual(events.flatMap(e => e.breaks), []);
  assert.equal(speech.status('break', true, null, 0, 0).hint, 'miss');
});

test('Return redirects any caught projectile onto the off-axis Boss and delivers its full damage and impact', () => {
  const f = fixture();
  const { projectiles: q, player, forward, boss, freezes, frames } = f;
  // Place the Boss high and off to the right — NOT opposite the incoming falling shot!
  boss.pos.copy(player).add(new THREE.Vector3(18, 12, -52));
  boss.group.position.copy(boss.pos);
  // Put a Boss Hex Shield panel in front of the Boss to prove piercesDefense still pierces!
  f.hex.spawnCluster(boss.pos.clone().add(new THREE.Vector3(-3, -2, 7)), new THREE.Vector3(0, 0, 1), { team: 'boss', scale: 12, duration: 5 });

  const { step, pulse, events, speech } = speechFlight(f, 'return');
  const age = .024, dt = .04;
  pulse(CURSED_SPEECH.windup + age);
  speech.finishProjectileStep();
  const depth = 16.8, radius = 1.2, speed = 418;
  // Falling/diagonal meteor coming from upper-left (-6, +8) rather than from Boss's (+18, +12, -52).
  const incomingDir = new THREE.Vector3(6, -8, 16.8).normalize();
  const shot = q.spawnBolt({ team: 'boss', style: 'cataclysm_orb',
    origin: player.clone().add(new THREE.Vector3(-6, 8, -depth)),
    direction: incomingDir, radius, speed, damage: 93, maxAge: 4, heavyOrb: true, piercesDefense: true,
    knockbackForce: 195, explosiveScale: 13, withTrail: true });
  const old = { ...shot }, mesh = shot.mesh;
  const p = Object.assign(Object.create(PlayerController.prototype), {
    pos: player.clone(), radius: 2, hp: 500, mana: 100, launchTimer: 0, chainsawTimer: 0, projectiles: q,
    isDomainAmpActive: () => false,
  });
  const sandbox = { autoDefense: false } as SandboxConfig;
  step(dt, (bolt, end, wall) => p.resolveBossBoltSweep(bolt, end, sandbox, wall));
  assert.equal(p.hp, 500);
  assert.equal(events.length, 1);
  const expectedDir = boss.pos.clone().sub(events[0].point).normalize();
  assert.ok(events[0].outgoing.dot(expectedDir) > .99999, 'aims directly at the off-axis Boss, not -incoming');
  assert.ok(events[0].outgoing.dot(incomingDir.clone().negate()) < .92, 'genuinely distinct from 180° reverse');
  assert.equal(shot.team, 'player');
  assert.equal(shot.speechReturned, true);
  assert.equal(shot.mesh, mesh);
  for (const key of ['id', 'damage', 'style', 'piercesDefense', 'radius', 'heavyOrb', 'knockbackForce', 'explosiveScale', 'trail', 'dispersed'] as const) {
    assert.equal(shot[key], old[key], key);
  }
  assert.ok(Math.abs(shot.vel.length() - speed) < 1e-5);
  // Advance until the returned Cataclysm Orb pierces Boss Hex Shield and slams into the Boss!
  const hpBefore = boss.hp;
  for (let i = 0; i < 6 && q.bolts.includes(shot); i++) step(.04);
  assert.ok(!q.bolts.includes(shot));
  assert.equal(boss.hp, hpBefore - 93, 'deals exact original Boss projectile damage');
  assert.ok(frames.includes('halftone') && freezes.includes(.145), 'delivers full heavy impact frame + hitstop');
  boss.releaseQueuedLaunch();
  assert.ok(boss.vel.length() >= 195 && boss.vel.y <= -38, 'delivers full heavy knockback launch to Boss');

  // Also verify a regular non-heavy Boss bolt returned to Boss deals its exact damage + silhouette impact + launch!
  boss.launchTimer = 0; boss.vel.set(0, 0, 0); frames.length = freezes.length = 0;
  f.hex.reset();
  const { step: step2, pulse: pulse2 } = speechFlight(f, 'return');
  pulse2(CURSED_SPEECH.windup + .02);
  const lance = q.spawnBolt({ team: 'boss', style: 'fireball',
    origin: player.clone().addScaledVector(forward, 12), direction: forward.clone().negate(),
    speed: 260, radius: .85, damage: 19, knockbackForce: 138, explosiveScale: 2.1 });
  const hp2 = boss.hp;
  for (let i = 0; i < 10 && q.bolts.includes(lance); i++) step2(.04);
  assert.equal(boss.hp, hp2 - 19);
  assert.ok(frames.includes('silhouette') && freezes.includes(.105));
  boss.releaseQueuedLaunch();
  assert.ok(boss.vel.length() >= 138, 'regular returned Boss bolt launches Boss with full knockbackForce');
});

test('a physical collision on the incoming segment consumes a shot before Return can bend it', () => {
  const f = fixture(), { player, forward, projectiles: q } = f;
  const { pulse, events, speech } = speechFlight(f, 'return');
  pulse(CURSED_SPEECH.windup + .06);
  speech.finishProjectileStep();
  // A thin side wall is on the incoming leg, not in the line of sight to the projected bend.
  const wall = pickCover(f, 8.6, 28, new THREE.Vector3(.28, 10, 3), false);
  const bolt = q.spawnBolt({ team: 'boss', origin: player.clone().setX(15).setZ(-28), direction: new THREE.Vector3(-1, 0, 0),
    radius: .55, speed: 400, damage: 11, knockbackForce: 1 });
  const probe = pulse(.04)!;
  const candidate = probe(bolt, bolt.pos.clone().addScaledVector(bolt.vel, .04), bolt.radius, 0);
  assert.ok(candidate && candidate.fraction > .60, 'without a collision the bolt would be turned later in the beat');
  q.update(.04, player, player, null, undefined, undefined, undefined, { probe });
  speech.finishProjectileStep();
  assert.equal(events.length, 0);
  assert.ok(!q.bolts.includes(bolt));
  assert.equal(wall.intact, true);
});

test('Scatter turns every exposed shot in a dense mixed barrage once, without changing their identity, speed or team', () => {
  const f = fixture();
  const { player, projectiles: q, forward } = f;
  q.resolvePlayerContact = undefined;
  const { pulse, step, speech, events } = speechFlight(f, 'scatter');
  pulse(CURSED_SPEECH.windup + .012);
  speech.finishProjectileStep();
  const fire = (o: THREE.Vector3, speed: number, team: 'boss' | 'player', id: number) => q.spawnBolt({
    team, origin: o, direction: forward.clone().negate(), style: id === 0 ? 'royal_weapon' : id === 1 ? 'sky_meteor' : 'arcane_lance',
    weaponVariant: 'spear', speed, radius: .86, damage: 8 + id, maxAge: 3.5, knockbackForce: 4 * id,
  });
  const barrage = Array.from({ length: 77 }, (_, i) => fire(player.clone().setX(i % 9 - 4).setZ(-29 - i * .18), 16 + i * .35,
    i % 2 === 0 ? 'player' : 'boss', i));
  const originals = barrage.map(b => ({ ...b, vel: b.vel.clone() }));
  const flank = fire(player.clone().setX(38).setZ(-36), 20, 'boss', 78);
  const hidden = fire(player.clone().setX(17).setZ(-56), 12, 'boss', 79);
  pickCover(f, 13, 43, new THREE.Vector3(4, 18, .28), false);
  const beyond = fire(player.clone().setZ(-207), 12, 'player', 80);
  const life = fire(player.clone().setX(-4).setZ(-28), 14, 'boss', 81);
  life.maxAge = .001;
  const dispersed = fire(player.clone().setX(-3).setZ(-36), 4, 'boss', 82);
  dispersed.dispersed = true; dispersed.vel.set(0, 0, 0); dispersed.disperseDuration = .95;
  const staged = fire(player.clone().setX(2).setZ(-34), 120, 'player', 83);
  staged.stagedReveal = {
    age: 0, origin: staged.pos.clone(), drawDirection: forward.clone(),
    timeline: { peekStart: 0, windupStart: 10, snapStart: 20, launchAt: 30 },
    parkAtPeek: true, peekFired: true, revealDistance: 1, peekDistance: .5, windUpPullback: .4,
    hoverAmplitude: 0, peekTilt: 0, launchOffset: 0, baseScale: 1,
    displayRotation: new THREE.Quaternion(), hoverRotation: new THREE.Quaternion(),
    anchor: () => staged.pos, aim: () => ({ direction: forward.clone(), tracking: 'manual' as const }),
    orientAperture: () => forward.clone(), onLaunch() {},
  };
  const beam = q.spawnBeam({ team: 'boss', origin: player.clone().setX(-4).setZ(-42), direction: forward.clone().negate(),
    maxLength: 6, duration: 1, radius: 1, damagePerSecond: 120, knockbackForce: 120, colorCore: 0xffffff, colorOuter: 0xff3aff });
  for (let i = 0; i < 14; i++) step(.016);
  assert.equal(events.length, barrage.length);
  assert.ok(events.filter(e => e.cue).length <= 2, 'an entire fan does not stack 77 simultaneous cues');
  assert.equal(new Set(barrage.map(b => b.vel.clone().normalize().toArray().map(x => x.toFixed(5)).join(','))).size, barrage.length);
  for (const [i, b] of barrage.entries()) {
    const old = originals[i];
    assert.ok(q.bolts.includes(b) && b.vel.dot(forward) > 0);
    assert.ok(b.vel.clone().normalize().dot(old.vel.clone().normalize()) < .96);
    assert.ok(Math.abs(b.vel.length() - old.vel.length()) < 1e-6);
    for (const key of ['id', 'team', 'damage', 'maxAge', 'style', 'weaponVariant', 'mesh', 'trail', 'dispersed'] as const) assert.equal(b[key], old[key]);
  }
  assert.deepEqual([flank.vel.z, hidden.vel.z, beyond.vel.z, beam.dir.z, dispersed.vel.length(), staged.vel.z], [20, 12, 12, 1, 0, 120]);
  assert.ok(staged.stagedReveal && !q.bolts.includes(life));
  assert.equal(speech.status('scatter', true, null, 40, 0).contactCount, barrage.length);
});

test('Stop holds a scattered Boss shot until thaw, while Return immediately launches a frozen Boss shot into the Boss', () => {
  const f = fixture(), { projectiles: q, player, forward, boss } = f;
  const { step: stepScatter, events: scatterEvents } = speechFlight(f, 'scatter');
  const origin = player.clone().setZ(-32), speed = 133;
  const b = q.spawnBolt({ team: 'boss', origin, direction: forward.clone().negate().setX(.12), radius: .8, speed,
    damage: 27, maxAge: 6, knockbackForce: 10, homingStrength: 3.4, curveStrength: .52, curveAxis: new THREE.Vector3(0, 1, 0) });
  const incoming = b.vel.clone(), curve = b.curveAxis.clone();
  assert.ok(boss.trySpeechBind('stop', player, forward));
  for (let i = 0; i < 25; i++) stepScatter(.02);
  assert.deepEqual([scatterEvents.length, b.age, b.speechTurnLeft, b.team], [1, 0, .24, 'boss']);
  const scatteredVel = b.vel.clone();
  assert.ok(b.pos.equals(origin) && !scatteredVel.equals(incoming) && q.areBossProjectilesFrozen);
  assert.ok(b.mesh.getWorldDirection(new THREE.Vector3()).dot(scatteredVel.clone().normalize()) > .99999);
  boss.checkSpeechDistance(player.clone().setZ(300));
  assert.ok(!q.areBossProjectilesFrozen);
  stepScatter(.04);
  assert.ok(Math.abs(b.pos.distanceTo(origin) - speed * .04) < 1e-6);
  assert.ok(b.vel.equals(scatteredVel));
  for (let i = 0; i < 8; i++) stepScatter(.04);
  assert.ok(!b.vel.equals(scatteredVel), 'steering resumes after the initial change of direction');
  assert.deepEqual([b.homingStrength, b.curveStrength, b.maxAge, b.damage, b.curveAxis.toArray()], [3.4, .52, 6, 27, curve.toArray()]);

  // In an isolated Stop scenario, verify Return immediately converts & launches a frozen Boss shot into the Boss!
  const f2 = fixture();
  assert.ok(f2.boss.trySpeechBind('stop', f2.player, f2.forward));
  assert.ok(f2.projectiles.areBossProjectilesFrozen);
  const frozenReturned = f2.projectiles.spawnBolt({ team: 'boss', origin: f2.player.clone().setZ(-26), direction: f2.forward.clone().negate(),
    radius: .8, speed: 240, damage: 31, maxAge: 6, knockbackForce: 120 });
  const hpBefore = f2.boss.hp;
  const { step: stepReturn, events: returnEvents } = speechFlight(f2, 'return');
  const bossSweep: PlayerSweepResolver = (bolt, end, wallDist, s, e) => f2.boss.resolvePlayerBoltSweep(bolt, end, wallDist, s, e);
  for (let i = 0; i < 20; i++) stepReturn(.02, bossSweep);
  assert.equal(returnEvents.length, 1);
  assert.ok(!f2.projectiles.bolts.includes(frozenReturned), 'frozen shot converted by Return flew straight into the Boss');
  assert.equal(f2.boss.hp, hpBefore - 31);
  assert.ok(f2.projectiles.areBossProjectilesFrozen, 'Stop itself remains active on the Boss');
});

test('a redirected shot sweeps shield and body on its post-bend leg within the same frame', () => {
  const f = fixture(), { projectiles: q, player, forward, boss } = f;
  boss.pos.copy(player).addScaledVector(forward, 22);
  boss.group.position.copy(boss.pos);
  f.panel(15);
  const { pulse, step, speech, events } = speechFlight(f, 'return');
  pulse(CURSED_SPEECH.windup + .03);
  speech.finishProjectileStep();
  // Hostile Boss bolt is converted by Return toward the Boss and hits Boss's Hex Shield in the same beat.
  const shielded = q.spawnBolt({ team: 'boss', style: 'arcane_lance',
    origin: player.clone().addScaledVector(forward, 11), direction: forward.clone().negate(),
    speed: 360, radius: .8, damage: 34, knockbackForce: 40 });
  step(.04);
  assert.equal(events.length, 1);
  assert.equal(shielded.team, 'player');
  assert.equal(shielded.dispersed, true, 'post-bend leg intercepts Boss Hex Shield in the same simulation step');
  assert.equal(boss.hp, boss.maxHp);
});

test('the real Fuga arrow turns onto the off-axis Boss on Return and keeps its damage payload and callback', () => {
  const f = fixture(), { scene, player, forward, boss } = f;
  boss.pos.copy(player).add(new THREE.Vector3(14, 6, -44));
  const { pulse, speech, events } = speechFlight(f, 'return');
  pulse(CURSED_SPEECH.windup + .022);
  speech.finishProjectileStep();
  const vfx = new FugaVFX(scene, true);
  const traced: [number, number, number, number, number][] = [];
  const origin = player.clone().addScaledVector(forward, 19);
  const bossTarget = { pos: boss.pos, vel: new THREE.Vector3(), radius: 3.2 };
  vfx.launchArrow({ origin, direction: forward.clone().negate(), dustStacks: 5, returnTarget: () => bossTarget,
    onTickFlight: (to, from, stacks, start, stop) => {
      traced.push([from.z, to.z, stacks, start, stop]);
      return resolveFugaImpact(from, to, bossTarget, boss.pos, null) !== null;
    },
  });
  const [arrow] = vfx.arrows;
  vfx.update(.04, pulse(.04));
  speech.finishProjectileStep();
  assert.equal(events.length, 1);
  assert.deepEqual(vfx.arrows, [arrow]);
  const expectedDir = boss.pos.clone().sub(events[0].point).normalize();
  assert.ok(arrow.vel.clone().normalize().dot(expectedDir) > .99999);
  assert.deepEqual([arrow.dustStacks, arrow.age], [5, .04]);
  assert.ok(arrow.maxAge >= 9);
  assert.equal(traced.length, 2);
  assert.deepEqual(traced.map(t => t[2]), [5, 5]);
  assert.equal(traced[0][1], traced[1][0]);
  assert.equal(traced[0][4], traced[1][3]);
  assert.equal(traced[1][4], 1);
  assert.ok(traced[0][1] > traced[0][0] && traced[1][1] < traced[1][0]);
  vfx.reset();
});

test('Weaken halves Boss attack damage across bolts, beams, and Beam Clash for 10 seconds, while Return restores 100% damage against the Boss', () => {
  const f = fixture(), { boss, projectiles: q, player, forward } = f;
  assert.equal(boss.trySpeechBind('weaken', player, forward), true);
  assert.equal(boss.trySpeechBind('weaken', player, forward), false, 'cannot re-apply while already weakened');
  assert.equal(boss.isWeakened, true);
  assert.equal(boss.speechWeakenLeft, CURSED_SPEECH.weakenTime);
  assert.equal(boss.attackDamageMultiplier, 0.5);

  // 1) Boss-spawned bolts & beams scale by 50% without double-scaling on PlayerController
  const spawnedBolt = (boss as unknown as { spawnBossBolt: (o: BoltSpawnOptions) => MagicBolt }).spawnBossBolt({
    team: 'boss', style: 'fireball', origin: player.clone().addScaledVector(forward, 10),
    direction: forward.clone().negate(), speed: 220, damage: 40, radius: 1, knockbackForce: 100,
  });
  assert.equal(spawnedBolt.damage, 20);
  assert.equal(spawnedBolt.rawBossDamage, 40);
  assert.equal(spawnedBolt.weakenScaled, true);

  // 2) Pre-existing unscaled Boss bolt & Beam Clash loss ALSO deal 50% damage to Player!
  const unscaledBolt = q.spawnBolt({
    team: 'boss', style: 'fireball', origin: player.clone().add(new THREE.Vector3(0, 0, -2)),
    direction: forward.clone().negate(), speed: 120, damage: 30, radius: 1, knockbackForce: 100,
  });
  const p = Object.assign(Object.create(PlayerController.prototype), {
    pos: player.clone(), vel: new THREE.Vector3(), yaw: 0, pitch: 0, radius: 2, hp: 500, maxHp: 500, mana: 100, maxMana: 100,
    hurtInvuln: 0, launchTimer: 0, launchElapsed: 0, launchHeavy: false, launchOriginPos: new THREE.Vector3(),
    slamCooldown: 0, wasWallSlammed: false, isChargingBeam: false, beamCharge: 0, pendingLaunchVel: null,
    tumbleSpin: new THREE.Vector3(), ragdollBlend: 0, ragdollQuat: new THREE.Quaternion(), ragdollAngVel: new THREE.Vector3(),
    inShrineDomain: false, chainsawTimer: 0, energyStripFlash: 0,
    bossAttackDamageMult: boss.attackDamageMultiplier, projectiles: q, hexShields: f.hex, explosions: { spawn() {} },
    sonicBooms: { spawnClashStarburst() {} }, audio: f.audio,
    hooks: { onImpactFrame() {}, onHitstop() {}, onCameraShake() {}, onChroma() {}, onFlash() {} },
    isDomainAmpActive: () => false,
  });
  const sandbox = { autoDefense: false, godMode: false } as SandboxConfig;
  p.resolveBossBoltSweep(spawnedBolt, player.clone(), sandbox, Infinity);
  assert.equal(p.hp, 480, 'Boss-spawned weakened bolt deals exact 50% (20 instead of 40), never 25%');
  p.hurtInvuln = 0;
  p.resolveBossBoltSweep(unscaledBolt, player.clone(), sandbox, Infinity);
  assert.equal(p.hp, 465, 'pre-existing unscaled bolt ALSO deals exact 50% (15 instead of 30)');
  p.hurtInvuln = 0;
  p.onBeamClashOutcome('boss_win', player.clone(), boss.pos, sandbox);
  assert.equal(p.hp, 453, 'Beam Clash loss deals exact 50% (12 instead of 24)');

  // 3) Returning a weakened Boss bolt via Return restores 100% rawBossDamage against the Boss!
  const returnedBolt = (boss as unknown as { spawnBossBolt: (o: BoltSpawnOptions) => MagicBolt }).spawnBossBolt({
    team: 'boss', style: 'fireball', origin: player.clone().addScaledVector(forward, 14),
    direction: forward.clone().negate(), speed: 280, damage: 46, radius: 1, knockbackForce: 140,
  });
  assert.equal(returnedBolt.damage, 23);
  const { step, pulse } = speechFlight(f, 'return');
  pulse(CURSED_SPEECH.windup + .02);
  const bossHpBefore = boss.hp;
  for (let i = 0; i < 8 && q.bolts.includes(returnedBolt); i++) step(.04);
  assert.equal(boss.hp, bossHpBefore - 46, 'Return restores full 46 original damage to the Boss');

  // 4) Expires cleanly after 10 seconds independently of Silence/Stop
  boss.stepSpeechWeaken(9.5);
  assert.equal(boss.isWeakened, true);
  boss.stepSpeechWeaken(0.6);
  assert.equal(boss.isWeakened, false);
  assert.equal(boss.attackDamageMultiplier, 1);
});

test('Die shatters orbiting Funnels and inflicts unconditional instant death on the Boss even at full HP and through Hex Shield', () => {
  const f = fixture(), { boss, player, forward, craters } = f;
  // Move an active funnel into the speech cone in front of the Boss
  const funnels = (boss as unknown as { funnels: Array<{ active: boolean; mesh: THREE.Mesh }> }).funnels;
  funnels[0].mesh.position.copy(player).addScaledVector(forward, 22);
  assert.equal(funnels[0].active, true);
  assert.equal(boss.destroyOrbitingFunnelsInCone(player, forward, 190, CURSED_SPEECH.baseRadius, CURSED_SPEECH.spread), 1);
  assert.equal(funnels[0].active, false, 'orbiting Funnel in cone is shattered immediately');

  // Spawn an active Boss Hex Shield and verify full 100% HP (2400/2400): Die still slays the Boss outright on contact!
  f.panel(20);
  assert.ok(f.hex.interceptBeam(player, forward, 50, 'boss'));
  assert.equal(boss.hp, boss.maxHp);

  assert.equal(boss.trySpeechBind('die', player, forward), true);
  assert.equal(f.hex.interceptBeam(player, forward, 50, 'boss'), null, 'Hex Shield quenched on instant death');
  assert.equal(boss.hp, 0);
  assert.equal(boss.isDefeated(), true);
  assert.equal(boss.isErased, false, 'Die kills with physical defeat debris rather than erasing existence');
  assert.equal(boss.group.visible, false);
  assert.equal(craters.length, 1, 'instant death spawns defeat crater/debris');
});

test('Erase truly deletes obstacles, projectiles, beams, and the Boss from the arena scene graph without defeat rubble, and restores cleanly on reset', () => {
  const f = fixture(), { scene, world, boss, projectiles: q, player, forward, craters, breaks } = f;
  const slicer = new MonolithSlicer(scene, f.destruction as never, f.audio);
  const pillar = pickCover(f, 0, 18, new THREE.Vector3(3.2, 12, 3.2), true);
  scene.add(pillar.mesh);
  const bedrock = pickCover(f, -6, 20, new THREE.Vector3(3, 12, 3), false);
  scene.add(bedrock.mesh);
  bedrock.eaBedrock = true;

  // Spawn active Boss bolt & Boss beam in the arena
  const bossBolt = q.spawnBolt({
    team: 'boss', style: 'fireball', origin: player.clone().addScaledVector(forward, 15),
    direction: forward.clone().negate(), speed: 120, damage: 22, radius: 1,
  });
  q.spawnBeam({
    team: 'boss', origin: boss.pos.clone(), direction: forward.clone().negate(),
    maxLength: 80, radius: 1.5, duration: 1.0, damagePerSecond: 30,
  });
  assert.ok(scene.children.includes(boss.group));
  assert.ok(world.obstacles.includes(pillar) && scene.children.includes(pillar.mesh));

  // Erase obstacle via MonolithSlicer & sweep projectile + Boss via CursedSpeech/GameEngine!
  slicer.eraseFromArena(pillar, world.obstacles);
  assert.equal(world.obstacles.includes(pillar), false, 'pillar removed from arena obstacles');
  assert.equal(pillar.mesh.parent, null, 'pillar mesh detached from Scene, not merely hidden');
  assert.equal(world.obstacles.includes(bedrock), true, 'bedrock boundary remains intact');

  const { step, pulse } = speechFlight(f, 'erase');
  pulse(CURSED_SPEECH.windup + .03);
  step(.04);
  assert.equal(q.bolts.includes(bossBolt), false, 'caught bolt erased cleanly');

  craters.length = breaks.length = 0;
  assert.equal(boss.trySpeechBind('erase', player, forward), true);
  assert.equal(boss.isErased, true);
  assert.equal(boss.hp, 0);
  assert.equal(boss.group.parent, null, 'Boss group truly detached from Scene');
  assert.equal(boss.mainSigil.mesh.parent, null, 'Boss sigil detached from Scene');
  assert.equal(q.bolts.length, 0);
  assert.equal(q.beams.length, 0);
  assert.deepEqual(craters, [], 'Erase leaves zero defeat craters');

  // Reset restores Boss & erased arena obstacles back into the Scene!
  boss.reset();
  slicer.reset(world.obstacles);
  assert.equal(boss.isErased, false);
  assert.equal(boss.hp, boss.maxHp);
  assert.equal(boss.group.parent, scene);
  assert.equal(world.obstacles.includes(pillar), true);
  assert.equal(pillar.mesh.parent, scene);
});

test('Freeze Time halts Boss, projectiles, beams, and physical rubble inside the 46m zone for 7s while Player acts freely and stacks kinetic impulse', () => {
  const f = fixture(), { scene, world, boss, projectiles: q, player, forward } = f;
  q.resolvePlayerContact = undefined;
  player.set(0, 6, 0);
  boss.pos.set(0, 8, -40);
  boss.group.position.copy(boss.pos);
  const speech = new CursedSpeech();
  const zone = speech.deployFreezeZone(boss.pos.clone());
  boss.setTimeFreezeZone(zone);
  q.setTimeFreezeZone(zone);

  // Projectile inside the 46m Chronos Zone vs projectile outside the zone
  const insideBolt = q.spawnBolt({
    team: 'boss', style: 'fireball', origin: boss.pos.clone().add(new THREE.Vector3(4, 0, 5)),
    direction: forward.clone().negate(), speed: 150, damage: 20, radius: 1,
  });
  const outsideBolt = q.spawnBolt({
    team: 'boss', style: 'fireball', origin: boss.pos.clone().add(new THREE.Vector3(90, 0, 0)),
    direction: forward.clone().negate(), speed: 150, damage: 20, radius: 1,
  });
  const insideStart = insideBolt.pos.clone();
  const outsideStart = outsideBolt.pos.clone();

  // Physical debris inside vs outside FreezeTimeZone
  const canvas = { width: 0, height: 0, getContext: () => ({ clearRect() {}, beginPath() {}, arc() {}, fill() {}, createRadialGradient: () => ({ addColorStop() {} }) }) };
  const docDesc = Object.getOwnPropertyDescriptor(globalThis, 'document');
  Object.defineProperty(globalThis, 'document', { configurable: true, value: { createElement: () => canvas } });
  let realDestruction: InstanceType<typeof DestructionSystem>;
  try { realDestruction = new DestructionSystem(scene); }
  finally {
    if (docDesc) Object.defineProperty(globalThis, 'document', docDesc);
    else Reflect.deleteProperty(globalThis, 'document');
  }
  realDestruction.setTimeFreezeZone(zone);
  realDestruction.shatterPillar(boss.pos.clone(), new THREE.Vector3(3, 8, 3));
  const chunks = (realDestruction as unknown as { flyingChunks: Array<{ active: boolean; pos: THREE.Vector3 }> }).flyingChunks;
  const activeChunk = chunks.find(c => c.active)!;
  const chunkStart = activeChunk.pos.clone();

  const bossStart = boss.pos.clone();
  boss.update(0.5, player, player, new THREE.Vector3(), { bossActive: true, bossDifficulty: 'normal' } as SandboxConfig, 0.5);
  q.update(0.5, player, player, null);
  realDestruction.update(0.5, player);

  assert.deepEqual(boss.pos.toArray(), bossStart.toArray(), 'Boss frozen inside 46m Chronos Zone');
  assert.deepEqual(insideBolt.pos.toArray(), insideStart.toArray(), 'Projectile inside zone stays motionless');
  assert.notDeepEqual(outsideBolt.pos.toArray(), outsideStart.toArray(), 'Projectile outside zone keeps flying');
  assert.deepEqual(activeChunk.pos.toArray(), chunkStart.toArray(), 'Physical rubble inside zone stays suspended in mid-air');

  // Player hits the frozen Boss -> HP drops immediately while knockback stacks into temporalStoredImpulse!
  const hpBefore = boss.hp;
  assert.equal(boss.takeBlackFlashHit(120, new THREE.Vector3(1, 0, -1).normalize()), true);
  assert.equal(boss.hp, hpBefore - 120);
  assert.deepEqual(boss.pos.toArray(), bossStart.toArray(), 'Boss stays frozen in place during the 7s stasis');

  // Advance full 7.0s -> Chronos Zone expires and stored kinetic impulse launches the Boss!
  assert.equal(speech.tick(7.05, 7.05, null, 1), true);
  assert.equal(speech.freezeZone, null);
  boss.setTimeFreezeZone(null);
  q.setTimeFreezeZone(null);
  realDestruction.setTimeFreezeZone(null);
  assert.ok(boss.vel.length() > 120, 'accumulated kinetic momentum erupts on Toki Ugoku thaw');
  q.update(0.1, player, player, null);
  realDestruction.update(0.1, player);
  assert.notDeepEqual(insideBolt.pos.toArray(), insideStart.toArray(), 'suspended projectile resumes flight after 7s');
  assert.notDeepEqual(activeChunk.pos.toArray(), chunkStart.toArray(), 'suspended rubble resumes falling after 7s');
  void world;
});

test('Purple reports the HP it actually removes when Stop suppresses its heavy-impact reaction', () => {
  const { boss, player, forward } = fixture();
  assert.equal(boss.trySpeechBind('stop', player, forward), true);
  const before = boss.hp;
  const dealt = boss.takeGojoPurpleHit(620, forward, boss.pos.clone());
  assert.equal(dealt, before - boss.hp);
  assert.equal(dealt, 620);
  assert.equal(boss.speechBinding?.command, 'stop', 'the quiet hit does not break Stop');
});

test('a charged Reversal Red wakes a sleeping Boss; an ordinary tap stays a light hit', () => {
  const { boss, player, forward, projectiles } = fixture();
  assert.equal(boss.trySpeechBind('sleep', player, forward), true);
  const hp = boss.hp;
  const red = projectiles.spawnBolt({
    team: 'player', style: 'gojo_red', gojoTechnique: 'red', gojoCharge: .8,
    origin: player, direction: forward, speed: 182, damage: 108, knockbackForce: 178,
    radius: 1.2, maxAge: 2,
  });
  const end = player.clone().addScaledVector(forward, 80);
  const contact = boss.resolvePlayerBoltSweep(red, end, Infinity, boss.pos);
  assert.equal(contact?.kind, 'body');
  assert.equal(boss.hp, hp - 108);
  assert.equal(boss.speechBinding, null, 'the charged heavy impact wakes Sleep');

  const tapFight = fixture();
  assert.equal(tapFight.boss.trySpeechBind('sleep', tapFight.player, tapFight.forward), true);
  const tap = tapFight.projectiles.spawnBolt({
    team: 'player', style: 'gojo_red', gojoTechnique: 'red', gojoCharge: 0,
    origin: tapFight.player, direction: tapFight.forward, speed: 94, damage: 46, knockbackForce: 78,
    radius: 1.02, maxAge: 2,
  });
  const tapEnd = tapFight.player.clone().addScaledVector(tapFight.forward, 80);
  assert.equal(tapFight.boss.resolvePlayerBoltSweep(tap, tapEnd, Infinity, tapFight.boss.pos), null);
  assert.equal(tapFight.boss.hp, tapFight.boss.maxHp);
  assert.equal(tapFight.boss.speechBinding?.command, 'sleep', 'tap Red does not count as a heavy wake-up');
});


import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { createServer } from 'vite';
import type { MagicBolt, BoltSpawnOptions } from '../src/combat/ProjectileSystem';
import type { RoyalWeaponVariant } from '../src/spells/gateOfBabylon/GateOfBabylonConfig';
import { gateVariantSpec } from '../src/spells/gateOfBabylon/GateOfBabylonConfig.ts';
import { GateOfBabylonVFX } from '../src/vfx/GateOfBabylonVFX.ts';
import { RoyalDeluge } from '../src/combat/RoyalDeluge.ts';
import { DELUGE_BOLT_BUDGET, DELUGE_PRESSURE, DELUGE_RELICS, DELUGE_SHOT_COUNT, DELUGE_SITES } from '../src/spells/gateOfBabylon/RoyalDelugePlan.ts';

// Load the runtime's extensionless imports without opening a port or a browser.
const vite = await createServer({
  configFile: false, appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
});
const [{ BossAI }, { ProjectileSystem }, { HexShieldSystem }, { ArenaWorld }, { AudioSystem }] = await Promise.all(
  ['combat/BossAI', 'combat/ProjectileSystem', 'vfx/HexShieldSystem', 'world/ArenaWorld', 'engine/AudioSystem']
    .map(path => vite.ssrLoadModule(`/src/${path}.ts`)),
).finally(() => vite.close());

function fixture() {
  const scene = new THREE.Scene();
  const player = new THREE.Vector3(0, 220, 0);
  const forward = new THREE.Vector3(0, 0, -1);
  // Real raycasts and breakable HP, no procedural level decoration.
  const world = Object.assign(Object.create(ArenaWorld.prototype), { obstacles: [], maxAltitude: 600, arenaHalfSize: 1200 });
  const audio = new AudioSystem();
  const explosions = { spawn() {} };
  const craters: number[] = [], breaks: THREE.Vector3[] = [];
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
  const freezes: number[] = [], notices: string[] = [], frames: string[] = [];
  let marks = 0;
  const boss = new BossAI(scene, world, destruction, audio, hex, explosions, projectiles, {
    onRoyalTreasuryHit: () => ({ stacks: ++marks, burst: null }),
    onHitstop: (time: number) => freezes.push(time),
    onCameraShake() {}, onFlash() {}, onImpactFrame: (style: string) => frames.push(style),
    onEpicNotice: (label: string) => notices.push(label),
  });
  boss.pos.copy(player).addScaledVector(forward, 40);
  projectiles.resolvePlayerContact = (bolt: MagicBolt, end: THREE.Vector3, wall: number) =>
    boss.resolvePlayerBoltSweep(bolt, end, wall, boss.pos);
  const advance = (steps: number, dt = .04) => {
    for (let i = 0; i < steps; i++) {
      projectiles.update(dt, player, player, null);
      hex.update(dt);
    }
  };
  const shoot = (weaponVariant: RoyalWeaponVariant, royalDeluge = true) => {
    const relic = DELUGE_RELICS[weaponVariant];
    const bolt = projectiles.spawnBolt({
      team: 'player', style: 'royal_weapon', weaponVariant, royalDeluge, origin: player, direction: forward,
      speed: relic.speed, damage: relic.damage, knockbackForce: relic.knockback, radius: gateVariantSpec(weaponVariant).radius,
      explosiveScale: weaponVariant === 'royal' ? 4.8 : 1.15, withTrail: false,
    });
    advance(6);
    return bolt;
  };
  const centerAt = (distance: number) => player.clone().addScaledVector(forward, distance);
  const panel = (distance: number) => hex.spawnCluster(centerAt(distance), forward.clone().negate(), { team: 'boss', scale: 10, duration: 5 });
  const wall = (distance: number) => {
    const center = centerAt(distance), size = new THREE.Vector3(12, 12, 2);
    const obs = { center, size, hp: 110, intact: true, breakable: true, mesh: new THREE.Mesh(), box: new THREE.Box3().setFromCenterAndSize(center, size) };
    world.obstacles.push(obs);
    return obs;
  };
  return { scene, projectiles, audio, world, player, forward, boss, hex, advance, shoot, panel, wall, freezes, notices, frames, craters, breaks, marks: () => marks };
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
  assert.ok([...fromMouth.values()].every(n => n === 7));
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

test('stone chips under the barrage and stops Crown before any panel or body behind it can take damage', () => {
  const { boss, panel, wall, shoot, hex, player, forward, freezes, breaks, craters } = fixture();
  const cover = wall(11);
  panel(24);
  for (let i = 0; i < 3; i++) shoot('axe');
  assert.equal(cover.hp, 26);
  assert.equal(cover.intact, true);
  shoot('axe');
  assert.equal(cover.intact, false);
  assert.equal(breaks.length, 1);
  const secondWall = wall(11);
  assert.equal(shoot('royal').dispersed, false);
  assert.equal(secondWall.intact, false);
  assert.equal(breaks.length, 2);
  assert.ok(craters.some(r => r > 6));
  assert.ok(hex.interceptBeam(player, forward, 40, 'boss'));
  assert.equal(boss.hp, boss.maxHp);
  assert.deepEqual(freezes, []);
  assert.equal(shoot('royal').dispersed, true);
  assert.equal(hex.interceptBeam(player, forward, 40, 'boss'), null);
  assert.equal(boss.hp, boss.maxHp);
  assert.deepEqual(freezes, []);
});

test('real body pressure interrupts a telegraph once per recovery; the solo Crown freezes and launches on contact', () => {
  const { boss, panel, shoot, freezes, notices, frames, marks } = fixture();
  // A panel behind the body is not eligible. Start inside a real attack wind-up.
  panel(50);
  boss.attackMode = 'beam_charge';
  boss.isTelegraphingBigAttack = true;
  const axesToBreak = Math.ceil(DELUGE_PRESSURE.staggerThreshold / DELUGE_RELICS.axe.stagger);
  for (let i = 0; i < axesToBreak - 1; i++) shoot('axe');
  assert.equal(boss.isTelegraphingBigAttack, true);
  shoot('axe');
  assert.equal(boss.isTelegraphingBigAttack, false);
  assert.ok(boss.vel.length() > 40);
  for (let i = 0; i < 24; i++) shoot('axe');
  assert.deepEqual(notices, ['ROYAL DELUGE · STAGGER BREAK']);
  assert.deepEqual(freezes, []);
  const hp = boss.hp;
  shoot('royal');
  assert.equal(boss.hp, hp - DELUGE_RELICS.royal.damage);
  assert.deepEqual(frames, ['deluge']);
  assert.deepEqual(freezes, [DELUGE_PRESSURE.crownHitstop]);
  assert.equal(notices.at(-1), 'ROYAL TREASURE · DIRECT HIT');
  assert.equal(boss.vel.length(), 0, 'launch waits for hitstop to finish');
  boss.releaseQueuedLaunch();
  assert.ok(boss.vel.z <= -DELUGE_RELICS.royal.knockback);
  assert.equal(marks(), 0);
});

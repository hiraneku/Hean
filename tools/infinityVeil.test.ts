import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { createServer } from 'vite';
import { InfinityVeilSystem } from '../src/vfx/InfinityVeilSystem.ts';

const vite = await createServer({
  configFile: false,
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
});
const [{ PlayerController }, { ProjectileSystem }, { GameEngine }] = await Promise.all(
  ['combat/PlayerController', 'combat/ProjectileSystem', 'engine/GameEngine']
    .map(path => vite.ssrLoadModule(`/src/${path}.ts`)),
).finally(() => vite.close());

function makeVeil(center = new THREE.Vector3()): InfinityVeilSystem {
  const veil = new InfinityVeilSystem(new THREE.Scene());
  veil.sync(center);
  return veil;
}

function makeProjectiles(
  veil: InfinityVeilSystem,
  worldOverrides: Record<string, unknown> = {},
): InstanceType<typeof ProjectileSystem> {
  const scene = new THREE.Scene();
  const world = {
    raycast: () => null,
    checkSphereHit: () => null,
    damageBreakableNear: () => [],
    ...worldOverrides,
  } as any;
  const destruction = {
    spawnDust() {}, spawnCrater() {}, shatterPillar() {}, spawnEaPulverization() {},
  } as any;
  const audio = {
    playBeamFire() {}, playExplosion() {}, playHexDeflect() {}, playGateOfBabylonImpact() {},
    playBeamClashPulse() {}, playBeamClashFinish() {},
  } as any;
  return new ProjectileSystem(
    scene,
    world,
    destruction,
    { spawn() {} } as any,
    audio,
    undefined,
    undefined,
    veil,
  );
}

test('Infinity Veil toggles immediately with no cooldown and swept contact respects its boundary', () => {
  const veil = makeVeil();
  assert.equal(veil.active, false);
  assert.equal(veil.interceptSegment(new THREE.Vector3(0, 0, 20), new THREE.Vector3(0, 0, -20)), null);

  assert.equal(veil.toggle(), true);
  assert.equal(veil.toggle(), false, 'off is immediate; there is no cooldown between toggles');
  assert.equal(veil.toggle(), true);
  veil.setActive(true);
  assert.equal(veil.active, true, 're-asserting ON does not consume a charge');

  const hit = veil.interceptSegment(
    new THREE.Vector3(0, 0, 20),
    new THREE.Vector3(0, 0, -20),
    0.5,
  );
  assert.ok(hit);
  assert.ok(Math.abs(hit.distance - (20 - veil.radius - 0.5)) < 1e-6);
  assert.ok(hit.point.distanceTo(veil['center']) <= veil.radius + 0.5 + 1e-6);

  veil.setActive(false);
  assert.equal(veil.interceptSegment(new THREE.Vector3(0, 0, 20), new THREE.Vector3(0, 0, -20)), null);
  veil.dispose();
});

test('Infinity neutralizes attacks spawned inside the bubble and ray contact includes attack radius', () => {
  const veil = makeVeil();
  veil.setActive(true);

  const inside = veil.interceptSegment(new THREE.Vector3(), new THREE.Vector3(0, 0, 1), 1);
  assert.ok(inside);
  assert.equal(inside.distance, 0, 'an inside spawn is contact on the spawn frame');

  const ray = veil.interceptRay(new THREE.Vector3(0, 0, 20), new THREE.Vector3(0, 0, -1), 100, 2);
  assert.ok(ray);
  assert.ok(Math.abs(ray.distance - (20 - veil.radius - 2)) < 1e-6);
  assert.equal(veil.interceptRay(new THREE.Vector3(20, 0, 20), new THREE.Vector3(0, 0, -1), 100), null);
  assert.ok(veil.interceptRay(new THREE.Vector3(), new THREE.Vector3(1, 0, 0), 0), 'zero-length inside rays are contacts');
  assert.equal(veil.interceptRay(new THREE.Vector3(20, 0, 0), new THREE.Vector3(1, 0, 0), 0), null);
  assert.ok(veil.interceptArea(new THREE.Vector3(9, 0, 0), 5), 'an AoE touching the boundary is contact');
  assert.equal(veil.interceptArea(new THREE.Vector3(20, 0, 0), 5), null);
  veil.dispose();
});

test('ProjectileSystem removes hostile bolts and beams at spawn, then restores them when Infinity is off', () => {
  const veil = makeVeil();
  veil.setActive(true);
  const projectiles = makeProjectiles(veil);

  const bolt = projectiles.spawnBolt({
    team: 'boss',
    origin: new THREE.Vector3(),
    direction: new THREE.Vector3(1, 0, 0),
    withTrail: false,
  });
  assert.equal(bolt.active, false);
  assert.equal(projectiles.bolts.length, 0, 'an inside bolt never gets a damage frame');

  const meteor = projectiles.spawnBolt({
    team: 'boss',
    style: 'sky_meteor',
    origin: new THREE.Vector3(),
    direction: new THREE.Vector3(1, 0, 0),
    heavyOrb: true,
    piercesDefense: true,
    withTrail: false,
  });
  assert.equal(meteor.active, false, 'piercing/massive meteors are not exempt');
  assert.equal(projectiles.bolts.length, 0);

  const beam = projectiles.spawnBeam({
    team: 'boss',
    origin: new THREE.Vector3(0, 0, 20),
    direction: new THREE.Vector3(0, 0, -1),
    maxLength: 100,
    radius: 1.35,
  });
  assert.equal(beam.active, false);
  assert.equal(projectiles.beams.length, 0, 'a beam crossing the veil is removed before update');

  veil.setActive(false);
  const allowedBolt = projectiles.spawnBolt({
    team: 'boss',
    origin: new THREE.Vector3(0, 0, 20),
    direction: new THREE.Vector3(0, 0, -1),
    withTrail: false,
  });
  assert.equal(allowedBolt.active, true);
  assert.equal(projectiles.bolts.length, 1);

  const allowedBeam = projectiles.spawnBeam({
    team: 'boss',
    origin: new THREE.Vector3(0, 0, 20),
    direction: new THREE.Vector3(0, 0, -1),
    maxLength: 100,
  });
  assert.equal(allowedBeam.active, true);
  assert.equal(projectiles.beams.length, 1);
  projectiles.purgeTeam('boss');
  veil.dispose();
});

test('Infinity suppresses hostile AoE contact without suppressing player-owned beams', () => {
  const veil = makeVeil();
  veil.setActive(true);
  let terrainDamageCalls = 0;
  const projectiles = makeProjectiles(veil, {
    raycast: (origin: THREE.Vector3, direction: THREE.Vector3) => ({
      point: origin.clone().addScaledVector(direction, 1),
      normal: direction.clone().negate(),
      distance: 1,
      isGround: false,
    }),
    damageBreakableNear: () => {
      terrainDamageCalls++;
      return [];
    },
  });

  const hostile = projectiles.spawnBeam({
    team: 'boss',
    origin: new THREE.Vector3(9, 0, 0),
    direction: new THREE.Vector3(0, 0, -1),
    maxLength: 10,
  });
  assert.equal(hostile.active, false, 'the beam ray misses, but its explosion touches the veil');
  assert.equal(projectiles.beams.length, 0);
  assert.equal(terrainDamageCalls, 0, 'nullified AoE cannot damage terrain or trigger impact effects');

  const friendly = projectiles.spawnBeam({
    team: 'player',
    origin: new THREE.Vector3(9, 0, 0),
    direction: new THREE.Vector3(0, 0, -1),
    maxLength: 10,
  });
  assert.equal(friendly.active, true, 'Infinity only nullifies hostile effects');
  projectiles.purgeTeam('player');
  veil.dispose();
});

test('Infinity cancels an already-active beam clash without producing a win or draw outcome', () => {
  const veil = makeVeil();
  const projectiles = makeProjectiles(veil);
  const playerBeam = projectiles.spawnBeam({
    team: 'player', origin: new THREE.Vector3(-12, 0, 0), direction: new THREE.Vector3(1, 0, 0), maxLength: 24,
  });
  const bossBeam = projectiles.spawnBeam({
    team: 'boss', origin: new THREE.Vector3(12, 0, 0), direction: new THREE.Vector3(-1, 0, 0), maxLength: 24,
  });
  const started = projectiles.stepBeamClash(
    0.016, false, false, 1, new THREE.Vector3(-12, 0, 0), new THREE.Vector3(12, 0, 0),
  );
  assert.equal(started.justStarted, true);
  assert.equal(projectiles.isBeamClashActive(), true);

  veil.setActive(true);
  const cancelled = projectiles.stepBeamClash(
    0.016, false, false, 1, new THREE.Vector3(-12, 0, 0), new THREE.Vector3(12, 0, 0),
  );
  assert.equal(cancelled.outcome, 'none');
  assert.equal(projectiles.isBeamClashActive(), false);
  assert.equal(projectiles.beams.length, 0, 'both clash beams are removed atomically');
  assert.equal(playerBeam.active, false);
  assert.equal(bossBeam.active, false);
  veil.dispose();
});

test('activating Infinity clears an in-flight launch and suppresses every clash outcome', () => {
  const veil = makeVeil();
  veil.setActive(true);
  const controller = Object.assign(Object.create(PlayerController.prototype), {
    infinityVeil: veil,
    pos: new THREE.Vector3(),
    hp: 100,
    launchTimer: 1,
    launchElapsed: 0.2,
    launchHeavy: true,
    pendingLaunchVel: new THREE.Vector3(10, 20, 30),
    ragdollBlend: 1,
    ragdollAngVel: new THREE.Vector3(1, 2, 3),
    vel: new THREE.Vector3(4, 5, 6),
  });
  controller.onInfinityActivated();
  assert.equal(controller.launchTimer, 0);
  assert.equal(controller.pendingLaunchVel, null);
  assert.equal(controller.ragdollBlend, 0);
  assert.deepEqual(controller.vel, new THREE.Vector3(), 'existing hostile knockback is cancelled');
  assert.deepEqual(controller.ragdollAngVel, new THREE.Vector3());
  controller.pendingLaunchVel = new THREE.Vector3(8, 9, 10);
  controller.releaseQueuedLaunch();
  assert.equal(controller.pendingLaunchVel, null, 'hitstop cannot release a launch through Infinity');
  assert.deepEqual(controller.vel, new THREE.Vector3());

  controller.onBeamClashOutcome('player_win', new THREE.Vector3(), new THREE.Vector3(0, 0, 10), {} as any);
  assert.equal(controller.hp, 100);
  assert.deepEqual(controller.vel, new THREE.Vector3(), 'even a draw/reward path cannot move the player');
  veil.dispose();
});

test('GameEngine Infinity shortcut toggles immediately without redundant activation', () => {
  const veil = makeVeil();
  let activations = 0;
  const notices: unknown[][] = [];
  const engine = Object.assign(Object.create(GameEngine.prototype), {
    infinityVeil: veil,
    activeDefense: 'hex_aegis',
    sandbox: { autoDefense: true },
    hexShields: { quenchTeam() {}, setTeamSuppressed() {} },
    player: {
      pos: new THREE.Vector3(),
      onInfinityActivated: () => { activations++; },
    },
    audio: { playHexDeflect: () => {} },
    pushEpicNotice: (...args: unknown[]) => { notices.push(args); },
  });

  assert.equal(engine.toggleInfinityVeil(), true);
  assert.equal(engine.isInfinityVeilActive(), true);
  assert.equal(engine.getActiveDefense(), 'infinity_veil');
  assert.equal(engine.sandbox.autoDefense, false);
  assert.equal(activations, 1);
  engine.setInfinityVeilActive(true);
  assert.equal(activations, 1, 'redundant ON does not cancel another launch');
  assert.equal(engine.toggleInfinityVeil(), false);
  assert.equal(engine.isInfinityVeilActive(), false);
  assert.equal(engine.getActiveDefense(), 'hex_aegis', 'turning Infinity off restores the Hex defense');
  assert.equal(engine.sandbox.autoDefense, true);
  assert.equal(engine.toggleInfinityVeil(), true, 'OFF -> ON is immediate, with no cooldown');
  assert.equal(activations, 2);
  assert.equal(notices.length, 3);
  veil.dispose();
});

test('GameEngine defense selector activates exactly one defense and rejects unknown ids', () => {
  const veil = makeVeil();
  const calls: string[] = [];
  const engine = Object.assign(Object.create(GameEngine.prototype), {
    infinityVeil: veil,
    activeDefense: 'hex_aegis',
    sandbox: { autoDefense: true },
    hexShields: {
      quenchTeam: (team: string) => { calls.push(`quench:${team}`); },
      setTeamSuppressed: (team: string, suppressed: boolean) => { calls.push(`suppress:${team}:${suppressed}`); },
    },
    player: { pos: new THREE.Vector3(), onInfinityActivated() {} },
    audio: { playHexDeflect() {} },
    pushEpicNotice() {},
  });

  const defenseStates: string[] = [];
  const unsubscribeDefense = engine.subscribeDefense(id => defenseStates.push(id));
  assert.deepEqual(defenseStates, ['hex_aegis'], 'subscribers receive the current defense immediately');

  assert.equal(engine.setActiveDefense('infinity_veil'), 'infinity_veil');
  assert.equal(engine.getActiveDefense(), 'infinity_veil');
  assert.equal(engine.isInfinityVeilActive(), true);
  assert.equal(engine.sandbox.autoDefense, false);
  assert.deepEqual(calls, ['suppress:player:true', 'quench:player']);

  assert.equal(engine.setActiveDefense('hex_aegis'), 'hex_aegis');
  assert.equal(engine.isInfinityVeilActive(), false);
  assert.equal(engine.sandbox.autoDefense, true);
  assert.equal(calls.at(-1), 'suppress:player:false');
  assert.equal(engine.setActiveDefense('unknown_defense' as any), 'hex_aegis');
  assert.equal(engine.getActiveDefense(), 'hex_aegis');
  assert.deepEqual(defenseStates, ['hex_aegis', 'infinity_veil', 'hex_aegis']);
  unsubscribeDefense();
  veil.dispose();
});

test('PlayerController final damage gate prevents HP loss, stun, and queued knockback', () => {
  const veil = makeVeil();
  veil.setActive(true);
  const controller = Object.assign(Object.create(PlayerController.prototype), {
    infinityVeil: veil,
    pos: new THREE.Vector3(),
    hp: 100,
    maxHp: 100,
    hurtInvuln: 0,
    launchTimer: 0,
    pendingLaunchVel: null,
    projectiles: { isBoltTimeFrozen: () => false },
  });

  (controller as any).launchPlayer(
    50,
    new THREE.Vector3(100, 20, 0),
    1.5,
    true,
    { godMode: false },
    true,
  );
  assert.equal(controller.hp, 100);
  assert.equal(controller.launchTimer, 0);
  assert.equal(controller.pendingLaunchVel, null);

  const contact = controller.resolveBossBoltSweep(
    {
      team: 'boss', pos: new THREE.Vector3(0, 0, 20), vel: new THREE.Vector3(0, 0, -100), radius: 2,
    } as any,
    new THREE.Vector3(0, 0, -20),
    {} as any,
  );
  assert.equal(contact?.kind, 'nullify');

  const velocity = new THREE.Vector3(4, 5, 6);
  controller.vel = velocity.clone();
  controller.onBeamClashOutcome('boss_win', new THREE.Vector3(), new THREE.Vector3(0, 0, 10), {} as any);
  assert.deepEqual(controller.vel, velocity, 'a boss clash win cannot shove the player through Infinity');
  veil.dispose();
});

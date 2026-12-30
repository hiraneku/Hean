import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { createServer } from 'vite';
import { DEFENSE_CATALOG } from '../src/defense/DefenseCatalog.ts';

const vite = await createServer({
  configFile: false,
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
});
const [{ HexShieldSystem }, { PlayerController }, { BossAI }, { InfinityVeilSystem }] = await Promise.all(
  ['vfx/HexShieldSystem', 'combat/PlayerController', 'combat/BossAI', 'vfx/InfinityVeilSystem']
    .map(path => vite.ssrLoadModule(`/src/${path}.ts`)),
).finally(() => vite.close());

function makeHex(scene = new THREE.Scene()) {
  const canvas = {
    getContext: () => ({
      clearRect() {}, beginPath() {}, arc() {}, fill() {},
      createRadialGradient: () => ({ addColorStop() {} }),
    }),
  };
  const previousDocument = Object.getOwnPropertyDescriptor(globalThis, 'document');
  Object.defineProperty(globalThis, 'document', { configurable: true, value: { createElement: () => canvas } });
  try {
    return { scene, hex: new HexShieldSystem(scene) };
  } finally {
    if (previousDocument) Object.defineProperty(globalThis, 'document', previousDocument);
    else Reflect.deleteProperty(globalThis, 'document');
  }
}

const quietAudio = {
  playHexDeflect() {}, playShieldBreak() {}, playExplosion() {},
};
const noEffects = { spawn() {} };
const makeHooks = () => ({
  onRoyalTreasuryHit: () => ({ stacks: 0, max: 99, burst: null }),
  onCameraShake() {}, onImpactFrame() {}, onHitstop() {}, onFlash() {}, onEpicNotice() {},
});

function makePlayerResolver(hex: InstanceType<typeof HexShieldSystem>, overrides: Record<string, unknown> = {}) {
  const projectiles: any = {
    areBossProjectilesFrozen: false,
    isBoltTimeFrozen: () => false,
    isBeamTimeFrozen: () => false,
    beams: [],
    bolts: [],
    truncateBeamAtShield(beam: any, distance: number, point: THREE.Vector3) {
      beam.length = distance;
      beam.endPoint.copy(point);
      beam.blockedByShield = true;
    },
    nullifyBeam(beam: any) {
      beam.active = false;
      beam.nullifiedByInfinity = true;
    },
    removeBoltAt(index: number) {
      const bolt = this.bolts[index];
      if (bolt) bolt.active = false;
      this.bolts.splice(index, 1);
    },
  };
  const controller = Object.assign(Object.create(PlayerController.prototype), {
    pos: new THREE.Vector3(0, 10, 0),
    vel: new THREE.Vector3(),
    radius: 0.5,
    hp: 500,
    maxHp: 100,
    mana: 100,
    maxMana: 100,
    launchTimer: 0,
    hurtInvuln: 0,
    chainsawTimer: 0,
    isChargingBeam: false,
    isDrawingFuga: false,
    isChantingWcs: false,
    beamShieldTick: 0,
    autoDeflectCount: 0,
    energyStripFlash: 0,
    bossAttackDamageMult: 1,
    inShrineDomain: false,
    projectiles,
    hexShields: hex,
    world: { raycast: () => null },
    audio: quietAudio,
    explosions: noEffects,
    hooks: makeHooks(),
    isDomainAmpActive: () => false,
    ...overrides,
  });
  return { controller, projectiles };
}

const openArenaForecast = (overrides = {}) => ({
  defenderVelocity: new THREE.Vector3(),
  defenderRadius: 0.5,
  boltRadius: 0.2,
  boltSpeed: 100,
  ...overrides,
});

test('predictive Aegis ignores a lateral miss and terrain-occluded shot, but covers a real approach', () => {
  const defender = new THREE.Vector3(0, 10, 0);
  const start = new THREE.Vector3(0, 10, 24);
  const velocity = new THREE.Vector3(0, 0, -55);

  const clear = makeHex();
  assert.equal(clear.hex.planDefenseForThreat(defender, 101, start, velocity, 'player', 0x76e8ff,
    openArenaForecast({ boltSpeed: 55 })), true);
  assert.equal(clear.hex.getActivePanelCount('player'), DEFENSE_CATALOG.hex_aegis.arcOffsets.length);

  const evasive = makeHex();
  assert.equal(evasive.hex.planDefenseForThreat(defender, 102, start, velocity, 'player', 0x76e8ff,
    openArenaForecast({ boltSpeed: 55, defenderVelocity: new THREE.Vector3(80, 0, 0) })), false);
  assert.equal(evasive.hex.getActivePanelCount('player'), 0);

  const covered = makeHex();
  assert.equal(covered.hex.planDefenseForThreat(defender, 103, start, velocity, 'player', 0x76e8ff,
    openArenaForecast({ boltSpeed: 55, isPathBlocked: () => true })), false);
  assert.equal(covered.hex.getActivePanelCount('player'), 0);
});

test('separate predictive threats share one close surrounding formation instead of distant lane panels', () => {
  const { hex } = makeHex();
  const defender = new THREE.Vector3(0, 10, 0);
  const firstStart = new THREE.Vector3(0, 10, 24);
  const secondStart = new THREE.Vector3(2.5, 10, 24);
  const velocity = new THREE.Vector3(0, 0, -55);
  const forecast = openArenaForecast({ defenderRadius: 1.25, boltRadius: 0.72, boltSpeed: 55 });
  const config = DEFENSE_CATALOG.hex_aegis;

  assert.equal(hex.planDefenseForThreat(defender, 111, firstStart, velocity, 'player', 0x76e8ff, forecast), true);
  hex.update(0.5);
  assert.equal(hex.planDefenseForThreat(defender, 112, secondStart, velocity, 'player', 0x76e8ff, forecast), false,
    'the close arc already covers the second lane, so it does not spawn distant standoff panels');

  const panels = (hex as any).barriers.filter((barrier: any) => !barrier.shatter && !barrier.quenched);
  assert.equal(panels.length, config.arcOffsets.length, 'a second lane reuses and rotates the close arc');
  for (const panel of panels) {
    assert.ok(panel.pos.distanceTo(defender) <= config.guardRadius + 0.01,
      'every normal player panel stays within the catalog guard radius');
    assert.equal(panel.defenseId, config.id);
  }
  assert.ok(hex.interceptBolt(firstStart, new THREE.Vector3(0, 10, -1), 0.72, 'player'));
  assert.ok(hex.interceptBolt(secondStart, new THREE.Vector3(2.5, 10, -1), 0.72, 'player'));
});

test('adaptive beam defenses keep the same close arc for distinct lanes', () => {
  const { hex } = makeHex();
  const defender = new THREE.Vector3(0, 10, 0);
  const direction = new THREE.Vector3(0, 0, 1);
  const firstOrigin = new THREE.Vector3(0, 10, -30);
  const secondOrigin = new THREE.Vector3(2.75, 10, -30);
  const config = DEFENSE_CATALOG.hex_aegis;

  assert.ok(hex.planDefenseForBeam(defender, firstOrigin, direction, 80, 1.35, false, 'player'));
  hex.update(0.5);
  assert.ok(hex.planDefenseForBeam(defender, secondOrigin, direction, 80, 1.35, false, 'player'));
  assert.ok(hex.planDefenseForBeam(defender, firstOrigin, direction, 80, 1.35, false, 'player'),
    'a repeat beam on a covered line reuses its existing interception');

  const panels = (hex as any).barriers.filter((barrier: any) => !barrier.shatter && !barrier.quenched);
  assert.equal(panels.length, config.arcOffsets.length, 'a repeat beam does not add a duplicate panel');
  for (const panel of panels) assert.ok(panel.pos.distanceTo(defender) <= config.guardRadius + 0.01);
});

test('the close player arc follows its anchor while Boss Hex Guard stays independent', () => {
  const { hex } = makeHex();
  const defender = new THREE.Vector3(0, 10, 0);
  const config = DEFENSE_CATALOG.hex_aegis;
  assert.equal(hex.planDefenseForThreat(
    defender, 114, new THREE.Vector3(0, 10, 24), new THREE.Vector3(0, 0, -55),
    'player', 0x76e8ff, openArenaForecast({ boltSpeed: 55 }),
  ), true);

  const movedDefender = defender.clone().add(new THREE.Vector3(4, 1, -2));
  hex.updatePlayerGuardAnchor(movedDefender);
  const playerPanels = (hex as any).barriers.filter((barrier: any) => barrier.defenseId === config.id);
  assert.equal(playerPanels.length, config.arcOffsets.length);
  for (const panel of playerPanels) {
    assert.ok(panel.targetPos.distanceTo(movedDefender) <= config.guardRadius + 0.01,
      'the formation target remains close to the moving character');
  }

  const boss = makeHex();
  assert.equal(boss.hex.planDefenseForThreat(
    defender, 115, new THREE.Vector3(0, 10, 24), new THREE.Vector3(0, 0, -55),
    'boss', 0xff8a66, openArenaForecast({ boltSpeed: 55 }),
  ), true);
  const bossPanels = (boss.hex as any).barriers.filter((barrier: any) => barrier.team === 'boss');
  assert.equal(bossPanels.length, 1);
  assert.equal(bossPanels[0].defenseId, null, 'Boss panels do not inherit the player catalog formation');
  assert.ok(bossPanels[0].pos.distanceTo(defender) > config.guardRadius,
    'Boss placement retains its separate standoff behavior');

  const grounded = makeHex();
  const groundDefender = new THREE.Vector3(0, 1.25, 0);
  assert.equal(grounded.hex.planDefenseForThreat(
    groundDefender, 118, new THREE.Vector3(0, 1.25, 24), new THREE.Vector3(0, 0, -55),
    'player', 0x76e8ff, openArenaForecast({ boltSpeed: 55 }),
  ), true);
  for (const panel of (grounded.hex as any).barriers.filter((barrier: any) => barrier.defenseId === config.id)) {
    assert.ok(panel.pos.y >= 1.8, 'grounded formation stays above the arena floor');
    assert.ok(panel.pos.distanceTo(groundDefender) <= config.guardRadius + 0.01,
      'floor clamping does not push a panel outside the catalog radius');
  }
});

test('opposite bolt and beam directions rotate the same close pool without back-side interception', () => {
  const defender = new THREE.Vector3(0, 10, 0);
  const config = DEFENSE_CATALOG.hex_aegis;
  const boltHex = makeHex().hex;
  assert.equal(boltHex.planDefenseForThreat(
    defender, 116, new THREE.Vector3(0, 10, 24), new THREE.Vector3(0, 0, -55),
    'player', 0x76e8ff, openArenaForecast({ boltSpeed: 55 }),
  ), true);
  boltHex.update(0.1);
  assert.equal(boltHex.planDefenseForThreat(
    defender, 117, new THREE.Vector3(0, 10, -24), new THREE.Vector3(0, 0, 55),
    'player', 0x76e8ff, openArenaForecast({ boltSpeed: 55 }),
  ), true);
  const boltPanels = (boltHex as any).barriers.filter((barrier: any) => barrier.defenseId === config.id);
  assert.equal(boltPanels.length, config.arcOffsets.length, 'opposite bolts reuse the same four panel slots');
  assert.ok(boltHex.interceptBolt(
    new THREE.Vector3(0, 10, -24), new THREE.Vector3(0, 10, -1), 0.72, 'player',
  ), 'the rotated panel intercepts the opposite bolt before the body');

  const beamHex = makeHex().hex;
  const forwardOrigin = new THREE.Vector3(0, 10, 30);
  const backwardOrigin = new THREE.Vector3(0, 10, -30);
  assert.ok(beamHex.planDefenseForBeam(defender, forwardOrigin, new THREE.Vector3(0, 0, -1), 80, 1.35, false, 'player'));
  beamHex.update(0.1);
  assert.ok(beamHex.planDefenseForBeam(defender, backwardOrigin, new THREE.Vector3(0, 0, 1), 80, 1.35, false, 'player'));
  const beamHit = beamHex.interceptBeam(backwardOrigin, new THREE.Vector3(0, 0, 1), 80, 'player');
  assert.ok(beamHit && beamHit.point.z < 0, 'a beam cannot be stopped by a panel behind the player');
  assert.equal((beamHex as any).barriers.filter((barrier: any) => barrier.defenseId === config.id).length,
    config.arcOffsets.length);
});

test('Domain Amplification / Chainsaw suppression yields panels and resumes interception cleanly', () => {
  const { hex } = makeHex();
  const center = new THREE.Vector3(0, 10, 0);
  const normal = new THREE.Vector3(0, 0, 1);
  hex.spawnCluster(center, normal, { team: 'player', scale: 8, duration: 3 });
  const beamOrigin = new THREE.Vector3(0, 10, -8);
  const beamDir = new THREE.Vector3(0, 0, 1);
  const boltStart = new THREE.Vector3(0, 10, -8);
  const boltEnd = new THREE.Vector3(0, 10, 8);

  hex.setTeamSuppressed('player', true);
  assert.equal(hex.getActivePanelCount('player'), 0);
  assert.equal(hex.interceptBeam(beamOrigin, beamDir, 16, 'player'), null);
  assert.equal(hex.interceptBolt(boltStart, boltEnd, 0.3, 'player'), null);
  assert.equal(hex.planSacrificialDefenseForBeam(center, 77, beamOrigin, beamDir, 16, 1.8, true), null);

  hex.setTeamSuppressed('player', false);
  assert.equal(hex.getActivePanelCount('player'), 1);
  assert.notEqual(hex.interceptBeam(beamOrigin, beamDir, 16, 'player'), null);
  assert.notEqual(hex.interceptBolt(boltStart, boltEnd, 0.3, 'player'), null);
});

test('autoDefense false suspends existing player panels until Hex is selected again', () => {
  const { hex } = makeHex();
  const { controller } = makePlayerResolver(hex);
  const center = new THREE.Vector3(0, 10, 0);
  hex.spawnCluster(center, new THREE.Vector3(0, 0, 1), { team: 'player', scale: 8, duration: 3 });
  assert.equal(hex.getActivePanelCount('player'), 1);

  controller.processIncomingThreats(0.016, { autoDefense: false, infiniteMana: false, godMode: false }, true);
  assert.equal(hex.getActivePanelCount('player'), 0);
  assert.equal(hex.interceptBolt(
    new THREE.Vector3(0, 10, -8), new THREE.Vector3(0, 10, 8), 0.3, 'player',
  ), null, 'Infinity-selected defense cannot leave a Hex panel intercepting');

  controller.processIncomingThreats(0.016, { autoDefense: true, infiniteMana: false, godMode: false }, true);
  assert.equal(hex.getActivePanelCount('player'), 1);
  assert.notEqual(hex.interceptBolt(
    new THREE.Vector3(0, 10, -8), new THREE.Vector3(0, 10, 8), 0.3, 'player',
  ), null);
});

test('Infinity selection keeps Hex from intercepting, draining mana, truncating, or launching', () => {
  const { hex } = makeHex();
  const veil = new InfinityVeilSystem(new THREE.Scene());
  veil.setActive(true);
  let launches = 0;
  const { controller, projectiles } = makePlayerResolver(hex, {
    infinityVeil: veil,
    launchPlayer() { launches++; },
  });
  const center = new THREE.Vector3(0, 10, 0);
  hex.spawnCluster(center, new THREE.Vector3(0, 0, 1), { team: 'player', scale: 8, duration: 3 });
  // This is the same player suppression state applied by the engine selector.
  hex.setTeamSuppressed('player', true);
  veil.sync(center);

  const beam: any = {
    id: 9101,
    active: true,
    team: 'boss',
    origin: new THREE.Vector3(0, 10, -8),
    dir: new THREE.Vector3(0, 0, 1),
    length: 16,
    fullLength: 16,
    radius: 1,
    inClash: false,
    blockedByShield: false,
  };
  const bolt: any = {
    id: 9102,
    active: true,
    team: 'boss',
    pos: new THREE.Vector3(0, 10, -8),
    vel: new THREE.Vector3(0, 0, 1000),
    radius: 0.3,
    dispersed: false,
    stagedReveal: null,
  };
  projectiles.beams.push(beam);
  projectiles.bolts.push(bolt);

  controller.processIncomingThreats(0.016, { autoDefense: false, infiniteMana: false, godMode: false }, false);

  assert.equal(beam.nullifiedByInfinity, true);
  assert.equal(beam.length, beam.fullLength, 'Hex cannot truncate the beam');
  assert.equal(beam.blockedByShield, false, 'Hex cannot mark the beam as shield-blocked');
  assert.equal(projectiles.bolts.length, 0, 'Infinity consumes the hostile bolt before Hex');
  assert.equal(controller.mana, 100, 'neither Hex path drains mana');
  assert.equal(launches, 0, 'neither hostile path launches the player');
  assert.equal(hex.getActivePanelCount('player'), 0);
  assert.equal(hex.interceptBeam(beam.origin, beam.dir, 16, 'player'), null);
  assert.equal(hex.interceptBolt(
    new THREE.Vector3(0, 10, -8), new THREE.Vector3(0, 10, 8), 0.3, 'player',
  ), null);
  veil.dispose();
});

test('a funded piercing threat receives three sacrificial bolt layers and exact 60% / 70% mitigation', () => {
  const { hex } = makeHex();
  const { controller } = makePlayerResolver(hex, { mana: 25 });
  const bolt: any = {
    active: true,
    id: 41,
    team: 'boss',
    style: 'fireball',
    heavyOrb: false,
    piercesDefense: true,
    dispersed: false,
    pos: new THREE.Vector3(0, 10, 20),
    vel: new THREE.Vector3(0, 0, -100),
    speed: 100,
    damage: 100,
    knockbackForce: 200,
    radius: 0.2,
    age: 0,
    homingStrength: 0,
    curveStrength: 0,
    curveAxis: new THREE.Vector3(),
  };
  const contact = controller.resolveBossBoltSweep(bolt, new THREE.Vector3(0, 10, 1.8), { autoDefense: true, infiniteMana: false });
  assert.equal(contact, null, 'the last plate is consumed before the bolt reaches the body');
  assert.equal(bolt.aegisLayerHits, 3);
  const sacrificialPanels = (hex as any).barriers.filter((barrier: any) => barrier.sacrificialBoltId === 41);
  assert.equal(sacrificialPanels.length, 3);
  assert.ok(sacrificialPanels[0].pos.distanceTo(sacrificialPanels[1].pos) > 3.4 &&
    sacrificialPanels[1].pos.distanceTo(sacrificialPanels[2].pos) > 3.4,
    'the three active faces are visibly staggered instead of occupying one plane');
  assert.ok(Math.abs(bolt.damage - 40) < 1e-8);
  assert.ok(Math.abs(bolt.knockbackForce - 60) < 1e-8);
  assert.equal(controller.mana, 10, 'three layers cost five Mana apiece');
  assert.equal(hex.getActiveSacrificialLayerCount(41), 0);
  assert.equal(hex.getActivePanelCount('player'), 0);
});

test('sacrificial bolts respect the live wall limit and retain knockback mitigation on body contact', () => {
  const { hex } = makeHex();
  const { controller } = makePlayerResolver(hex, {
    mana: 25,
    launchPlayer(damage: number, velocity: THREE.Vector3) {
      (this as any).lastLaunch = { damage, velocity: velocity.clone() };
    },
  });
  const sandbox = { autoDefense: true, infiniteMana: false, godMode: false };
  const occluded: any = {
    active: true,
    id: 51,
    team: 'boss',
    style: 'fireball',
    heavyOrb: false,
    piercesDefense: true,
    dispersed: false,
    pos: new THREE.Vector3(0, 10, 20),
    vel: new THREE.Vector3(0, 0, -100),
    speed: 100,
    damage: 100,
    knockbackForce: 118,
    radius: 0.2,
    age: 0,
    homingStrength: 0,
    curveStrength: 0,
    curveAxis: new THREE.Vector3(),
  };
  assert.equal(controller.resolveBossBoltSweep(occluded, new THREE.Vector3(0, 10, -0.2), sandbox, 7), null);
  assert.equal(occluded.aegisLayerHits, undefined, 'the swept wall contact precedes all three planned faces');
  assert.equal(hex.getActiveSacrificialLayerCount(51), 3, 'unreached panels remain available for a later exposed path');
  assert.equal(controller.mana, 25, 'panels are not charged until physically consumed');

  const bodyHit: any = {
    active: true,
    id: 52,
    team: 'boss',
    style: 'fireball',
    heavyOrb: false,
    piercesDefense: true,
    dispersed: false,
    pos: new THREE.Vector3(0, 10, 1),
    vel: new THREE.Vector3(0, 0, -100),
    speed: 100,
    damage: 40,
    aegisBaseDamage: 100,
    knockbackForce: 35.4,
    aegisBaseKnockback: 118,
    aegisLayerHits: 3,
    radius: 0.2,
    age: 0,
    homingStrength: 0,
    curveStrength: 0,
    curveAxis: new THREE.Vector3(),
  };
  assert.equal(controller.resolveBossBoltSweep(bodyHit, bodyHit.pos, sandbox)?.kind, 'body');
  assert.equal((controller as any).lastLaunch.damage, 40);
  assert.ok(Math.abs((controller as any).lastLaunch.velocity.z + 37.5) < 1e-8,
    'the normal 125 launch floor is scaled to 30% after three sacrificial faces');
});

test('a Massive Beam consumes three faces sequentially, resets pressure per layer, then hits at 40% / 30%', () => {
  const { hex } = makeHex();
  const { controller, projectiles } = makePlayerResolver(hex, {
    mana: 25,
    launchPlayer(damage: number, velocity: THREE.Vector3) {
      (this as any).lastLaunch = { damage, velocity: velocity.clone() };
    },
  });
  const beam = {
    id: 9001,
    active: true,
    team: 'boss',
    origin: new THREE.Vector3(0, 10, -30),
    dir: new THREE.Vector3(0, 0, 1),
    length: 80,
    fullLength: 80,
    radius: 2.8,
    damagePerSecond: 100,
    knockbackForce: 90,
    age: 0,
    maxAge: 1,
    massive: true,
    blockedByShield: false,
    shieldBlockAge: 0.30,
    shieldImpactTick: 0,
    inClash: false,
    hasTriggeredImpact: false,
    endPoint: new THREE.Vector3(0, 10, 50),
    weakenScaled: false,
  };
  projectiles.beams.push(beam);
  const sandbox = { autoDefense: true, infiniteMana: false, godMode: false };

  for (let layer = 1; layer <= 3; layer++) {
    beam.shieldBlockAge = 0.30;
    const pressureDt = layer === 1 ? 0.30 : layer === 2 ? 0.20 : 0.01;
    controller.processIncomingThreats(pressureDt, sandbox, true);
    assert.equal(beam.aegisLayersHit, layer);
    assert.equal(beam.shieldBlockAge, 0, 'each sacrificial face gets its own pressure window');
    assert.ok(Math.abs(beam.damagePerSecond - 100 * (1 - 0.20 * layer)) < 1e-8);
    assert.ok(Math.abs(beam.knockbackForce - 90 * (1 - 0.70 * layer / 3)) < 1e-8);
  }

  const beamLayers = (hex as any).barriers.filter((barrier: any) => barrier.sacrificialBeamId === beam.id);
  assert.equal(beamLayers.length, 3);
  assert.ok(beamLayers[0].pos.distanceTo(beamLayers[1].pos) > 6.5 &&
    beamLayers[1].pos.distanceTo(beamLayers[2].pos) > 6.5,
    'massive-beam plates are spread across distinct depths and lateral positions');
  assert.ok(Math.abs((controller as any).lastLaunch.damage - 16.8) < 1e-8);
  assert.ok(Math.abs((controller as any).lastLaunch.velocity.z - 27) < 1e-8);
  assert.equal((controller as any).lastLaunch.velocity.y, -16);
  assert.equal(controller.mana, 0);
});

test('resonance counts distinct attacks, not repeated pulses from one sustained beam', () => {
  const { hex } = makeHex();
  let counters = 0;
  hex.setOnResonanceOvercharge(() => counters++);
  hex.spawnCluster(new THREE.Vector3(0, 10, 0), new THREE.Vector3(0, 0, 1), { team: 'player', scale: 8, duration: 3 });
  const hit = hex.interceptBeam(new THREE.Vector3(0, 10, -8), new THREE.Vector3(0, 0, 1), 16, 'player')!;
  for (let i = 0; i < 6; i++) {
    assert.equal(hex.pulseBarrierHit(hit.barrierIndex, hit.point, hit.normal, 'beam', 'beam:one'), false);
  }
  assert.equal(counters, 0);
  assert.deepEqual(hex.getResonanceStatus('player'), { progress: 1, overcharged: false });

  for (let i = 1; i <= 3; i++) {
    const overcharged = hex.pulseBarrierHit(hit.barrierIndex, hit.point, hit.normal, 'bolt', `bolt:${i}`);
    assert.equal(overcharged, i === 3);
  }
  assert.equal(counters, 1, 'four distinct attackers charge one Prism counter');
  assert.deepEqual(hex.getResonanceStatus('player'), { progress: 4, overcharged: true });
  assert.equal(hex.pulseBarrierHit(hit.barrierIndex, hit.point, hit.normal, 'beam', 'beam:one'), false,
    'the same still-running beam cannot immediately recharge after the release');
  hex.update(0.79);
  assert.deepEqual(hex.getResonanceStatus('player'), { progress: 0, overcharged: false });
  for (let i = 0; i < 5; i++) {
    hex.pulseBarrierHit(hit.barrierIndex, hit.point, hit.normal, 'bolt', `cooldown:${i}`);
  }
  assert.deepEqual(hex.getResonanceStatus('player'), { progress: 4, overcharged: false },
    'the compact HUD caps charge at four while the post-release cooldown is running');
});

test('four distinct impacts release three homing Prism bolts toward the nearest visible Funnel', () => {
  const { hex } = makeHex();
  const occludedFunnel = { pos: new THREE.Vector3(0, 10, 2), vel: new THREE.Vector3(), radius: 1.35 };
  const visibleFunnel = { pos: new THREE.Vector3(5, 10, 0), vel: new THREE.Vector3(), radius: 1.35 };
  const boss = { pos: new THREE.Vector3(0, 10, -36), vel: new THREE.Vector3(), radius: 3.2 };
  const spawned: any[] = [];
  const controller = Object.assign(Object.create(PlayerController.prototype), {
    projectiles: {
      aegisFunnelTargets: () => [occludedFunnel, visibleFunnel],
      bossTarget: () => boss,
      spawnBolt: (options: unknown) => spawned.push(options),
    },
    world: {
      raycast: (_origin: THREE.Vector3, direction: THREE.Vector3) =>
        direction.z > 0.7 ? { distance: 1 } : null,
    },
    autoDeflectCount: 0,
    energyStripFlash: 0,
    hooks: { onEpicNotice() {}, onCameraShake() {} },
  });
  hex.setOnResonanceOvercharge((position: THREE.Vector3) => controller.onAegisResonanceOvercharge(position));
  hex.spawnCluster(new THREE.Vector3(0, 10, 0), new THREE.Vector3(0, 0, 1), { team: 'player', scale: 8, duration: 3 });
  for (let i = 0; i < 4; i++) {
    const hit = hex.interceptBolt(
      new THREE.Vector3(0, 10, -8),
      new THREE.Vector3(0, 10, 8),
      0.3,
      'player',
      'bolt',
      Infinity,
      `bolt:${i}`,
    );
    assert.ok(hit);
  }
  assert.equal(spawned.length, 3);
  assert.ok(spawned.every(shot => shot.aegisCounterShot && shot.aegisTarget === visibleFunnel),
    'an occluded nearer Funnel is skipped in favor of the nearest visible live target');
  assert.equal(controller.autoDeflectCount, 3);
});

test('Prism counter bolts can disrupt an active orbiting Funnel on a swept hit', () => {
  const { scene, hex } = makeHex();
  const notices: string[] = [];
  const boss = new BossAI(
    scene,
    {} as any,
    {} as any,
    quietAudio,
    hex,
    noEffects,
    {} as any,
    { ...makeHooks(), onEpicNotice: (message: string) => notices.push(message) } as any,
  );
  const before = boss.collectBoogieFunnels().length;
  const target = boss.collectAegisCounterFunnels()[0]!;
  const bolt = {
    aegisCounterShot: true,
    pos: target.pos.clone().add(new THREE.Vector3(0, 0, -10)),
    speed: 142,
    radius: 0.31,
  };
  const end = target.pos.clone().add(new THREE.Vector3(0, 0, 10));
  const contact = boss.resolvePlayerBoltSweep(bolt as any, end, Infinity, boss.pos);
  assert.equal(contact?.kind, 'body');
  assert.equal(boss.collectBoogieFunnels().length, before - 1);
  assert.ok(notices.includes('AEGIS PRISM · FUNNEL DISRUPTED'));
});

test('Mana governor saves non-lethal defense at critical reserves but still covers emergencies', () => {
  const canAutoDefendThreat = (PlayerController.prototype as any).canAutoDefendThreat as Function;
  const fake = {
    launchTimer: 0,
    mana: 18,
    maxMana: 100,
    isPrioritizingManaForCast: () => false,
  };
  const sandbox = { autoDefense: true, infiniteMana: false };
  assert.equal(canAutoDefendThreat.call(fake, sandbox, false, 1.8), false, '18% is reserved for lethal threats');
  assert.equal(canAutoDefendThreat.call(fake, sandbox, true, 25), true, 'emergency can spend the reserve');
  fake.mana = 2;
  assert.equal(canAutoDefendThreat.call(fake, sandbox, true, 1), false, 'below 3 Mana the passive stays dormant');
  fake.mana = 25;
  fake.isPrioritizingManaForCast = () => true;
  assert.equal(canAutoDefendThreat.call(fake, sandbox, false, 8), false, 'large casts retain their 18% cast reserve');
});

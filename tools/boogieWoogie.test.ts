import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { createServer } from 'vite';
import { BOOGIE_WOOGIE, type BoogieTargetCandidate } from '../src/spells/BoogieWoogieConfig.ts';
import { BoogieWoogie } from '../src/combat/BoogieWoogie.ts';
import { BoogieWoogieVFX } from '../src/vfx/BoogieWoogieVFX.ts';
import { SPELL_CATALOG, renderSpellSigilSvg } from '../src/spells/SpellRegistry.ts';
import type { BoxObstacle, SandboxConfig } from '../src/types/game.ts';

const vite = await createServer({
  configFile: false,
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
});
const [{ BossAI }, { ProjectileSystem }, { HexShieldSystem }, { ArenaWorld }, { AudioSystem }, { MonolithSlicer }, { FugaVFX }, { GrimoireManager }, { PlayerController }] =
  await Promise.all(
    [
      'combat/BossAI',
      'combat/ProjectileSystem',
      'vfx/HexShieldSystem',
      'world/ArenaWorld',
      'engine/AudioSystem',
      'world/MonolithSlicer',
      'vfx/FugaVFX',
      'spells/GrimoireManager',
      'combat/PlayerController',
    ].map((path) => vite.ssrLoadModule(`/src/${path}.ts`))
  ).finally(() => vite.close());

function makeObstacle(center: THREE.Vector3, size: THREE.Vector3): BoxObstacle {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(size.x, size.y, size.z), new THREE.MeshBasicMaterial());
  mesh.position.copy(center);
  mesh.updateMatrixWorld(true);
  return {
    mesh,
    center: center.clone(),
    size: size.clone(),
    box: new THREE.Box3().setFromCenterAndSize(center, size),
    breakable: true,
    intact: true,
    hp: 300,
    maxHp: 300,
  };
}

function createCombatFixture() {
  const scene = new THREE.Scene();
  const world = Object.assign(Object.create(ArenaWorld.prototype), {
    obstacles: [] as BoxObstacle[],
    maxAltitude: 600,
    arenaHalfSize: 1200,
    meshRaycaster: new THREE.Raycaster(),
    tmpNormMat: new THREE.Matrix3(),
    tmpInvMat: new THREE.Matrix4(),
    tmpInvQuat: new THREE.Quaternion(),
    tmpRayOriginLocal: new THREE.Vector3(),
    tmpRayDirLocal: new THREE.Vector3(),
    tmpRayNormLocal: new THREE.Vector3(),
    tmpLocalPos: new THREE.Vector3(),
    tmpLocalClosest: new THREE.Vector3(),
    tmpLocalDiff: new THREE.Vector3(),
    tmpWorldDiff: new THREE.Vector3(),
  });
  const audio = new AudioSystem();
  const explosions = { spawn() {} };
  const destruction = {
    spawnDust() {},
    spawnSkimDebris() {},
    spawnCrater() {},
    shatterPillar() {},
  };
  const canvas = {
    getContext: () => ({
      clearRect() {},
      beginPath() {},
      arc() {},
      fill() {},
      createRadialGradient: () => ({ addColorStop() {} }),
    }),
  };
  const prevDoc = Object.getOwnPropertyDescriptor(globalThis, 'document');
  Object.defineProperty(globalThis, 'document', { configurable: true, value: { createElement: () => canvas } });
  let hex: InstanceType<typeof HexShieldSystem>;
  let fugaVfx: InstanceType<typeof FugaVFX>;
  try {
    hex = new HexShieldSystem(scene);
    fugaVfx = new FugaVFX(scene, false);
  } finally {
    if (prevDoc) Object.defineProperty(globalThis, 'document', prevDoc);
    else Reflect.deleteProperty(globalThis, 'document');
  }

  const projectiles = new ProjectileSystem(scene, world, destruction, explosions, audio, () => {}, hex);
  const notices: string[] = [];
  const boss = new BossAI(scene, world, destruction, audio, hex, explosions, projectiles, {
    onRoyalTreasuryHit: () => ({ stacks: 1, max: 99, burst: null }),
    onEnkiduImpact() {},
    onHitstop() {},
    onSpeechSlam() {},
    onCameraShake() {},
    onFlash() {},
    onImpactFrame() {},
    onEpicNotice: (text: string) => notices.push(text),
  });
  boss.shieldCooldown = 30;
  projectiles.resolvePlayerContact = (bolt: unknown, end: THREE.Vector3, wall: number) =>
    boss.resolvePlayerBoltSweep(bolt, end, wall, boss.pos);
  const slicer = new MonolithSlicer(scene, destruction, audio);
  const sandbox: SandboxConfig = {
    autoDefense: true,
    infiniteMana: false,
    godMode: false,
    bossActive: true,
    bossDifficulty: 'normal',
    arenaTheme: 'daylight',
    graphicsQuality: 'high',
    cameraSensitivity: 1,
    baseFov: 74,
    impactFrames: true,
    slowMo: false,
    targetLock: false,
    firstPerson: false,
    ragdollCamera: true,
    showTouchControls: false,
    effectIntensity: { cameraShake: 1, screenFlash: 1, fovPunch: 1 },
    showGateDebug: false,
  };
  return { scene, world, hex, projectiles, boss, slicer, fugaVfx, notices, sandbox };
}

test('Boogie Woogie registers in Slot IV (utility) with custom sigil SVG and per-deck 7-charge recharge', () => {
  const meta = SPELL_CATALOG.boogie_woogie;
  assert.equal(meta.slot, 'utility');
  assert.equal(meta.shortLabel, 'CLAP');
  assert.equal(meta.sigilVariant, 'boogie');
  const svg = renderSpellSigilSvg(meta);
  assert.match(svg, /<svg/);

  const bw = new BoogieWoogie();
  assert.equal(BOOGIE_WOOGIE.maxCharges, 7, 'Boogie Woogie carries 7 charges per deck');
  assert.equal(bw.status('A', false).charges, 7);
  assert.equal(bw.status('B', false).charges, 7);

  const playerPos = new THREE.Vector3(0, 12, 40);
  const bossPos = new THREE.Vector3(0, 12, 0);
  const playerCand: BoogieTargetCandidate = {
    id: 'player',
    kind: 'player',
    label: 'PEMAIN',
    pos: playerPos,
    radius: 1.1,
    applySwap: (next) => playerPos.copy(next),
  };
  const bossCand: BoogieTargetCandidate = {
    id: 'boss',
    kind: 'boss',
    label: 'ARCHMAGE',
    pos: bossPos,
    radius: 2.2,
    applySwap: (next) => bossPos.copy(next),
  };

  // Press + release within 0.05s (< 0.16s holdThreshold) -> instant TAP swap on Deck A!
  bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: true,
    held: true,
    rawDt: 0.016,
    simDt: 0.016,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: new THREE.Vector3(0, 0, -1),
    playerCandidate: playerCand,
    candidates: [bossCand],
    blindspotActive: false,
    raycast: () => null,
  });
  const outcome = bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: false,
    held: false,
    rawDt: 0.03,
    simDt: 0.03,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: new THREE.Vector3(0, 0, -1),
    playerCandidate: playerCand,
    candidates: [bossCand],
    blindspotActive: false,
    raycast: () => null,
  });

  assert.equal(outcome?.kind, 'swap');
  assert.deepEqual(playerPos.toArray(), [0, 12, 0]);
  assert.deepEqual(bossPos.toArray(), [0, 12, 40]);
  assert.equal(bw.status('A', false).charges, BOOGIE_WOOGIE.maxCharges - 1);
  assert.equal(bw.status('B', false).charges, BOOGIE_WOOGIE.maxCharges, 'Deck B charges remain untouched');

  // Recharges back to 4/4 after rechargeDuration
  bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: false,
    held: false,
    rawDt: BOOGIE_WOOGIE.rechargeDuration + 0.05,
    simDt: BOOGIE_WOOGIE.rechargeDuration + 0.05,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: new THREE.Vector3(0, 0, 1),
    playerCandidate: playerCand,
    candidates: [],
    blindspotActive: false,
    raycast: () => null,
  });
  assert.equal(bw.status('A', false).charges, BOOGIE_WOOGIE.maxCharges);
});

test('Boss swap disorientation exposes Blindspot Strike (+25% bonus damage) and turns Boss Cataclysm Orb into a self-hit', () => {
  const { boss, projectiles, notices } = createCombatFixture();
  const playerOld = new THREE.Vector3(0, 30, 50);
  boss.pos.set(0, 30, 0);
  boss.group.position.copy(boss.pos);

  // Boss fires a Cataclysm Orb heading toward playerOld (z = +44, moving +Z)
  const orb = projectiles.spawnBolt({
    team: 'boss',
    origin: new THREE.Vector3(0, 30, 44),
    direction: new THREE.Vector3(0, 0, 1),
    speed: 65,
    damage: 40,
    radius: 2.2,
    heavyOrb: true,
    colorHex: 0xff3366,
  });
  assert.ok(orb);

  // Swap Boss <-> Player! Boss arrives at (0, 30, 50), right in front of its own Cataclysm Orb!
  boss.applyBoogieSwap(playerOld, boss.pos.clone());
  assert.equal(boss.isBoogieConfused, true);
  assert.equal(boss.isBoogieBlindspotActive, true);

  const armedCount = projectiles.armBoogieFriendlyFire(boss.pos, BOOGIE_WOOGIE.friendlyFireRadius);
  assert.equal(armedCount, 1);
  assert.equal(orb.team, 'player', 'Boss orb is armed to hit Boss on arrival');

  // Sweep projectiles 0.12s -> Boss eats its own Cataclysm Orb AND triggers +25% Blindspot Strike!
  const hpBefore = boss.hp;
  projectiles.update(0.12, new THREE.Vector3(0, 30, 80), new THREE.Vector3(0, 30, 0), {
    pos: boss.pos,
    vel: boss.vel,
  });

  const expectedDamage = Math.round(40 * BOOGIE_WOOGIE.blindspotDamageMult);
  assert.equal(hpBefore - boss.hp, expectedDamage, 'Boss takes 1.25x Blindspot Strike damage from its own Cataclysm Orb');
  assert.equal(boss.isBoogieBlindspotActive, false, 'Blindspot bonus consumes cleanly on hit');
  assert.ok(notices.some((n) => n.includes('BLINDSPOT STRIKE')));
});

test('Feint Clap costs 0 charges, spawns a swappable Cursed Pebble, and tricks Boss into shielding its own back', () => {
  const { boss, hex } = createCombatFixture();
  const bw = new BoogieWoogie();
  const playerPos = new THREE.Vector3(0, 20, 45);
  boss.pos.set(0, 20, 0);

  // Front shield originally guarding Boss toward Player (+Z)
  hex.spawnCluster(new THREE.Vector3(0, 20, 4), new THREE.Vector3(0, 0, 1), { team: 'boss', scale: 3, duration: 2 });

  const playerCand: BoogieTargetCandidate = {
    id: 'player',
    kind: 'player',
    label: 'PEMAIN',
    pos: playerPos,
    radius: 1.1,
    applySwap: (next) => playerPos.copy(next),
  };

  // Aim away into empty sky (+X) with 0 Mana -> immediate Feint Clap + Cursed Pebble Toss!
  const feintOut = bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: false,
    pressed: true,
    held: true,
    rawDt: 0.016,
    simDt: 0.016,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: new THREE.Vector3(1, 0.15, 0).normalize(),
    playerCandidate: playerCand,
    candidates: [],
    blindspotActive: false,
    raycast: () => null,
  });

  assert.equal(feintOut?.kind, 'feint');
  if (feintOut?.kind === 'feint') {
    assert.equal(feintOut.pebbleSpawned, true);
  }
  assert.equal(bw.status('A', false).charges, BOOGIE_WOOGIE.maxCharges, 'Feint Clap consumes 0 charges');
  assert.equal(bw.pebbles.length, 1, 'Cursed Pebble was thrown into space');

  // Boss reacts to Feint Clap by turning 180° away and placing its Hex Shield behind itself (-Z)!
  const baited = boss.applyBoogieFeint(playerPos);
  assert.equal(baited, true);
  assert.equal(boss.isBoogieConfused, true);
  hex.update(0.05);
  const frontBlock = hex.interceptBolt(new THREE.Vector3(0, 20, 20), new THREE.Vector3(0, 20, 1), 0.5, 'boss');
  const backBlock = hex.interceptBolt(new THREE.Vector3(0, 20, -20), new THREE.Vector3(0, 20, -1), 0.5, 'boss');
  assert.equal(frontBlock, null, 'Boss front is now completely unguarded!');
  assert.ok(backBlock !== null, 'Tricked Hex Shield is deployed behind the Boss!');

  // Advance 0.25s so Cursed Pebble flies ~35m along +X, then TAP Clap to swap Player <-> Cursed Pebble!
  const aimPebble = new THREE.Vector3(1, 0.15, 0).normalize();
  bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: false,
    held: false,
    rawDt: 0.25,
    simDt: 0.25,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: aimPebble,
    playerCandidate: playerCand,
    candidates: [],
    blindspotActive: false,
    raycast: () => null,
  });
  const pebbleSpot = bw.pebbles[0].pos.clone();
  assert.ok(pebbleSpot.x > 25, 'Cursed Pebble traveled outward');

  const dirToPebble = pebbleSpot.clone().sub(playerPos).normalize();
  bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: true,
    held: true,
    rawDt: 0.016,
    simDt: 0.016,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: dirToPebble,
    playerCandidate: playerCand,
    candidates: bw.buildInternalCandidates([]),
    blindspotActive: false,
    raycast: () => null,
  });
  const pebbleSwap = bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: false,
    held: false,
    rawDt: 0.02,
    simDt: 0.02,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: dirToPebble,
    playerCandidate: playerCand,
    candidates: bw.buildInternalCandidates([]),
    blindspotActive: false,
    raycast: () => null,
  });
  assert.equal(pebbleSwap?.kind, 'swap');
  assert.ok(playerPos.distanceTo(pebbleSpot) < 2.5, 'Player teleported directly onto the thrown Cursed Pebble!');
});

test('Tactical Pair HOLD swaps Anchor A (Boss) with Target B (Imbued Rock) without moving Player', () => {
  const { world, projectiles } = createCombatFixture();
  const bw = new BoogieWoogie();
  projectiles.onPlayerBoltHitObstacle = (obs: BoxObstacle, pt: THREE.Vector3) => bw.imbueObstacle(obs, pt);

  // Place a solid pillar at (+40, 10, 0) and shoot it with a Player bolt to imbue it with Cursed Energy!
  const obs = makeObstacle(new THREE.Vector3(40, 10, 0), new THREE.Vector3(6, 20, 6));
  world.obstacles.push(obs);

  projectiles.spawnBolt({
    team: 'player',
    origin: new THREE.Vector3(25, 12, 0),
    direction: new THREE.Vector3(1, 0, 0),
    speed: 120,
    damage: 15,
    radius: 0.5,
    colorHex: 0x3b82ff,
  });
  projectiles.update(0.2, new THREE.Vector3(0, 12, 80), new THREE.Vector3(0, 12, 50), null);
  assert.equal(bw.imbuedList.size, 1, 'Player magic bolt imbued the arena pillar with Cursed Energy');

  const playerPos = new THREE.Vector3(0, 12, 50);
  const bossPos = new THREE.Vector3(0, 12, 0);
  const playerCand: BoogieTargetCandidate = {
    id: 'player',
    kind: 'player',
    label: 'PEMAIN',
    pos: playerPos,
    radius: 1.1,
    applySwap: (next) => playerPos.copy(next),
  };
  const makeCandidates = (): BoogieTargetCandidate[] => [
    {
      id: 'boss',
      kind: 'boss',
      label: 'ARCHMAGE',
      pos: bossPos.clone(),
      radius: 2.2,
      applySwap: (next) => bossPos.copy(next),
    },
    ...bw.buildInternalCandidates(world.obstacles),
  ];

  // 1. Press & hold aiming at Boss (0, 12, 0) -> locks Anchor A = ARCHMAGE
  bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: true,
    held: true,
    rawDt: 0.02,
    simDt: 0.02,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: bossPos.clone().sub(playerPos).normalize(),
    playerCandidate: playerCand,
    candidates: makeCandidates(),
    blindspotActive: false,
    raycast: () => null,
  });

  // 2. Continue holding past holdThreshold (0.20s) while panning crosshair onto Imbued Pillar!
  const pillarOriginalCenter = obs.center.clone();
  const aimToRock = pillarOriginalCenter.clone().sub(playerPos).normalize();
  bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: false,
    held: true,
    rawDt: 0.2,
    simDt: 0.05,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: aimToRock,
    playerCandidate: playerCand,
    candidates: makeCandidates(),
    blindspotActive: false,
    raycast: () => null,
  });
  assert.equal(bw.isTacticalAiming, true);
  assert.equal(bw.previewState.anchorLabel, 'ARCHMAGE');
  assert.equal(bw.previewState.targetLabel, 'CURSED ROCK');

  // 3. Release -> swaps Boss <-> Imbued Rock while Player remains at (0, 12, 50)!
  const pairOutcome = bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: false,
    held: false,
    rawDt: 0.016,
    simDt: 0.016,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: aimToRock,
    playerCandidate: playerCand,
    candidates: makeCandidates(),
    blindspotActive: false,
    raycast: () => null,
  });

  assert.equal(pairOutcome?.kind, 'swap');
  if (pairOutcome?.kind === 'swap') {
    assert.equal(pairOutcome.tacticalPair, true);
  }
  assert.deepEqual(playerPos.toArray(), [0, 12, 50], 'Player did NOT move during Tactical Pair swap!');
  assert.ok(bossPos.distanceTo(pillarOriginalCenter) < 0.01, 'Boss was swapped directly to the Imbued Pillar center!');
  assert.ok(Math.abs(obs.center.x - 0) < 0.01 && Math.abs(obs.center.z - 0) < 0.01, 'The Imbued Pillar physically swapped to the Boss old spot!');
});

test('Sliced monolith slabs, Fuga arrows, Boss Funnels, and Perfect Clap charge refund integrate cleanly', () => {
  const { boss, slicer, fugaVfx, world, sandbox } = createCombatFixture();

  // 1. Slice an intact monolith into 2 physical slabs -> both become swappable Boogie candidates!
  const monoObs = makeObstacle(new THREE.Vector3(0, 15, -30), new THREE.Vector3(10, 30, 10));
  world.obstacles.push(monoObs);
  const sliced = slicer.sliceObstaclesAlongBlade(
    world.obstacles,
    new THREE.Vector3(0, 15, 10),
    new THREE.Vector3(0, 0, -1),
    new THREE.Vector3(0, 1, 0)
  );
  assert.ok(sliced.slicedCount >= 1);
  const chunkCands = slicer.collectBoogieChunks();
  assert.ok(chunkCands.length >= 1, 'Severed monolith slab is registered as swappable Cursed Rubble');

  // Swapping a settled ground chunk up to y = 80 wakes its gravity (`settled = false`) so it falls!
  chunkCands[0].applySwap(new THREE.Vector3(10, 80, -20), chunkCands[0].pos.clone(), 'player');
  const updatedChunks = slicer.collectBoogieChunks();
  assert.ok(Math.abs(updatedChunks[0].pos.y - 80) < 0.01);

  // 2. Active Fuga arrow becomes a swappable candidate and preserves speed toward Boss on swap!
  fugaVfx.launchArrow({
    origin: new THREE.Vector3(0, 25, 30),
    direction: new THREE.Vector3(0, 0, -1),
    dustStacks: 2,
    onTickFlight: () => null,
  });
  const fugaCands = fugaVfx.collectBoogieArrows(() => boss.pos);
  assert.equal(fugaCands.length, 1);
  assert.equal(fugaCands[0].kind, 'fuga');

  // 3. Activate Phase 2 Boss Funnels (< 65% HP) -> Funnels expose as swappable candidates!
  boss.hp = boss.maxHp * 0.55;
  boss.update(0.05, new THREE.Vector3(0, 20, 60), new THREE.Vector3(0, 20, 40), new THREE.Vector3(), sandbox);
  const funnelCands = boss.collectBoogieFunnels();
  assert.ok(funnelCands.length >= 2, 'Active Phase II Orbiting Funnels are swappable');

  // 4. Perfect Clap refund restores spent charge immediately (capped at maxCharges)
  const bw = new BoogieWoogie();
  const pPos = new THREE.Vector3(0, 20, 40);
  const pCand: BoogieTargetCandidate = {
    id: 'player',
    kind: 'player',
    label: 'PEMAIN',
    pos: pPos,
    radius: 1.1,
    applySwap: (next) => pPos.copy(next),
  };
  const funnelAim = funnelCands[0].pos.clone().sub(pPos).normalize();
  bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: true,
    held: true,
    rawDt: 0.016,
    simDt: 0.016,
    cooldownRate: 1,
    eyePos: pPos.clone(),
    aimDir: funnelAim,
    playerCandidate: pCand,
    candidates: funnelCands,
    blindspotActive: false,
    raycast: () => null,
  });
  const funnelSwap = bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: false,
    held: false,
    rawDt: 0.02,
    simDt: 0.02,
    cooldownRate: 1,
    eyePos: pPos.clone(),
    aimDir: funnelAim,
    playerCandidate: pCand,
    candidates: funnelCands,
    blindspotActive: false,
    raycast: () => null,
  });
  assert.equal(funnelSwap?.kind, 'swap');
  assert.equal(bw.status('A', false).charges, BOOGIE_WOOGIE.maxCharges - 1);
  bw.refundCharge('A');
  assert.equal(bw.status('A', false).charges, BOOGIE_WOOGIE.maxCharges, 'Perfect Clap refunds +1 charge immediately');
});

test('Grimoire Slot IV equip, PlayerController camera orient-assist, and BoogieWoogieVFX run cleanly end-to-end', () => {
  const { scene, world } = createCombatFixture();

  // 1. Grimoire equips Boogie Woogie in Slot IV (`utility`) alongside Primary/Heavy/Signature
  const grimoire = new GrimoireManager();
  const prevPrimary = grimoire.getActiveSlotSpellId('primary');
  const prevSignature = grimoire.getActiveSlotSpellId('signature');
  assert.equal(grimoire.equipSpell('A', 'boogie_woogie'), true);
  assert.equal(grimoire.getActiveSlotSpellId('utility'), 'boogie_woogie');
  assert.equal(grimoire.getActiveSlotSpellId('primary'), prevPrimary);
  assert.equal(grimoire.getActiveSlotSpellId('signature'), prevSignature);

  // 2. PlayerController.applyBoogieSwap aligns getCameraForward() onto Boss new position & enables flight mid-air
  const dummyPlayer = Object.assign(Object.create(PlayerController.prototype), {
    pos: new THREE.Vector3(0, 2, 40),
    vel: new THREE.Vector3(10, -15, 20),
    radius: 1.1,
    world,
    movementMode: 'ground',
    isGrounded: true,
    launchTimer: 0.6,
    pendingLaunchVel: new THREE.Vector3(0, 20, 0),
    ragdollBlend: 0.8,
    hurtInvuln: 0,
    blinkCleaveBoostTimer: 0,
    fpRightRecoil: 0,
    yaw: 0,
    pitch: 0,
  });
  const bossNewPos = new THREE.Vector3(24, 38, 40);
  dummyPlayer.applyBoogieSwap(new THREE.Vector3(0, 38, 0), bossNewPos);
  assert.equal(dummyPlayer.movementMode, 'flight', 'Swapping to y=38 automatically engages flight');
  assert.equal(dummyPlayer.launchTimer, 0, 'Boogie Swap cancels knockback ragdoll launch');
  assert.ok(dummyPlayer.hurtInvuln >= 0.35);
  assert.ok(dummyPlayer.blinkCleaveBoostTimer >= 1.6);
  const fwd = dummyPlayer.getCameraForward();
  const expectedDir = bossNewPos.clone().sub(dummyPlayer.pos).normalize();
  assert.ok(fwd.dot(expectedDir) > 0.995, 'Camera forward pivots seamlessly onto Boss blindspot');

  // 3. BoogieWoogieVFX updates swap nodes, filaments, Cursed Pebbles, imbued markers, and Tactical Pair reticle
  const bw = new BoogieWoogie();
  const obs = makeObstacle(new THREE.Vector3(15, 8, -20), new THREE.Vector3(4, 16, 4));
  world.obstacles.push(obs);
  bw.imbueObstacle(obs, new THREE.Vector3(15, 8, -18));
  bw.throwCursedPebble(new THREE.Vector3(0, 10, 0), new THREE.Vector3(0, 0.2, -1).normalize());

  const vfx = new BoogieWoogieVFX(scene);
  vfx.spawnSwapBurst(new THREE.Vector3(0, 12, 40), new THREE.Vector3(0, 12, 0));
  vfx.spawnFeintBurst(new THREE.Vector3(0, 12, 38));
  vfx.update(
    0.05,
    new THREE.Vector3(0, 14, 55),
    bw.pebbles,
    bw.imbuedList,
    {
      active: true,
      anchorId: 'boss',
      anchorLabel: 'ARCHMAGE',
      anchorPos: new THREE.Vector3(0, 12, 0),
      anchorRadius: 2.2,
      targetId: 'rock',
      targetLabel: 'CURSED ROCK',
      targetPos: new THREE.Vector3(15, 8, -20),
      targetRadius: 2.0,
      isFeintPreview: false,
    }
  );
  vfx.update(0.35, new THREE.Vector3(0, 14, 55), bw.pebbles, bw.imbuedList, bw.previewState, bw.intentState);
  vfx.reset();
});

test('530,000 IQ Heuristics: Auto-Counter Rescue, Missed-Fuga Delivery Clap, and Trap Zone Pull', () => {
  const { boss, fugaVfx } = createCombatFixture();
  const bw = new BoogieWoogie();
  const playerPos = new THREE.Vector3(0, 20, 50);
  boss.pos.set(0, 20, 0);

  const playerCand: BoogieTargetCandidate = {
    id: 'player',
    kind: 'player',
    label: 'PEMAIN',
    pos: playerPos,
    radius: 1.1,
    applySwap: (next) => playerPos.copy(next),
  };

  // 1. AUTO-COUNTER RESCUE: Even with a Cursed Pebble dead-center on the crosshair,
  // when `threatNear: true`, TAP automatically rescues Player by swapping Player <-> Boss!
  const distractingPebblePos = new THREE.Vector3(0, 20, 35);
  const makeCandsWithDistractor = (): BoogieTargetCandidate[] => [
    {
      id: 'boss',
      kind: 'boss',
      label: 'ARCHMAGE',
      pos: boss.pos.clone(),
      radius: boss.radius,
      applySwap: (next, old) => boss.applyBoogieSwap(next, old),
    },
    {
      id: 'pebble_distract',
      kind: 'pebble',
      label: 'CURSED PEBBLE',
      pos: distractingPebblePos.clone(),
      radius: 0.7,
      applySwap: (next) => distractingPebblePos.copy(next),
    },
  ];

  bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: true,
    held: true,
    rawDt: 0.016,
    simDt: 0.016,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: new THREE.Vector3(0, 0, -1),
    playerCandidate: playerCand,
    candidates: makeCandsWithDistractor(),
    blindspotActive: false,
    threatNear: true,
    raycast: () => null,
  });
  assert.equal(bw.status('A', false).intentMode, 'counter', 'Pre-Clap Intent signals COUNTER mode');
  const rescueOut = bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: false,
    held: false,
    rawDt: 0.02,
    simDt: 0.02,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: new THREE.Vector3(0, 0, -1),
    playerCandidate: playerCand,
    candidates: makeCandsWithDistractor(),
    blindspotActive: false,
    threatNear: true,
    raycast: () => null,
  });
  assert.equal(rescueOut?.kind, 'swap');
  if (rescueOut?.kind === 'swap') {
    assert.equal(rescueOut.smartReason, 'counter_rescue');
    assert.equal(rescueOut.entityB.kind, 'boss', 'Swapped with Boss instead of distracting pebble!');
  }

  // 2. MISSED-ULT DELIVERY CLAP: Launch a Fuga arrow that flies wide/past Boss (+X, -Z),
  // with a relay Cursed Pebble hovering behind Boss (0, 20, -8). TAP automatically swaps Fuga <-> Relay!
  playerPos.set(0, 20, 50);
  boss.pos.set(0, 20, 0);
  const behindBossRelay = new THREE.Vector3(0, 20, -8);
  fugaVfx.launchArrow({
    origin: new THREE.Vector3(22, 20, -12), // Already flew past Boss!
    direction: new THREE.Vector3(0.4, 0, -0.9165).normalize(),
    dustStacks: 3,
    onTickFlight: () => null,
  });

  const makeDeliveryCands = (): BoogieTargetCandidate[] => [
    {
      id: 'boss',
      kind: 'boss',
      label: 'ARCHMAGE',
      pos: boss.pos.clone(),
      radius: boss.radius,
      applySwap: (next, old) => boss.applyBoogieSwap(next, old),
    },
    {
      id: 'relay_pebble',
      kind: 'pebble',
      label: 'CURSED PEBBLE',
      pos: behindBossRelay.clone(),
      radius: 0.7,
      applySwap: (next) => behindBossRelay.copy(next),
    },
    ...fugaVfx.collectBoogieArrows(() => boss.pos),
  ];

  //Wait past chainLockTimer (0.12s)
  bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: false,
    held: false,
    rawDt: 0.15,
    simDt: 0.15,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: new THREE.Vector3(0, 0, -1),
    playerCandidate: playerCand,
    candidates: makeDeliveryCands(),
    blindspotActive: false,
    raycast: () => null,
  });
  assert.equal(bw.status('A', false).intentMode, 'delivery', 'Pre-Clap Intent detects missed Fuga Delivery!');

  bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: true,
    held: true,
    rawDt: 0.016,
    simDt: 0.016,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: new THREE.Vector3(0, 0, -1),
    playerCandidate: playerCand,
    candidates: makeDeliveryCands(),
    blindspotActive: false,
    raycast: () => null,
  });
  const deliveryOut = bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: false,
    held: false,
    rawDt: 0.02,
    simDt: 0.02,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: new THREE.Vector3(0, 0, -1),
    playerCandidate: playerCand,
    candidates: makeDeliveryCands(),
    blindspotActive: false,
    raycast: () => null,
  });
  assert.equal(deliveryOut?.kind, 'swap');
  if (deliveryOut?.kind === 'swap') {
    assert.equal(deliveryOut.smartReason, 'finisher_delivery');
  }
  const redirectedFuga = fugaVfx.collectBoogieArrows(() => boss.pos)[0];
  assert.ok(redirectedFuga.pos.distanceTo(new THREE.Vector3(0, 20, -8)) < 0.05, 'Missed Fuga teleported right behind Boss!');
  const fugaDir = redirectedFuga.vel!.clone().normalize();
  assert.ok(fugaDir.dot(new THREE.Vector3(0, 0, 1)) > 0.99, 'Fuga arrow snapped 180 deg straight into Boss spine!');

  // 3. CROSS-SPELL TRAP ZONE PULL: Boss is outside Chronos Freeze Zone (at z=0) while a rock sits inside Zone (at z=-60).
  fugaVfx.reset();
  const trapZone = { center: new THREE.Vector3(0, 20, -60), radius: 36, label: 'CHRONOS' };
  const insideZoneRock = new THREE.Vector3(4, 20, -58);
  const makeTrapCands = (): BoogieTargetCandidate[] => [
    {
      id: 'boss',
      kind: 'boss',
      label: 'ARCHMAGE',
      pos: boss.pos.clone(),
      radius: boss.radius,
      applySwap: (next, old) => boss.applyBoogieSwap(next, old),
    },
    {
      id: 'zone_rock',
      kind: 'rubble',
      label: 'CURSED ROCK',
      pos: insideZoneRock.clone(),
      radius: 1.8,
      applySwap: (next) => insideZoneRock.copy(next),
    },
  ];

  bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: false,
    held: false,
    rawDt: 0.15,
    simDt: 0.15,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: new THREE.Vector3(0, 0, -1),
    playerCandidate: playerCand,
    candidates: makeTrapCands(),
    blindspotActive: false,
    trapZones: [trapZone],
    raycast: () => null,
  });
  assert.equal(bw.status('A', false).intentMode, 'trap');

  bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: true,
    held: true,
    rawDt: 0.016,
    simDt: 0.016,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: new THREE.Vector3(0, 0, -1),
    playerCandidate: playerCand,
    candidates: makeTrapCands(),
    blindspotActive: false,
    trapZones: [trapZone],
    raycast: () => null,
  });
  const trapOut = bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: false,
    held: false,
    rawDt: 0.02,
    simDt: 0.02,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: new THREE.Vector3(0, 0, -1),
    playerCandidate: playerCand,
    candidates: makeTrapCands(),
    blindspotActive: false,
    trapZones: [trapZone],
    raycast: () => null,
  });
  assert.equal(trapOut?.kind, 'swap');
  if (trapOut?.kind === 'swap') {
    assert.equal(trapOut.smartReason, 'trap_zone');
  }
  assert.ok(boss.pos.distanceTo(trapZone.center) < trapZone.radius, 'Boss was yanked straight inside the Trap Zone!');
});

test('530,000 IQ Conditioning Mindgame Break (1.45x Crit), Polyrhythm, Smart Flank Ricochet, Guillotine Crush & Beam Teleport', () => {
  const { boss, hex, projectiles, slicer, world, notices } = createCombatFixture();
  const bw = new BoogieWoogie();
  const playerPos = new THREE.Vector3(0, 20, 45);
  boss.pos.set(0, 20, 0);

  const playerCand: BoogieTargetCandidate = {
    id: 'player',
    kind: 'player',
    label: 'PEMAIN',
    pos: playerPos,
    radius: 1.1,
    applySwap: (next) => playerPos.copy(next),
  };
  const makeBossCand = (): BoogieTargetCandidate[] => [
    {
      id: 'boss',
      kind: 'boss',
      label: 'ARCHMAGE',
      pos: boss.pos.clone(),
      radius: boss.radius,
      applySwap: (next, old) => boss.applyBoogieSwap(next, old),
    },
  ];

  // 1. Condition the Boss with 2 direct Player <-> Boss swaps -> primes 530,000 IQ Mindgame Break!
  for (let n = 0; n < 2; n++) {
    // Advance past chainLockTimer between taps
    bw.step({
      deckId: 'A',
      equipped: true,
      canAct: true,
      hasMana: true,
      pressed: false,
      held: false,
      rawDt: 0.14,
      simDt: 0.14,
      cooldownRate: 1,
      eyePos: playerPos.clone(),
      aimDir: new THREE.Vector3(0, 0, -1),
      playerCandidate: playerCand,
      candidates: makeBossCand(),
      blindspotActive: false,
      raycast: () => null,
    });
    const dirToBoss = boss.pos.clone().sub(playerPos).normalize();
    bw.step({
      deckId: 'A',
      equipped: true,
      canAct: true,
      hasMana: true,
      pressed: true,
      held: true,
      rawDt: 0.02,
      simDt: 0.02,
      cooldownRate: 1,
      eyePos: playerPos.clone(),
      aimDir: dirToBoss,
      playerCandidate: playerCand,
      candidates: makeBossCand(),
      blindspotActive: false,
      raycast: () => null,
    });
    bw.step({
      deckId: 'A',
      equipped: true,
      canAct: true,
      hasMana: true,
      pressed: false,
      held: false,
      rawDt: 0.02,
      simDt: 0.02,
      cooldownRate: 1,
      eyePos: playerPos.clone(),
      aimDir: dirToBoss,
      playerCandidate: playerCand,
      candidates: makeBossCand(),
      blindspotActive: false,
      raycast: () => null,
    });
  }
  assert.equal(bw.status('A', false).conditioningStacks, 2);
  assert.equal(bw.status('A', false).mindgamePrimed, true, 'Boss is conditioned & primed for Mindgame Break!');

  // Spawn Boss Hex Shields, then fire a zero-cost Feint Clap into open sky -> 530,000 IQ MINDGAME BREAK!
  hex.spawnCluster(boss.pos.clone().add(new THREE.Vector3(0, 0, 4)), new THREE.Vector3(0, 0, 1), {
    team: 'boss',
    scale: 3.2,
    duration: 3,
  });
  bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: false,
    held: false,
    rawDt: 0.14,
    simDt: 0.14,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: new THREE.Vector3(1, 0.2, 0).normalize(),
    playerCandidate: playerCand,
    candidates: makeBossCand(),
    blindspotActive: false,
    raycast: () => null,
  });
  bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: true,
    held: true,
    rawDt: 0.02,
    simDt: 0.02,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: new THREE.Vector3(1, 0.2, 0).normalize(),
    playerCandidate: playerCand,
    candidates: makeBossCand(),
    blindspotActive: false,
    raycast: () => null,
  });
  const breakFeint = bw.step({
    deckId: 'A',
    equipped: true,
    canAct: true,
    hasMana: true,
    pressed: false,
    held: false,
    rawDt: 0.02,
    simDt: 0.02,
    cooldownRate: 1,
    eyePos: playerPos.clone(),
    aimDir: new THREE.Vector3(1, 0.2, 0).normalize(),
    playerCandidate: playerCand,
    candidates: makeBossCand(),
    blindspotActive: false,
    raycast: () => null,
  });
  assert.equal(breakFeint?.kind, 'feint');
  if (breakFeint?.kind === 'feint') {
    assert.equal(breakFeint.mindgameBreak, true);
  }
  assert.equal(boss.applyBoogieFeint(playerPos, true), true);
  hex.update(0.05);
  assert.equal(
    hex.interceptBolt(boss.pos.clone().add(new THREE.Vector3(0, 0, -20)), boss.pos, 0.5, 'boss'),
    null,
    'Mindgame Break completely shattered ALL Boss Hex Shields (even rear)!'
  );

  // Hit Boss with a 40-damage bolt -> deals 1.45x Super Blindspot Crit (58 dmg)!
  const hpBeforeCrit = boss.hp;
  projectiles.spawnBolt({
    team: 'player',
    origin: boss.pos.clone().add(new THREE.Vector3(0, 0, 10)),
    direction: new THREE.Vector3(0, 0, -1),
    speed: 140,
    damage: 40,
    radius: 0.8,
    colorHex: 0x3b82ff,
  });
  projectiles.update(0.12, playerPos, playerPos, { pos: boss.pos, vel: boss.vel });
  assert.equal(hpBeforeCrit - boss.hp, Math.round(40 * BOOGIE_WOOGIE.mindgameDamageMult));
  assert.ok(notices.some((n) => n.includes('530,000 IQ')));

  // 2. SMART FLANK RICOCHET: Bounce a Cursed Pebble off the floor (y=0) in front of Boss -> curves toward Boss back (-Z)!
  bw.reset();
  playerPos.set(0, 8, 42);
  boss.pos.set(0, 8, 0);
  const bouncedPebble = bw.throwCursedPebble(
    new THREE.Vector3(12, 5, 18),
    new THREE.Vector3(-0.15, -0.55, -0.82).normalize()
  );
  for (let i = 0; i < 12; i++) {
    bw.step({
      deckId: 'A',
      equipped: true,
      canAct: true,
      hasMana: true,
      pressed: false,
      held: false,
      rawDt: 0.04,
      simDt: 0.04,
      cooldownRate: 1,
      eyePos: playerPos.clone(),
      aimDir: new THREE.Vector3(0, 0, -1),
      playerCandidate: playerCand,
      candidates: [],
      blindspotActive: false,
      bossPos: boss.pos,
      raycast: () => null,
    });
    if (bouncedPebble.bounces >= 1) break;
  }
  assert.ok(bouncedPebble.bounces >= 1, 'Pebble bounced off arena floor');
  const blindspotGoal = new THREE.Vector3(0, 10.8, -BOOGIE_WOOGIE.flankOffsetDist);
  const velDirAfterBounce = bouncedPebble.vel.clone().normalize();
  const toBlindspot = blindspotGoal.clone().sub(bouncedPebble.pos).normalize();
  assert.ok(velDirAfterBounce.dot(toBlindspot) > 0.8, 'Floor bounce magnetically curved pebble toward Boss blindspot flank!');

  // 3. MONOLITH GUILLOTINE CRUSH: Slice a monolith, swap its severed slab right above Boss's head -> crushes Boss!
  const mono = makeObstacle(new THREE.Vector3(30, 15, 0), new THREE.Vector3(10, 30, 10));
  world.obstacles.push(mono);
  slicer.sliceObstaclesAlongBlade(
    world.obstacles,
    new THREE.Vector3(30, 15, 30),
    new THREE.Vector3(0, 0, -1),
    new THREE.Vector3(0, 1, 0)
  );
  const slabCand = slicer.collectBoogieChunks()[0];
  assert.ok(slabCand);
  slabCand.applySwap(boss.pos.clone().add(new THREE.Vector3(0, 6.5, 0)), slabCand.pos.clone(), 'pebble');
  slicer.update(0.08);
  const guillotineHit = slicer.sweepBossGuillotineCrush(boss.pos, boss.radius);
  assert.ok(guillotineHit !== null, 'Falling Boogie-swapped monolith slab crushed into Boss!');
  const hpBeforeCrush = boss.hp;
  boss.applyBoogieGuillotine(guillotineHit!.damage, guillotineHit!.point);
  assert.ok(hpBeforeCrush - boss.hp >= BOOGIE_WOOGIE.guillotineBaseDamage);

  // 4. LIVE BEAM TELEPORTATION: Relocate an active Player MagicBeam instantaneously on Boogie Swap!
  const beam = projectiles.spawnBeam({
    team: 'player',
    origin: new THREE.Vector3(0, 12, 40),
    direction: new THREE.Vector3(0, 0, -1),
    maxLength: 180,
    radius: 1.4,
    duration: 1.2,
    damagePerSec: 120,
    colorHex: 0x3b82ff,
  });
  const movedBeams = projectiles.relocateActivePlayerBeams(
    new THREE.Vector3(0, 12, -14),
    new THREE.Vector3(0, 0, 1)
  );
  assert.equal(movedBeams, 1);
  assert.deepEqual(beam.origin.toArray(), [0, 12, -14]);
  assert.deepEqual(beam.dir.toArray(), [0, 0, 1]);
});



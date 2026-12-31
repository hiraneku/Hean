import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { createServer } from 'vite';
import {
  STAR_MAGIC,
  buildWhipCurve,
  constellationSlots,
  conjunctionDestination,
  hastaTotalDamage,
  pointBoxDistance,
  segmentBoxHit,
  starAnchorPoint,
} from '../src/spells/StarMagicConfig.ts';
import { DECK_ORDER, isDeckId } from '../src/spells/SpellTypes.ts';
import { DEFENSE_CATALOG } from '../src/defense/DefenseCatalog.ts';

const vite = await createServer({
  configFile: false,
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
});
const [
  { StarMagicSystem },
  { StarMagicVFX },
  { SPELL_CATALOG, SPELL_LIST, createDefaultDecks, renderSpellSigilSvg },
  { getSpellBehavior },
] = await Promise.all(
  ['combat/StarMagicSystem', 'vfx/StarMagicVFX', 'spells/SpellRegistry', 'spells/SpellBehavior']
    .map((path) => vite.ssrLoadModule(`/src/${path}.ts`))
).finally(() => vite.close());

// StarMagicVFX builds its glow/flare sprites from a 2D canvas; stub the DOM surface for node.
const g = globalThis as unknown as { document?: unknown };
g.document ??= {
  createElement: () => ({
    width: 0,
    height: 0,
    getContext: () => new Proxy({}, {
      get: (_target, prop) => {
        if (prop === 'createRadialGradient' || prop === 'createLinearGradient') {
          return () => ({ addColorStop: () => {} });
        }
        return () => {};
      },
      set: () => true,
    }),
  }),
};

interface FakeBeamCall {
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  colorOuter?: number;
  team: string;
}

function makeSystem() {
  const beams: FakeBeamCall[] = [];
  const starHits: Array<{ damage: number; point: THREE.Vector3 }> = [];
  const notices: string[] = [];
  const arrivals: Array<{ dest: THREE.Vector3; starPos: THREE.Vector3; starIndex: number; chainCount: number }> = [];
  const idleMana = { total: 0 };

  const bossPos = new THREE.Vector3(0, 34, -52);
  const fakeBoss = {
    pos: bossPos,
    radius: 3.2,
    isDefeated: () => false,
    takeStarHit(damage: number, _dir: THREE.Vector3, _stagger: number, point: THREE.Vector3) {
      starHits.push({ damage, point: point.clone() });
      return true;
    },
  };
  const fakeWorld = {
    arenaHalfSize: 560,
    maxAltitude: 160,
    raycast: () => null,
    damageBreakableNear: () => 0,
  };
  const fakeProjectiles = {
    beams: [] as unknown[],
    bolts: [] as unknown[],
    spawnBeam(opts: Record<string, unknown>) {
      beams.push(opts as unknown as FakeBeamCall);
    },
  };
  const fakeDestruction = {
    spawnWallScrape: () => {},
    shatterPillar: () => {},
  };
  const fakeAudio = { playStarMagic: () => {} };
  const hooks = {
    onNotice: (text: string) => notices.push(text),
    onImpactFrame: () => {},
    onHitstop: () => {},
    onCameraShake: () => {},
    onChroma: () => {},
    onFlash: () => {},
    onFovPunch: () => {},
    onSlowMo: () => {},
    onStarIdleMana: (amount: number) => { idleMana.total += amount; },
    onConjunctionArrive: (arrival: { dest: THREE.Vector3; starPos: THREE.Vector3; starIndex: number; chainCount: number }) => {
      arrivals.push(arrival);
    },
  };

  const scene = new THREE.Scene();
  const vfx = new StarMagicVFX(scene, false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const system = new (StarMagicSystem as any)(
    fakeWorld, fakeProjectiles, fakeDestruction, fakeBoss, vfx, fakeAudio, hooks,
  );
  return { system, beams, starHits, notices, bossPos, fakeProjectiles, arrivals, idleMana };
}

const playerPos = new THREE.Vector3(0, 20, 0);
const forward = new THREE.Vector3(0, 0, -1);
const camera = new THREE.PerspectiveCamera(70, 1, 0.1, 2000);

function payload(over: Record<string, unknown> = {}) {
  return {
    origin: playerPos.clone(),
    direction: forward.clone(),
    aimPoint: new THREE.Vector3(0, 34, -52),
    mana: 100,
    infiniteMana: false,
    atrum: false,
    ...over,
  };
}

test('Deck D carries the full Star Magic family with matching behaviors', () => {
  assert.deepEqual([...DECK_ORDER], ['A', 'B', 'C', 'D']);
  const decks = createDefaultDecks();
  assert.equal(decks.D.slots.primary, 'starlight_barrage');
  assert.equal(decks.D.slots.heavy, 'quartile_hasta');
  assert.equal(decks.D.slots.signature, 'quartile_flagellum');
  assert.equal(decks.D.slots.utility, 'star_conjunction');

  const expected: Array<[string, string, string]> = [
    ['starlight_barrage', 'primary', 'star_primary'],
    ['quartile_hasta', 'heavy', 'star_hasta'],
    ['quintile_atrum_hasta', 'heavy', 'star_hasta_atrum'],
    ['quartile_flagellum', 'signature', 'star_flagellum'],
    ['quintile_atrum_flagellum', 'signature', 'star_flagellum_atrum'],
    ['star_conjunction', 'utility', 'star_conjunction'],
  ];
  for (const [id, slot, behavior] of expected) {
    const spell = SPELL_CATALOG[id as keyof typeof SPELL_CATALOG];
    assert.ok(spell, `${id} missing`);
    assert.equal(spell.slot, slot);
    assert.equal(getSpellBehavior(id as never), behavior);
    assert.ok(spell.guide.mechanics.length >= 3);
    const svg = renderSpellSigilSvg(spell.sigilVariant, '#ffd76a');
    assert.match(svg, /<svg/);
  }
  assert.equal(isDeckId('D'), true);
  assert.equal(SPELL_LIST.length, 26);
});

test('Scutum defences are integrity barriers with tuned star requirements', () => {
  const q = DEFENSE_CATALOG.quartile_scutum;
  const qa = DEFENSE_CATALOG.quintile_atrum_scutum;
  assert.equal(q.starCount, 4);
  assert.equal(q.atrum, false);
  assert.ok(q.integrity > 0);
  assert.equal(qa.starCount, 5);
  assert.equal(qa.atrum, true);
  assert.ok(qa.integrity > q.integrity);
});

test('Star geometry helpers: box hit, whip curve, conjunction, constellation', () => {
  const center = new THREE.Vector3(0, 20, 0);
  const right = new THREE.Vector3(1, 0, 0);
  const up = new THREE.Vector3(0, 1, 0);
  const fwd = new THREE.Vector3(0, 0, -1);
  const half = { x: 4.8, y: 3.9, z: 4.8 };

  const hit = segmentBoxHit(
    new THREE.Vector3(0, 20, -30), new THREE.Vector3(0, 20, 10),
    center, right, up, fwd, half,
  );
  assert.ok(hit);
  assert.ok(Math.abs(hit.point.z - (-4.8)) < 0.6, `front face z=${hit.point.z}`);

  const miss = segmentBoxHit(
    new THREE.Vector3(40, 60, -30), new THREE.Vector3(40, 60, 10),
    center, right, up, fwd, half,
  );
  assert.equal(miss, null);

  assert.equal(pointBoxDistance(center, center, right, up, fwd, half), 0);
  assert.ok(pointBoxDistance(new THREE.Vector3(20, 20, 0), center, right, up, fwd, half) > 10);

  const stars = [
    new THREE.Vector3(-6, 26, -4),
    new THREE.Vector3(6, 26, -4),
    new THREE.Vector3(0, 30, -6),
  ];
  const whip = buildWhipCurve(playerPos, stars, new THREE.Vector3(0, 34, -52));
  assert.ok(whip.length >= 10);
  assert.ok(whip[0].distanceTo(playerPos) < 0.5);

  const dest = conjunctionDestination(new THREE.Vector3(3, 30, -8));
  assert.ok(dest.y < 30, 'conjunction lands below the star');
  assert.ok(Math.abs(dest.x - 3) < 0.01 && Math.abs(dest.z + 8) < 0.01);

  const slots = constellationSlots(center, right, up, 9, 6, true);
  assert.equal(slots.length, 5);
  assert.equal(constellationSlots(center, right, up, 9, 6, false).length, 4);

  const anchor = starAnchorPoint(playerPos, new THREE.Vector3(0, 34, -52));
  assert.ok(anchor.y > playerPos.y, 'stars anchor above the caster toward the aim');

  assert.ok(hastaTotalDamage(true, true) > hastaTotalDamage(false, true));
  assert.ok(hastaTotalDamage(false, true) > hastaTotalDamage(false, false));
});

test('primary fires one cycling star beam, then respects its interval', () => {
  const { system, beams } = makeSystem();
  for (let i = 0; i < 40; i++) {
    system.update(0.05, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, false);
  }

  const first = system.tryPrimary(payload());
  assert.equal(first.accepted, true);
  assert.equal(beams.length, 1);
  assert.equal(beams[0].team, 'player');
  assert.ok(beams[0].origin.y > playerPos.y, 'beam originates at a living star overhead');

  const second = system.tryPrimary(payload());
  assert.equal(second.accepted, false, 'interval gate blocks an instant second shot');
});

test('hasta needs a full constellation, charges, and converges beams', () => {
  const { system, beams } = makeSystem();
  system.update(0.016, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, false);

  assert.equal(system.canStartHasta(false), true);
  system.updateHastaCharge(true, 1, false, new THREE.Vector3(0, 34, -52));
  const result = system.tryHasta({ ...payload(), ratio: 1 });
  assert.equal(result.accepted, true);
  assert.equal(beams.length, 4, 'four gold stars converge');
  assert.equal(system.canStartHasta(false), false, 'hasta cooldown engaged');

  // Atrum Hasta needs the black star alive and fires five beams.
  const fresh = makeSystem();
  fresh.system.update(0.016, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, true);
  assert.equal(fresh.system.canStartHasta(true), true);
  const atrum = fresh.system.tryHasta({ ...payload({ atrum: true }), ratio: 0.8 });
  assert.equal(atrum.accepted, true);
  assert.equal(fresh.beams.length, 5);
});

test('flagellum whip slashes the boss and engages its cooldown', () => {
  const { system, starHits, bossPos } = makeSystem();
  system.update(0.016, camera, playerPos, bossPos, forward, true, false);

  const cast = system.tryFlagellum(payload({ aimPoint: bossPos.clone() }));
  assert.equal(cast.accepted, true);
  const recast = system.tryFlagellum(payload({ aimPoint: bossPos.clone() }));
  assert.equal(recast.accepted, false);

  for (let i = 0; i < 40; i++) {
    system.update(0.05, camera, playerPos, bossPos, forward, true, false);
  }
  assert.ok(starHits.length >= 1, 'whip sweep connected with the boss');
  assert.ok(starHits[0].damage > 0);
});

test('conjunction sends a beacon star to the point, then teleports beneath it', () => {
  const { system, arrivals } = makeSystem();
  for (let i = 0; i < 40; i++) {
    system.update(0.05, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, false);
  }

  const result = system.tryConjunction(payload());
  assert.equal(result.accepted, true);
  assert.equal(result.pending, true, 'beacon star is still flying');
  assert.equal(arrivals.length, 0, 'no teleport before touchdown');
  const starPos = result.starPos!;
  const starIndex = result.starIndex!;

  for (let i = 0; i < 20; i++) {
    system.update(0.05, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, false);
  }
  assert.equal(arrivals.length, 1, 'teleport lands when the beacon touches down');
  const arrival = arrivals[0];
  assert.equal(arrival.chainCount, 1);
  assert.ok(arrival.dest.y < arrival.starPos.y, 'caster materializes below the star');
  assert.ok(Math.abs(arrival.dest.x - arrival.starPos.x) < 0.01);
  assert.ok(Math.abs(arrival.dest.z - arrival.starPos.z) < 0.01);

  // Chain back to the still-anchored beacon star at the same marked point.
  system.updateConjunctionChannel(true, 0.5, playerPos, starPos.clone());
  const chained = system.tryConjunction({ ...payload(), ratio: 0.5 });
  assert.equal(chained.accepted, true);
  assert.equal(chained.starIndex, starIndex);
  assert.equal(chained.chainCount, 2);
  assert.equal(
    chained.manaCost,
    Math.round(STAR_MAGIC.conjunction.manaCost * STAR_MAGIC.conjunction.chainCostFactor),
  );
  for (let i = 0; i < 20; i++) {
    system.update(0.05, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, false);
  }
  assert.equal(arrivals.length, 2, 'chained arrival lands at the anchored beacon');
  assert.equal(arrivals[1].starIndex, starIndex);

  // Once the chain window expires, the normal cooldown gates again.
  // (1.0s already elapsed since the chained cast; +0.5s crosses the 1.4s
  // chain window while the 2.4s cooldown is still running.)
  for (let i = 0; i < 10; i++) {
    system.update(0.05, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, false);
  }
  const late = system.tryConjunction(payload());
  assert.equal(late.accepted, false, 'cooldown gates after the chain window closes');
});

test('conjunction channel locks the targeted star; weak release fizzles', () => {
  const { system, arrivals } = makeSystem();
  for (let i = 0; i < 40; i++) {
    system.update(0.05, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, false);
  }
  assert.equal(system.conjunctionChargeTime(), STAR_MAGIC.conjunction.chargeTime);

  // Learn one star via a plain fallback cast; its beacon lands and anchors.
  const first = system.tryConjunction(payload());
  assert.equal(first.accepted, true);
  assert.equal(system.conjunctionChargeTime(), STAR_MAGIC.conjunction.chainChargeTime);
  for (let i = 0; i < 20; i++) {
    system.update(0.05, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, false);
  }
  assert.equal(arrivals.length, 1);
  const starIndex = first.starIndex;
  const starPos = first.starPos!;

  // Channel with the crosshair on the anchored beacon: it wins as target,
  // and the chained release teleports back beneath the same star.
  system.updateConjunctionChannel(true, 0.6, playerPos, starPos.clone());
  const locked = system.tryConjunction({ ...payload(), ratio: 0.6 });
  assert.equal(locked.accepted, true);
  assert.equal(locked.starIndex, starIndex, 'channel target wins over aim-nearest');
  assert.equal(locked.chainCount, 2);

  // Releasing a barely-started circle fizzles the ritual (fresh, no chain).
  const fresh = makeSystem();
  for (let i = 0; i < 5; i++) {
    fresh.system.update(0.05, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, false);
  }
  const weak = fresh.system.tryConjunction({ ...payload(), ratio: 0.05 });
  assert.equal(weak.accepted, false);
});

test('boss beam fire can destroy a living star, which then reforms', () => {
  const { system, fakeProjectiles } = makeSystem();
  for (let i = 0; i < 40; i++) {
    system.update(0.05, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, false);
  }
  assert.equal(system.getHud(true).azureAlive, 4);

  const conj = system.tryConjunction(payload());
  assert.equal(conj.accepted, true);
  const starPos = conj.starPos!;
  for (let i = 0; i < 12; i++) {
    system.update(0.05, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, false);
  }

  fakeProjectiles.beams.push({
    active: true,
    team: 'boss',
    origin: starPos.clone(),
    dir: new THREE.Vector3(0, 0, -1),
    length: 60,
    fullLength: 60,
    radius: 2,
    inClash: false,
  });
  for (let i = 0; i < 40 && system.getHud(true).azureAlive === 4; i++) {
    system.update(0.1, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, false);
  }
  assert.equal(system.getHud(true).azureAlive, 3, 'star shattered under boss fire');

  fakeProjectiles.beams.length = 0;
  for (let i = 0; i < 200 && system.getHud(true).azureAlive === 3; i++) {
    system.update(0.1, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, false);
  }
  assert.equal(system.getHud(true).azureAlive, 4, 'star reforms after its delay');
});

test('scutum forms a rectangular barrier that absorbs until integrity breaks', () => {
  const { system } = makeSystem();
  system.setScutumDefense('quartile_scutum');
  assert.equal(system.isScutumSelected(), true);
  system.syncScutum(playerPos, forward);
  system.update(0.3, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, false);
  assert.equal(system.isScutumActive(), true);

  const attackerPos = playerPos.clone().add(new THREE.Vector3(0, 0, -30));
  const hit = system.interceptRay(attackerPos, forward.clone().negate(), 60, 1);
  assert.ok(hit, 'frontal ray stopped by the barrier');
  assert.ok(hit.point.z < playerPos.z, 'barrier face sits in front of the caster');

  const behind = system.interceptRay(
    playerPos.clone().add(new THREE.Vector3(0, 0, 30)),
    forward.clone(), 60, 1,
  );
  assert.ok(behind, 'barrier is a full rectangle, not a frontal fan');

  const stillHolding = system.absorbBeamTick(hit.point, 10, false);
  assert.equal(stillHolding, true);
  const hud = system.getHud(true);
  assert.ok(hud.scutum.integrityRatio < 1, 'integrity drains under fire');

  system.absorbHit(hit.point, 100000);
  assert.equal(system.isScutumActive(), false, 'barrier shatters when integrity empties');
  assert.equal(system.getHud(true).scutum.broken, true);
});

test('smart stars pick formations from the duel state', () => {
  const { system, fakeProjectiles } = makeSystem();
  const aim = new THREE.Vector3(0, 34, -52);
  const p = playerPos.clone();
  const step = (n: number) => {
    for (let i = 0; i < n; i++) {
      system.update(0.05, camera, p, aim, forward, true, false);
    }
  };

  step(40);
  assert.equal(system.getHud(true).formation, 'constellation', 'calm duel keeps the wide constellation');

  // Sprint (34 m/s): stars stream into a comet trail behind the caster.
  for (let i = 0; i < 30; i++) {
    p.x += 34 * 0.05;
    system.update(0.05, camera, p, aim, forward, true, false);
  }
  assert.equal(system.getHud(true).formation, 'trail', 'fast movement trails the constellation');

  // Stop and settle: back to constellation.
  step(30);
  assert.equal(system.getHud(true).formation, 'constellation');

  // Charging Hasta: stars realign into a perpendicular firing battery.
  system.updateHastaCharge(true, 0.5, false, aim);
  step(2);
  assert.equal(system.getHud(true).formation, 'battery');
  system.updateHastaCharge(false, 0, false, aim);

  // A boss beam crossing the caster: scatter formation.
  fakeProjectiles.beams.push({
    active: true,
    team: 'boss',
    origin: p.clone().add(new THREE.Vector3(0, 0, -40)),
    dir: new THREE.Vector3(0, 0, 1),
    length: 80,
    radius: 1,
    inClash: false,
  });
  step(12);
  assert.equal(system.getHud(true).formation, 'scatter');
  fakeProjectiles.beams.length = 0;
});

test('smart stars sidestep a boss beam that would otherwise shatter them', () => {
  const { system, fakeProjectiles } = makeSystem();
  const aim = new THREE.Vector3(0, 34, -52);
  for (let i = 0; i < 40; i++) {
    system.update(0.05, camera, playerPos, aim, forward, true, false);
  }
  assert.equal(system.getHud(true).azureAlive, 4);

  // Predict star #1's constellation slot exactly as the brain deals it.
  const aimDir = aim.clone().sub(playerPos).normalize();
  const right = new THREE.Vector3().crossVectors(aimDir, new THREE.Vector3(0, 1, 0)).normalize();
  const up2 = new THREE.Vector3().crossVectors(right, aimDir).normalize();
  const anchor = starAnchorPoint(playerPos, aim);
  const slots = constellationSlots(
    anchor, right, up2,
    STAR_MAGIC.stars.slotRadiusX, STAR_MAGIC.stars.slotRadiusY, false,
  );
  const slot1 = slots[1];

  // Beam grazing straight through star #1's heart (1.2 m offset).
  fakeProjectiles.beams.push({
    active: true,
    team: 'boss',
    origin: slot1.clone().addScaledVector(aimDir, -35).addScaledVector(right, 1.2),
    dir: aimDir.clone(),
    length: 70,
    radius: 0.5,
    inClash: false,
  });
  for (let i = 0; i < 24; i++) {
    system.update(0.05, camera, playerPos, aim, forward, true, false);
  }
  assert.equal(system.getHud(true).azureAlive, 4, 'star dodged out of the beam path');
});

test('calm constellation syphons mana; sprinting stops the trickle', () => {
  const { system, idleMana } = makeSystem();
  const aim = new THREE.Vector3(0, 34, -52);
  for (let i = 0; i < 60; i++) {
    system.update(0.05, camera, playerPos, aim, forward, true, false);
  }
  assert.ok(idleMana.total >= 4, `expected syphon ticks, got ${idleMana.total}`);

  const before = idleMana.total;
  const p = playerPos.clone();
  for (let i = 0; i < 40; i++) {
    p.x += 30 * 0.05;
    system.update(0.05, camera, p, aim, forward, true, false);
  }
  assert.equal(idleMana.total, before, 'no syphon while sprinting');
});

test('primary fire leads a moving boss instead of aiming at its current position', () => {
  const { system, beams, bossPos } = makeSystem();
  bossPos.set(-30, 34, -52);
  for (let i = 0; i < 40; i++) {
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }
  // Boss sweeps sideways at 30 m/s, ending directly ahead at cast time.
  for (let i = 0; i < 20; i++) {
    bossPos.x += 30 * 0.05;
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }
  const bossAtCast = bossPos.clone();
  const result = system.tryPrimary(payload({ aimPoint: bossAtCast.clone() }));
  assert.equal(result.accepted, true);
  assert.equal(beams.length, 1);
  const origin = beams[0].origin;
  const noLeadDir = bossAtCast.clone().sub(origin).normalize();
  assert.ok(
    beams[0].direction.x > noLeadDir.x + 0.04,
    `beam should lead the boss motion (dir.x=${beams[0].direction.x}, noLead.x=${noLeadDir.x})`,
  );
});

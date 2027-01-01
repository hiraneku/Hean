import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { createServer } from 'vite';
import {
  STAR_MAGIC,
  buildWhipCurve,
  constellationOffsets,
  constellationShellDirs,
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
  const starPins: number[] = [];
  let pinLeft = 0;
  const fakeBoss = {
    pos: bossPos,
    radius: 3.2,
    hp: 2400,
    maxHp: 2400,
    isDefeated: () => false,
    takeStarHit(damage: number, _dir: THREE.Vector3, _stagger: number, point: THREE.Vector3) {
      starHits.push({ damage, point: point.clone() });
      return true;
    },
    pinByStars(duration: number) {
      starPins.push(duration);
      pinLeft = duration;
    },
    isStarPinned: () => pinLeft > 0,
    starPinTimeLeft: () => pinLeft,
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
  return { system, beams, starHits, notices, bossPos, fakeProjectiles, arrivals, idleMana, starPins, fakeBoss };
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
  const half = { x: 4.8, y: 3.9, z: 0.45 };

  const hit = segmentBoxHit(
    new THREE.Vector3(0, 20, -30), new THREE.Vector3(0, 20, 10),
    center, right, up, fwd, half,
  );
  assert.ok(hit);
  assert.ok(Math.abs(hit.point.z - (-0.45)) < 0.6, `flat panel front face z=${hit.point.z}`);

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

test('constellation offsets form an organic spiral, never a grid', () => {
  const offsets = constellationOffsets(9);
  assert.equal(offsets.length, 9);
  for (const [ox, oy] of offsets) {
    assert.ok(Math.hypot(ox, oy) <= 1.01, `offset inside the unit disc (${ox},${oy})`);
  }
  // No shared rows or columns, no repeated radii pattern of a rectangle:
  // every star owns a distinct x and a distinct y.
  const xs = offsets.map(o => o[0]);
  const ys = offsets.map(o => o[1]);
  assert.equal(new Set(xs.map(x => x.toFixed(3))).size, 9, 'no two stars share a column');
  assert.equal(new Set(ys.map(y => y.toFixed(3))).size, 9, 'no two stars share a row');
  // Radii grow smoothly outward (phyllotaxis), so the swirl has depth
  // variety instead of stars parked on a perimeter.
  const radii = offsets.map(([x, y]) => Math.hypot(x, y));
  for (let i = 1; i < radii.length; i++) assert.ok(radii[i] > radii[i - 1], 'radii ascend');
  assert.ok(radii[0] < 0.35 && radii[radii.length - 1] > 0.9);
  // Small hosts keep the same organic dealing.
  assert.equal(constellationOffsets(1).length, 1);
  assert.equal(constellationOffsets(3).length, 3);
});

test('constellation shell dirs spread over the whole sphere', () => {
  const dirs = constellationShellDirs(9);
  assert.equal(dirs.length, 9);
  for (const d of dirs) assert.ok(Math.abs(d.length() - 1) < 0.001, 'unit direction');
  const ys = dirs.map(d => d.y);
  assert.ok(Math.max(...ys) > 0.9, 'a star hangs overhead');
  assert.ok(Math.min(...ys) < -0.9, 'a star hangs below');
  assert.ok(dirs.some(d => d.z > 0.7) && dirs.some(d => d.z < -0.7), 'front and back covered');
  assert.ok(dirs.some(d => d.x > 0.7) && dirs.some(d => d.x < -0.7), 'both flanks covered');
  // No two homes coincide or neighbour-clump.
  for (let i = 0; i < dirs.length; i++) {
    for (let j = i + 1; j < dirs.length; j++) {
      assert.ok(dirs[i].dot(dirs[j]) < 0.85, `homes ${i}/${j} well separated`);
    }
  }
});

test('the living constellation surrounds the caster on all sides, never a front cluster', () => {
  const { system, bossPos } = makeSystem();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sysAny = system as any;
  const aim = bossPos.clone();
  for (let i = 0; i < 60; i++) {
    system.update(0.05, camera, playerPos, aim, forward, true, false);
  }
  const azure = (sysAny.stars as Array<{ pos: THREE.Vector3; alive: boolean; atrum: boolean }>)
    .filter(st => st.alive && !st.atrum);
  assert.equal(azure.length, STAR_MAGIC.stars.azureCount);
  const rel = azure.map(st => st.pos.clone().sub(playerPos));
  // Spread around the caster: ahead AND behind, above AND below, both flanks.
  assert.ok(rel.some(r => r.dot(forward) > 3), 'stars ahead of the caster');
  assert.ok(rel.some(r => r.dot(forward) < -3), 'stars BEHIND the caster (not all in front)');
  assert.ok(rel.some(r => r.y > 4), 'stars overhead');
  assert.ok(rel.some(r => r.y < -4), 'stars below');
  const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();
  assert.ok(rel.some(r => r.dot(right) > 4) && rel.some(r => r.dot(right) < -4), 'both flanks held');
  // None of them camp on the caster's nose: the shell keeps its distance.
  for (const r of rel) assert.ok(r.length() > 6, 'shell keeps clear of the caster');
  // Alive: the shell keeps moving — positions differ after a few seconds.
  const before = azure.map(st => st.pos.clone());
  for (let i = 0; i < 40; i++) {
    system.update(0.05, camera, playerPos, aim, forward, true, false);
  }
  const drift = azure.reduce((acc, st, i) => acc + st.pos.distanceTo(before[i]), 0);
  assert.ok(drift > 2, `constellation visibly alive/drifting (total drift ${drift.toFixed(1)})`);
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
  assert.equal(beams.length, STAR_MAGIC.hasta.maxShooters, 'six nearest azure stars converge');
  assert.equal(system.canStartHasta(false), false, 'hasta cooldown engaged');

  // Atrum Hasta needs the black star alive and fires five beams.
  const fresh = makeSystem();
  fresh.system.update(0.016, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, true);
  assert.equal(fresh.system.canStartHasta(true), true);
  const atrum = fresh.system.tryHasta({ ...payload({ atrum: true }), ratio: 0.8 });
  assert.equal(atrum.accepted, true);
  assert.equal(fresh.beams.length, STAR_MAGIC.hasta.maxShooters + 1, 'atrum star joins the barrage');
});

test('flagellum: full charge wraps one lash per star, snaps, pins, and cools down', () => {
  const { system, starHits, bossPos, starPins } = makeSystem();
  const cfg = STAR_MAGIC.flagellum;
  for (let i = 0; i < 40; i++) {
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }

  const cast = system.tryFlagellum(payload({ aimPoint: bossPos.clone(), ratio: 1 }));
  assert.equal(cast.accepted, true);
  assert.equal(cast.manaCost, (cfg.maxCoils - 1) * cfg.manaCostPerCoil);
  const recast = system.tryFlagellum(payload({ aimPoint: bossPos.clone(), ratio: 1 }));
  assert.equal(recast.accepted, false, 'cooldown gates the next cast');

  for (let i = 0; i < 80; i++) {
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }
  // 6 azure coils slice in during the constrict, then the snap finisher lands.
  assert.equal(starHits.length, cfg.maxCoils, `expected 6 coils + snap, got ${starHits.length}`);
  const total = starHits.reduce((acc, h) => acc + h.damage, 0);
  assert.equal(total, (cfg.maxCoils - 1) * cfg.damagePerCoil + cfg.snapBonusDamage);
  assert.equal(starPins.length, 1, 'full wrap pinned the boss');
  assert.equal(starPins[0], cfg.pinDuration);
});

test('flagellum: a tap cast is a single coil — no snap, no pin', () => {
  const { system, starHits, bossPos, starPins } = makeSystem();
  const cfg = STAR_MAGIC.flagellum;
  for (let i = 0; i < 40; i++) {
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }
  const cast = system.tryFlagellum(payload({ aimPoint: bossPos.clone(), ratio: 0 }));
  assert.equal(cast.accepted, true);
  assert.equal(cast.manaCost, cfg.manaCostPerCoil);
  for (let i = 0; i < 80; i++) {
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }
  assert.equal(starHits.length, 1);
  assert.equal(starHits[0].damage, cfg.damagePerCoil);
  assert.equal(starPins.length, 0);
});

test('flagellum: mana trims the coil count instead of fizzling the cast', () => {
  const { system, starHits, bossPos } = makeSystem();
  const cfg = STAR_MAGIC.flagellum;
  for (let i = 0; i < 40; i++) {
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }
  // Full charge wants 4 coils (64 MP); 20 MP only buys one.
  const cast = system.tryFlagellum(payload({ aimPoint: bossPos.clone(), ratio: 1, mana: 20 }));
  assert.equal(cast.accepted, true);
  assert.equal(cast.manaCost, cfg.manaCostPerCoil);
  for (let i = 0; i < 80; i++) {
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }
  assert.equal(starHits.length, 1, 'only the affordable coil landed');
});

test('flagellum: destroyed stars take their lashes with them', () => {
  const { system, starHits, bossPos, starPins } = makeSystem();
  const cfg = STAR_MAGIC.flagellum;
  for (let i = 0; i < 40; i++) {
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sysAny = system as any;
  const azureStars = sysAny.stars.filter((st: { atrum: boolean; alive: boolean }) => !st.atrum && st.alive);
  assert.equal(azureStars.length, STAR_MAGIC.stars.azureCount);
  for (let i = 0; i < azureStars.length - 2; i++) sysAny.destroyStar(azureStars[i]);

  const cast = system.tryFlagellum(payload({ aimPoint: bossPos.clone(), ratio: 1 }));
  assert.equal(cast.accepted, true);
  assert.equal(cast.manaCost, 2 * cfg.manaCostPerCoil, 'only living stars whip');
  for (let i = 0; i < 80; i++) {
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }
  assert.equal(starHits.length, 2, 'two surviving coils, no snap bonus below 3 coils');
  assert.equal(starPins.length, 0, 'two coils cannot pin');
});

test('flagellum: atrum cast whips all five stars, violet coil last and hardest', () => {
  const { system, starHits, bossPos, starPins } = makeSystem();
  const cfg = STAR_MAGIC.flagellum;
  for (let i = 0; i < 40; i++) {
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }
  const cast = system.tryFlagellum(payload({ aimPoint: bossPos.clone(), ratio: 1, atrum: true }));
  assert.equal(cast.accepted, true);
  assert.equal(cast.manaCost, (cfg.maxCoils - 1) * cfg.manaCostPerCoil + cfg.atrumManaCostPerCoil);
  for (let i = 0; i < 80; i++) {
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }
  assert.equal(starHits.length, cfg.maxCoils + 1, '6 azure coils + atrum coil + snap');
  const damages = starHits.map(h => h.damage);
  assert.deepEqual(
    damages.slice(0, cfg.maxCoils - 1),
    Array.from({ length: cfg.maxCoils - 1 }, () => cfg.damagePerCoil),
  );
  assert.equal(damages[cfg.maxCoils - 1], cfg.atrumDamagePerCoil, 'atrum coil lands last among coils');
  assert.equal(damages[cfg.maxCoils], cfg.atrumSnapBonusDamage, 'snap finisher closes the cast');
  assert.equal(starPins.length, 1);
});

test('flagellum: re-pressing during the wrap snaps the noose early', () => {
  const { system, starHits, bossPos, starPins } = makeSystem();
  const cfg = STAR_MAGIC.flagellum;
  for (let i = 0; i < 40; i++) {
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }
  assert.equal(system.snapFlagellumEarly(), false, 'nothing to snap before a cast');
  const cast = system.tryFlagellum(payload({ aimPoint: bossPos.clone(), ratio: 1 }));
  assert.equal(cast.accepted, true);
  // ~0.5s in: extension is done, the coils are winding (wrap phase).
  for (let i = 0; i < 10; i++) {
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }
  assert.equal(starHits.length, 0, 'coils have not bitten yet during the wrap');
  assert.equal(system.snapFlagellumEarly(), true, 'early snap accepted mid-wrap');
  for (let i = 0; i < 80; i++) {
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }
  assert.equal(starHits.length, cfg.maxCoils, 'all coils + snap still land, just sooner');
  const total = starHits.reduce((acc, h) => acc + h.damage, 0);
  assert.equal(total, (cfg.maxCoils - 1) * cfg.damagePerCoil + cfg.snapBonusDamage);
  assert.equal(starPins.length, 1, 'early snap still pins at full coils');
});

test('flagellum: hauling at speed while coils wind builds a tension payout', () => {
  const { system, starHits, bossPos, starPins } = makeSystem();
  const cfg = STAR_MAGIC.flagellum;
  const aim = bossPos.clone();
  for (let i = 0; i < 40; i++) {
    system.update(0.05, camera, playerPos, aim, forward, true, false);
  }
  const cast = system.tryFlagellum(payload({ aimPoint: aim.clone(), ratio: 1 }));
  assert.equal(cast.accepted, true);
  // Sprint sideways the whole cast: tension should pay out on the snap.
  const moving = playerPos.clone();
  for (let i = 0; i < 80; i++) {
    moving.x += 40 * 0.05;
    system.update(0.05, camera, moving, aim, forward, true, false);
  }
  const baseline = (cfg.maxCoils - 1) * cfg.damagePerCoil + cfg.snapBonusDamage;
  const total = starHits.reduce((acc, h) => acc + h.damage, 0);
  assert.ok(total > baseline, `tension payout exceeded the calm-cast total (${total} > ${baseline})`);
  assert.equal(starHits.length, cfg.maxCoils + 1, 'coils + snap + tension hit');
  assert.equal(starPins.length, 1);
  assert.ok(starPins[0] > cfg.pinDuration, 'tension buys extra pin time');
});

test('flagellum: a thrashing boss slips every second coil to half damage', () => {
  const { system, starHits, bossPos } = makeSystem();
  const cfg = STAR_MAGIC.flagellum;
  for (let i = 0; i < 20; i++) {
    system.update(0.05, camera, playerPos, bossPos, forward, true, false);
  }
  const cast = system.tryFlagellum(payload({ aimPoint: bossPos.clone(), ratio: 1 }));
  assert.equal(cast.accepted, true);
  // Boss strafes at 72 m/s for the whole cast.
  for (let i = 0; i < 80; i++) {
    bossPos.x += 72 * 0.05;
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }
  const damages = starHits.map(h => h.damage);
  assert.equal(damages.length, cfg.maxCoils, 'coils + snap still land');
  // Even-indexed coils bite full; odd coils slipped against the thrash.
  assert.equal(damages[0], cfg.damagePerCoil);
  assert.equal(damages[1], cfg.damagePerCoil * cfg.struggleFactor);
  assert.equal(damages[2], cfg.damagePerCoil);
  const total = damages.reduce((acc, d) => acc + d, 0);
  const calm = (cfg.maxCoils - 1) * cfg.damagePerCoil + cfg.snapBonusDamage;
  assert.ok(total < calm, 'thrashing boss takes a reduced total');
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
  // Anime-true arrival: NO light pillar/beam drops onto the caster.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pillars = ((system as any).vfx.pillars) as Array<{ active: boolean }>;
  assert.ok(pillars.every(pill => !pill.active), 'no beam pillar on conjunction arrival');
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
  assert.equal(system.getHud(true).azureAlive, STAR_MAGIC.stars.azureCount);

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
  for (let i = 0; i < 40 && system.getHud(true).azureAlive === STAR_MAGIC.stars.azureCount; i++) {
    system.update(0.1, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, false);
  }
  assert.equal(system.getHud(true).azureAlive, STAR_MAGIC.stars.azureCount - 1, 'star shattered under boss fire');

  fakeProjectiles.beams.length = 0;
  for (let i = 0; i < 200 && system.getHud(true).azureAlive === STAR_MAGIC.stars.azureCount - 1; i++) {
    system.update(0.1, camera, playerPos, new THREE.Vector3(0, 34, -52), forward, true, false);
  }
  assert.equal(system.getHud(true).azureAlive, STAR_MAGIC.stars.azureCount, 'star reforms after its delay');
});

test('scutum stays dormant until a strike is inbound, then stars weave the box at the intercept', () => {
  const { system, fakeProjectiles } = makeSystem();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sysAny = system as any;
  const aimBoss = new THREE.Vector3(0, 34, -52);
  system.setScutumDefense('quartile_scutum');
  assert.equal(system.isScutumSelected(), true);
  system.update(0.05, camera, playerPos, aimBoss, forward, true, false);
  assert.equal(system.isScutumActive(), false, 'no threat, no barrier');
  assert.equal(system.getHud(true).scutum.active, false);
  assert.equal(system.getHud(true).scutum.selected, true, 'equipped but dormant');

  // Inbound boss bolt aimed at the caster.
  fakeProjectiles.bolts.push({
    active: true,
    team: 'boss',
    pos: playerPos.clone().add(new THREE.Vector3(0, 2, -30)),
    vel: new THREE.Vector3(0, 0, 40),
    radius: 1,
    stagedReveal: false,
    dispersed: false,
  });
  for (let i = 0; i < 12; i++) {
    system.update(0.05, camera, playerPos, aimBoss, forward, true, false);
  }
  assert.equal(sysAny.scutumDeployed, true, 'stars rush to weave the barrier at the intercept');
  assert.equal(system.isScutumActive(), true, 'membrane phased in');
  assert.equal(sysAny.scutumCornerStars.length, 4, 'four corner stars hold the wall');

  const attackerPos = playerPos.clone().add(new THREE.Vector3(0, 2, -30));
  const hit = system.interceptRay(attackerPos, new THREE.Vector3(0, 0, 1), 60, 1);
  assert.ok(hit, 'frontal bolt stopped by the woven box');
  assert.ok(hit.point.z < playerPos.z, 'barrier face sits between caster and strike');

  const stillHolding = system.absorbBeamTick(hit.point, 10, false);
  assert.equal(stillHolding, true);
  assert.ok(system.getHud(true).scutum.integrityRatio < 1, 'integrity drains under fire');

  // A fallen corner is taken over by a reserve star instead of shattering the wall.
  const integrityBefore = sysAny.scutumIntegrity as number;
  const fallen = sysAny.scutumCornerStars[0];
  sysAny.destroyStar(fallen);
  assert.equal(sysAny.scutumCornerStars.length, 4, 'corner taken over');
  assert.ok(!sysAny.scutumCornerStars.includes(fallen), 'replacement holds the post');
  assert.ok(sysAny.scutumIntegrity < integrityBefore, 'replacement costs integrity');
  assert.equal(system.getHud(true).scutum.broken, false);

  // Shatter under overwhelming damage, then reform once the beat elapses.
  system.absorbHit(hit.point, 100000);
  assert.equal(system.getHud(true).scutum.broken, true);
  sysAny.scutumReformTimer = 0.01;
  system.update(0.05, camera, playerPos, aimBoss, forward, true, false);
  assert.equal(system.getHud(true).scutum.broken, false, 'barrier reforms with living stars');

  // Threat gone: the wall dissolves after the calm beat.
  fakeProjectiles.bolts.length = 0;
  for (let i = 0; i < 40; i++) {
    system.update(0.05, camera, playerPos, aimBoss, forward, true, false);
  }
  assert.equal(sysAny.scutumDeployed, false, 'barrier dissolves when the duel calms');
  assert.equal(system.isScutumActive(), false);
});

test('scutum selection is exclusive: exactly one barrier definition at a time', () => {
  const { system } = makeSystem();
  system.setScutumDefense('quartile_scutum');
  assert.equal(system.isScutumSelected(), true);
  assert.equal(system.getHud(true).scutum.atrum, false);
  system.setScutumDefense('quintile_atrum_scutum');
  assert.equal(system.isScutumSelected(), true);
  assert.equal(system.getHud(true).scutum.atrum, true, 'quintile replaced quartile outright');
  system.setScutumDefense(null);
  assert.equal(system.isScutumSelected(), false);
  assert.equal(system.isScutumDeployed(), false);
});

test('quintile scutum cannot form while the black star is shattered', () => {
  const { system, fakeProjectiles } = makeSystem();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sysAny = system as any;
  const aimBoss = new THREE.Vector3(0, 34, -52);
  system.setScutumDefense('quintile_atrum_scutum');
  const black = sysAny.stars[sysAny.stars.length - 1];
  sysAny.destroyStar(black);
  fakeProjectiles.bolts.push({
    active: true,
    team: 'boss',
    pos: playerPos.clone().add(new THREE.Vector3(0, 2, -30)),
    vel: new THREE.Vector3(0, 0, 40),
    radius: 1,
    stagedReveal: false,
    dispersed: false,
  });
  for (let i = 0; i < 10; i++) {
    system.update(0.05, camera, playerPos, aimBoss, forward, true, false);
  }
  assert.equal(sysAny.scutumDeployed, false, 'no crown star, no wall');
});

test('scutum is a flat panel held in front of the caster — never a box around them', () => {
  const { system, fakeProjectiles, bossPos } = makeSystem();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sysAny = system as any;
  const aim = bossPos.clone();
  const def = DEFENSE_CATALOG.quartile_scutum;
  assert.ok(def.halfExtents.z < 0.6, 'panel is thin, not a cube');
  system.setScutumDefense('quartile_scutum');
  for (let i = 0; i < 30; i++) {
    system.update(0.05, camera, playerPos, aim, forward, true, false);
  }
  fakeProjectiles.bolts.push({
    active: true, team: 'boss',
    pos: playerPos.clone().add(new THREE.Vector3(0, 2, -30)),
    vel: new THREE.Vector3(0, 0, 40),
    radius: 1, stagedReveal: false, dispersed: false,
  });
  for (let i = 0; i < 12; i++) {
    system.update(0.05, camera, playerPos, aim, forward, true, false);
  }
  assert.equal(sysAny.scutumDeployed, true);
  assert.equal(system.isScutumActive(), true);

  const center = sysAny.scutumCenter as THREE.Vector3;
  const right = sysAny.scutumRight as THREE.Vector3;
  const up = sysAny.scutumUp as THREE.Vector3;
  const back = sysAny.scutumBack as THREE.Vector3;
  // The panel hangs in FRONT of the caster, toward the boss (-z here) ...
  assert.ok(center.z < playerPos.z - 3, `panel in front of caster (z=${center.z.toFixed(1)})`);
  const frontDist = center.distanceTo(playerPos);
  assert.ok(frontDist > 3.5 && frontDist < 6, `standoff distance sane (${frontDist.toFixed(1)})`);
  // ... and the caster is NOT inside it: they stand well behind the plane.
  const bodyGap = pointBoxDistance(playerPos, center, right, up, back, def.halfExtents);
  assert.ok(bodyGap > 2.5, `caster behind the panel, not enclosed (gap=${bodyGap.toFixed(1)})`);

  // Four corner stars hold the panel ends, all in ONE plane (flat).
  const targets = [...sysAny.cornerTargets.values()] as THREE.Vector3[];
  assert.equal(targets.length, 4, 'four corner stars');
  const planeOffsets = targets.map(t => t.clone().sub(center).dot(back));
  for (const o of planeOffsets) {
    assert.ok(Math.abs(o - planeOffsets[0]) < 0.05, 'corners are coplanar (flat panel)');
  }
  const rights = targets.map(t => t.clone().sub(center).dot(right));
  const ups = targets.map(t => t.clone().sub(center).dot(up));
  assert.ok(Math.abs((Math.max(...rights) - Math.min(...rights)) - 2 * def.halfExtents.x) < 0.3, 'panel spans corner to corner in width');
  assert.ok(Math.abs((Math.max(...ups) - Math.min(...ups)) - 2 * def.halfExtents.y) < 0.3, 'panel spans corner to corner in height');

  // Frontal strike dies on the sheet; a side strike slips past the flat panel.
  const frontal = system.interceptRay(
    playerPos.clone().add(new THREE.Vector3(0, 2, -30)), new THREE.Vector3(0, 0, 1), 60, 1,
  );
  assert.ok(frontal && frontal.point.z < center.z, 'frontal bolt stopped on the panel face');
  const side = system.interceptRay(
    playerPos.clone().add(new THREE.Vector3(30, 0, 0)), new THREE.Vector3(-1, 0, 0), 80, 1,
  );
  assert.equal(side, null, 'flat frontal panel does not block a side lane');

  // Re-syncing to the caster keeps the panel in front, never on top of them.
  system.syncScutum(playerPos, forward);
  assert.ok(sysAny.scutumCenter.z < playerPos.z - 3, 'sync keeps the panel ahead of the caster');
});

test('scutum panel slides onto an offset strike lane while still covering the caster', () => {
  const { system, fakeProjectiles, bossPos } = makeSystem();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sysAny = system as any;
  const aim = bossPos.clone();
  system.setScutumDefense('quartile_scutum');
  for (let i = 0; i < 30; i++) {
    system.update(0.05, camera, playerPos, aim, forward, true, false);
  }
  // Bolt aimed 6 m to the caster's left: predicted hit (miss 6 <= 10), but
  // the strike lane is offset — the panel should slide toward that lane.
  fakeProjectiles.bolts.push({
    active: true, team: 'boss',
    pos: playerPos.clone().add(new THREE.Vector3(-6, 1, -34)),
    vel: new THREE.Vector3(0, 0, 60),
    radius: 1, stagedReveal: false, dispersed: false,
  });
  for (let i = 0; i < 14; i++) {
    system.update(0.05, camera, playerPos, aim, forward, true, false);
  }
  assert.equal(sysAny.scutumDeployed, true);
  const center = sysAny.scutumCenter as THREE.Vector3;
  const right = sysAny.scutumRight as THREE.Vector3;
  const up = sysAny.scutumUp as THREE.Vector3;
  const back = sysAny.scutumBack as THREE.Vector3;
  const h = DEFENSE_CATALOG.quartile_scutum.halfExtents;
  // Panel center shifted toward the offset lane (left = -x in this frame)...
  assert.ok(center.x < playerPos.x - 1.2, `panel slid toward the lane (x=${center.x.toFixed(1)})`);
  assert.ok(center.z < playerPos.z - 3, 'panel still hangs in front');
  // ... yet the caster's body stays inside the panel span (smart clamp).
  const rel = playerPos.clone().sub(center);
  assert.ok(Math.abs(rel.dot(right)) <= h.x - 1.2, 'caster still covered laterally');
  assert.ok(Math.abs(rel.dot(up)) <= h.y - 1.0, 'caster still covered vertically');
  void back;
});

test('scutum deploys for a bolt aimed at a sprinting caster (relative-motion prediction)', () => {
  const { system, fakeProjectiles, bossPos } = makeSystem();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sysAny = system as any;
  system.setScutumDefense('quartile_scutum');
  const aim = bossPos.clone();
  // Settle the constellation.
  for (let i = 0; i < 30; i++) {
    system.update(0.05, camera, playerPos, aim, forward, true, false);
  }
  assert.equal(sysAny.scutumDeployed, false);
  // Caster sprints sideways at 40 m/s from the origin; the bolt is a true
  // intercept course (it meets the caster near (30,20,0) after ~0.74s), so
  // it passes ~27 m from where the caster stands at launch — only a
  // relative-motion prediction can see this strike coming.
  const bolt = {
    active: true, team: 'boss',
    pos: new THREE.Vector3(0, 20, -60),
    vel: new THREE.Vector3(30, 0, 60).normalize().multiplyScalar(90),
    radius: 1, stagedReveal: false, dispersed: false,
  };
  fakeProjectiles.bolts.push(bolt);
  const moving = playerPos.clone();
  let deployed = false;
  for (let i = 0; i < 40 && !deployed; i++) {
    moving.x += 40 * 0.05;
    bolt.pos.addScaledVector(bolt.vel, 0.05);
    system.update(0.05, camera, moving, aim, forward, true, false);
    deployed = sysAny.scutumDeployed;
  }
  assert.ok(deployed, 'barrier wove for the sprinting caster');
  assert.ok(bolt.pos.distanceTo(moving) > 20, 'wall wove while the bolt was still far inbound');
});

test('scutum deploys in proximity for a closing near-miss bolt', () => {
  const { system, fakeProjectiles, bossPos } = makeSystem();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sysAny = system as any;
  const aim = bossPos.clone();
  system.setScutumDefense('quartile_scutum');
  for (let i = 0; i < 30; i++) {
    system.update(0.05, camera, playerPos, aim, forward, true, false);
  }
  // Bolt streams past 14 m to the side — no direct hit, but it is closing
  // and already inside proximity range, so the stars still weave the wall.
  fakeProjectiles.bolts.push({
    active: true, team: 'boss',
    pos: playerPos.clone().add(new THREE.Vector3(14, 3, -26)),
    vel: new THREE.Vector3(0, 0, 90),
    radius: 1, stagedReveal: false, dispersed: false,
  });
  for (let i = 0; i < 10; i++) {
    system.update(0.05, camera, playerPos, aim, forward, true, false);
  }
  assert.equal(sysAny.scutumDeployed, true, 'proximity net caught the near-miss bolt');
});

test('scutum pre-deploys while the boss telegraphs a heavy strike', () => {
  const { system, fakeBoss, bossPos } = makeSystem();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sysAny = system as any;
  const aim = bossPos.clone();
  system.setScutumDefense('quartile_scutum');
  for (let i = 0; i < 30; i++) {
    system.update(0.05, camera, playerPos, aim, forward, true, false);
  }
  assert.equal(sysAny.scutumDeployed, false, 'dormant while the duel is calm');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (fakeBoss as any).isTelegraphingBigAttack = true;
  for (let i = 0; i < 12; i++) {
    system.update(0.05, camera, playerPos, aim, forward, true, false);
  }
  assert.equal(sysAny.scutumDeployed, true, 'stars weave the box during the telegraph');
  assert.equal(system.isScutumActive(), true, 'membrane ready before the strike launches');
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
  assert.equal(system.getHud(true).azureAlive, STAR_MAGIC.stars.azureCount);

  // Aim at star #1's ACTUAL living shell position (the host orbits the
  // caster now, so the beam goes through where the star truly hangs).
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sysAny = system as any;
  const aimDir = aim.clone().sub(playerPos).normalize();
  const right = new THREE.Vector3().crossVectors(aimDir, new THREE.Vector3(0, 1, 0)).normalize();
  const slot1 = (sysAny.stars[1].pos as THREE.Vector3).clone();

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
  assert.equal(system.getHud(true).azureAlive, STAR_MAGIC.stars.azureCount, 'star dodged out of the beam path');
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

test('smart stars never slot inside the boss body, even at knife range', () => {
  const { system, bossPos } = makeSystem();
  // Hover close beside the boss — constellation slots would land inside it.
  const near = bossPos.clone().add(new THREE.Vector3(14, -4, 16));
  for (let i = 0; i < 50; i++) {
    system.update(0.05, camera, near, bossPos.clone(), forward, true, false);
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const stars = (system as any).stars;
  for (const star of stars) {
    if (!star.alive || star.atrum) continue;
    const d = star.pos.distanceTo(bossPos);
    assert.ok(d > bossPos.distanceTo(bossPos) + 3.2 + 2, `star kept clear of the body (d=${d.toFixed(1)})`);
  }
});

test('smart stars turn executioner: low-hp boss pulls the duel formation at range', () => {
  const { system, bossPos, fakeBoss } = makeSystem();
  fakeBoss.hp = 400; // < 20% of 2400
  for (let i = 0; i < 30; i++) {
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }
  assert.equal(system.getHud(true).formation, 'duel', 'dying boss gets the aggressive close formation');
});

test('a fallen star enrages the constellation: vengeance speeds up primary fire', () => {
  const { system, bossPos } = makeSystem();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sysAny = system as any;
  for (let i = 0; i < 40; i++) {
    system.update(0.05, camera, playerPos, bossPos.clone(), forward, true, false);
  }
  const before = system.tryPrimary(payload({ aimPoint: bossPos.clone() }));
  assert.equal(before.accepted, true);
  const cdBefore = sysAny.primaryCd as number;
  assert.ok(cdBefore > 0);

  const victim = sysAny.stars.find((st: { atrum: boolean; alive: boolean }) => !st.atrum && st.alive);
  sysAny.destroyStar(victim);
  assert.ok(sysAny.vengeanceTimer > 0, 'vengeance window opened');

  sysAny.primaryCd = 0;
  const after = system.tryPrimary(payload({ aimPoint: bossPos.clone() }));
  assert.equal(after.accepted, true);
  const cdAfter = sysAny.primaryCd as number;
  assert.ok(cdAfter < cdBefore, `vengeance interval should shrink (${cdAfter} !< ${cdBefore})`);
});

test('hasta battery aims at the predicted boss position, not the current one', () => {
  const { system, bossPos } = makeSystem();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sysAny = system as any;
  const aim = bossPos.clone();
  for (let i = 0; i < 45; i++) {
    // Hold a strong sideways boss velocity in the brain while it stands still,
    // so the battery center must shift toward the intercept point.
    sysAny.bossVel.set(40, 0, 0);
    system.updateHastaCharge(true, 0.6, false, aim);
    system.update(0.05, camera, playerPos, aim, forward, true, false);
  }
  assert.equal(system.getHud(true).formation, 'battery');

  // Reference centers: naive aim-line battery vs predicted-intercept battery.
  const aimDir = aim.clone().sub(playerPos).normalize();
  const right = new THREE.Vector3().crossVectors(aimDir, new THREE.Vector3(0, 1, 0)).normalize();
  const up2 = new THREE.Vector3().crossVectors(right, aimDir).normalize();
  const naiveCenter = playerPos.clone().addScaledVector(aimDir, 11).addScaledVector(up2, 5.5);
  const distB = playerPos.distanceTo(bossPos);
  const predictedBoss = bossPos.clone().addScaledVector(
    new THREE.Vector3(40 * 0.65, 0, 0),
    THREE.MathUtils.clamp(distB / 260, 0, 0.85),
  );
  const predDir = predictedBoss.sub(playerPos).normalize();
  const predCenter = playerPos.clone().addScaledVector(predDir, 11).addScaledVector(up2, 5.5);

  const azureStars = sysAny.stars.filter((st: { atrum: boolean; alive: boolean }) => !st.atrum && st.alive);
  const mean = azureStars.reduce(
    (acc: THREE.Vector3, st: { pos: THREE.Vector3 }) => acc.add(st.pos),
    new THREE.Vector3(),
  ).divideScalar(azureStars.length);
  assert.ok(
    mean.distanceTo(predCenter) < mean.distanceTo(naiveCenter),
    `battery should hug the intercept (toPred=${mean.distanceTo(predCenter).toFixed(2)}, toNaive=${mean.distanceTo(naiveCenter).toFixed(2)})`,
  );
});

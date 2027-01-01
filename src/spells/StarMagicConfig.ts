import * as THREE from 'three';

/**
 * Yuno's Star Magic (Hoshi Mahō) — tuned around HEAN's 100 HP / 100 MP duel
 * and the Archmage's 2400 HP pool.
 *
 * Canon guardrails (Black Clover):
 *  - Living stars are persistent anchors. The Boss can destroy them, and a
 *    destroyed star cannot instantly regenerate (long reform delay).
 *  - Quartile spells converge FOUR stars; the Quintile Atrum variants add a
 *    fifth, black Anti-Magic star (borrowed from Asta in canon).
 *  - Conjunction teleports the caster beneath any living star.
 *  - Quartile Scutum is a rectangular light barrier; Quintile Atrum Scutum
 *    absorbs attacks into the black star.
 */
export const STAR_COLORS = {
  azureCore: 0xeaf7ff,
  azureGlow: 0x6ecbff,
  azureDeep: 0x2e7bff,
  atrumCore: 0x2a1b52,
  atrumGlow: 0x8b6cff,
  atrumDeep: 0x4b2ea6,
  scutumFill: 0x5db9ff,
  scutumAtrumFill: 0x9a7bff,
} as const;

export const STAR_MAGIC = {
  primary: {
    /** One cycling star fires per tick — other stars take turns like in the anime barrage. */
    manaCost: 4,
    fireInterval: 0.3,
    damagePerSecond: 118,
    duration: 0.5,
    radius: 1.7,
    knockbackForce: 95,
  },
  hasta: {
    manaCost: 24,
    chargedManaCost: 34,
    cooldown: 5.2,
    chargedCooldown: 7.0,
    atrumCooldown: 7.5,
    atrumChargedCooldown: 9.5,
    chargeTime: 0.78,
    /** A release below this ratio still fires, scaled down — never a dead input. */
    minRatio: 0.42,
    damagePerSecond: 82,
    atrumDamagePerSecond: 94,
    duration: 0.82,
    atrumDuration: 0.9,
    radius: 2.6,
    atrumRadius: 3.0,
    knockbackForce: 150,
    /** Nearest azure stars that actually fire a converged beam; the rest hold reserve. */
    maxShooters: 6,
  },
  flagellum: {
    /** Star Magic · Flagellum rework: one lash per living star, bought by charge. */
    manaCostPerCoil: 13,
    /** The atrum star's coil always whips last and costs this much. */
    atrumManaCostPerCoil: 18,
    cooldown: 6.5,
    atrumCooldown: 8.5,
    /** Hold time to reach full charge (all living stars whip). */
    chargeTime: 0.85,
    maxCoils: 7,
    damagePerCoil: 32,
    atrumDamagePerCoil: 38,
    staggerPerCoil: 9,
    atrumStaggerPerCoil: 12,
    /** Finisher damage when the snap lands with at least this many coils. */
    snapBonusDamage: 42,
    atrumSnapBonusDamage: 58,
    snapMinCoils: 3,
    /** Coils dealt needed to pin the boss (no attacks at all while pinned). */
    pinCoils: 4,
    pinDuration: 1.6,
    extendDuration: 0.42,
    /** Wrap phase lasts 0.30s + this per coil. */
    wrapExtraPerCoil: 0.09,
    constrictDuration: 0.5,
    retractDuration: 0.45,
    /** Helix clearance beyond the boss radius while wrapping. */
    wrapPad: 1.15,
    /** Helix clearance once fully constricted. */
    constrictPad: 0.22,
    worldScrapeDamage: 70,
    /** Moving faster than this while the coils wrap builds tension for the snap. */
    tensionSpeed: 26,
    /** Extra snap damage per coil dealt when the caster keeps pulling with tension. */
    tensionDamagePerCoil: 6,
    /** Seconds of tension needed for the bonus, and the extra pin time it buys. */
    tensionMinTime: 0.2,
    tensionPinBonus: 0.5,
    /** A boss moving faster than this thrashes free — odd coils slip for reduced damage. */
    struggleSpeed: 55,
    struggleFactor: 0.5,
  },
  conjunction: {
    manaCost: 14,
    cooldown: 2.4,
    /** Hold-to-draw time for the two-finger circle ritual (canon gesture). */
    chargeTime: 0.45,
    /** Chained casts (inside the chain window) draw almost instantly. */
    chainChargeTime: 0.22,
    /** Window after arrival where the next Conjunction chains (bypasses cooldown). */
    chainWindow: 1.4,
    chainCostFactor: 0.6,
    /** Releasing below this charge (outside a chain) fizzles the ritual. */
    minRatio: 0.12,
    /** Beacon flight speed (world units/s) toward the designated point. */
    flightSpeed: 150,
    /** How long a landed beacon star stays anchored as a two-way portal. */
    anchorDwell: 2.5,
    /** Speed at which a spent beacon star returns to the constellation. */
    returnSpeed: 55,
    /** Designated points closer than this to the caster are pushed outward. */
    minDestDistance: 7,
    /** Player centre sits this far below the chosen star (star over the head). */
    belowOffset: 4.4,
    parryRadius: 12,
  },
  stars: {
    /** Yuno's constellation is a host, not a handful: nine azure stars + the black star. */
    azureCount: 9,
    totalCount: 10,
    collisionRadius: 2.7,
    /** Canon weakness: a shattered star needs a long beat to reform. */
    regenDelay: 6.0,
    atrumRegenDelay: 8.5,
    anchorBlend: 0.45,
    anchorMaxDistance: 72,
    slotRadiusX: 13,
    slotRadiusY: 8.5,
    /** Constellation shell radius: the host orbits the caster on all sides. */
    shellRadius: 13.5,
    growInTime: 0.55,
  },
  scutum: {
    quartile: {
      integrity: 240,
      absorbFactor: 0.62,
      halfExtents: { x: 4.8, y: 3.9, z: 0.45 },
      regenRate: 30,
      regenDelay: 3.5,
      reformRatio: 0.38,
      reformDelay: 4.0,
    },
    quintile: {
      integrity: 360,
      absorbFactor: 0.45,
      halfExtents: { x: 5.3, y: 4.2, z: 0.5 },
      regenRate: 38,
      regenDelay: 3.0,
      reformRatio: 0.38,
      reformDelay: 4.5,
    },
    /** Reactive deployment: the barrier exists only while a strike is inbound. */
    reactive: {
      /** Boss beams closer than this to the caster trigger deployment. */
      beamRange: 30,
      /** Bolts predicted to reach the caster within this window trigger deployment. */
      boltLeadTime: 1.6,
      /** A bolt counts as inbound when its closest approach misses by less than this. */
      boltMissRadius: 10,
      /** Any closing boss bolt already this close to the caster also triggers deployment,
       *  even on a near miss — homing orbs only straighten out late, so proximity is the net. */
      proximityRange: 46,
      /** Widest predicted miss that still counts at proximity range. */
      proximityMissRadius: 18,
      /** How far in front of the caster (tow toward the attacker) the flat
       *  panel hangs — a shield held between caster and strike, never a
       *  box wrapped around the caster. */
      panelStandoff: 4.4,
      /** Seconds without a threat before the stars let the barrier dissolve. */
      undeployDelay: 1.3,
      /** Seconds for corner stars to fly into place and the membrane to phase in. */
      deployTime: 0.22,
      /** Integrity kept when a replacement star takes over a fallen corner. */
      cornerReplaceFactor: 0.75,
      /** Azure corner stars the barrier needs to form at all. */
      minStars: 4,
    },
  },
} as const;

export type StarVariant = 'quartile' | 'atrum';

export interface StarCastPayload {
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  aimPoint: THREE.Vector3;
  mana: number;
  infiniteMana: boolean;
  atrum: boolean;
  /** Conjunction channel progress 0..1 (defaults to a full draw). */
  ratio?: number;
}

export interface StarChargePayload extends StarCastPayload {
  /** 0..1 hold progress from the Heavy slot. */
  ratio: number;
}

export interface StarCastResult {
  accepted: boolean;
  manaCost: number;
  reason?: 'cooldown' | 'mana' | 'not-ready' | 'busy';
}

export interface StarConjunctionResult extends StarCastResult {
  dest?: THREE.Vector3;
  starPos?: THREE.Vector3;
  starIndex?: number;
  /** 1 for a lone cast; 2+ when chained inside the chain window. */
  chainCount?: number;
  /** True while the beacon star is still flying to the destination. */
  pending?: boolean;
}

export type StarFormationMode = 'constellation' | 'trail' | 'duel' | 'scatter' | 'battery';

export interface StarMagicHud {
  visible: boolean;
  /** Current smart-formation mode (telemetry for tests/debug). */
  formation: StarFormationMode;
  azureAlive: number;
  azureTotal: number;
  atrumAlive: boolean;
  atrumActive: boolean;
  primaryReady: boolean;
  hastaCooldownRatio: number;
  hastaChargeRatio: number;
  hastaCharged: boolean;
  flagellumCooldownRatio: number;
  flagellumChargeRatio: number;
  flagellumCharging: boolean;
  conjunctionCooldownRatio: number;
  scutum: {
    selected: boolean;
    atrum: boolean;
    active: boolean;
    broken: boolean;
    integrityRatio: number;
    reformIn: number;
  };
}

/** Total Hasta output when every beam connects for its full duration (balance guardrail). */
export function hastaTotalDamage(atrum: boolean, fullCharge: boolean): number {
  const shooters = Math.min(STAR_MAGIC.stars.azureCount, STAR_MAGIC.hasta.maxShooters);
  const mult = THREE.MathUtils.clamp(4 / Math.max(1, shooters), 0.5, 1);
  const totalDps = shooters * STAR_MAGIC.hasta.damagePerSecond * mult
    + (atrum ? STAR_MAGIC.hasta.atrumDamagePerSecond * mult : 0);
  const duration = atrum ? STAR_MAGIC.hasta.atrumDuration : STAR_MAGIC.hasta.duration;
  const ratio = fullCharge ? 1 : STAR_MAGIC.hasta.minRatio;
  return Math.round(totalDps * duration * (0.55 + 0.45 * ratio));
}

/** Conjunction destination: directly beneath the chosen star, clamped above the floor. */
export function conjunctionDestination(starPos: THREE.Vector3): THREE.Vector3 {
  return new THREE.Vector3(
    starPos.x,
    Math.max(1.7, starPos.y - STAR_MAGIC.conjunction.belowOffset),
    starPos.z,
  );
}

/** Midpoint anchor between caster and aim, clamped so the constellation stays readable. */
export function starAnchorPoint(playerPos: THREE.Vector3, aimPoint: THREE.Vector3): THREE.Vector3 {
  const toAim = aimPoint.clone().sub(playerPos);
  const dist = toAim.length();
  const travel = Math.min(
    dist * STAR_MAGIC.stars.anchorBlend,
    STAR_MAGIC.stars.anchorMaxDistance,
  );
  const dir = dist > 0.01 ? toAim.divideScalar(dist) : new THREE.Vector3(0, 0, -1);
  return playerPos.clone().addScaledVector(dir, travel).add(new THREE.Vector3(0, 2.5, 0));
}

export interface BoxHalfExtents {
  x: number;
  y: number;
  z: number;
}

export interface BoxSegmentHit {
  /** World-space distance along the segment from its start. */
  distance: number;
  point: THREE.Vector3;
  normal: THREE.Vector3;
}

const boxNormal = (
  local: THREE.Vector3,
  right: THREE.Vector3,
  up: THREE.Vector3,
  forward: THREE.Vector3,
): THREE.Vector3 => {
  const ax = Math.abs(local.x);
  const ay = Math.abs(local.y);
  const az = Math.abs(local.z);
  if (ax >= ay && ax >= az) return right.clone().multiplyScalar(Math.sign(local.x) || 1);
  if (ay >= az) return up.clone().multiplyScalar(Math.sign(local.y) || 1);
  return forward.clone().multiplyScalar(Math.sign(local.z) || 1);
};

/**
 * Swept segment vs oriented box (slab method in the barrier's local frame).
 * Returns the entry contact, or the start point when the segment begins inside.
 */
export function segmentBoxHit(
  start: THREE.Vector3,
  end: THREE.Vector3,
  center: THREE.Vector3,
  right: THREE.Vector3,
  up: THREE.Vector3,
  forward: THREE.Vector3,
  half: BoxHalfExtents,
): BoxSegmentHit | null {
  const toLocal = (p: THREE.Vector3): THREE.Vector3 => {
    const rel = p.clone().sub(center);
    return new THREE.Vector3(rel.dot(right), rel.dot(up), rel.dot(forward));
  };
  const a = toLocal(start);
  const b = toLocal(end);
  const d = b.clone().sub(a);
  const segmentLength = start.distanceTo(end);

  const inside = (p: THREE.Vector3): boolean =>
    Math.abs(p.x) <= half.x && Math.abs(p.y) <= half.y && Math.abs(p.z) <= half.z;
  if (inside(a)) {
    return {
      distance: 0,
      point: start.clone(),
      normal: boxNormal(a, right, up, forward),
    };
  }

  let tEnter = 0;
  let tExit = 1;
  const axes = [
    [a.x, d.x, half.x],
    [a.y, d.y, half.y],
    [a.z, d.z, half.z],
  ] as const;
  for (const [origin, dir, extent] of axes) {
    if (Math.abs(dir) < 1e-10) {
      if (Math.abs(origin) > extent) return null;
      continue;
    }
    let t1 = (-extent - origin) / dir;
    let t2 = (extent - origin) / dir;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tEnter = Math.max(tEnter, t1);
    tExit = Math.min(tExit, t2);
    if (tEnter > tExit) return null;
  }
  if (tExit < 0 || tEnter > 1) return null;
  const t = THREE.MathUtils.clamp(tEnter, 0, 1);
  const localPoint = a.clone().addScaledVector(d, t);
  return {
    distance: segmentLength * t,
    point: start.clone().lerp(end, t),
    normal: boxNormal(localPoint, right, up, forward),
  };
}

/** Distance from a point to the oriented box surface volume (0 when inside). */
export function pointBoxDistance(
  point: THREE.Vector3,
  center: THREE.Vector3,
  right: THREE.Vector3,
  up: THREE.Vector3,
  forward: THREE.Vector3,
  half: BoxHalfExtents,
): number {
  const rel = point.clone().sub(center);
  const lx = Math.abs(rel.dot(right)) - half.x;
  const ly = Math.abs(rel.dot(up)) - half.y;
  const lz = Math.abs(rel.dot(forward)) - half.z;
  const dx = Math.max(lx, 0);
  const dy = Math.max(ly, 0);
  const dz = Math.max(lz, 0);
  if (dx === 0 && dy === 0 && dz === 0) return 0;
  return Math.hypot(dx, dy, dz);
}

/**
 * Flagellum path: a starlight line leaving the caster's hand, threading every
 * living star, and slashing through the aim point. Returns a smooth polyline.
 */
export function buildWhipCurve(
  origin: THREE.Vector3,
  starPositions: readonly THREE.Vector3[],
  aimPoint: THREE.Vector3,
  samples = 26,
): THREE.Vector3[] {
  const last = starPositions[starPositions.length - 1] ?? aimPoint;
  const beyond = aimPoint.clone().add(
    aimPoint.clone().sub(last).normalize().multiplyScalar(16),
  );
  const control: THREE.Vector3[] = [origin.clone(), ...starPositions.map(p => p.clone()), beyond];
  const curve = new THREE.CatmullRomCurve3(control, false, 'catmullrom', 0.35);
  return curve.getPoints(samples);
}

/**
 * One Flagellum lash path: from its star, an approach arc into a full helical
 * coil around the boss. `pad` is the coil's clearance beyond the boss radius
 * (tightened while constricting); `windExtra` radians of extra wind-up screw
 * the coil tighter during wrap/constrict. Pure function of the live anchors,
 * so the coil tracks a moving boss every frame.
 */
export function buildLashPath(
  starPos: THREE.Vector3,
  bossCenter: THREE.Vector3,
  bossRadius: number,
  coilIndex: number,
  totalCoils: number,
  pad: number,
  windExtra: number,
  samples = 42,
): THREE.Vector3[] {
  const toStar = starPos.clone().sub(bossCenter);
  if (toStar.lengthSq() < 0.01) toStar.set(1, 0, 0);
  toStar.normalize();
  // Coil axis: mostly vertical, tilted toward the whipping star. Adjacent
  // coils mirror their tilt so the wraps braid over/under each other instead
  // of stacking as identical rings.
  const mirror = coilIndex % 2 === 0 ? 1 : -0.62;
  const axis = new THREE.Vector3(toStar.x * 0.45 * mirror, 1, toStar.z * 0.45 * mirror).normalize();
  const u = new THREE.Vector3().crossVectors(axis, toStar);
  if (u.lengthSq() < 1e-6) u.set(1, 0, 0); else u.normalize();
  const v = new THREE.Vector3().crossVectors(axis, u).normalize();
  const theta0 = Math.atan2(toStar.dot(v), toStar.dot(u));
  const spacing = Math.max(2.4, bossRadius * 0.62);
  // Deterministic per-coil jitter (hash of the index): no two coils sit at
  // exactly the same height or radius, so the braid stays organic.
  const jitter = Math.sin(coilIndex * 12.9898) * 0.55;
  const h = (coilIndex - (totalCoils - 1) / 2) * spacing + jitter;
  const coilR = (bossRadius + pad) * (1 + Math.sin(coilIndex * 2.7 + 1.3) * 0.045);
  const helix = (theta: number, heightH: number, radius: number): THREE.Vector3 =>
    bossCenter.clone()
      .addScaledVector(axis, heightH)
      .addScaledVector(u, Math.cos(theta) * radius)
      .addScaledVector(v, Math.sin(theta) * radius);
  const entry = helix(theta0, h, coilR);
  const ctrl = starPos.clone().lerp(entry, 0.45);
  ctrl.y += starPos.distanceTo(entry) * 0.12 + 2;
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= samples; i++) {
    const s = i / samples;
    if (s < 0.3) {
      const t = s / 0.3;
      const a = starPos.clone().lerp(ctrl, t);
      const b = ctrl.clone().lerp(entry, t);
      points.push(a.lerp(b, t));
    } else {
      const f = (s - 0.3) / 0.7;
      // Alternating wind direction per coil: the lashes corkscrew against
      // each other like a woven noose rather than a stack of rings.
      const spin = coilIndex % 2 === 0 ? 1 : -1;
      const theta = theta0 + spin * f * (Math.PI * 2 + windExtra);
      const tuck = f > 0.92 ? THREE.MathUtils.lerp(1, 0.82, (f - 0.92) / 0.08) : 1;
      points.push(helix(theta, h * (1 - 0.18 * f), coilR * tuck));
    }
  }
  return points;
}

/**
 * Organic constellation offsets (unit disc): a golden-angle phyllotaxis spiral.
 * Every star gets its own angle and radius, so no two stars ever share a row,
 * a column, or a regular spacing — the host reads as a living nebula swirl
 * around the caster instead of a parade-ground grid. Pure and deterministic,
 * so tests and the live formation brain always agree on the seed pattern
 * (the brain adds a slow per-star breathing drift on top at runtime).
 */
/**
 * Constellation shell directions (unit sphere): a Fibonacci lattice spreads
 * the host over EVERY side of the caster — above, below, behind, beside —
 * so the stars hang all around the mage (first-person included) instead of
 * clustering in a disc in front of them. Deterministic; the runtime brain
 * adds a slow orbital yaw and per-star wobble on top.
 */
export function constellationShellDirs(count: number): THREE.Vector3[] {
  const n = Math.max(1, Math.floor(count));
  const dirs: THREE.Vector3[] = [];
  if (n === 1) return [new THREE.Vector3(0, 1, 0)];
  const GOLDEN_ANGLE = 2.399963229728653;
  for (let j = 0; j < n; j++) {
    const y = 1 - (j / (n - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = 0.9 + j * GOLDEN_ANGLE;
    dirs.push(new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r));
  }
  return dirs;
}

export function constellationOffsets(count: number): Array<[number, number]> {
  const n = Math.max(1, Math.floor(count));
  const GOLDEN_ANGLE = 2.399963229728653; // ~137.5 degrees: maximally even, never radial
  const offsets: Array<[number, number]> = [];
  for (let j = 0; j < n; j++) {
    const r = Math.sqrt((j + 0.5) / n) * 0.97;
    const theta = 0.9 + j * GOLDEN_ANGLE;
    offsets.push([Math.cos(theta) * r, Math.sin(theta) * r]);
  }
  return offsets;
}

/** Constellation slots: organic swirl seeds (+ the atrum crown, held off-axis). */
export function constellationSlots(
  center: THREE.Vector3,
  right: THREE.Vector3,
  up: THREE.Vector3,
  halfX: number,
  halfY: number,
  atrum: boolean,
  count = 4,
): THREE.Vector3[] {
  const slots = constellationOffsets(count).map(([ox, oy]) =>
    center.clone().addScaledVector(right, ox * halfX).addScaledVector(up, oy * halfY));
  if (atrum) {
    slots.push(center.clone()
      .addScaledVector(right, halfX * 0.22)
      .addScaledVector(up, halfY * 1.5));
  }
  return slots;
}

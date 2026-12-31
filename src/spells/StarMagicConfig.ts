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
  },
  flagellum: {
    manaCost: 30,
    atrumManaCost: 38,
    cooldown: 7.6,
    atrumCooldown: 10.5,
    damage: 158,
    atrumDamage: 236,
    stagger: 34,
    atrumStagger: 44,
    duration: 0.72,
    atrumDuration: 0.8,
    /** Segment-to-boss contact radius while the whip sweeps. */
    contactRadius: 3.6,
    worldScrapeDamage: 70,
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
    azureCount: 4,
    totalCount: 5,
    collisionRadius: 2.7,
    /** Canon weakness: a shattered star needs a long beat to reform. */
    regenDelay: 6.0,
    atrumRegenDelay: 8.5,
    anchorBlend: 0.45,
    anchorMaxDistance: 72,
    slotRadiusX: 11,
    slotRadiusY: 7,
    growInTime: 0.55,
  },
  scutum: {
    quartile: {
      integrity: 240,
      absorbFactor: 0.62,
      halfExtents: { x: 4.8, y: 3.9, z: 4.8 },
      regenRate: 30,
      regenDelay: 3.5,
      reformRatio: 0.38,
      reformDelay: 4.0,
    },
    quintile: {
      integrity: 360,
      absorbFactor: 0.45,
      halfExtents: { x: 5.3, y: 4.2, z: 5.3 },
      regenRate: 38,
      regenDelay: 3.0,
      reformRatio: 0.38,
      reformDelay: 4.5,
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
  const count = atrum ? STAR_MAGIC.stars.totalCount : STAR_MAGIC.stars.azureCount;
  const dps = atrum ? STAR_MAGIC.hasta.atrumDamagePerSecond : STAR_MAGIC.hasta.damagePerSecond;
  const duration = atrum ? STAR_MAGIC.hasta.atrumDuration : STAR_MAGIC.hasta.duration;
  const ratio = fullCharge ? 1 : STAR_MAGIC.hasta.minRatio;
  return Math.round(count * dps * duration * (0.55 + 0.45 * ratio));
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

/** Constellation slots: rectangle corners (+ top-centre fifth star for Atrum). */
export function constellationSlots(
  center: THREE.Vector3,
  right: THREE.Vector3,
  up: THREE.Vector3,
  halfX: number,
  halfY: number,
  atrum: boolean,
): THREE.Vector3[] {
  const slots = [
    center.clone().addScaledVector(right, -halfX).addScaledVector(up, halfY),
    center.clone().addScaledVector(right, halfX).addScaledVector(up, halfY),
    center.clone().addScaledVector(right, halfX).addScaledVector(up, -halfY),
    center.clone().addScaledVector(right, -halfX).addScaledVector(up, -halfY),
  ];
  if (atrum) slots.push(center.clone().addScaledVector(up, halfY * 1.35));
  return slots;
}

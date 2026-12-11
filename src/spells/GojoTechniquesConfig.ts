import * as THREE from 'three';

export const GOJO_BLUE = {
  manaCost: 14,
  sweepManaCost: 12,
  cooldown: 2.4,
  sweepCooldown: 5.8,
  sweepHoldThreshold: 0.22,
  range: 240,
  sweepRange: 72,
  travelSpeed: 152,
  fieldDuration: 2.6,
  sweepDuration: 2.8,
  releaseFade: 0.42,
  fieldRadius: 5.2,
  pullRadius: 28,
  pullAcceleration: 118,
  projectileCaptureRadius: 4.1,
  environmentPulseDamage: 23,
  environmentPulseInterval: 0.34,
} as const;

export const GOJO_RED = {
  chargeTime: 0.86,
  minimumCharge: 0.1,
  tapDamage: 46,
  fullChargeDamage: 108,
  tapKnockback: 78,
  fullChargeKnockback: 178,
  tapSpeed: 94,
  fullChargeSpeed: 182,
  tapManaCost: 8,
  fullChargeManaCost: 20,
  tapCooldown: 3.0,
  fullChargeCooldown: 5.6,
  maxRange: 440,
} as const;

export const GOJO_PURPLE = {
  manaCost: 28,
  cooldown: 8.4,
  damage: 620,
  speed: 182,
  radius: 3.4,
  maxAge: 4.2,
  impactRadius: 13.5,
  terrainDamage: 320,
  scarRadius: 8.4,
} as const;

export interface RedShotStats {
  charge: number;
  damage: number;
  knockback: number;
  speed: number;
  manaCost: number;
  cooldown: number;
  visualScale: number;
  charged: boolean;
}

export function clampRedCharge(progress: number): number {
  return THREE.MathUtils.clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
}

export function redShotStats(progress: number): RedShotStats {
  const charge = clampRedCharge(progress);
  return {
    charge,
    damage: Math.round(THREE.MathUtils.lerp(GOJO_RED.tapDamage, GOJO_RED.fullChargeDamage, charge)),
    knockback: THREE.MathUtils.lerp(GOJO_RED.tapKnockback, GOJO_RED.fullChargeKnockback, charge),
    speed: THREE.MathUtils.lerp(GOJO_RED.tapSpeed, GOJO_RED.fullChargeSpeed, charge),
    manaCost: Math.round(THREE.MathUtils.lerp(GOJO_RED.tapManaCost, GOJO_RED.fullChargeManaCost, charge)),
    cooldown: THREE.MathUtils.lerp(GOJO_RED.tapCooldown, GOJO_RED.fullChargeCooldown, charge),
    visualScale: THREE.MathUtils.lerp(1.82, 2.56, charge),
    charged: charge >= GOJO_RED.minimumCharge,
  };
}

/** Returns the first fraction at which a swept point enters a sphere, or null on a miss. */
export function sweptSphereContactFraction(
  start: THREE.Vector3,
  end: THREE.Vector3,
  center: THREE.Vector3,
  radius: number,
): number | null {
  const r = Math.max(0, radius);
  const startOffset = start.clone().sub(center);
  const radiusSq = r * r;
  if (startOffset.lengthSq() <= radiusSq) return 0;

  const delta = end.clone().sub(start);
  const a = delta.lengthSq();
  if (a < 1e-12) return null;
  const b = 2 * startOffset.dot(delta);
  const c = startOffset.lengthSq() - radiusSq;
  const discriminant = b * b - 4 * a * c;
  if (discriminant < 0) return null;
  const t = (-b - Math.sqrt(discriminant)) / (2 * a);
  return t >= 0 && t <= 1 ? t : null;
}

/** Grazing hits leave a sweeping crescent; square-on impacts leave a round scar. */
export function purpleImpactScarKind(
  travelDirection: THREE.Vector3,
  surfaceNormal: THREE.Vector3,
): 'circle' | 'crescent' {
  if (travelDirection.lengthSq() < 1e-8 || surfaceNormal.lengthSq() < 1e-8) return 'circle';
  const incidence = Math.abs(travelDirection.clone().normalize().dot(surfaceNormal.clone().normalize()));
  return incidence < 0.58 ? 'crescent' : 'circle';
}

/** Hollow Purple is devastating, but every individual impact leaves at least one HP. */
export function cappedPurpleDamage(currentHp: number, damage: number): number {
  if (!Number.isFinite(currentHp) || !Number.isFinite(damage) || currentHp <= 1 || damage <= 0) return 0;
  return Math.max(0, Math.min(Math.floor(damage), Math.floor(currentHp - 1)));
}

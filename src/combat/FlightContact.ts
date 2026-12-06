import type { Vector3 } from 'three';

type Vec3Like = Pick<Vector3, 'x' | 'y' | 'z'>;

export function playerBoltContactRadius(bodyRadius: number, boltRadius: number): number {
  return bodyRadius + boltRadius + 1.2;
}

/** First contact along [from, to] with a sphere already inflated by the projectile radius. */
export function sphereEntryFraction(from: Vec3Like, to: Vec3Like, center: Vec3Like, radius: number): number | null {
  const x = from.x - center.x;
  const y = from.y - center.y;
  const z = from.z - center.z;
  const c = x * x + y * y + z * z - radius * radius;
  if (c <= 0) return 0;

  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dz = to.z - from.z;
  const a = dx * dx + dy * dy + dz * dz;
  const b = x * dx + y * dy + z * dz;
  if (a <= 1e-12 || b >= 0) return null;
  const disc = b * b - a * c;
  if (disc < 0) return null;
  const t = (-b - Math.sqrt(disc)) / a;
  return t >= 0 && t <= 1 ? t : null;
}

/**
 * Give shields only the part of the true segment it could reach before another
 * contact. Test the body in its moving frame; report distances in world space.
 */
export function sweptContactWindow(
  from: Vec3Like,
  to: Vec3Like,
  centerStart: Vec3Like,
  centerEnd: Vec3Like,
  radius: number,
  wallDistance: number
): { bodyFraction: number | null; shieldDistance: number } {
  const relativeEnd = {
    x: to.x - (centerEnd.x - centerStart.x),
    y: to.y - (centerEnd.y - centerStart.y),
    z: to.z - (centerEnd.z - centerStart.z),
  };
  const length = Math.hypot(to.x - from.x, to.y - from.y, to.z - from.z);
  const fraction = sphereEntryFraction(from, relativeEnd, centerStart, radius);
  const bodyDistance = fraction === null ? Infinity : fraction * length;
  return {
    bodyFraction: bodyDistance < wallDistance ? fraction : null,
    shieldDistance: Math.min(length, bodyDistance, wallDistance - 1e-6),
  };
}

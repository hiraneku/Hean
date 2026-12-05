import { buildRevealTimeline } from './GateOrbitMath.ts';
import type { RevealTimeline, Vec3Like } from './GateOrbitMath.ts';

export type RoyalFormation = 'cascade' | 'fan';

/** `trigger` counts accepted FIRE actions, not individual relics or hits. */
export function formationForTrigger(trigger: number, every: number): RoyalFormation | null {
  const step = Math.max(2, every);
  if (trigger <= 0 || trigger % step !== 0) return null;
  return trigger % (2 * step) === 0 ? 'fan' : 'cascade';
}

export function nextRoyalFormation(accepted: number, every: number): { name: RoyalFormation; remaining: number } {
  const step = Math.max(2, every);
  const next = (Math.floor(accepted / step) + 1) * step;
  return { name: formationForTrigger(next, step)!, remaining: next - accepted };
}

interface RoyalRevealBeats {
  openDelay: number;
  drawIn: number;
  peekHold: number;
  windUp: number;
  launch: number;
}

/**
 * The rig stages all relics before the first release. Fill spare time with a
 * readable peek pose; do not shift opening cues or shuffle relics to fake the beat.
 * releaseStep = 0 is a shared release (Fan); null keeps the solitary relic's tempo.
 */
export function planRoyalReleases(
  shots: RoyalRevealBeats[],
  emergeDelay: number,
  releaseStep: number | null
): RevealTimeline[] {
  const timelines = shots.map((shot) => buildRevealTimeline({
    start: shot.openDelay + emergeDelay,
    drawIn: shot.drawIn,
    peekHold: shot.peekHold,
    windUp: shot.windUp,
    snap: shot.launch,
  }));
  if (releaseStep === null || timelines.length < 2) return timelines;
  const firstRelease = Math.max(...timelines.map((t, i) => t.launchAt - i * releaseStep));
  return timelines.map((t, i) => {
    const launchAt = firstRelease + i * releaseStep;
    const hold = launchAt - t.launchAt;
    return { ...t, windupStart: t.windupStart + hold, snapStart: t.snapStart + hold, launchAt };
  });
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
 * Give Hex only the part of the true segment it could reach before another
 * contact. Test the body in its moving frame; report distances in world space.
 */
export function royalContactWindow(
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

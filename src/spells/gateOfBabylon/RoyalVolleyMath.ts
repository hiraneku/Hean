import { buildRevealTimeline } from './GateOrbitMath.ts';
import type { RevealTimeline } from './GateOrbitMath.ts';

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

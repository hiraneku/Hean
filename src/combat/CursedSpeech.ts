import { Vector3 } from 'three';
import { CURSED_SPEECH as S, SPEECH_COMMANDS, type SpeechCaption, type SpeechCommand, type SpeechStatus } from '../spells/CursedSpeechConfig.ts';

const EPS = 1e-6;
export interface SpeechSurface { distance: number; point: Vector3; normal: Vector3 }
export type SpeechRay = (origin: Vector3, direction: Vector3, distance: number) => SpeechSurface | null;

export interface SpeechWave {
  command: SpeechCommand;
  age: number; // negative during the breath, zero when the word leaves the caster
  origin: Vector3;
  direction: Vector3;
  reach: number;
  surface: SpeechSurface | null;
  touched: boolean;
}
export interface SpeechTarget { from: Vector3; to: Vector3; radius: number }

/** Intersect the moving target with the *passing* slab of a tapered pulse.
 * Four linear bounds bracket axial contact, then the convex radial distance
 * finds the first lateral contact. Flying into the spent wake cannot bind. */
export function speechArrival(wave: SpeechWave, before: number, after: number, target: SpeechTarget): number | null {
  const dt = after - before;
  if (dt <= EPS || after < 0 || wave.reach <= EPS) return null;
  let lo = Math.max(0, -before / dt), hi = Math.min(1, ((wave.reach + S.packet) / S.speed - before) / dt);
  if (hi < lo) return null;
  const relative = target.from.clone().sub(wave.origin), delta = target.to.clone().sub(target.from);
  const depth = relative.dot(wave.direction), velocity = delta.dot(wave.direction), r = target.radius;
  const bound = (atStart: number, slope: number): boolean => {
    if (Math.abs(slope) < EPS) return atStart >= -EPS;
    if (slope > 0) lo = Math.max(lo, -atStart / slope);
    else hi = Math.min(hi, -atStart / slope);
    return hi + EPS >= lo;
  };
  const start = before * S.speed, advance = dt * S.speed;
  if (!bound(depth + r, velocity) || !bound(wave.reach + r - depth, -velocity) ||
      !bound(start + r - depth, advance - velocity) || !bound(depth + r + S.packet - start, velocity - advance)) return null;
  relative.addScaledVector(wave.direction, -depth);
  delta.addScaledVector(wave.direction, -velocity);
  const gap = (t: number): number => Math.hypot(relative.x + delta.x * t, relative.y + delta.y * t, relative.z + delta.z * t) -
    (S.baseRadius + (depth + velocity * t) * S.spread + r * Math.hypot(1, S.spread));
  if (gap(lo) <= EPS) return lo;
  if (gap(hi) > EPS) {
    if (delta.lengthSq() < EPS && Math.abs(velocity) < EPS) return null;
    let a = lo, b = hi;
    for (let i = 0; i < 21; i++) {
      const x = (2 * a + b) / 3, y = (a + 2 * b) / 3;
      if (gap(x) < gap(y)) b = y;
      else a = x;
    }
    hi = (a + b) * .5;
    if (gap(hi) > EPS) return null;
  }
  for (let i = 0; i < 16; i++) {
    const mid = (lo + hi) * .5;
    if (gap(mid) <= EPS) hi = mid;
    else lo = mid;
  }
  return hi;
}

interface WaveStep { released: boolean; hit: Vector3 | null; wall: SpeechSurface | null }

/** One voice and cooldown for both decks. A cast snapshots its command; the
 * command strip is free to prepare the next word without changing this one. */
export class CursedSpeech {
  public selected: SpeechCommand = 'dont_move';
  public wave: SpeechWave | null = null;
  private serial = 0;
  private caption: SpeechCaption | null = null;
  private captionLeft = 0;
  private cooldown = 0;
  private hint: SpeechStatus['hint'] = null;
  private hintLeft = 0;
  private occluded = false;

  public tryCast(allowed: boolean, hasMana: boolean, origin: Vector3, direction: Vector3): boolean {
    if (!allowed || !hasMana || this.wave || this.cooldown > EPS) return false;
    const command = this.selected, spec = SPEECH_COMMANDS[command];
    this.wave = { command, age: -S.windup, origin: origin.clone(), direction: direction.clone(),
      reach: S.range, surface: null, touched: false };
    this.cooldown = spec.cooldown;
    this.hint = null;
    this.hintLeft = 0;
    this.occluded = false;
    return true;
  }

  public tick(dt: number, realDt: number, bound: boolean, cooldownRate: number): void {
    if (!bound && !this.wave) {
      this.cooldown = Math.max(0, this.cooldown - dt * cooldownRate);
    }
    this.captionLeft -= realDt;
    if (this.captionLeft <= 0) this.caption = null;
    this.hintLeft -= realDt;
    if (this.hintLeft <= 0) this.hint = null;
  }

  public stepWave(dt: number, origin: Vector3, direction: Vector3, target: SpeechTarget, raycast: SpeechRay): WaveStep {
    const wave = this.wave;
    const result: WaveStep = { released: false, hit: null, wall: null };
    if (!wave) return result;
    const before = wave.age;
    wave.age += dt;
    if (before < 0) {
      wave.origin.copy(origin);
      wave.direction.copy(direction);
      if (wave.age < 0) return result;
      wave.surface = raycast(wave.origin, wave.direction, S.range);
      wave.reach = wave.surface?.distance ?? S.range;
      this.caption = { id: ++this.serial, command: wave.command };
      this.captionLeft = S.caption;
      result.released = true;
    }
    if (wave.surface && before * S.speed < wave.reach && wave.age * S.speed >= wave.reach) result.wall = wave.surface;
    if (!wave.touched) {
      const t = speechArrival(wave, before, wave.age, target);
      if (t !== null) {
        const point = target.from.clone().lerp(target.to, t);
        const ray = point.clone().sub(wave.origin), distance = ray.length();
        const check = distance - target.radius * .75;
        // The mantle can extend beside the centre ray, but not hit a Boss
        // through solid cover (including before/after passing sliced rocks).
        if (check > EPS && raycast(wave.origin, ray.divideScalar(distance), check)) this.occluded = true;
        else {
          wave.touched = true;
          result.hit = point;
        }
      }
    }
    const gone = (wave.reach + S.packet) / S.speed;
    if (!wave.touched && before < gone && wave.age >= gone) this.report(wave.surface || this.occluded ? 'cover' : 'miss');
    if (wave.age >= gone + S.echo) this.wave = null;
    return result;
  }

  public report(hint: NonNullable<SpeechStatus['hint']>): void {
    this.hint = hint;
    this.hintLeft = 1.42;
  }

  public cancelWindup(): void {
    if (this.wave && this.wave.age < 0) this.wave = null;
  }

  public clearCast(): void {
    this.wave = this.caption = this.hint = null;
    this.captionLeft = this.hintLeft = 0;
  }

  public reset(): void {
    this.clearCast();
    this.cooldown = 0;
    this.occluded = false;
  }

  public status(hasMana: boolean, binding: SpeechCommand | null, distance: number, sleepLeft: number): SpeechStatus {
    return { selected: this.selected, casting: this.wave?.command ?? null, binding, cooldown: this.cooldown,
      hasMana, distance, sleepLeft, hint: this.hint, caption: this.caption };
  }
}

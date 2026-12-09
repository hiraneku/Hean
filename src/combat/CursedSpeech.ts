import { Vector3 } from 'three';
import { CURSED_SPEECH as S, SPEECH_COMMANDS, SPEECH_ORDER, type SpeechCaption, type SpeechCommand, type SpeechMotion, type SpeechStatus } from '../spells/CursedSpeechConfig.ts';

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
  occluded: boolean;
}
export interface SpeechAim { origin: Vector3; dir: Vector3 }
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

interface WaveStep {
  wave: SpeechWave;
  released: boolean;
  hit: { point: Vector3; fraction: number } | null;
  wall: SpeechSurface | null;
}

/** A word owns its flight and cooldown across every loadout and preset.
 * A released word keeps its bearing and command. */
export class CursedSpeech {
  private readonly flights: SpeechWave[] = [];
  private readonly cooldowns = Object.fromEntries(SPEECH_ORDER.map(command => [command, 0])) as Record<SpeechCommand, number>;
  private serial = 0;
  private caption: SpeechCaption | null = null;
  private captionLeft = 0;
  private hint: { command: SpeechCommand; reason: NonNullable<SpeechStatus['hint']> } | null = null;
  private hintLeft = 0;

  public get waves(): readonly SpeechWave[] { return this.flights; }

  public canCast(command: SpeechCommand): boolean { return this.cooldowns[command] <= EPS; }

  public tryCast(command: SpeechCommand, aim: SpeechAim): boolean {
    if (!this.canCast(command)) return false;
    this.flights.push({ command, age: -S.windup, origin: aim.origin.clone(), direction: aim.dir.clone(),
      reach: S.range, surface: null, touched: false, occluded: false });
    this.cooldowns[command] = SPEECH_COMMANDS[command].cooldown;
    if (this.hint?.command === command) this.hint = null;
    return true;
  }

  public tick(dt: number, realDt: number, binding: SpeechMotion | null, cooldownRate: number, silenced = false): void {
    for (const command of SPEECH_ORDER) {
      if (!this.canCast(command) && command !== binding && !(command === 'silence' && silenced) && !this.flights.some(wave => wave.command === command)) {
        this.cooldowns[command] = Math.max(0, this.cooldowns[command] - dt * cooldownRate);
      }
    }
    this.captionLeft = Math.max(0, this.captionLeft - realDt);
    if (this.captionLeft === 0) this.caption = null;
    this.hintLeft = Math.max(0, this.hintLeft - realDt);
    if (this.hintLeft === 0) this.hint = null;
  }

  public stepWaves(dt: number, getAim: () => SpeechAim, target: SpeechTarget, raycast: SpeechRay): WaveStep[] {
    const events: WaveStep[] = [];
    let aim: SpeechAim | undefined;
    for (let i = 0; i < this.flights.length;) {
      const wave = this.flights[i];
      const before = wave.age;
      wave.age += dt;
      const released = before < 0 && wave.age >= 0;
      if (before < 0) {
        aim ??= getAim();
        wave.origin.copy(aim.origin);
        wave.direction.copy(aim.dir);
        if (!released) { i++; continue; }
        wave.surface = raycast(wave.origin, wave.direction, S.range);
        wave.reach = wave.surface?.distance ?? S.range;
        this.caption = { id: ++this.serial, command: wave.command };
        this.captionLeft = S.caption;
      }

      const wall = wave.surface && before * S.speed < wave.reach && wave.age * S.speed >= wave.reach ? wave.surface : null;
      let hit: WaveStep['hit'] = null;
      if (!wave.touched) {
        const fraction = speechArrival(wave, before, wave.age, target);
        if (fraction !== null) {
          const point = target.from.clone().lerp(target.to, fraction);
          const ray = point.clone().sub(wave.origin), distance = ray.length();
          const check = distance - target.radius * .75;
          // The radial mantle can extend beside the centre ray, not through cover.
          if (check > EPS && raycast(wave.origin, ray.divideScalar(distance), check)) wave.occluded = true;
          else {
            wave.touched = true;
            hit = { point, fraction };
          }
        }
      }
      if (released || hit || wall) events.push({ wave, released, hit, wall });
      const gone = (wave.reach + S.packet) / S.speed;
      if (!wave.touched && before < gone && wave.age >= gone) this.report(wave.command, wave.surface || wave.occluded ? 'cover' : 'miss');
      if (wave.age >= gone + S.echo) this.flights.splice(i, 1);
      else i++;
    }
    // Two waves may connect during one simulation tick. Resolve the swept
    // contacts in arrival order; exact ties keep the player's cast order.
    if (events.length > 1) events.sort((a, b) => (a.hit?.fraction ?? -1) - (b.hit?.fraction ?? -1));
    return events;
  }

  public report(command: SpeechCommand, reason: NonNullable<SpeechStatus['hint']>): void {
    this.hint = { command, reason };
    this.hintLeft = 1.42;
  }

  public cancelWindups(): void {
    for (let i = this.flights.length - 1; i >= 0; i--) {
      if (this.flights[i].age < 0) this.flights.splice(i, 1);
    }
  }

  public clearCast(): void {
    this.flights.length = 0;
    this.caption = this.hint = null;
    this.captionLeft = this.hintLeft = 0;
  }

  public reset(): void {
    this.clearCast();
    for (const command of SPEECH_ORDER) this.cooldowns[command] = 0;
  }

  public status(selected: SpeechCommand, hasMana: boolean, binding: SpeechMotion | null, distance: number, bindingLeft: number, silenceLeft = 0): SpeechStatus {
    return { selected, casting: this.flights.map(wave => wave.command), binding,
      cooldowns: { ...this.cooldowns }, hasMana, distance, bindingLeft, silenceLeft, caption: this.caption,
      hint: this.hint?.command === selected ? this.hint.reason : null };
  }
}

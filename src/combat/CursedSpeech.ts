import { Quaternion, Vector3 } from 'three';
import {
  CURSED_SPEECH as S, SPEECH_COMMANDS, SPEECH_ORDER, isBossWord, isProjectileWord,
  type SpeechBossCommand, type SpeechCaption, type SpeechCommand, type SpeechMotion, type SpeechProjectileCommand, type SpeechStatus,
} from '../spells/CursedSpeechConfig.ts';
import type { BoxObstacle } from '../types/game';
import { interceptTime } from './HomingFlight.ts';
import type { SpeechProjectile, SpeechTurnProbe } from './SpeechProjectile';

const EPS = 1e-6;
const TURN_HOLD = .24;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const Z = new Vector3(0, 0, 1);
// These are synchronous, single-threaded calculation buffers. In particular,
// arrival checks run for every candidate projectile segment, so cloning two
// vectors per candidate creates avoidable GC pressure without changing input.
const arrivalRelative = new Vector3();
const arrivalDelta = new Vector3();
export interface SpeechSurface { distance: number; point: Vector3; normal: Vector3; obstacle?: BoxObstacle }
export type SpeechRay = (origin: Vector3, direction: Vector3, distance: number) => SpeechSurface | null;

export function canSpeechBreak(obstacle: BoxObstacle): boolean {
  return !obstacle.eaBedrock && obstacle.intact !== false && obstacle.mesh.visible;
}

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
export interface FreezeTimeZone {
  readonly center: Vector3;
  readonly radius: number;
  remaining: number;
  readonly duration: number;
}
export function isInsideFreezeZone(zone: FreezeTimeZone | null | undefined, point: Vector3, pad = 0): boolean {
  if (!zone || zone.remaining <= EPS) return false;
  const r = zone.radius + pad;
  return point.distanceToSquared(zone.center) <= r * r;
}
export interface SpeechAim { origin: Vector3; dir: Vector3 }
export interface SpeechTarget { from: Vector3; to: Vector3; radius: number; vel?: Vector3 }

/** Intersect the moving target with the *passing* slab of a tapered pulse.
 * Four linear bounds bracket axial contact, then the convex radial distance
 * finds the first lateral contact. Flying into the spent wake cannot bind. */
export function speechArrival(wave: SpeechWave, before: number, after: number, target: SpeechTarget): number | null {
  const dt = after - before;
  if (dt <= EPS || after < 0 || wave.reach <= EPS) return null;
  let lo = Math.max(0, -before / dt), hi = Math.min(1, ((wave.reach + S.packet) / S.speed - before) / dt);
  if (hi < lo) return null;
  const relative = arrivalRelative.copy(target.from).sub(wave.origin);
  const delta = arrivalDelta.subVectors(target.to, target.from);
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

interface BreakContact extends SpeechSurface { obstacle: BoxObstacle; depth: number }
interface WaveStep {
  wave: SpeechWave;
  released: boolean;
  hit: { command: SpeechBossCommand; point: Vector3; fraction: number } | null;
  wall: SpeechSurface | null;
  breaks: BreakContact[];
  freezeStarted: FreezeTimeZone | null;
}
type ProjectileSweepCommand = SpeechProjectileCommand | 'erase';
interface RedirectStep { wave: SpeechWave; command: ProjectileSweepCommand; before: number }
interface RedirectState { shots: WeakSet<SpeechProjectile>; nextRay: number; lastCue: number; basis: Quaternion }
export interface SpeechRedirect {
  command: ProjectileSweepCommand;
  point: Vector3;
  incoming: Vector3;
  outgoing: Vector3;
  radius: number;
  cue: boolean;
}

const frontGone = (wave: SpeechWave): number => (wave.reach + S.packet) / S.speed;

/** Find exposed surface points across pillars, solid monoliths, and sliced slabs.
 * Snapshot the occluders on release: shattering one rock cannot make the
 * same word tunnel through it and shatter the one hiding directly behind it. */
function breakContacts(wave: SpeechWave, terrain: readonly BoxObstacle[], raycast: SpeechRay): BreakContact[] {
  const byObstacle = new Map<BoxObstacle, BreakContact>();
  const offset = new Vector3(), sample = new Vector3(), rayDir = new Vector3();
  const gone = frontGone(wave);
  const recordHit = (hit: SpeechSurface | null): void => {
    const obstacle = hit?.obstacle;
    if (!hit || !obstacle || !canSpeechBreak(obstacle)) return;
    const depth = offset.subVectors(hit.point, wave.origin).dot(wave.direction);
    const prev = byObstacle.get(obstacle);
    if (depth < -EPS || depth > wave.reach + EPS || (prev && depth >= prev.depth)) return;
    offset.addScaledVector(wave.direction, -depth);
    if (offset.length() <= S.baseRadius + Math.max(0, depth) * S.spread + EPS) {
      byObstacle.set(obstacle, { ...hit, obstacle, depth: Math.max(0, depth) });
    }
  };
  const aimAt = (obstacle: BoxObstacle, point: Vector3): void => {
    offset.subVectors(point, wave.origin);
    const length = offset.length();
    if (length <= EPS) return;
    const hit = raycast(wave.origin, offset.divideScalar(length), length + .04);
    if (hit?.obstacle === obstacle) recordHit(hit);
  };

  recordHit(wave.surface);
  const basis = new Quaternion().setFromUnitVectors(Z, wave.direction);
  const maxRay = Math.min(S.range, wave.reach + 1) / Math.sqrt(1 + S.spread * S.spread) * (1 + S.spread * S.spread);
  for (const [ring, count] of [[.36, 8], [.70, 12], [1.0, 16]] as const) {
    const radial = S.spread * ring;
    for (let i = 0; i < count; i++) {
      const phi = (i + ring) * (Math.PI * 2 / count);
      rayDir.set(Math.cos(phi) * radial, Math.sin(phi) * radial, 1).normalize().applyQuaternion(basis);
      recordHit(raycast(wave.origin, rayDir, maxRay));
    }
  }

  for (const obstacle of terrain) {
    if (!canSpeechBreak(obstacle)) continue;
    const { box, center } = obstacle;
    const radius = box.getSize(offset).length() * .5;
    if (speechArrival(wave, 0, gone, { from: center, to: center, radius }) === null) continue;
    const midDepth = center.clone().sub(wave.origin).dot(wave.direction);
    let nearDepth = midDepth;
    for (const x of [box.min.x, box.max.x]) {
      for (const y of [box.min.y, box.max.y]) {
        for (const z of [box.min.z, box.max.z]) {
          nearDepth = Math.min(nearDepth, sample.set(x, y, z).sub(wave.origin).dot(wave.direction));
        }
      }
    }
    aimAt(obstacle, box.clampPoint(sample.copy(wave.origin).addScaledVector(wave.direction, Math.max(0, nearDepth)), sample));
    aimAt(obstacle, box.clampPoint(sample.copy(wave.origin).addScaledVector(wave.direction, Math.max(0, midDepth)), sample));
    for (const x of [box.min.x, center.x, box.max.x]) {
      for (const y of [box.min.y, center.y, box.max.y]) {
        for (const z of [box.min.z, center.z, box.max.z]) aimAt(obstacle, sample.set(x, y, z));
      }
    }
  }
  return Array.from(byObstacle.values()).sort((a, b) => a.depth - b.depth);
}

function returnHeading(point: Vector3, speed: number, stepTime: number, fallback: Vector3, target: SpeechTarget | null): Vector3 {
  if (!target) return fallback.clone();
  const rel = target.from.clone().lerp(target.to, stepTime).sub(point);
  if (target.vel && target.vel.lengthSq() > EPS) {
    const lead = Math.min(.45, interceptTime(rel, target.vel, speed) * .72);
    rel.addScaledVector(target.vel, lead);
  }
  return rel.lengthSq() > EPS ? rel.normalize() : fallback.clone();
}

function scatterHeading(state: RedirectState, incoming: Vector3): Vector3 {
  const direction = new Vector3();
  do {
    const i = state.nextRay++;
    const azimuth = i * GOLDEN_ANGLE;
    const angle = .93 + Math.sin(azimuth * .618) * .23;
    const radial = Math.sin(angle);
    direction.set(Math.cos(azimuth) * radial, Math.sin(azimuth) * radial, Math.cos(angle)).applyQuaternion(state.basis);
    // Even a shot already headed outward gets a genuine change of course.
  } while (direction.dot(incoming) > .96);
  return direction;
}

/** A word owns its flight and cooldown across every loadout and preset.
 * A released word keeps its bearing and command. */
export class CursedSpeech {
  private readonly flights: SpeechWave[] = [];
  private readonly cooldowns = Object.fromEntries(SPEECH_ORDER.map(command => [command, 0])) as Record<SpeechCommand, number>;
  private readonly terrain = new WeakMap<SpeechWave, BreakContact[]>();
  private readonly redirected = new WeakMap<SpeechWave, RedirectState>();
  private readonly bossHitWaves = new WeakSet<SpeechWave>();
  private readonly counts = new WeakMap<SpeechWave, number>();
  private readonly redirectSteps: RedirectStep[] = [];
  private readonly returnTargetSnapshot: SpeechTarget = {
    from: new Vector3(), to: new Vector3(), radius: 0, vel: new Vector3(),
  };
  private returnTarget: SpeechTarget | null = null;
  private activeFreeze: FreezeTimeZone | null = null;
  private serial = 0;
  private caption: SpeechCaption | null = null;
  private captionLeft = 0;
  private feedback: { command: SpeechCommand } & ({ reason: NonNullable<SpeechStatus['hint']> } | { count: number }) | null = null;
  private feedbackLeft = 0;

  public get waves(): readonly SpeechWave[] { return this.flights; }
  public get freezeZone(): FreezeTimeZone | null { return this.activeFreeze; }

  public deployFreezeZone(center: Vector3): FreezeTimeZone {
    this.activeFreeze = { center: center.clone(), radius: S.freezeRadius, remaining: S.freezeTime, duration: S.freezeTime };
    return this.activeFreeze;
  }

  public hasProjectileFront(dt: number): boolean {
    return this.flights.some(w => (isProjectileWord(w.command) || w.command === 'erase') && w.age + dt >= 0 && w.age < frontGone(w));
  }

  public canCast(command: SpeechCommand): boolean { return this.cooldowns[command] <= EPS; }

  public tryCast(command: SpeechCommand, aim: SpeechAim): boolean {
    if (!this.canCast(command)) return false;
    this.flights.push({ command, age: -S.windup, origin: aim.origin.clone(), direction: aim.dir.clone(),
      reach: S.range, surface: null, touched: false, occluded: false });
    this.cooldowns[command] = SPEECH_COMMANDS[command].cooldown;
    if (this.feedback?.command === command) this.feedback = null;
    return true;
  }

  public tick(dt: number, realDt: number, binding: SpeechMotion | null, cooldownRate: number, silenced = false, weakened = false): boolean {
    const freezeActive = this.activeFreeze !== null;
    let freezeEnded = false;
    if (this.activeFreeze) {
      const span = dt > 0 ? dt : realDt;
      this.activeFreeze.remaining = Math.max(0, this.activeFreeze.remaining - span);
      if (this.activeFreeze.remaining <= EPS) {
        this.activeFreeze = null;
        freezeEnded = true;
      }
    }
    for (const command of SPEECH_ORDER) {
      const held = command === binding
        || (command === 'silence' && silenced)
        || (command === 'weaken' && weakened)
        || (command === 'freeze_time' && freezeActive);
      if (!this.canCast(command) && !held && !this.flights.some(wave => wave.command === command)) {
        this.cooldowns[command] = Math.max(0, this.cooldowns[command] - dt * cooldownRate);
      }
    }
    this.captionLeft = Math.max(0, this.captionLeft - realDt);
    if (this.captionLeft === 0) this.caption = null;
    this.feedbackLeft = Math.max(0, this.feedbackLeft - realDt);
    if (this.feedbackLeft === 0) this.feedback = null;
    return freezeEnded;
  }

  public stepWaves(
    dt: number, getAim: (command: SpeechCommand) => SpeechAim, target: SpeechTarget,
    raycast: SpeechRay, terrain: readonly BoxObstacle[] = [],
  ): WaveStep[] {
    const events: WaveStep[] = [];
    this.redirectSteps.length = 0;
    // Return is the only command that needs this snapshot. Capture it lazily
    // into reusable storage when a return wave actually enters the sweep.
    this.returnTarget = null;
    let bossAim: SpeechAim | undefined, utilityAim: SpeechAim | undefined;
    for (let i = 0; i < this.flights.length;) {
      const wave = this.flights[i];
      const before = wave.age;
      wave.age += dt;
      const released = before < 0 && wave.age >= 0;
      if (before < 0) {
        const aim = isBossWord(wave.command) ? (bossAim ??= getAim(wave.command)) : (utilityAim ??= getAim(wave.command));
        wave.origin.copy(aim.origin);
        wave.direction.copy(aim.dir);
        if (!released) { i++; continue; }
        wave.surface = raycast(wave.origin, wave.direction, S.range);
        wave.reach = wave.surface?.distance ?? S.range;
        this.caption = { id: ++this.serial, command: wave.command };
        this.captionLeft = S.caption;
        if (wave.command === 'break' || wave.command === 'erase') {
          this.terrain.set(wave, breakContacts(wave, terrain, raycast));
        }
      }

      const wall = wave.surface && before * S.speed < wave.reach && wave.age * S.speed >= wave.reach ? wave.surface : null;
      let hit: WaveStep['hit'] = null;
      let freezeStarted: FreezeTimeZone | null = null;
      const breaks: BreakContact[] = [];
      const gone = frontGone(wave);
      const sweepsProjectiles = isProjectileWord(wave.command) || wave.command === 'erase';

      if (wave.command === 'break' || wave.command === 'erase') {
        const pending = this.terrain.get(wave)!;
        while (pending.length && pending[0].depth <= wave.age * S.speed + EPS) {
          const contact = pending.shift()!;
          if (contact.obstacle.intact === false || !contact.obstacle.mesh.visible) continue;
          breaks.push(contact);
          wave.touched = true;
        }
      }
      if (sweepsProjectiles && before < gone) {
        if (wave.command === 'return' && !this.returnTarget) {
          const snapshot = this.returnTargetSnapshot;
          snapshot.from.copy(target.from);
          snapshot.to.copy(target.to);
          snapshot.radius = target.radius;
          if (target.vel) snapshot.vel?.copy(target.vel);
          else snapshot.vel?.set(0, 0, 0);
          this.returnTarget = snapshot;
        }
        this.redirectSteps.push({ wave, command: wave.command as ProjectileSweepCommand, before });
      }
      if (wave.command === 'freeze_time' && !wave.touched) {
        let anchor: Vector3 | null = null;
        if (target.radius > 0) {
          const fraction = speechArrival(wave, before, wave.age, target);
          if (fraction !== null) {
            const point = target.from.clone().lerp(target.to, fraction);
            const ray = point.clone().sub(wave.origin), distance = ray.length();
            const check = distance - target.radius * .75;
            if (check <= EPS || !raycast(wave.origin, ray.divideScalar(distance), check)) anchor = point;
          }
        }
        if (!anchor) {
          const focalDepth = Math.min(wave.reach, S.freezeAnchorDistance);
          if (before * S.speed < focalDepth && wave.age * S.speed >= focalDepth) {
            anchor = wave.surface && wave.reach <= S.freezeAnchorDistance
              ? wave.surface.point.clone()
              : wave.origin.clone().addScaledVector(wave.direction, focalDepth);
          }
        }
        if (anchor) {
          wave.touched = true;
          freezeStarted = this.deployFreezeZone(anchor);
        }
      } else if (isBossWord(wave.command) && !this.bossHitWaves.has(wave) && (wave.command === 'erase' || !wave.touched)) {
        const fraction = speechArrival(wave, before, wave.age, target);
        if (fraction !== null) {
          const point = target.from.clone().lerp(target.to, fraction);
          const ray = point.clone().sub(wave.origin), distance = ray.length();
          const check = distance - target.radius * .75;
          // The radial mantle can extend beside the centre ray, not through cover.
          if (check > EPS && raycast(wave.origin, ray.divideScalar(distance), check)) wave.occluded = true;
          else {
            this.bossHitWaves.add(wave);
            wave.touched = true;
            hit = { command: wave.command, point, fraction };
          }
        }
      }
      if (released || hit || wall || breaks.length || freezeStarted) {
        events.push({ wave, released, hit, wall, breaks, freezeStarted });
      }
      if (!isProjectileWord(wave.command) && !wave.touched && before < gone && wave.age >= gone) this.reportMiss(wave);
      if (wave.age >= gone + S.echo) this.flights.splice(i, 1);
      else i++;
    }
    // Two waves may connect during one simulation tick. Resolve the swept
    // contacts in arrival order; exact ties keep the player's cast order.
    if (events.length > 1) events.sort((a, b) => (a.hit?.fraction ?? -1) - (b.hit?.fraction ?? -1));
    return events;
  }

  public projectileProbe(raycast: SpeechRay, onTurn?: (event: SpeechRedirect) => void): SpeechTurnProbe | undefined {
    if (!this.redirectSteps.length) return undefined;
    // Reuse only the candidate calculation buffers. The point captured by an
    // applied turn is still a fresh vector owned by that redirect event.
    const candidate = new Vector3(), ray = new Vector3();
    return (shot, to, radius, start) => {
      if (start >= 1) return null;
      const stationary = shot.vel.lengthSq() <= EPS;
      let first: { step: RedirectStep; fraction: number } | undefined;
      for (const step of this.redirectSteps) {
        if (stationary && step.command !== 'erase') continue;
        const { wave, before } = step;
        if (this.redirected.get(wave)?.shots.has(shot)) continue;
        const age = before + (wave.age - before) * start;
        const fraction = speechArrival(wave, age, wave.age, { from: shot.pos, to, radius });
        if (fraction === null || (first && fraction >= first.fraction)) continue;
        candidate.copy(shot.pos).lerp(to, fraction);
        ray.subVectors(candidate, wave.origin);
        const distance = ray.length();
        if (distance > EPS && raycast(wave.origin, ray.divideScalar(distance), distance)) {
          wave.occluded = true;
          continue;
        }
        first = { step, fraction };
      }
      if (!first) return null;
      const { step: { wave, command }, fraction } = first;
      const point = shot.pos.clone().lerp(to, fraction);
      return { fraction, apply: () => {
        let state = this.redirected.get(wave);
        if (!state) {
          state = { shots: new WeakSet(), nextRay: 0, lastCue: -Infinity,
            basis: new Quaternion().setFromUnitVectors(Z, wave.direction) };
          this.redirected.set(wave, state);
        }
        if (state.shots.has(shot)) return;
        state.shots.add(shot);
        const incoming = shot.vel.lengthSq() > EPS ? shot.vel.clone().normalize() : wave.direction.clone();
        const speed = shot.vel.length();
        if (command === 'erase') {
          shot.vel.set(0, 0, 0);
          shot.speechTurnLeft = 0;
          shot.onSpeechErase?.();
          wave.touched = true;
          this.recordContacts(wave, 1);
          const cue = wave.age - state.lastCue >= .10;
          if (cue) state.lastCue = wave.age;
          onTurn?.({ command, point, incoming, outgoing: wave.direction.clone(), radius, cue });
          return;
        }
        if (command === 'return') {
          const stepTime = start + (1 - start) * fraction;
          const aimDir = returnHeading(point, speed, stepTime, incoming.clone().negate(), this.returnTarget);
          shot.vel.copy(aimDir).multiplyScalar(speed);
          shot.speechTurnLeft = 0;
          shot.onSpeechReturn?.(aimDir);
        } else {
          shot.vel.copy(scatterHeading(state, incoming).setLength(speed));
          shot.speechTurnLeft = TURN_HOLD;
        }
        wave.touched = true;
        this.recordContacts(wave, 1);
        // Limit concurrent audio tails for dense barrages, not actual contacts.
        const cue = wave.age - state.lastCue >= .10;
        if (cue) state.lastCue = wave.age;
        onTurn?.({ command, point, incoming, outgoing: shot.vel.clone().normalize(), radius, cue });
      } };
    };
  }

  /** After bolts and flame arrows have resolved, including the last beat of a pulse. */
  public finishProjectileStep(): void {
    for (const { wave } of this.redirectSteps) {
      if (wave.age >= frontGone(wave) && !wave.touched) this.reportMiss(wave);
    }
    this.redirectSteps.length = 0;
  }

  private reportMiss(wave: SpeechWave): void {
    this.report(wave.command, wave.surface || wave.occluded ? 'cover' : 'miss');
  }

  public report(command: SpeechCommand, reason: NonNullable<SpeechStatus['hint']>): void {
    this.feedback = { command, reason };
    this.feedbackLeft = 1.42;
  }

  public recordContacts(wave: SpeechWave, added: number): void {
    const count = (this.counts.get(wave) ?? 0) + added;
    this.counts.set(wave, count);
    this.feedback = { command: wave.command, count };
    this.feedbackLeft = 1.42;
  }

  public cancelWindups(): void {
    for (let i = this.flights.length - 1; i >= 0; i--) {
      if (this.flights[i].age < 0) this.flights.splice(i, 1);
    }
  }

  public clearCast(): void {
    this.flights.length = 0;
    this.redirectSteps.length = 0;
    this.returnTarget = null;
    this.activeFreeze = null;
    this.caption = this.feedback = null;
    this.captionLeft = this.feedbackLeft = 0;
  }

  public reset(): void {
    this.clearCast();
    for (const command of SPEECH_ORDER) this.cooldowns[command] = 0;
  }

  public status(
    selected: SpeechCommand,
    hasMana: boolean,
    binding: SpeechMotion | null,
    distance: number,
    bindingLeft: number,
    silenceLeft = 0,
    weakenLeft = 0,
  ): SpeechStatus {
    const feedback = this.feedback?.command === selected ? this.feedback : null;
    return {
      selected,
      casting: this.flights.map(wave => wave.command),
      binding,
      cooldowns: { ...this.cooldowns },
      hasMana,
      distance,
      bindingLeft,
      silenceLeft,
      weakenLeft,
      freezeLeft: this.activeFreeze?.remaining ?? 0,
      caption: this.caption,
      hint: feedback && 'reason' in feedback ? feedback.reason : null,
      contactCount: feedback && 'count' in feedback ? feedback.count : 0,
    };
  }
}

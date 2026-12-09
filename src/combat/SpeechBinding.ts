import { Vector3 } from 'three';
import { CURSED_SPEECH as S, type SpeechBindingCommand } from '../spells/CursedSpeechConfig.ts';

const EPS = 1e-6;
const smooth = (t: number): number => t * t * (3 - 2 * t);
export type SpeechCollision = (pos: Vector3, vel: Vector3, radius: number, normal: Vector3) => boolean;
export interface CrushSurfaceContact { point: Vector3; normal: Vector3; speed: number }

/** At most one physical titah owns the body. Silence lives separately;
 * Blast Away uses the real impact/launch path rather than prescribed motion. */
export class SpeechBinding {
  public age = 0;
  public landed = false;
  public damageTicks = 0;
  public readonly anchor: Vector3;
  public readonly axis = new Vector3();
  private readonly normal = new Vector3();
  private readonly probe = new Vector3();
  private fall = 0;
  private crushContact: CrushSurfaceContact | null = null;

  /** Contact is latched for this cast, not every subsequent floor probe. */
  public get crushImpact(): CrushSurfaceContact | null { return this.crushContact; }

  public readonly command: SpeechBindingCommand;

  constructor(command: SpeechBindingCommand, source: Vector3, target: Vector3, direction: Vector3) {
    this.command = command;
    this.anchor = target.clone();
    if (command === 'come_here') this.axis.subVectors(source, target);
    else this.axis.subVectors(target, source).setY(0);
    if (this.axis.lengthSq() < EPS) this.axis.copy(direction).setY(0);
    if (this.axis.lengthSq() < EPS) this.axis.set(0, 0, -1);
    this.axis.normalize();
    if (command === 'launch') this.fall = -S.launchSpeed;
    if (command === 'crush') this.fall = S.crushStartFall;
  }

  public get sleepLeft(): number { return this.command === 'sleep' ? Math.max(0, S.sleepTime - this.age) : 0; }
  public get timeLeft(): number { return this.command === 'crush' ? Math.max(0, S.crushTime - this.age) : this.sleepLeft; }
  public get rejectsImpact(): boolean { return this.command === 'stop' || this.command === 'run_away'; }

  public outOfRange(distanceSq: number): boolean {
    if (this.command === 'dont_move') return distanceSq >= S.dontMoveRange ** 2;
    if (this.command === 'stop') return distanceSq >= S.stopRange ** 2;
    return false;
  }

  public step(dt: number, pos: Vector3, vel: Vector3, radius: number, collide: SpeechCollision, realDt = dt, player?: Vector3): boolean {
    const previous = this.age;
    if (this.command === 'crush') return this.stepCrush(dt, pos, vel, radius, collide);
    this.age += this.command === 'sleep' ? realDt : dt;
    if (this.command === 'launch') return this.stepLaunch(dt, pos, vel, radius, collide);
    if (this.command === 'come_here') {
      if (!player || dt <= 0) return false;
      this.axis.subVectors(player, pos);
      const distance = this.axis.length();
      const gap = distance - S.pullGap;
      if (gap <= EPS) return true;
      this.axis.divideScalar(distance);
      const travel = Math.min(gap, dt * Math.min(S.pullSpeed, Math.max(54, gap * 8)));
      vel.copy(this.axis).multiplyScalar(travel / dt);
      return this.sweep(travel, pos, vel, radius, collide) || travel >= gap - EPS;
    }

    vel.set(0, 0, 0);
    if (this.command === 'sleep') {
      const span = dt > 0 ? Math.min(realDt, Math.max(0, S.sleepTime - previous)) : 0;
      if (this.landed && span > 0) {
        this.probe.copy(pos).y -= .065;
        // Only keep the body parked while a solid supporting surface is
        // actually under it. A roof might move or be cut away mid-order.
        this.landed = collide(this.probe, vel, radius, this.normal) && this.normal.y > .24;
        if (this.landed) pos.copy(this.probe);
        else this.fall = 0;
      }
      if (!this.landed && span > 0) {
        const travel = this.fallDistance(span, S.gravity, S.fallSpeed);
        vel.y = -this.fall;
        const steps = Math.max(1, Math.ceil(travel / (radius * .5)));
        for (let i = 0; i < steps; i++) {
          pos.y -= travel / steps;
          if (collide(pos, vel, radius, this.normal) && this.normal.y > .24) {
            this.landed = true;
            vel.set(0, 0, 0);
            break;
          }
        }
      }
      return this.age + EPS >= S.sleepTime;
    }
    if (this.command === 'run_away') {
      const t = Math.min(1, this.age / S.retreatTime), from = Math.min(1, previous / S.retreatTime);
      const travel = S.retreatDistance * (smooth(t) - smooth(from));
      if (travel > 0) {
        vel.copy(this.axis).multiplyScalar(travel / dt);
        if (this.sweep(travel, pos, vel, radius, collide)) {
          vel.set(0, 0, 0);
          return true;
        }
      }
      return t >= 1 - EPS;
    }
    return false;
  }

  private sweep(travel: number, pos: Vector3, vel: Vector3, radius: number, collide: SpeechCollision): boolean {
    const steps = Math.max(1, Math.ceil(travel / (radius * .5)));
    for (let i = 0; i < steps; i++) {
      this.probe.copy(pos).addScaledVector(this.axis, travel / steps);
      pos.copy(this.probe);
      if (collide(pos, vel, radius, this.normal) || pos.distanceToSquared(this.probe) > EPS ** 2) return true;
    }
    return false;
  }

  /** Signed vertical integration, accelerating to terminal velocity. */
  private fallDistance(dt: number, gravity: number, terminal: number): number {
    const accelerating = Math.min(dt, Math.max(0, (terminal - this.fall) / gravity));
    const speed = this.fall + gravity * accelerating;
    const travel = (this.fall + speed) * .5 * accelerating + speed * (dt - accelerating);
    this.fall = speed;
    return travel;
  }

  private stepLaunch(dt: number, pos: Vector3, vel: Vector3, radius: number, collide: SpeechCollision): boolean {
    if (dt <= 0) return false;
    const steps = Math.max(1, Math.ceil(dt * (Math.abs(this.fall) + dt * S.launchGravity) / (radius * .5)));
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      const travel = this.fallDistance(h, S.launchGravity, S.launchFallSpeed);
      vel.set(0, -this.fall, 0);
      const intendedY = pos.y - travel;
      pos.y = intendedY;
      const hit = collide(pos, vel, radius, this.normal);
      if (travel > 0 && hit && this.normal.y > .24) {
        this.landed = true;
        vel.set(0, 0, 0);
        return true;
      }
      // A low roof or the arena ceiling truncates ascent. It isn't a
      // landing, so gravity takes over on the following substep.
      if (travel < 0 && (pos.y < intendedY - EPS || (hit && this.normal.y < -.24))) this.fall = 0;
    }
    return false;
  }

  private outsideCrush(pos: Vector3): boolean {
    return (pos.x - this.anchor.x) ** 2 + (pos.z - this.anchor.z) ** 2 >= S.crushRadius ** 2;
  }

  private stepCrush(dt: number, pos: Vector3, vel: Vector3, radius: number, collide: SpeechCollision): boolean {
    if (this.outsideCrush(pos)) return true;
    const span = Math.min(dt, S.crushTime - this.age);
    if (span <= 0) return this.age + EPS >= S.crushTime;
    const maxFall = Math.min(S.crushFallSpeed, this.fall + S.crushGravity * span);
    const steps = Math.max(1, Math.ceil(span * Math.hypot(vel.x, vel.z, maxFall) / (radius * .5)));
    const h = span / steps, drag = Math.exp(-S.crushDrag * h), travelFactor = (1 - drag) / S.crushDrag;
    for (let i = 0; i < steps; i++) {
      pos.x += vel.x * travelFactor;
      pos.z += vel.z * travelFactor;
      // Keep pressing into the floor, but don't suspend the Boss if its
      // remaining horizontal motion carries it off the edge of a roof.
      const falling = !this.landed;
      pos.y -= falling ? this.fallDistance(h, S.crushGravity, S.crushFallSpeed) : .045;
      const vx = vel.x * drag, vz = vel.z * drag;
      vel.set(vx, -this.fall, vz);
      this.landed = collide(pos, vel, radius, this.normal) && this.normal.y > .24;
      if (this.outsideCrush(pos)) return true; // no slam or damage beyond the rim
      if (this.landed) {
        if (falling && !this.crushContact) {
          const speed = this.fall * this.normal.y - vx * this.normal.x - vz * this.normal.z;
          if (speed > EPS) this.crushContact = { point: pos.clone().addScaledVector(this.normal, -radius), normal: this.normal.clone(), speed };
        }
        this.fall = vel.y = 0;
      }
      this.age += h;
      this.damageTicks = Math.floor((this.age + EPS) / S.crushInterval);
    }
    return this.age + EPS >= S.crushTime;
  }
}

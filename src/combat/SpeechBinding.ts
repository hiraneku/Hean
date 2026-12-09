import { Vector3 } from 'three';
import { CURSED_SPEECH as S, type SpeechCommand } from '../spells/CursedSpeechConfig.ts';

const EPS = 1e-6;
const smooth = (t: number): number => t * t * (3 - 2 * t);
export type SpeechCollision = (pos: Vector3, vel: Vector3, radius: number, normal: Vector3) => boolean;

/** This is forced movement, not a combat launch: no knockback queue,
 * collision damage, terrain break, or slam/hitstop. */
export class SpeechBinding {
  public age = 0;
  public landed = false;
  private blocked = false;
  private fall = 0;
  public readonly axis = new Vector3();
  private readonly normal = new Vector3();
  private readonly probe = new Vector3();

  public readonly command: SpeechCommand;

  constructor(command: SpeechCommand, source: Vector3, target: Vector3, direction: Vector3) {
    this.command = command;
    this.axis.subVectors(target, source).setY(0);
    if (this.axis.lengthSq() < EPS) this.axis.copy(direction).setY(0);
    if (this.axis.lengthSq() < EPS) this.axis.set(0, 0, -1);
    this.axis.normalize();
  }

  public get sleepLeft(): number { return this.command === 'sleep' ? Math.max(0, S.sleepTime - this.age) : 0; }
  public get rejectsImpact(): boolean { return this.command === 'stop' || this.command === 'run_away'; }

  public outOfRange(distanceSq: number): boolean {
    if (this.command === 'dont_move') return distanceSq >= S.dontMoveRange ** 2;
    if (this.command === 'stop') return distanceSq >= S.stopRange ** 2;
    return false;
  }

  public step(dt: number, pos: Vector3, vel: Vector3, radius: number, collide: SpeechCollision, sleepDt = dt): boolean {
    const previous = this.age;
    this.age += this.command === 'sleep' ? sleepDt : dt;
    vel.set(0, 0, 0);
    if (this.command === 'sleep') {
      const span = dt > 0 ? Math.min(sleepDt, Math.max(0, S.sleepTime - previous)) : 0;
      if (this.landed && span > 0) {
        this.probe.copy(pos).y -= .065;
        // A roof can move or disappear after landing. Only keep the body
        // parked while a solid supporting surface is actually under it.
        this.landed = collide(this.probe, vel, radius, this.normal) && this.normal.y > .24;
        if (this.landed) pos.copy(this.probe);
        else this.fall = 0;
      }
      if (!this.landed && span > 0) {
        const accelerating = Math.min(span, (S.fallSpeed - this.fall) / S.gravity);
        const speed = this.fall + S.gravity * accelerating;
        const travel = (this.fall + speed) * .5 * accelerating + speed * (span - accelerating);
        this.fall = speed;
        vel.y = -speed;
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
      if (!this.blocked && travel > 0) {
        vel.copy(this.axis).multiplyScalar(travel / dt);
        const steps = Math.max(1, Math.ceil(travel / (radius * .5)));
        for (let i = 0; i < steps; i++) {
          pos.addScaledVector(this.axis, travel / steps);
          if (collide(pos, vel, radius, this.normal)) {
            this.blocked = true;
            vel.set(0, 0, 0);
            break;
          }
        }
      }
      return this.blocked || t >= 1 - EPS;
    }
    return false;
  }
}

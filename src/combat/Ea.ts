import { EA, type EaStatus } from '../spells/EaConfig.ts';
import type { EaPath, EaSweep } from './EaSweep.ts';

const TIME_EPS = 1e-7;

export type EaFrame =
  | { phase: 'summon' | 'draw'; age: number }
  | { phase: 'release' | 'wake'; age: number; path: EaPath; front: number; bossContact: boolean };

/** Single cast and cooldown across both decks. The release is world-locked and
 * survives loadout/aim changes. Only the ritual can be interrupted. */
export class Ea {
  private remaining = 0;
  public frame: EaFrame | null = null;

  public status(hasMana: boolean): EaStatus {
    return { phase: this.frame?.phase ?? null, cooldown: this.remaining / EA.cooldown, hasMana };
  }

  public tryBegin(allowed: boolean, hasMana: boolean): boolean {
    if (!allowed || !hasMana || this.frame || this.remaining > 1e-6) return false;
    this.frame = { phase: 'summon', age: 0 };
    this.remaining = EA.cooldown;
    return true;
  }

  public cancelRitual(): void {
    if (this.frame?.phase === 'summon' || this.frame?.phase === 'draw') this.frame = null;
  }

  public reset(): void {
    this.frame = null;
    this.remaining = 0;
  }

  public step(dt: number, cooldownRate: number, lockPath: () => EaPath): EaSweep | null {
    this.remaining = Math.max(0, this.remaining - dt * cooldownRate);
    const f = this.frame;
    if (!f || dt <= 0) return null;
    f.age += dt;
    if (f.phase === 'summon') {
      if (f.age + TIME_EPS >= EA.summonTime) this.frame = { phase: 'draw', age: Math.max(0, f.age - EA.summonTime) };
    } else if (f.phase === 'draw') {
      if (f.age + TIME_EPS >= EA.drawTime) {
        // Release at the end of this sim tick: the next sweep samples the actual
        // target and bolt segments for that same tick, never a guessed position.
        this.frame = { phase: 'release', age: 0, path: lockPath(), front: 0, bossContact: false };
      }
    } else if (f.phase === 'release') {
      const from = f.front;
      f.front = Math.min(f.path.length, from + EA.speed * dt);
      const endTime = (f.front - from) / (EA.speed * dt);
      if (f.front === f.path.length) {
        f.phase = 'wake';
        f.age = dt * (1 - endTime);
      }
      return { path: f.path, from, to: f.front, endTime };
    } else if (f.age >= EA.wakeTime) {
      this.frame = null;
    }
    return null;
  }
}

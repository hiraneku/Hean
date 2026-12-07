import { MathUtils, Vector2 } from 'three';

export type DelugeImpactContact = 'air' | 'terrain';

interface Beat {
  contact: DelugeImpactContact;
  center: Vector2;
  intensity: number;
  age: number;
  seed: number;
}

const DURATION = { air: .12, terrain: .25 };
const AIR_BEFORE_TERRAIN = .084;

/** Keep the two ink beats distinct even when one simulation step sweeps both
 * contacts. Only the presentation is sequenced: the impact itself is not delayed. */
export class DelugeImpactFrames {
  private active: Beat | null = null;
  private pendingTerrain: Beat | null = null;

  public strike(contact: DelugeImpactContact, center: Vector2, intensity: number): void {
    if (intensity <= 0) return;
    const beat = { contact, center: center.clone(), intensity: Math.min(1, intensity), age: 0, seed: Math.random() * 100 };
    if (contact === 'terrain' && this.active?.contact === 'air' && this.active.age < AIR_BEFORE_TERRAIN) {
      this.pendingTerrain = beat;
    } else {
      this.active = beat;
      this.pendingTerrain = null;
    }
  }

  public update(dt: number): void {
    const beat = this.active;
    if (!beat) return;
    beat.age += dt;
    if (this.pendingTerrain && beat.age >= AIR_BEFORE_TERRAIN) {
      this.active = this.pendingTerrain;
      this.pendingTerrain = null;
    } else if (beat.age >= DURATION[beat.contact]) {
      this.active = null;
    }
  }

  public sample() {
    const beat = this.active;
    if (!beat) return null;
    const { contact, center, age, intensity, seed } = beat;
    // Same black & white/stippled silhouettes as a projectile hit. The
    // terrain snap holds its black plate, then dissolves through gilded ink.
    if (contact === 'air') {
      return { center, intensity, seed, mode: age < .054 ? 1 : 4, fade: 1 - MathUtils.smoothstep(age, .054, DURATION.air) };
    }
    const mode = age < .036 ? 2 : age < .092 ? 3 : 61;
    return { center, intensity, seed, mode, fade: 1 - MathUtils.smoothstep(age, .092, DURATION.terrain) };
  }

  public clear(): void {
    this.active = null;
    this.pendingTerrain = null;
  }
}

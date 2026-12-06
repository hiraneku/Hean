import * as THREE from 'three';
import type { AudioSystem } from '../engine/AudioSystem';
import {
  DELUGE_RELICS, DELUGE_SHOT_COUNT, DELUGE_SITES, DELUGE_WAVES, ROYAL_DELUGE,
  delugeFrame, delugeFreeHeading, delugeSiteNormal, placeDelugeSite, planDelugeOpenings, planDelugeShots,
} from '../spells/gateOfBabylon/RoyalDelugePlan.ts';
import type { DelugeFrame, DelugeShot, DelugeWave } from '../spells/gateOfBabylon/RoyalDelugePlan.ts';
import { gateVariantSpec } from '../spells/gateOfBabylon/GateOfBabylonConfig.ts';
import { buildRevealTimeline } from '../spells/gateOfBabylon/GateOrbitMath.ts';
import { royalRelicDisplayRotation } from '../spells/gateOfBabylon/GateView.ts';
import { royalLaunchHeading } from '../spells/gateOfBabylon/RoyalGuidance.ts';
import type { RoyalAimMode, RoyalLaunchPlan } from '../spells/gateOfBabylon/RoyalGuidance.ts';
import type { GraphicsQuality, RoyalDelugeHud } from '../types/game';
import type { GateOfBabylonVFX, GoldenGateHandle } from '../vfx/GateOfBabylonVFX.ts';
import { RoyalDelugeBurst } from '../vfx/RoyalDelugeBurst.ts';
import type { ArenaWorld } from '../world/ArenaWorld';
import type { MagicBolt, ProjectileSystem } from './ProjectileSystem';

interface DelugeAim {
  mode: RoyalAimMode;
  focus: THREE.Vector3;
}

interface DelugeAnchor {
  center: THREE.Vector3;
  normal: THREE.Vector3;
  radius: number;
  portal: GoldenGateHandle;
}

interface Cast {
  frame: DelugeFrame;
  aim: DelugeAim;
  anchors: DelugeAnchor[];
  drawing: Set<MagicBolt>;
  drawOrder: DelugeShot[];
  age: number;
  opened: number;
  next: number;
  wave: number;
  fired: number;
}

/** A depth-ordered awakening and seven passes on one cast clock. */
export class RoyalDeluge {
  private readonly gates: GateOfBabylonVFX;
  private readonly world: Pick<ArenaWorld, 'raycast' | 'checkSphereHit'>;
  private readonly projectiles: Pick<ProjectileSystem, 'spawnBolt' | 'bossTarget' | 'removeBoltByRef' | 'spawnDelugeRim'>;
  private readonly audio: Pick<AudioSystem, 'playRoyalDelugeSeal' | 'playRoyalDelugeRipple' | 'playRoyalDelugeWave' | 'playGateOfBabylonGlint' | 'playGateOfBabylonLaunch'>;
  private readonly muzzle: RoyalDelugeBurst;
  private readonly onWave?: (wave: DelugeWave) => void;
  private readonly ray = new THREE.Vector3();
  private readonly turn = new THREE.Quaternion();
  private cast: Cast | null = null;
  private cooldown = 0;

  constructor(
    scene: THREE.Scene,
    gates: GateOfBabylonVFX,
    world: RoyalDeluge['world'],
    projectiles: RoyalDeluge['projectiles'],
    audio: RoyalDeluge['audio'],
    onWave?: (wave: DelugeWave) => void,
  ) {
    this.gates = gates;
    this.world = world;
    this.projectiles = projectiles;
    this.audio = audio;
    this.onWave = onWave;
    this.muzzle = new RoyalDelugeBurst(scene, 'royal-deluge-crown-muzzle');
  }

  /** Brief casting gesture only. The player doesn't channel with their hands for the whole rain. */
  public get opening(): number {
    return this.cast ? 1 - THREE.MathUtils.smoothstep(this.cast.age, .24, ROYAL_DELUGE.firstFireAt) : 0;
  }

  /** Lower the idle hand-sigil out of the portal lanes, especially in portrait. */
  public get viewmodelClearance(): number {
    const cast = this.cast;
    if (!cast) return 0;
    const t = cast.age;
    return THREE.MathUtils.smoothstep(t, 0, .12) *
      (1 - THREE.MathUtils.smoothstep(t, ROYAL_DELUGE.durationSeconds + .09, ROYAL_DELUGE.durationSeconds + ROYAL_DELUGE.settleSeconds));
  }

  public get hud(): RoyalDelugeHud {
    const cast = this.cast;
    const fired = cast?.fired ?? 0;
    const active = !!cast && fired < DELUGE_SHOT_COUNT;
    const remaining = cast && active ? Math.max(0, ROYAL_DELUGE.durationSeconds - cast.age) : 0;
    // A domain can accelerate cooldown, but the spent portals must retire
    // before another cast can reserve this same bank.
    const settle = cast ? ROYAL_DELUGE.durationSeconds + ROYAL_DELUGE.settleSeconds - cast.age : 0;
    return {
      active, remaining, fired, opened: cast?.opened ?? 0,
      cooldown: Math.max(this.cooldown, settle), wave: cast?.wave ?? 0,
      lockedAim: cast && active ? cast.aim.mode : null,
    };
  }

  public setQuality(quality: GraphicsQuality): void {
    this.muzzle.setQuality(quality);
  }

  public update(
    dt: number, cooldownRate: number, pressed: boolean, canCast: boolean, canAfford: boolean,
    camera: THREE.PerspectiveCamera, caster: THREE.Vector3, readAim: () => DelugeAim,
  ): boolean {
    this.cooldown = Math.max(0, this.cooldown - dt * cooldownRate);
    const started = pressed && canCast && canAfford && !this.cast && this.cooldown === 0;
    if (started) this.start(delugeFrame(camera, caster), caster, readAim());

    const cast = this.cast;
    if (cast) {
      const stepStart = cast.age;
      cast.age += dt;
      while (cast.next < cast.drawOrder.length && cast.drawOrder[cast.next].drawAt <= cast.age) {
        this.drawRelic(cast, cast.drawOrder[cast.next++], stepStart);
      }
      this.muzzle.update(dt);
      if (cast.age >= ROYAL_DELUGE.durationSeconds + ROYAL_DELUGE.settleSeconds) this.abort();
    }
    return started;
  }

  /** Match end/reset clears pending draws; already-launched projectiles still belong to combat. */
  public abort(): void {
    if (this.cast) {
      for (const bolt of this.cast.drawing) this.projectiles.removeBoltByRef(bolt);
      for (const anchor of this.cast.anchors) this.gates.closePortal(anchor.portal);
    }
    this.cast = null;
    this.muzzle.clear();
  }

  public reset(): void {
    this.abort();
    this.cooldown = 0;
  }

  public dispose(): void {
    this.abort();
    this.muzzle.dispose();
  }

  private start(frame: DelugeFrame, caster: THREE.Vector3, aim: DelugeAim): void {
    const sites = DELUGE_SITES.map(site => {
      const center = new THREE.Vector3();
      const lensRadius = placeDelugeSite(site, frame, center);
      // Move toward the eye along the same ray to avoid stone or ground.
      // Scale by distance on that ray so this cannot crowd another aperture.
      this.ray.subVectors(center, frame.eye);
      const distance = this.ray.length();
      this.ray.divideScalar(distance);
      const min = .48 / this.ray.dot(frame.forward);
      const hit = this.world.raycast(frame.eye, this.ray, distance + .6);
      const floor = this.ray.y < 0 && frame.eye.y > .78 ? (frame.eye.y - .78) / -this.ray.y : distance;
      let near = Math.max(min, Math.min(distance, floor, hit ? hit.distance - .92 : distance));
      center.copy(frame.eye).addScaledVector(this.ray, near);
      if (this.world.checkSphereHit(center, .56)) {
        near = Math.max(min, near * .68);
        center.copy(frame.eye).addScaledVector(this.ray, near);
      }
      // The curved wall holds its aperture planes even as the caster turns.
      const normal = delugeSiteNormal(site, frame);
      if (this.ray.subVectors(aim.focus, center).dot(normal) < 0) normal.negate();
      const radius = lensRadius * near / distance;
      return { center, normal, radius };
    });
    const openings = planDelugeOpenings(sites, caster);
    const score = planDelugeShots(openings);
    const firstRelics = new Map(score.slice(0, sites.length).map(({ slot, variant }) => [slot, variant]));
    const cast: Cast = {
      frame, aim, anchors: new Array<DelugeAnchor>(sites.length), drawing: new Set(),
      drawOrder: score.sort((a, b) => a.drawAt - b.drawAt || a.fireAt - b.fireAt),
      age: 0, next: 0, opened: 0, wave: 0, fired: 0,
    };
    // Reserve the whole bank at once, but each shared lens has its own age.
    // The last (furthest) lip finishes expanding right on the first release.
    for (const [rank, { slot, at, phase }] of openings.entries()) {
      const anchor = sites[slot];
      const pan = Math.tanh(DELUGE_SITES[slot].x * 1.4);
      const last = rank === openings.length - 1;
      const end = ROYAL_DELUGE.durationSeconds + ROYAL_DELUGE.portalTailSeconds + (1 - phase) * ROYAL_DELUGE.closingSweepSeconds;
      const portal = this.gates.openPortal(anchor.center, anchor.normal, {
        bank: 'deluge', scale: anchor.radius, delay: at, life: end - at,
        seed: 7 + slot * 17, variant: firstRelics.get(slot)!,
        onOpen: point => {
          cast.opened++;
          this.projectiles.spawnDelugeRim(point, anchor.normal, anchor.radius, rank % 3 === 0 || last ? .62 : .24);
          if (rank % 7 === 0 || last) this.audio.playRoyalDelugeRipple(phase, pan);
        },
      });
      cast.anchors[slot] = { ...anchor, portal };
    }
    this.cast = cast;
    this.cooldown = ROYAL_DELUGE.cooldownSeconds;
    this.audio.playRoyalDelugeSeal();
  }

  private direction(cast: Cast, shot: DelugeShot, point: THREE.Vector3): RoyalLaunchPlan {
    const { frame, aim } = cast;
    if (aim.mode === 'homing') {
      const target = this.projectiles.bossTarget?.();
      if (target) {
        return {
          mode: aim.mode,
          direction: royalLaunchHeading(
            point, target, DELUGE_RELICS[shot.variant].speed, shot.bank, shot.pass > 0 && shot.variant !== 'royal' ? frame.up : frame.right, frame.forward,
          ),
        };
      }
    }
    const direction = delugeFreeHeading(point, aim.focus, frame, shot);
    return { direction: direction.lengthSq() > 1e-6 ? direction : frame.forward.clone(), mode: aim.mode };
  }

  private drawRelic(cast: Cast, shot: DelugeShot, stepStart: number): void {
    const anchor = cast.anchors[shot.slot];
    const { frame } = cast;
    const site = DELUGE_SITES[shot.slot];
    const { variant } = shot;
    const spec = gateVariantSpec(variant);
    const tune = DELUGE_RELICS[variant];
    const beat = DELUGE_WAVES[shot.wave];
    const crown = variant === 'royal';
    const pan = Math.tanh(site.x * 1.4);
    const side = pan < 0 ? -1 : 1;
    // Reuse the same open aperture on the next draw. Stage against the cast
    // clock so flight inherits the exact release substep at any frame rate.
    const reload = shot.pass > 0;
    this.gates.setPortalRelic(anchor.portal, variant, reload);
    if (reload) this.projectiles.spawnDelugeRim(anchor.center, anchor.normal, anchor.radius, crown ? 1.32 : shot.accent ? .30 : .18);
    const timeline = buildRevealTimeline({ ...beat, start: shot.drawAt - stepStart, peekHold: shot.peekHold });
    const lean = variant === 'sword' ? -.18 * side : variant === 'spear' ? .20 * side : -.09 * side;
    const roll = crown ? -.34 : (shot.pass % 2 ? -lean : lean) + Math.sin(shot.seed * 1.7) * .27;
    const display = royalRelicDisplayRotation(frame.rotation, side, variant)
      .premultiply(this.turn.setFromAxisAngle(frame.forward, roll));
    const offset = frame.right.clone().multiplyScalar(-side * anchor.radius * (crown ? .13 : .16));
    if (crown) {
      // Present the broad blade from the lower half of its lip, clear of HUD;
      // the displayed offset eases away during the snap back to the aperture.
      offset.addScaledVector(frame.up, -.73 * anchor.radius);
      this.audio.playRoyalDelugeSeal(true);
    }

    const bolt = this.projectiles.spawnBolt({
      team: 'player', style: 'royal_weapon', weaponVariant: variant, royalDeluge: true,
      origin: anchor.center, direction: this.direction(cast, shot, anchor.center).direction, speed: tune.speed, damage: tune.damage,
      knockbackForce: tune.knockback, radius: spec.radius, maxAge: ROYAL_DELUGE.maxFlightSeconds,
      visualScale: spec.modelScale * (crown ? 4.32 : 2.1),
      explosiveScale: crown ? 4.8 : 1.15,
      trailWidth: tune.width, trailAge: tune.trail,
      royalReveal: {
        timeline, displayRotation: display, displayOffset: offset,
        maxDrawSpan: anchor.radius * (crown ? 2.54 : 1.77),
        parkAtPeek: !crown,
        revealDistance: spec.revealDistance, launchOffset: spec.launchOffset,
        peekDistance: spec.peekDistance * .72,
        windUpPullback: spec.windUpPullback * (crown ? 2.92 : reload ? 1.82 + .085 * shot.pass : 1.37),
        hoverAmplitude: spec.hoverAmplitude,
        peekTilt: spec.peekTilt,
        anchor: () => anchor.center,
        aim: point => this.direction(cast, shot, point),
        orientAperture: (_point, direction, pose) => {
          // Clear the front even if a guided target has crossed behind the array.
          if (anchor.normal.dot(direction) < .42) direction.lerp(anchor.normal, .69).normalize();
          this.gates.aimPortal(anchor.portal, anchor.normal, pose.charge);
          return anchor.normal;
        },
        onPeek: () => {
          this.gates.glintPortal(anchor.portal);
          if (shot.accent) {
            this.projectiles.spawnDelugeRim(anchor.center, anchor.normal, anchor.radius, crown ? .9 : .35);
            this.audio.playGateOfBabylonGlint(variant, pan, 'deluge');
          }
        },
        onLaunch: (point, direction) => {
          cast.drawing.delete(bolt);
          cast.fired++;
          this.gates.pulsePortal(anchor.portal);
          if (cast.wave < shot.wave + 1) {
            cast.wave = shot.wave + 1;
            this.audio.playRoyalDelugeWave(shot.wave, pan);
            this.onWave?.(shot.wave);
          }
          if (shot.lead) {
            const emphasis = crown ? 1.17 : (shot.accent ? .46 : .25) * (1 + shot.pass * .014);
            const pitch = crown ? .92 : 1 + .09 * Math.sin(shot.seed * 5.81);
            this.audio.playGateOfBabylonLaunch(variant, pan, emphasis, 'deluge', pitch);
          }
          if (crown) this.muzzle.ignite(point, direction, 'muzzle', anchor.radius * 1.61);
        },
      },
    });
    cast.drawing.add(bolt);
  }
}

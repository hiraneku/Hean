import * as THREE from 'three';
import type { AudioSystem } from '../engine/AudioSystem';
import {
  DELUGE_CROWN, DELUGE_DRAW_ORDER, DELUGE_RELICS, DELUGE_SHOTS, DELUGE_SITES, DELUGE_WAVES, ROYAL_DELUGE,
  delugeFrame, delugeFreeHeading, placeDelugeSite,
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
  age: number;
  next: number;
  wave: number;
  fired: number;
}

/** All mouths open on one beat in the Armory renderer; only the weapon draws are staggered. */
export class RoyalDeluge {
  private readonly gates: GateOfBabylonVFX;
  private readonly world: Pick<ArenaWorld, 'raycast' | 'checkSphereHit'>;
  private readonly projectiles: Pick<ProjectileSystem, 'spawnBolt' | 'bossTarget' | 'removeBoltByRef'>;
  private readonly audio: Pick<AudioSystem, 'playRoyalDelugeSeal' | 'playRoyalDelugeWave' | 'playGateOfBabylonGlint' | 'playGateOfBabylonLaunch'>;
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
    return this.cast ? 1 - THREE.MathUtils.smoothstep(this.cast.age, .15, ROYAL_DELUGE.firstFireAt) : 0;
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
    const remaining = cast && fired < DELUGE_SHOTS.length ? Math.max(0, ROYAL_DELUGE.durationSeconds - cast.age) : 0;
    const active = remaining > 0;
    return {
      active, remaining, fired,
      cooldown: this.cooldown, wave: cast?.wave ?? 0,
      lockedAim: cast && active ? cast.aim.mode : null,
    };
  }

  public setQuality(quality: GraphicsQuality): void {
    this.muzzle.setQuality(quality);
  }

  public update(
    dt: number, cooldownRate: number, pressed: boolean, canCast: boolean, canAfford: boolean,
    view: { camera: THREE.PerspectiveCamera; firstPerson: boolean; touchControls: boolean }, readAim: () => DelugeAim,
  ): boolean {
    this.cooldown = Math.max(0, this.cooldown - dt * cooldownRate);
    const started = pressed && canCast && canAfford && !this.cast && this.cooldown === 0;
    if (started) this.start(delugeFrame(view.camera, view.firstPerson, view.touchControls), readAim());

    const cast = this.cast;
    if (cast) {
      const stepStart = cast.age;
      cast.age += dt;
      while (cast.next < DELUGE_DRAW_ORDER.length && DELUGE_DRAW_ORDER[cast.next].drawAt <= cast.age) {
        this.drawRelic(cast, DELUGE_DRAW_ORDER[cast.next++], stepStart);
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

  private start(frame: DelugeFrame, aim: DelugeAim): void {
    const anchors = DELUGE_SITES.map((site, index) => {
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
      // Parallel to the committed camera plane, not billboarded as the player moves.
      const normal = frame.forward.clone();
      if (this.ray.subVectors(aim.focus, center).dot(normal) < 0) normal.negate();
      const radius = lensRadius * near / distance;
      const portal = this.gates.openPortal(center, normal, {
        bank: 'deluge', scale: radius, delay: 0,
        life: ROYAL_DELUGE.durationSeconds + ROYAL_DELUGE.portalTailSeconds,
        seed: 7 + index * 17,
        variant: index === DELUGE_CROWN.slot ? 'royal' : 'spear',
      });
      return { center, normal, radius, portal };
    });
    this.cast = { frame, aim, anchors, drawing: new Set(), age: 0, next: 0, wave: 0, fired: 0 };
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
            point, target, DELUGE_RELICS[shot.variant].speed, shot.bank, shot.wave === 2 ? frame.up : frame.right, frame.forward,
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
    const crown = shot.wave === 3;
    const pan = frame.touchLandscape ? site.touchLane[0] : site.x;
    const side = pan < 0 ? -1 : 1;
    // The portal is already open. Stage the relic on the cast clock, so flight
    // inherits the exact launch substep even when frames aren't equally spaced.
    const timeline = buildRevealTimeline({ start: shot.drawAt - stepStart, ...beat });
    const lean = shot.wave === 0 ? .23 * side : shot.wave === 1 ? -.27 * side : -.09 * side;
    const roll = crown ? .23 : lean + Math.sin(shot.seed * 1.7) * .14;
    const display = royalRelicDisplayRotation(frame.rotation, side, variant)
      .premultiply(this.turn.setFromAxisAngle(frame.forward, roll));
    const offset = frame.right.clone().multiplyScalar(-side * anchor.radius * (crown ? .13 : .16));
    this.gates.setPortalRelic(anchor.portal, variant);
    if (crown) this.audio.playRoyalDelugeSeal(true);

    const bolt = this.projectiles.spawnBolt({
      team: 'player', style: 'royal_weapon', weaponVariant: variant, royalDeluge: true,
      origin: anchor.center, direction: this.direction(cast, shot, anchor.center).direction, speed: tune.speed, damage: tune.damage,
      knockbackForce: crown ? 36 : 2.5, radius: spec.radius, maxAge: spec.maxAge,
      visualScale: spec.modelScale * (crown ? 3.85 : 2.1),
      explosiveScale: crown ? 2.9 : 1.15,
      trailWidth: tune.width, trailAge: tune.trail,
      royalReveal: {
        timeline, displayRotation: display, displayOffset: offset,
        maxDrawSpan: anchor.radius * (crown ? 2.54 : 2.03),
        revealDistance: spec.revealDistance, launchOffset: spec.launchOffset,
        peekDistance: spec.peekDistance * .72,
        windUpPullback: spec.windUpPullback * (crown ? 2.78 : shot.wave === 2 ? 1.92 : 1.37),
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
          if (shot.accent) this.audio.playGateOfBabylonGlint(variant, pan);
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
          this.audio.playGateOfBabylonLaunch(variant, pan, crown ? .97 : shot.accent ? .51 : .37, 'deluge');
          if (crown) this.muzzle.ignite(point, direction, 'muzzle', anchor.radius * 1.48);
        },
      },
    });
    cast.drawing.add(bolt);
  }
}

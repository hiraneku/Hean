import * as THREE from 'three';
import type { AudioSystem } from '../engine/AudioSystem';
import {
  DELUGE_FINALE, DELUGE_RELICS, DELUGE_RELIC_TOTAL, DELUGE_SITES, DELUGE_WAVES, ROYAL_DELUGE,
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
import { DelugeSwordFX } from '../vfx/DelugeSwordFX.ts';
import type { DelugeSkyTarget } from '../vfx/DelugeSkyView';
import type { ArenaWorld } from '../world/ArenaWorld';
import type { MagicBolt, ProjectileSystem } from './ProjectileSystem';
import { delugeContactAge, delugeTipY, lockDelugeSword, refreshDelugeSurface, sweptDelugeBladeHits } from './DelugeSwordFall.ts';
import type { DelugeSwordFall, DelugeSwordImpact, DelugeSwordTargetMotion } from './DelugeSwordFall';
import { offscreenLookAngle } from './TargetSight.ts';

// Bound the unit disc's vertical extent even at full opening and recoil.
const BARRAGE_LIP_SCALE = 1.3;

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
  fall: DelugeSwordFall | null;
  descentCue: boolean;
  airHit: boolean;
  impactAt: number | null;
  expectedImpactAt: number;
}

interface DelugeHooks {
  onWave?: (wave: DelugeWave) => void;
  onSwordAirHit?: () => void;
  onSwordImpact?: (impact: DelugeSwordImpact) => void;
}

/** A depth-ordered awakening and seven passes on one cast clock. */
export class RoyalDeluge {
  private readonly gates: GateOfBabylonVFX;
  private readonly world: Pick<ArenaWorld, 'raycast' | 'checkSphereHit' | 'arenaHalfSize' | 'maxAltitude'>;
  private readonly projectiles: Pick<ProjectileSystem, 'spawnBolt' | 'bossTarget' | 'removeBoltByRef' | 'spawnDelugeRim'>;
  private readonly audio: Pick<AudioSystem, 'playRoyalDelugeSeal' | 'playRoyalDelugeRipple' | 'playRoyalDelugeWave' | 'playGateOfBabylonGlint' | 'playGateOfBabylonLaunch' |
    'playDelugeSwordSeal' | 'playDelugeSwordDescent' | 'playDelugeSwordImpact' | 'cancelDelugeSword'>;
  private readonly finisher: DelugeSwordFX;
  private readonly hooks: DelugeHooks;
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
    hooks: DelugeHooks = {},
  ) {
    this.gates = gates;
    this.world = world;
    this.projectiles = projectiles;
    this.audio = audio;
    this.hooks = hooks;
    this.finisher = new DelugeSwordFX(scene);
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
      (1 - THREE.MathUtils.smoothstep(t, (cast.impactAt ?? cast.expectedImpactAt) + .08, (cast.impactAt ?? cast.expectedImpactAt) + ROYAL_DELUGE.settleSeconds));
  }

  public get hud(): RoyalDelugeHud {
    const cast = this.cast;
    const fired = cast?.fired ?? (this.finisher.hasAftermath ? DELUGE_RELIC_TOTAL : 0);
    const active = !!cast && cast.impactAt === null;
    const remaining = cast && active ? Math.max(0, cast.expectedImpactAt - cast.age) : 0;
    // Domain acceleration cannot reserve a second sword while one is falling.
    const settle = cast ? (cast.impactAt ?? cast.expectedImpactAt) + ROYAL_DELUGE.settleSeconds - cast.age : 0;
    const finale = this.finisher.hasAftermath ? 'landed' : cast?.fall ? cast.descentCue ? 'descending' : 'opening' : null;
    return {
      active, remaining, fired, opened: cast?.opened ?? 0,
      cooldown: Math.max(this.cooldown, settle), wave: cast?.wave ?? 0,
      finale, lockedAim: cast && active ? cast.aim.mode : null,
    };
  }

  public get skyTarget(): DelugeSkyTarget | null {
    const cast = this.cast;
    return cast?.impactAt === null ? cast.fall : null;
  }

  public lookAngle(camera: THREE.PerspectiveCamera): number | null {
    return this.finisher.readLookPoint(this.ray) ? offscreenLookAngle(camera, this.ray) : null;
  }

  public setQuality(quality: GraphicsQuality): void {
    this.finisher.setQuality(quality);
  }

  public setFlashScale(scale: number): void {
    this.finisher.setFlashScale(scale);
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
    }
    return started;
  }

  /** After the boss, projectiles, and terrain have stepped, sweep the moving
   * blade against the boss, then resolve the independent tip/terrain contact. */
  public stepFinisher(
    dt: number, camera: THREE.PerspectiveCamera, caster: THREE.Vector3, bossMotion?: DelugeSwordTargetMotion,
  ): void {
    this.updateAftermath(dt);
    const cast = this.cast;
    if (!cast || cast.age < DELUGE_FINALE.gateAt) return;
    if (cast.impactAt !== null) {
      if (cast.age >= cast.impactAt + ROYAL_DELUGE.settleSeconds) this.abort(true);
      return;
    }
    if (!cast.fall) {
      // Homing chooses the live boss only once, as the sky opens. Free retains
      // the original aimed column rather than following the camera mid-cast.
      const target = cast.aim.mode === 'homing' ? this.projectiles.bossTarget?.() : null;
      // Include the whole lip of each barrage portal, not just its centre.
      const barrageTop = Math.max(...cast.anchors.map(({ center, radius }) => center.y + radius * BARRAGE_LIP_SCALE));
      cast.fall = lockDelugeSword(this.world, target?.pos ?? cast.aim.focus, caster, cast.frame.forward, {
        eye: camera.position, barrageTop,
      });
      // No curtain lip can share the finale frame, even at a step boundary.
      for (const { portal } of cast.anchors) this.gates.closePortal(portal);
      this.finisher.open(cast.fall);
      const right = this.ray.set(1, 0, 0).applyQuaternion(camera.quaternion);
      const pan = cast.fall.gate.clone().sub(camera.position).normalize().dot(right);
      this.audio.playDelugeSwordSeal(pan * .84);
      cast.wave = DELUGE_WAVES.length + 1;
    } else {
      refreshDelugeSurface(this.world, cast.fall);
    }
    const fall = cast.fall;
    const age = cast.age - DELUGE_FINALE.gateAt;
    const contactAge = delugeContactAge(fall);
    cast.expectedImpactAt = DELUGE_FINALE.gateAt + contactAge;
    const tip = delugeTipY(fall, age);
    const descending = age >= DELUGE_FINALE.gateLead;
    if (descending && !cast.descentCue) {
      cast.descentCue = true;
      this.audio.playDelugeSwordDescent();
    }
    const contact = descending && age >= contactAge - 1e-9;
    this.finisher.sampleDescent(fall, age, contact ? fall.surface.point.y : tip);
    if (descending && !cast.airHit && bossMotion && this.hooks.onSwordAirHit &&
      sweptDelugeBladeHits(this.world, fall, this.finisher.bladeProfile, bossMotion, age, dt, contactAge)) {
      cast.airHit = true;
      this.hooks.onSwordAirHit();
    }
    if (contact) {
      cast.impactAt = cast.age;
      cast.fired = DELUGE_RELIC_TOTAL;
      this.finisher.land(fall.surface);
      this.audio.playDelugeSwordImpact();
      this.hooks.onSwordImpact?.({ ...fall.surface, heading: fall.heading, airHit: cast.airHit });
    }
  }

  /** Used after a finishing KO too, without running game logic behind the results. */
  public updateAftermath(dt: number): void {
    this.finisher.updateAftermath(dt);
  }

  /** Clear unfired draws; an actual landing can settle over the results screen. */
  public abort(keepAftermath = false): void {
    if (this.cast) {
      for (const bolt of this.cast.drawing) this.projectiles.removeBoltByRef(bolt);
      for (const anchor of this.cast.anchors) this.gates.closePortal(anchor.portal);
    }
    this.cast = null;
    if (!keepAftermath || !this.finisher.hasAftermath) {
      this.finisher.clear();
      this.audio.cancelDelugeSword();
    }
  }

  public reset(): void {
    this.abort();
    this.cooldown = 0;
  }

  public dispose(): void {
    this.abort();
    this.finisher.dispose();
  }

  private start(frame: DelugeFrame, caster: THREE.Vector3, aim: DelugeAim): void {
    this.finisher.clear();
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
      fall: null, descentCue: false, airHit: false, impactAt: null, expectedImpactAt: ROYAL_DELUGE.durationSeconds,
    };
    // Reserve the whole bank at once, but each shared lens has its own age.
    // The last (furthest) lip finishes expanding right on the first release.
    for (const [rank, { slot, at, phase }] of openings.entries()) {
      const anchor = sites[slot];
      const pan = Math.tanh(DELUGE_SITES[slot].x * 1.4);
      const last = rank === openings.length - 1;
      const end = ROYAL_DELUGE.lastFireAt + ROYAL_DELUGE.portalTailSeconds + (1 - phase) * ROYAL_DELUGE.closingSweepSeconds;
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
            point, target, DELUGE_RELICS[shot.variant].speed, shot.bank, shot.pass > 0 ? frame.up : frame.right, frame.forward,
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
    const pan = Math.tanh(site.x * 1.4);
    const side = pan < 0 ? -1 : 1;
    // Reuse the same open aperture on the next draw. Stage against the cast
    // clock so flight inherits the exact release substep at any frame rate.
    const reload = shot.pass > 0;
    this.gates.setPortalRelic(anchor.portal, variant, reload);
    if (reload) this.projectiles.spawnDelugeRim(anchor.center, anchor.normal, anchor.radius, shot.accent ? .30 : .18);
    const timeline = buildRevealTimeline({ ...beat, start: shot.drawAt - stepStart, peekHold: shot.peekHold });
    const lean = variant === 'sword' ? -.18 * side : variant === 'spear' ? .20 * side : -.09 * side;
    const roll = (shot.pass % 2 ? -lean : lean) + Math.sin(shot.seed * 1.7) * .27;
    const display = royalRelicDisplayRotation(frame.rotation, side, variant)
      .premultiply(this.turn.setFromAxisAngle(frame.forward, roll));
    const offset = frame.right.clone().multiplyScalar(-side * anchor.radius * .16);

    const bolt = this.projectiles.spawnBolt({
      team: 'player', style: 'royal_weapon', weaponVariant: variant, royalDeluge: true,
      origin: anchor.center, direction: this.direction(cast, shot, anchor.center).direction, speed: tune.speed, damage: tune.damage,
      knockbackForce: tune.knockback, radius: spec.radius, maxAge: ROYAL_DELUGE.maxFlightSeconds,
      visualScale: spec.modelScale * 2.1,
      explosiveScale: 1.15,
      trailWidth: tune.width, trailAge: tune.trail,
      royalReveal: {
        timeline, displayRotation: display, displayOffset: offset,
        maxDrawSpan: anchor.radius * 1.77,
        parkAtPeek: true,
        revealDistance: spec.revealDistance, launchOffset: spec.launchOffset,
        peekDistance: spec.peekDistance * .72,
        windUpPullback: spec.windUpPullback * (reload ? 1.82 + .085 * shot.pass : 1.37),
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
            this.projectiles.spawnDelugeRim(anchor.center, anchor.normal, anchor.radius, .35);
            this.audio.playGateOfBabylonGlint(variant, pan, 'deluge');
          }
        },
        onLaunch: () => {
          cast.drawing.delete(bolt);
          cast.fired++;
          this.gates.pulsePortal(anchor.portal);
          if (cast.wave < shot.wave + 1) {
            cast.wave = shot.wave + 1;
            this.audio.playRoyalDelugeWave(shot.wave, pan);
            this.hooks.onWave?.(shot.wave);
          }
          if (shot.lead) {
            const emphasis = (shot.accent ? .46 : .25) * (1 + shot.pass * .014);
            const pitch = 1 + .09 * Math.sin(shot.seed * 5.81);
            this.audio.playGateOfBabylonLaunch(variant, pan, emphasis, 'deluge', pitch);
          }
        },
      },
    });
    cast.drawing.add(bolt);
  }
}

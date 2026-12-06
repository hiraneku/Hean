import * as THREE from 'three';
import type { AudioSystem } from '../engine/AudioSystem';
import {
  DELUGE_RELICS, DELUGE_SHOTS, DELUGE_WAVES, ROYAL_DELUGE,
  delugeFrame, delugeFreeHeading, placeDelugeSite,
} from '../spells/gateOfBabylon/RoyalDelugePlan.ts';
import type { DelugeFrame, DelugeShot, DelugeWave } from '../spells/gateOfBabylon/RoyalDelugePlan.ts';
import { gateVariantSpec } from '../spells/gateOfBabylon/GateOfBabylonConfig.ts';
import { buildRevealTimeline } from '../spells/gateOfBabylon/GateOrbitMath.ts';
import { royalRelicDisplayRotation } from '../spells/gateOfBabylon/GateView.ts';
import { royalLaunchHeading } from '../spells/gateOfBabylon/RoyalGuidance.ts';
import type { RoyalAimMode, RoyalLaunchPlan } from '../spells/gateOfBabylon/RoyalGuidance.ts';
import type { GraphicsQuality, RoyalDelugeHud } from '../types/game';
import { RoyalDelugeVFX } from '../vfx/RoyalDelugeVFX.ts';
import type { DelugeAperture } from '../vfx/RoyalDelugeVFX.ts';
import type { ArenaWorld } from '../world/ArenaWorld';
import type { MagicBolt, ProjectileSystem } from './ProjectileSystem';

interface DelugeAim {
  mode: RoyalAimMode;
  focus: THREE.Vector3;
}

interface RelicAnchor extends DelugeAperture {
  shot: DelugeShot;
  display: THREE.Quaternion;
  profileOffset: THREE.Vector3;
  bolt?: MagicBolt;
}

interface Cast {
  frame: DelugeFrame;
  aim: DelugeAim;
  anchors: RelicAnchor[];
  age: number;
  releaseAge: number;
  wave: number;
  fired: number;
  retract: number;
}

const RETRACT_SECONDS = .24;
const PITCH_AXIS = new THREE.Vector3(1, 0, 0);

/** A charged, world-anchored score. Deluge never spends mana until committed. */
export class RoyalDeluge {
  private readonly world: Pick<ArenaWorld, 'raycast' | 'checkSphereHit'>;
  private readonly projectiles: Pick<ProjectileSystem, 'spawnBolt' | 'bossTarget' | 'removeBoltByRef'>;
  private readonly audio: Pick<AudioSystem, 'playRoyalDelugeSeal' | 'playRoyalDelugeWave' | 'playGateOfBabylonGlint' | 'playGateOfBabylonLaunch'>;
  private readonly vfx: RoyalDelugeVFX;
  private readonly onWave?: (wave: DelugeWave) => void;
  private readonly ray = new THREE.Vector3();
  private readonly candidate = new THREE.Vector3();
  private readonly turn = new THREE.Quaternion();
  private cast: Cast | null = null;
  private cooldown = 0;
  private needsRelease = false;

  constructor(
    scene: THREE.Scene,
    world: RoyalDeluge['world'],
    projectiles: RoyalDeluge['projectiles'],
    audio: RoyalDeluge['audio'],
    onWave?: (wave: DelugeWave) => void,
  ) {
    this.world = world;
    this.projectiles = projectiles;
    this.audio = audio;
    this.onWave = onWave;
    this.vfx = new RoyalDelugeVFX(scene);
  }

  public get charge(): number {
    return this.drawing ? Math.min(1, this.cast!.age / ROYAL_DELUGE.chargeSeconds) : 0;
  }

  public get isPresenting(): boolean {
    return this.drawing || (this.cast?.releaseAge ?? -1) >= 0;
  }

  private get drawing(): boolean {
    return this.cast !== null && this.cast.releaseAge < 0 && this.cast.retract === 0;
  }

  public get hud(): RoyalDelugeHud {
    const committed = (this.cast?.releaseAge ?? -1) >= 0;
    return {
      charge: this.charge, cooldown: this.cooldown,
      wave: committed ? this.cast!.wave : 0, fired: committed ? this.cast!.fired : 0, committed,
      lockedAim: committed ? this.cast!.aim.mode : null,
    };
  }

  public setQuality(quality: GraphicsQuality): void {
    this.vfx.setQuality(quality);
  }

  public update(
    dt: number, cooldownRate: number, held: boolean, canCast: boolean, canAfford: boolean,
    camera: THREE.PerspectiveCamera, firstPerson: boolean, readAim: () => DelugeAim,
  ): boolean {
    this.cooldown = Math.max(0, this.cooldown - dt * cooldownRate);
    let didCommit = false;
    if ((!canCast || !canAfford) && this.drawing) this.cancelCharge();

    if (canCast && canAfford && !this.needsRelease && this.cooldown === 0) {
      if (held && !this.drawing && (!this.cast || this.cast.retract > 0)) {
        this.start(delugeFrame(camera, firstPerson), readAim());
      } else if (this.drawing) {
        const cast = this.cast!;
        cast.frame = delugeFrame(camera, firstPerson);
        cast.aim = readAim();
        this.place(cast);
        if (!held) {
          if (this.charge === 1) {
            this.commit(cast);
            didCommit = true;
          } else {
            this.cancelCharge();
          }
        }
      }
    }
    // An early release counts as a release; disruption while held does not.
    if (!held) this.needsRelease = false;

    const cast = this.cast;
    if (!cast) return didCommit;
    const ageBefore = cast.age;
    const releaseBefore = cast.releaseAge;
    cast.age += dt;
    if (cast.releaseAge >= 0) cast.releaseAge += dt;
    if (cast.retract > 0) cast.retract += dt;
    if (cast.retract >= RETRACT_SECONDS || cast.releaseAge >= ROYAL_DELUGE.endAt) {
      this.cast = null;
      this.vfx.clear();
      return didCommit;
    }
    if (this.drawing) {
      if (ageBefore < .32 && cast.age >= .32) this.audio.playRoyalDelugeSeal(1);
      if (ageBefore < ROYAL_DELUGE.chargeSeconds && this.charge === 1) this.audio.playRoyalDelugeSeal(2);
    }
    if (releaseBefore >= 0 && releaseBefore < ROYAL_DELUGE.crownOpenAt && cast.releaseAge >= ROYAL_DELUGE.crownOpenAt) {
      this.audio.playRoyalDelugeSeal(3);
    }
    this.vfx.sample(dt, cast.age, cast.releaseAge, 1 - THREE.MathUtils.smoothstep(cast.retract, 0, RETRACT_SECONDS));
    return didCommit;
  }

  public cancelCharge(immediate = false): void {
    if (!this.drawing) return;
    const cast = this.cast!;
    this.removeDrawnRelics(cast);
    this.needsRelease = true;
    if (immediate) {
      this.cast = null;
      this.vfx.clear();
    } else {
      cast.retract = .001;
    }
  }

  /** Match end/reset must never leave pending shots to fire into the next duel. */
  public abort(): void {
    this.needsRelease ||= this.drawing;
    if (this.cast) this.removeDrawnRelics(this.cast);
    this.cast = null;
    this.vfx.clear();
  }

  public reset(): void {
    this.abort();
    this.cooldown = 0;
  }

  public dispose(): void {
    this.abort();
    this.vfx.dispose();
  }

  private start(frame: DelugeFrame, aim: DelugeAim): void {
    const cast: Cast = {
      frame, aim, age: 0, releaseAge: -1, wave: 0, fired: 0, retract: 0,
      anchors: DELUGE_SHOTS.map(shot => ({
        shot, center: new THREE.Vector3(), normal: new THREE.Vector3(), radius: 1,
        display: new THREE.Quaternion(), profileOffset: new THREE.Vector3(),
      })),
    };
    this.cast = cast;
    this.place(cast);
    for (const anchor of cast.anchors) {
      const shot = anchor.shot;
      if (shot.wave === 3) continue; // No crown hanging in the air while charging.
      anchor.bolt = this.drawRelic(cast, anchor);
    }
    this.audio.playRoyalDelugeSeal(0);
  }

  private place(cast: Cast): void {
    const { frame } = cast;
    for (const anchor of cast.anchors) {
      const shot = anchor.shot;
      const radius = placeDelugeSite(shot, frame, anchor.center);
      // Keep true launch mouths on the player's side of solid cover; backdrop
      // lenses are occluded by ordinary depth-testing instead of being moved.
      this.ray.subVectors(anchor.center, frame.eye);
      const distance = this.ray.length();
      this.ray.divideScalar(distance);
      const obstruction = this.world.raycast(frame.eye, this.ray, distance + .8);
      const limit = obstruction ? Math.max(.7, obstruction.distance - .95) : distance;
      anchor.center.copy(frame.eye).addScaledVector(this.ray, Math.min(distance, limit));
      anchor.center.y = Math.max(.86, anchor.center.y);
      anchor.radius = radius * Math.max(.27, Math.min(1, limit / distance));
      const spec = gateVariantSpec(shot.variant);
      if (this.world.checkSphereHit(anchor.center, spec.radius * .88)) {
        // Ground clamping can bring a lens against a low plinth. Try the near
        // side again at eye height; the swept exit still tests for overlap.
        this.candidate.copy(frame.eye).addScaledVector(this.ray, Math.min(4, limit * .62));
        this.candidate.y = Math.max(.86, this.candidate.y);
        if (!this.world.checkSphereHit(this.candidate, spec.radius * .88)) anchor.center.copy(this.candidate);
      }
      const aim = this.direction(cast, anchor, anchor.center, false).direction;
      const awayFromEye = this.ray.subVectors(anchor.center, frame.eye).normalize();
      if (awayFromEye.dot(aim) < 0) awayFromEye.negate();
      anchor.normal.copy(aim).lerp(awayFromEye, .55).normalize();
      const side = shot.x < 0 ? -1 : 1;
      anchor.profileOffset.copy(frame.right).multiplyScalar(-side * anchor.radius * (shot.wave === 3 ? .27 : .19))
        .addScaledVector(frame.up, -.061 * anchor.radius);
      anchor.profileOffset.addScaledVector(anchor.normal, -anchor.profileOffset.dot(anchor.normal));
      anchor.display.copy(royalRelicDisplayRotation(frame.rotation, side, shot.variant));
      const lean = shot.wave === 0 ? .28 * side : shot.wave === 1 ? -.34 * side : -.08 * side;
      const roll = shot.wave === 3 ? .23 : lean + Math.sin(shot.seed * 1.7) * .15;
      anchor.display.premultiply(this.turn.setFromAxisAngle(frame.forward, roll));
      const staged = anchor.bolt?.stagedReveal;
      if (staged) staged.hoverRotation.copy(anchor.display).multiply(this.turn.setFromAxisAngle(PITCH_AXIS, -staged.peekTilt));
    }
    this.vfx.place(frame, cast.anchors);
  }

  private direction(cast: Cast, anchor: RelicAnchor, point: THREE.Vector3, live: boolean): RoyalLaunchPlan {
    const { frame, aim } = cast;
    const { shot } = anchor;
    if (aim.mode === 'homing' && live) {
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

  private commit(cast: Cast): void {
    this.cooldown = ROYAL_DELUGE.cooldownSeconds;
    cast.releaseAge = 0;
    this.vfx.commit(cast.frame, cast.aim.focus);
    for (const anchor of cast.anchors) {
      const { shot } = anchor;
      const score = DELUGE_WAVES[shot.wave];
      if (shot.wave === 3) anchor.bolt = this.drawRelic(cast, anchor);
      const reveal = anchor.bolt?.stagedReveal;
      if (!reveal) continue;
      // Keep the current pose/time; only replace the infinite held peek with
      // the scheduled pull-back and release. Physics owns the last substep.
      reveal.timeline.launchAt = reveal.age + shot.fireAt;
      reveal.timeline.snapStart = reveal.timeline.launchAt - score.snap;
      reveal.timeline.windupStart = reveal.timeline.snapStart - score.windUp;
    }
  }

  private removeDrawnRelics(cast: Cast): void {
    for (const anchor of cast.anchors) {
      if (anchor.bolt?.stagedReveal) this.projectiles.removeBoltByRef(anchor.bolt);
      anchor.bolt = undefined;
    }
  }

  private drawRelic(cast: Cast, anchor: RelicAnchor): MagicBolt {
    const { shot } = anchor;
    const variant = shot.variant;
    const spec = gateVariantSpec(variant);
    const tune = DELUGE_RELICS[variant];
    const crown = shot.wave === 3;
    const score = DELUGE_WAVES[shot.wave];
    const timeline = buildRevealTimeline({
      start: shot.opensAt + score.drawDelay, drawIn: score.drawTime, peekHold: Infinity, windUp: 0, snap: 0,
    });
    const launchDir = this.direction(cast, anchor, anchor.center, false).direction;
    return this.projectiles.spawnBolt({
      team: 'player', style: 'royal_weapon', weaponVariant: variant, royalDeluge: true,
      origin: anchor.center, direction: launchDir, speed: tune.speed, damage: tune.damage,
      knockbackForce: crown ? 36 : 2.5, radius: spec.radius, maxAge: spec.maxAge,
      visualScale: spec.modelScale * (crown ? 3.85 : shot.tier === 2 ? 2.1 : 1.74),
      explosiveScale: crown ? 2.9 : 1.15,
      trailWidth: tune.width, trailAge: tune.trail,
      royalReveal: {
        timeline, displayRotation: anchor.display, displayOffset: anchor.profileOffset,
        maxDrawSpan: anchor.radius * (crown ? 2.62 : shot.tier === 2 ? 2.53 : 2.16),
        revealDistance: spec.revealDistance, launchOffset: spec.launchOffset,
        peekDistance: spec.peekDistance * (crown ? .70 : .78),
        windUpPullback: spec.windUpPullback * (crown ? 2.85 : shot.wave === 2 ? 2.01 : 1.44),
        hoverAmplitude: spec.hoverAmplitude,
        peekTilt: spec.peekTilt,
        anchor: () => anchor.center,
        aim: point => this.direction(cast, anchor, point, cast.releaseAge >= 0),
        orientAperture: (_point, direction) => {
          // If a guided target crossed behind the cast, use the front of the
          // aperture first; guidance curves the shot after the swept exit.
          if (anchor.normal.dot(direction) < .42) {
            direction.lerp(anchor.normal, .69).normalize();
          }
          return anchor.normal;
        },
        onPeek: () => {
          if (crown || (shot.tier === 2 && shot.depth < 20)) this.audio.playGateOfBabylonGlint(variant, shot.x);
        },
        onLaunch: (point, direction) => {
          cast.fired++;
          if (cast.wave < shot.wave + 1) {
            cast.wave = shot.wave + 1;
            this.audio.playRoyalDelugeWave(shot.wave, shot.x);
            this.onWave?.(shot.wave);
          }
          if (shot.accentPan !== undefined) this.audio.playGateOfBabylonLaunch(variant, shot.accentPan, crown ? .91 : .47);
          if (crown) this.vfx.igniteMuzzle(point, direction, anchor.radius * 1.52);
          anchor.bolt = undefined;
        },
      },
    });
  }
}

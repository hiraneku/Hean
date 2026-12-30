import * as THREE from 'three';
import type { GraphicsQuality, Team } from '../types/game';
import type { ArenaWorld } from '../world/ArenaWorld';
import type { DestructionSystem } from '../world/DestructionSystem';
import type { ExplosionSystem } from '../vfx/ExplosionSystem';
import type { AudioSystem } from '../engine/AudioSystem';
import type { HexShieldSystem } from '../vfx/HexShieldSystem';
import type { InfinityVeilSystem } from '../vfx/InfinityVeilSystem.ts';
import { RibbonTrail } from '../vfx/RibbonTrail';
import { RoyalArtifactTrail } from '../vfx/RoyalArtifactTrail';
import { RoyalGoldDust } from '../vfx/RoyalGoldDust';
import { DelugeStrikeFX } from '../vfx/DelugeStrikeFX';
import type { DelugeSurface } from '../spells/gateOfBabylon/RoyalDelugePlan';
import { relicExitClearance, RoyalRelicForge } from '../vfx/RoyalRelicForge';
import type { ForgedRelic } from '../vfx/RoyalRelicForge';
import { DELUGE_BOLT_BUDGET, DELUGE_DISPERSE_SECONDS, DELUGE_RELIC_COUNTS, DELUGE_RELICS, DELUGE_SITES, delugeRelicVariant } from '../spells/gateOfBabylon/RoyalDelugePlan';
import { gateVariantSpec } from '../spells/gateOfBabylon/GateOfBabylonConfig';
import type { RoyalWeaponVariant } from '../spells/gateOfBabylon/GateOfBabylonConfig';
import { resolveRoyalFlightMode, steerRoyalVelocity } from '../spells/gateOfBabylon/RoyalGuidance';
import type { RoyalFlightMode, RoyalLaunchPlan } from '../spells/gateOfBabylon/RoyalGuidance';
import {
  resolveRevealStage,
  sampleRevealPose,
  stageProgress,
} from '../spells/gateOfBabylon/GateOrbitMath';
import type { RevealPose, RevealTimeline } from '../spells/gateOfBabylon/GateOrbitMath';
import { correctHomingApproach, steerSoftHoming } from './HomingFlight';
import type { FlightTarget } from './HomingFlight';
import { playerBoltContactRadius } from './FlightContact';
import { eaSphereContact, type EaVolume } from './EaSweep';
import { isInsideFreezeZone, type FreezeTimeZone } from './CursedSpeech';
import type { BoogieTargetCandidate } from '../spells/BoogieWoogieConfig.ts';
import type { BoxObstacle } from '../types/game.ts';
import { speechSteeringTime, traceSpeechFlight, type SpeechProjectile, type SpeechTurnProbe } from './SpeechProjectile';

export type { RoyalWeaponVariant };

const STANDARD_BOLT_BUDGET = 181;
const RELIC_PITCH_AXIS = new THREE.Vector3(1, 0, 0);
const revealTurn = new THREE.Quaternion();
const revealStep = new THREE.Quaternion();

export type BoltStyle =
  | 'fireball'
  | 'arcane_lance'
  | 'pink_orb'
  | 'curved_arc'
  | 'cataclysm_orb'
  | 'sky_meteor'
  | 'royal_weapon';

export interface RoyalWeaponRevealOptions {
  timeline: RevealTimeline;
  displayRotation: THREE.Quaternion;
  /** An in-plane profile offset; it eases back to zero before the swept release. */
  displayOffset?: THREE.Vector3;
  /** Deluge's armed curtain holds its pose until each relic's own wind-up. */
  parkAtPeek?: boolean;
  maxDrawSpan: number;
  revealDistance: number;
  launchOffset: number;
  peekDistance: number;
  windUpPullback: number;
  hoverAmplitude: number;
  peekTilt: number;
  /** The aperture is a live world anchor, not the spawn-time snapshot. */
  anchor: (lookback: number) => THREE.Vector3 | null;
  aim: (point: THREE.Vector3) => RoyalLaunchPlan;
  orientAperture: (point: THREE.Vector3, direction: THREE.Vector3, pose: RevealPose) => THREE.Vector3;
  onPeek: (point: THREE.Vector3) => void;
  onLaunch: (point: THREE.Vector3, direction: THREE.Vector3) => void;
}

interface StagedRoyalWeaponReveal extends RoyalWeaponRevealOptions {
  age: number;
  readonly origin: THREE.Vector3;
  readonly baseScale: number;
  peekFired: boolean;
  readonly drawDirection: THREE.Vector3;
  readonly hoverRotation: THREE.Quaternion;
  trailOnRelease?: { width: number; age: number };
}

export interface BoltSweepContact {
  kind: 'body' | 'shield' | 'nullify';
  point: THREE.Vector3;
}

export type PlayerSweepResolver = (
  bolt: MagicBolt,
  end: THREE.Vector3,
  wallDistance: number,
  stepStart: number,
  stepEnd: number,
) => BoltSweepContact | null;

interface ProjectileTurnStep {
  probe: SpeechTurnProbe;
  resolveBossContact?: PlayerSweepResolver;
}

interface BoltTraceFrame {
  cameraPos: THREE.Vector3;
  dt: number;
  eaVolume: EaVolume | null | undefined;
  eaSparks: number;
  speech: ProjectileTurnStep | undefined;
}

export interface MagicBolt extends SpeechProjectile {
  active: boolean;
  id: number;
  team: Team;
  style: BoltStyle;
  weaponVariant?: RoyalWeaponVariant;
  /** A Deluge relic uses the same sweep, but never builds Armory Treasury. */
  royalDeluge?: boolean;
  stagedReveal: StagedRoyalWeaponReveal | null;
  royalModel?: ForgedRelic;
  /** First trace includes the short exit from the aperture so it can't hop over cover. */
  royalExit?: THREE.Vector3;
  /** A guided relic can reacquire after a transient loss; manual stays straight. */
  royalTracking: RoyalFlightMode;
  royalDustToNext: number;
  speed: number;
  damage: number;
  knockbackForce: number;
  radius: number;
  age: number;
  maxAge: number;
  homingStrength: number;
  curveAxis: THREE.Vector3;
  curveStrength: number;
  dispersed: boolean;
  disperseAge: number;
  disperseDuration: number;
  disperseBaseScale: THREE.Vector3;
  piercesDefense: boolean;
  heavyOrb: boolean;
  speechReturned?: boolean;
  erased?: boolean;
  /** Progressive mitigation accumulated while a piercing bolt tears through the Player's sacrificial Hex stack. */
  aegisLayerHits?: number;
  /** Prism counters keep a live aim target and can disrupt an orbiting Funnel on contact. */
  aegisTarget?: FlightTarget;
  aegisCounterShot?: boolean;
  aegisBaseDamage?: number;
  aegisBaseKnockback?: number;
  rawBossDamage?: number;
  weakenScaled?: boolean;
  explosiveScale: number;
  mesh: THREE.Group;
  trail: RibbonTrail | RoyalArtifactTrail | null;
}

interface RoyalImpactEffect {
  group: THREE.Group;
  ring: THREE.Mesh;
  flash: THREE.Mesh;
  rays: THREE.LineSegments;
  extraRing: THREE.Mesh | null;
  ringMat: THREE.MeshBasicMaterial;
  flashMat: THREE.MeshBasicMaterial;
  rayMat: THREE.LineBasicMaterial;
  age: number;
  life: number;
  scale: number;
  variant: RoyalWeaponVariant;
}

export interface MagicBeam {
  /** Unique combat identity, also used to de-duplicate sustained-beam resonance pulses. */
  id: number;
  active: boolean;
  team: Team;
  origin: THREE.Vector3;
  dir: THREE.Vector3;
  length: number;
  fullLength: number;
  maxLength: number;
  radius: number;
  damagePerSecond: number;
  knockbackForce: number;
  age: number;
  maxAge: number;
  massive: boolean;
  group: THREE.Group;
  coreMesh: THREE.Mesh;
  outerMesh: THREE.Mesh;
  flareMesh: THREE.Mesh;
  endFlareMesh: THREE.Mesh;
  muzzleRingMesh: THREE.Mesh;
  coreMat: THREE.MeshBasicMaterial;
  outerMat: THREE.ShaderMaterial;
  flareMat: THREE.MeshBasicMaterial;
  muzzleMat: THREE.MeshBasicMaterial;
  endPoint: THREE.Vector3;
  hitGroundOrWall: boolean;
  hasTriggeredImpact: boolean;
  blockedByShield: boolean;
  shieldBlockAge: number;
  shieldImpactTick: number;
  /** Stable per-instance key and progressive mitigation state for a sacrificial Passive Barrier stack. */
  aegisThreatId?: number;
  aegisLayersHit?: number;
  aegisBaseDamagePerSecond?: number;
  aegisBaseKnockback?: number;
  inClash: boolean;
  weakenScaled?: boolean;
}

export interface BeamClashStepResult {
  active: boolean;
  justStarted: boolean;
  outcome: 'none' | 'player_win' | 'boss_win' | 'draw';
  clashPoint: THREE.Vector3;
  progress: number;
}

export interface BoltSpawnOptions {
  team: Team;
  style?: BoltStyle;
  weaponVariant?: RoyalWeaponVariant;
  royalDeluge?: boolean;
  royalReveal?: RoyalWeaponRevealOptions;
  royalGuided?: boolean;
  maxAge?: number;
  visualScale?: number;
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  speed?: number;
  damage?: number;
  knockbackForce?: number;
  radius?: number;
  homingStrength?: number;
  curveAxis?: THREE.Vector3;
  curveStrength?: number;
  piercesDefense?: boolean;
  heavyOrb?: boolean;
  explosiveScale?: number;
  withTrail?: boolean;
  trailAge?: number;
  trailWidth?: number;
  colorCore?: number;
  colorGlow?: number;
  rawBossDamage?: number;
  weakenScaled?: boolean;
  aegisTarget?: FlightTarget;
  aegisCounterShot?: boolean;
}

export interface BeamSpawnOptions {
  team: Team;
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  maxLength?: number;
  radius?: number;
  duration?: number;
  damagePerSecond?: number;
  knockbackForce?: number;
  massive?: boolean;
  colorCore?: number;
  colorOuter?: number;
  weakenScaled?: boolean;
}

export interface BeamHitCallback {
  onExplosion: (pos: THREE.Vector3, normal: THREE.Vector3, scale: number, massive: boolean) => void;
}

// High-Quality Scrolling Helical Plasma Beam Shader (100% mobile-safe GLSL!)
const BEAM_OUTER_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const BEAM_OUTER_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uColor;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    float fresnel = pow(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.65);
    float spiral1 = sin(vUv.y * 44.0 - uTime * 42.0 + vUv.x * 12.566);
    float spiral2 = sin(vUv.y * 24.0 - uTime * 28.0 - vUv.x * 18.849);
    float bands = smoothstep(0.12, 0.92, spiral1 * 0.6 + spiral2 * 0.4);

    vec3 col = mix(uColor * 1.25, vec3(1.75, 1.85, 2.0), bands * 0.62 + fresnel * 0.34);
    float alpha = (0.42 + bands * 0.52) * fresnel * uOpacity;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

const BOLT_VERT = /* glsl */ `
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

// Section C11: High-Contrast Cel-Shaded Teardrop Fire / Arcane Shader (reference.mp4 f95 & reference2.mp4 f158-f186!)
// Normal-blended so the bold saturated crimson-orange outer rim NEVER washes out against bright daylight sky,
// framing a blazing pure white-yellow anime core with animated flame licks along the tapered comet tail!
const BOLT_CEL_FIRE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uCoreColor;
  uniform vec3 uMidColor;
  uniform vec3 uRimColor;
  uniform float uSpeed;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    float ndv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float ang = atan(vLocalPos.y, vLocalPos.x);

    // Animated anime flame tongues licking back along the tapered teardrop tail
    float w1 = sin(vLocalPos.z * 5.2 + uTime * uSpeed + ang * 3.0);
    float w2 = cos(vLocalPos.z * 9.5 + uTime * (uSpeed * 1.35) - ang * 2.0);
    float flame = (w1 * 0.6 + w2 * 0.4) * 0.5 + 0.5;

    float noseFactor = smoothstep(-2.6, 0.75, vLocalPos.z);
    float heat = ndv * 0.90 + noseFactor * 0.34 - (1.0 - flame) * (1.0 - noseFactor) * 0.26;

    // Crisp 3-band anime cel shading: blazing white-yellow core -> fiery orange mid -> bold crimson rim!
    vec3 col;
    if (ndv < 0.28) {
      col = uRimColor * 1.18;
    } else if (heat < 0.64) {
      col = mix(uRimColor * 1.24, uMidColor * 1.44, smoothstep(0.28, 0.44, ndv));
    } else {
      col = mix(uMidColor * 1.52, uCoreColor * 1.92, smoothstep(0.64, 0.78, heat));
    }

    // Dynamic fiery tail taper so rear tip flickers cleanly like hand-drawn anime fire
    float tailAlpha = smoothstep(-3.1, -1.75, vLocalPos.z + flame * 0.65);
    if (tailAlpha < 0.04) discard;

    gl_FragColor = vec4(col, clamp(tailAlpha, 0.0, 0.98));
  }
`;

// Stylized Cel-Plasma Fireball / Arcane Lance Sheath Shader (SHARED across bolts -> ZERO GC/compile stutter!)
const BOLT_PLASMA_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uCoreColor;
  uniform vec3 uMidColor;
  uniform vec3 uRimColor;
  uniform float uSpeed;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    float ndv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float fresnel = pow(1.0 - ndv, 1.8);

    float ang = atan(vLocalPos.y, vLocalPos.x);
    float w1 = sin(vLocalPos.z * 6.5 + uTime * uSpeed + ang * 3.0);
    float w2 = cos(vLocalPos.z * 11.5 + uTime * (uSpeed * 1.4) - ang * 2.0);
    float ripple = smoothstep(-0.3, 0.85, w1 * 0.55 + w2 * 0.45);
    float nose = smoothstep(-2.0, 1.1, vLocalPos.z);

    // Crisp multi-band anime plasma heat gradient: incandescent core -> saturated mid -> glowing rim
    vec3 col = mix(uRimColor * 1.35, uMidColor * 1.45, smoothstep(0.15, 0.68, ndv + ripple * 0.25));
    col = mix(col, uCoreColor * 1.85, smoothstep(0.55, 0.92, ndv * 0.85 + nose * 0.35));
    col += uRimColor * fresnel * 1.05;

    float alpha = clamp((0.52 + ripple * 0.38 + fresnel * 0.28) * (0.32 + nose * 0.68), 0.0, 0.98);
    gl_FragColor = vec4(col, alpha);
  }
`;

// Swirling Solar-Magma Cataclysm Orb Core & Fresnel Pink-Magenta Shell (reference2.mp4 @ 10.01s!)
const ORB_CORE_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    float ndv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float swirl = sin(vLocalPos.x * 6.0 + uTime * 9.0) * cos(vLocalPos.y * 6.0 - uTime * 7.5) * sin(vLocalPos.z * 6.0 + uTime * 8.0);
    float hot = clamp(ndv * 0.78 + swirl * 0.28 + 0.24, 0.0, 1.0);
    vec3 rimCol = vec3(1.4, 0.4, 0.08);
    vec3 midCol = vec3(1.6, 1.08, 0.25);
    vec3 coreCol = vec3(1.9, 1.85, 1.5);
    vec3 col = mix(rimCol, midCol, smoothstep(0.05, 0.55, hot));
    col = mix(col, coreCol, smoothstep(0.48, 0.92, hot));
    gl_FragColor = vec4(col, 1.0);
  }
`;

const ORB_SHELL_FRAG = /* glsl */ `
  uniform vec3 uRimColor;
  uniform float uTime;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  void main() {
    float ndv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float rim = pow(1.0 - ndv, 2.0);
    float pulse = 0.88 + 0.12 * sin(uTime * 34.0);
    vec3 col = mix(uRimColor * 0.9, vec3(1.6, 1.02, 1.35), rim) * pulse;
    float alpha = clamp(0.18 + rim * 0.8, 0.0, 0.94);
    gl_FragColor = vec4(col, alpha);
  }
`;

// 3B: Faceted Obsidian-Magma Skyfall Meteor Core Shader (dark charred crust split by blazing molten fissures!)
const METEOR_ROCK_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    float ndv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float f1 = abs(sin(vLocalPos.x * 5.2 + vLocalPos.y * 3.8) + cos(vLocalPos.z * 5.6 - vLocalPos.x * 2.9));
    float f2 = abs(sin(vLocalPos.y * 7.4 - vLocalPos.z * 4.6 + 1.2));
    float crack = (1.0 - smoothstep(0.06, 0.32, f1)) * 0.85 + (1.0 - smoothstep(0.05, 0.24, f2)) * 0.65;
    float pulse = 0.88 + 0.12 * sin(uTime * 22.0 + vLocalPos.y * 4.0);

    vec3 darkCrust = vec3(0.11, 0.07, 0.07) + vec3(0.18, 0.06, 0.03) * (1.0 - ndv);
    vec3 magma = mix(vec3(1.55, 0.36, 0.05), vec3(1.98, 1.52, 0.42), smoothstep(0.35, 0.92, crack)) * pulse;
    float heatRim = pow(1.0 - ndv, 2.2) * 1.15;

    vec3 col = mix(darkCrust, magma, clamp(crack, 0.0, 1.0));
    col += vec3(1.45, 0.48, 0.08) * heatRim;
    gl_FragColor = vec4(col, 1.0);
  }
`;

// Section 2.2: Swirling Violet-Indigo & Solar-Gold Mid-Air Beam Clash Sphere Shader (reference.mp4 f10-f18!)
const CLASH_AURA_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    float ndv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float rim = pow(1.0 - ndv, 1.65);
    float swirl = sin(vLocalPos.x * 7.0 + uTime * 18.0) * cos(vLocalPos.y * 7.0 - uTime * 15.0) * sin(vLocalPos.z * 7.0 + uTime * 16.0);
    float band = smoothstep(-0.35, 0.65, swirl);

    vec3 violetRim = vec3(0.72, 0.28, 1.48);
    vec3 cyanGold = mix(vec3(1.65, 0.72, 0.24), vec3(0.45, 1.55, 1.95), uProgress);
    vec3 hotCore = vec3(1.95, 1.90, 1.25);

    vec3 col = mix(violetRim, cyanGold, band * 0.6 + rim * 0.35);
    col = mix(col, hotCore, smoothstep(0.42, 0.88, ndv));
    float alpha = clamp(0.32 + rim * 0.65 + band * 0.25, 0.0, 0.96);
    gl_FragColor = vec4(col, alpha);
  }
`;

interface RoyalImpactPalette {
  ring: [number, number, number];
  flash: [number, number, number];
  ray: [number, number, number];
  life: number;
  ringGrow: number;
  ringSpin: number;
  flashSize: number;
  rayGrow: number;
  raySpin: number;
}

/**
 * Per-relic impact signatures so a spear wound does not look like an axe crater.
 * Colours are HDR (values > 1 feed the bloom bright-pass), matching the rest of
 * the royal VFX language.
 */
const ROYAL_IMPACT_PALETTE: Record<RoyalWeaponVariant, RoyalImpactPalette> = {
  sword: {
    ring: [3.0, 1.48, 0.12],
    flash: [3.2, 2.5, 1.05],
    ray: [2.75, 1.85, 0.52],
    life: 0.28,
    ringGrow: 1.65,
    ringSpin: 9.0,
    flashSize: 0.42,
    rayGrow: 1.8,
    raySpin: 3.8,
  },
  spear: {
    ring: [2.35, 2.0, 1.15],
    flash: [3.35, 2.9, 1.6],
    ray: [2.9, 2.5, 1.35],
    life: 0.22,
    ringGrow: 1.15,
    ringSpin: 14.0,
    flashSize: 0.26,
    rayGrow: 2.6,
    raySpin: 1.2,
  },
  axe: {
    ring: [2.9, 0.95, 0.05],
    flash: [2.6, 1.55, 0.35],
    ray: [2.4, 1.15, 0.22],
    life: 0.38,
    ringGrow: 2.15,
    ringSpin: 4.6,
    flashSize: 0.62,
    rayGrow: 1.45,
    raySpin: 2.1,
  },
  royal: {
    ring: [3.6, 2.15, 0.35],
    flash: [4.0, 3.35, 1.9],
    ray: [3.2, 2.35, 0.85],
    life: 0.44,
    ringGrow: 2.4,
    ringSpin: 11.5,
    flashSize: 0.74,
    rayGrow: 2.05,
    raySpin: 5.5,
  },
};

export class ProjectileSystem {
  private scene: THREE.Scene;
  private world: ArenaWorld;
  private destruction: DestructionSystem;
  private explosions: ExplosionSystem;
  private audio: AudioSystem;

  public bolts: MagicBolt[] = [];
  public beams: MagicBeam[] = [];
  private nextId = 1;
  private globalTime = 0;
  private bossProjectilesFrozen = false;
  private timeFreezeZone: FreezeTimeZone | null = null;
  private bossProjectileTime = 0;

  // Shared Geometries
  private teardropCoreGeo: THREE.BufferGeometry;
  private teardropSheathGeo: THREE.BufferGeometry;
  private lanceCoreGeo: THREE.BufferGeometry;
  private lanceSheathGeo: THREE.BufferGeometry;
  private wakeConeGeo: THREE.BufferGeometry;
  private collarRingGeo: THREE.TorusGeometry;
  private pinkOrbCoreGeo: THREE.SphereGeometry;
  private pinkOrbHaloGeo: THREE.SphereGeometry;
  private orbCoreGeo: THREE.SphereGeometry;
  private orbShellGeo: THREE.SphereGeometry;
  private meteorRockGeo: THREE.IcosahedronGeometry;
  private meteorFlameConeGeo: THREE.BufferGeometry;
  private meteorMachRingGeo: THREE.TorusGeometry;
  private beamCylGeo: THREE.CylinderGeometry;
  private flareGeo: THREE.SphereGeometry;
  private muzzleRingGeo: THREE.RingGeometry;
  private readonly royalImpactPool = new Map<RoyalWeaponVariant, RoyalImpactEffect[]>();
  private royalSpearRingGeo!: THREE.BufferGeometry;
  private royalAxeRingGeo!: THREE.BufferGeometry;
  private royalNeedleRayGeo!: THREE.BufferGeometry;
  private readonly relicForge = new RoyalRelicForge();
  private readonly royalModelPool = new Map<RoyalWeaponVariant, ForgedRelic[]>();
  private readonly royalDust: RoyalGoldDust;
  private delugeBoltCount = 0;
  private readonly delugeDust: RoyalGoldDust;
  private readonly delugeStrikes: DelugeStrikeFX;
  private readonly delugeIncoming = new THREE.Vector3();
  private readonly royalWakeStart = new THREE.Vector3();
  // These scratch vectors are consumed synchronously; callback endpoints stay owned by their callers.
  private readonly boltNextPos = new THREE.Vector3();
  private readonly boltMoveDir = new THREE.Vector3();
  private readonly boltLookTarget = new THREE.Vector3();
  private readonly bossHomingDesired = new THREE.Vector3();
  private readonly royalTrailPool: RoyalArtifactTrail[] = [];
  private readonly fadingRoyalTrails: { trail: RoyalArtifactTrail; remaining: number }[] = [];
  // Trails belong to in-flight weapons, not the entire multi-pass score.
  private readonly maxRoyalTrails = 64;
  private royalQuality: GraphicsQuality = 'balanced';
  private royalImpactRaysGeo: THREE.BufferGeometry;

  // Pre-compiled SHARED Materials (ZERO runtime shader compiles -> silky 60 FPS on mobile!)
  private sharedShaderMats: THREE.ShaderMaterial[] = [];
  // The same lance material is used by both teams. Give hostile draws their
  // own clock without modifying the player's shots or uniforms.
  private readonly bossShaderMats = new Map<THREE.ShaderMaterial, THREE.ShaderMaterial>();
  private matFireCore: THREE.MeshBasicMaterial;
  private matFireCel: THREE.ShaderMaterial;
  private matFireSheath: THREE.ShaderMaterial;
  private matArcaneCore: THREE.MeshBasicMaterial;
  private matArcaneCel: THREE.ShaderMaterial;
  private matArcaneSheath: THREE.ShaderMaterial;
  private matArcaneRing: THREE.MeshBasicMaterial;
  private matPinkCore: THREE.MeshBasicMaterial;
  private matPinkSheath: THREE.ShaderMaterial;
  private matPinkRing: THREE.MeshBasicMaterial;
  private matCurvedCore: THREE.MeshBasicMaterial;
  private matCurvedCel: THREE.ShaderMaterial;
  private matCurvedSheath: THREE.ShaderMaterial;
  private matOrbCore: THREE.ShaderMaterial;
  private matOrbShell: THREE.ShaderMaterial;
  private matMeteorRock: THREE.ShaderMaterial;
  private matMeteorRing: THREE.MeshBasicMaterial;
  private royalImpactEffects: RoyalImpactEffect[] = [];

  public resolvePlayerContact?: PlayerSweepResolver;
  public bossTarget?: () => FlightTarget | null;
  /** Active Funnel target used by Passive Barrier's Prism counter; returns the nearest valid Funnel. */
  public aegisFunnelTargets?: () => FlightTarget[];
  public onPlayerBoltHitObstacle?: (obstacle: BoxObstacle, point: THREE.Vector3) => void;
  private onBeamImpact?: BeamHitCallback['onExplosion'];
  private hexShields?: HexShieldSystem;
  private infinityVeil?: InfinityVeilSystem;

  // Section 2.2: Mid-Air Beam Clash Tug-of-War State & Reusable 3D Clash Sphere
  private clashActive = false;
  private clashPlayerBeam: MagicBeam | null = null;
  private clashBossBeam: MagicBeam | null = null;
  private clashProgress = 0.5;
  private clashElapsed = 0;
  private readonly clashMaxDuration = 2.6;
  private clashPulseTimer = 0;
  public readonly clashPoint = new THREE.Vector3();
  private clashGroup: THREE.Group;
  private clashAuraMat: THREE.ShaderMaterial;
  private clashRing1: THREE.Mesh;
  private clashRing2: THREE.Mesh;
  private clashSpikes: THREE.Group;

  constructor(
    scene: THREE.Scene,
    world: ArenaWorld,
    destruction: DestructionSystem,
    explosions: ExplosionSystem,
    audio: AudioSystem,
    onBeamImpact?: BeamHitCallback['onExplosion'],
    hexShields?: HexShieldSystem,
    infinityVeil?: InfinityVeilSystem
  ) {
    this.scene = scene;
    this.royalDust = new RoyalGoldDust(scene);
    this.delugeDust = new RoyalGoldDust(scene, 'deluge');
    this.delugeStrikes = new DelugeStrikeFX(scene);
    this.world = world;
    this.destruction = destruction;
    this.explosions = explosions;
    this.audio = audio;
    this.onBeamImpact = onBeamImpact;
    this.hexShields = hexShields;
    this.infinityVeil = infinityVeil;

    // 1. Section C11: True Tapered Anime Teardrop Fireball geometry (reference.mp4 f95 & reference2.mp4 f158-f186!)
    // Plump rounded leading nose (+Z) tapering smoothly into a razor-sharp flaming comet tail (-Z).
    this.teardropCoreGeo = this.buildTeardropGeometry(0.42, 0.72, 1.95, 14);
    this.teardropSheathGeo = this.buildTeardropGeometry(0.84, 1.05, 3.05, 18);

    // 2. Player Zoltraak Arcane Spear/Lance geometry (sharp crystalline energy lance!)
    this.lanceCoreGeo = new THREE.OctahedronGeometry(0.44, 1);
    this.lanceCoreGeo.scale(0.48, 0.48, 3.4);

    this.lanceSheathGeo = new THREE.ConeGeometry(0.68, 4.4, 8, 1, true);
    this.lanceSheathGeo.rotateX(Math.PI / 2);
    this.lanceSheathGeo.translate(0, 0, -0.4);

    // Tapered glowing plasma tail wake
    this.wakeConeGeo = new THREE.ConeGeometry(0.68, 4.5, 8, 1, true);
    this.wakeConeGeo.rotateX(-Math.PI / 2);
    this.wakeConeGeo.translate(0, 0, -1.9);

    this.collarRingGeo = new THREE.TorusGeometry(0.72, 0.065, 6, 18);

    // 3. Pink/Violet Sparkling Funnel Orbs (reference.mp4 f88-f100!)
    this.pinkOrbCoreGeo = new THREE.SphereGeometry(0.55, 12, 10);
    this.pinkOrbHaloGeo = new THREE.SphereGeometry(1.05, 12, 10);

    // 4. Giant Cataclysm Orb (reference2.mp4 f273!) & 3B Faceted Magma Skyfall Meteor
    this.orbCoreGeo = new THREE.SphereGeometry(1.0, 20, 14);
    this.orbShellGeo = new THREE.SphereGeometry(1.56, 20, 14);
    this.meteorRockGeo = new THREE.IcosahedronGeometry(0.92, 1);
    this.meteorFlameConeGeo = this.buildTeardropGeometry(1.36, 1.48, 5.1, 18);
    this.meteorMachRingGeo = new THREE.TorusGeometry(1.52, 0.11, 8, 24);

    // 5. Volumetric Beams + Muzzle Ring
    this.beamCylGeo = new THREE.CylinderGeometry(1, 1, 1, 16, 1, true);
    this.beamCylGeo.rotateX(Math.PI / 2);
    this.beamCylGeo.translate(0, 0, 0.5);

    this.flareGeo = new THREE.SphereGeometry(1, 12, 10);
    this.muzzleRingGeo = new THREE.RingGeometry(0.75, 1.05, 24);

    this.royalSpearRingGeo = new THREE.TorusGeometry(0.5, 0.03, 6, 20);
    this.royalAxeRingGeo = new THREE.TorusGeometry(0.92, 0.075, 6, 22);
    this.royalNeedleRayGeo = this.buildRoyalNeedleRays();
    this.royalImpactRaysGeo = this.buildRoyalImpactRays();

    // Pre-compile ALL shared bolt materials ONCE at startup -> zero runtime GPU stalls!
    // Section C11: High-contrast cel-shaded firebolts (blazing white-yellow core + fiery orange mid + bold crimson rim!)
    this.matFireCore = new THREE.MeshBasicMaterial({ color: 0xffffe8 });
    this.matFireCel = this.makeCelFireMat(0xffffdf, 0xff7e08, 0xd81b04, 26.0);
    this.matFireSheath = this.makePlasmaMat(0xfffce0, 0xffaa26, 0xff4514, 24.0);

    this.matArcaneCore = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.matArcaneCel = this.makeCelFireMat(0xf4ffff, 0x26c6ff, 0x0b48d4, 34.0);
    this.matArcaneSheath = this.makePlasmaMat(0xf0feff, 0x3ae0ff, 0x1874ff, 34.0);
    this.matArcaneRing = new THREE.MeshBasicMaterial({
      color: 0xb6faff,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.matPinkCore = new THREE.MeshBasicMaterial({ color: 0xfff0ff });
    this.matPinkSheath = this.makePlasmaMat(0xffd6ff, 0xe84cff, 0x6f28ff, 26.0);
    this.matPinkRing = new THREE.MeshBasicMaterial({
      color: 0xff80ea,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.matCurvedCore = new THREE.MeshBasicMaterial({ color: 0xfffce0 });
    this.matCurvedCel = this.makeCelFireMat(0xfff8c8, 0xff6b0c, 0xc81606, 30.0);
    this.matCurvedSheath = this.makePlasmaMat(0xfff6b8, 0xff881c, 0xff3010, 28.0);

    this.matOrbCore = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: BOLT_VERT,
      fragmentShader: ORB_CORE_FRAG,
    });
    this.matOrbShell = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
      uniforms: {
        uRimColor: { value: new THREE.Color(0xff5fa8) },
        uTime: { value: 0 },
      },
      vertexShader: BOLT_VERT,
      fragmentShader: ORB_SHELL_FRAG,
    });
    this.sharedShaderMats.push(this.matOrbCore, this.matOrbShell);

    this.matMeteorRock = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: BOLT_VERT,
      fragmentShader: METEOR_ROCK_FRAG,
    });
    this.matMeteorRing = new THREE.MeshBasicMaterial({
      color: 0xffd27a,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.sharedShaderMats.push(this.matMeteorRock);

    // Section 2.2: Reusable Mid-Air Beam Clash Energy Orb (blazing yellow core + violet-gold plasma aura + slash rings!)
    this.clashGroup = new THREE.Group();
    this.clashGroup.visible = false;
    this.clashGroup.renderOrder = 15;

    const clashCore = new THREE.Mesh(
      new THREE.SphereGeometry(2.1, 18, 14),
      new THREE.MeshBasicMaterial({ color: 0xfff8a6 })
    );
    this.clashGroup.add(clashCore);

    this.clashAuraMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0.5 },
      },
      vertexShader: BOLT_VERT,
      fragmentShader: CLASH_AURA_FRAG,
    });
    const clashAura = new THREE.Mesh(new THREE.SphereGeometry(3.75, 20, 14), this.clashAuraMat);
    this.clashGroup.add(clashAura);

    const ringGeo1 = new THREE.TorusGeometry(4.4, 0.2, 8, 32);
    this.clashRing1 = new THREE.Mesh(
      ringGeo1,
      new THREE.MeshBasicMaterial({
        color: 0xe6cbff,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.clashRing2 = new THREE.Mesh(
      ringGeo1,
      new THREE.MeshBasicMaterial({
        color: 0xffe478,
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.clashRing2.rotation.x = Math.PI * 0.5;
    this.clashGroup.add(this.clashRing1, this.clashRing2);

    this.clashSpikes = new THREE.Group();
    const spikeGeo = new THREE.ConeGeometry(0.16, 8.8, 4);
    spikeGeo.translate(0, 4.4, 0);
    const spikeMat = new THREE.MeshBasicMaterial({
      color: 0xf4ebff,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    for (let i = 0; i < 16; i++) {
      const sp = new THREE.Mesh(spikeGeo, spikeMat);
      const d = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      sp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
      sp.scale.set(0.8 + Math.random() * 0.6, 0.75 + Math.random() * 0.75, 0.8 + Math.random() * 0.6);
      this.clashSpikes.add(sp);
    }
    this.clashGroup.add(this.clashSpikes);
    scene.add(this.clashGroup);
  }

  private buildTeardropGeometry(
    maxRadius: number,
    noseLen: number,
    tailLen: number,
    radialSegments: number
  ): THREE.BufferGeometry {
    const pts: THREE.Vector2[] = [];
    // Build bottom (-tailLen) to top (+noseLen) so Three.js LatheGeometry faces point cleanly outward
    const tailSteps = 10;
    for (let i = 0; i <= tailSteps; i++) {
      const u = i / tailSteps; // 0 at tail tip -> 1 at widest shoulder
      const r = maxRadius * Math.pow(u, 1.38);
      const y = -tailLen * (1 - u);
      pts.push(new THREE.Vector2(Math.max(0.0005, r), y));
    }
    const noseSteps = 8;
    for (let i = 1; i <= noseSteps; i++) {
      const theta = (i / noseSteps) * (Math.PI * 0.5); // 0 at shoulder -> PI/2 at rounded tip
      const r = Math.max(0.0005, Math.cos(theta) * maxRadius);
      const y = Math.sin(theta) * noseLen;
      pts.push(new THREE.Vector2(r, y));
    }
    const geo = new THREE.LatheGeometry(pts, radialSegments);
    // Rotate +Y -> +Z so rounded nose leads forward along group.lookAt(dir) and sharp tail trails along -Z!
    geo.rotateX(Math.PI / 2);
    return geo;
  }

  private makeCelFireMat(core: number, mid: number, rim: number, speed: number): THREE.ShaderMaterial {
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: true,
      blending: THREE.NormalBlending,
      side: THREE.FrontSide,
      uniforms: {
        uTime: { value: 0 },
        uCoreColor: { value: new THREE.Color(core) },
        uMidColor: { value: new THREE.Color(mid) },
        uRimColor: { value: new THREE.Color(rim) },
        uSpeed: { value: speed },
      },
      vertexShader: BOLT_VERT,
      fragmentShader: BOLT_CEL_FIRE_FRAG,
    });
    this.sharedShaderMats.push(m);
    return m;
  }

  private makePlasmaMat(core: number, mid: number, rim: number, speed: number): THREE.ShaderMaterial {
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uCoreColor: { value: new THREE.Color(core) },
        uMidColor: { value: new THREE.Color(mid) },
        uRimColor: { value: new THREE.Color(rim) },
        uSpeed: { value: speed },
      },
      vertexShader: BOLT_VERT,
      fragmentShader: BOLT_PLASMA_FRAG,
    });
    this.sharedShaderMats.push(m);
    return m;
  }

  private acquireRoyalModel(variant: RoyalWeaponVariant): ForgedRelic {
    const pooled = this.royalModelPool.get(variant)?.pop();
    if (!pooled) return this.relicForge.create(variant);
    pooled.clip.constant = 1e5;
    pooled.clipUntil = 0;
    pooled.mesh.rotation.set(0, 0, 0);
    pooled.mesh.material.uniforms.uForgeSweep.value = -1;
    pooled.mesh.material.uniforms.uForgeHeat.value = 0;
    return pooled;
  }

  private buildRoyalNeedleRays(): THREE.BufferGeometry {
    // Two long slivers + four short ticks: reads as a piercing thrust wound.
    const coords: number[] = [];
    const push = (a: number, b: number, c: number, d: number) => coords.push(a, b, 0, c, d, 0);
    push(-1.45, 0.02, 1.45, 0.02);
    push(-1.2, -0.09, 1.2, -0.09);
    for (let i = 0; i < 4; i++) {
      const a = 0.4 + i * 0.22;
      push(-a, 0.24, -a * 0.55, 0.66);
      push(a, 0.24, a * 0.55, 0.66);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3));
    return g;
  }

  private buildRoyalImpactRays(): THREE.BufferGeometry {
    const coords: number[] = [];
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2;
      const inner = i % 2 === 0 ? 0.36 : 0.48;
      const outer = i % 2 === 0 ? 1.32 : 0.96;
      coords.push(
        Math.cos(angle) * inner,
        Math.sin(angle) * inner,
        0,
        Math.cos(angle) * outer,
        Math.sin(angle) * outer,
        0
      );
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3));
    return geometry;
  }

  /**
   * Variant-aware royal impact.
   *
   * - sword : sharp radial spark burst + thin expanding ring
   * - spear : long needle slash with a tight hot ring (piercing feel)
   * - axe   : heavy blunt burst with wide shock ring
   * - royal : double golden ring + halftone halo for jackpot hits
   */
  private makeRoyalImpactMaterials(variant: RoyalWeaponVariant): {
    ring: THREE.MeshBasicMaterial;
    flash: THREE.MeshBasicMaterial;
    ray: THREE.LineBasicMaterial;
  } {
    const palette = ROYAL_IMPACT_PALETTE[variant];
    const entry = {
      ring: new THREE.MeshBasicMaterial({
        color: new THREE.Color().setRGB(...palette.ring),
        transparent: true,
        opacity: 0.98,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
      flash: new THREE.MeshBasicMaterial({
        color: new THREE.Color().setRGB(...palette.flash),
        transparent: true,
        opacity: 0.82,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
      ray: new THREE.LineBasicMaterial({
        color: new THREE.Color().setRGB(...palette.ray),
        transparent: true,
        opacity: 0.96,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    };
    return entry;
  }

  public spawnRoyalImpact(position: THREE.Vector3, normal: THREE.Vector3, scale = 1, variant: RoyalWeaponVariant = 'sword'): void {
    const fx = this.royalImpactPool.get(variant)?.pop() ?? this.createRoyalImpact(variant);
    const n = normal.lengthSq() > 1e-5 ? normal.clone().normalize() : new THREE.Vector3(0, 1, 0);
    fx.group.position.copy(position).addScaledVector(n, 0.04);
    fx.group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
    fx.age = 0;
    fx.scale = scale;
    fx.ring.rotation.z = 0;
    fx.rays.rotation.z = 0;
    this.poseRoyalImpact(fx, 0, 0);
    this.scene.add(fx.group);
    this.royalImpactEffects.push(fx);
  }

  /** Opening and reloading throw flecks from the rim, not from the target. */
  public spawnDelugeRim(point: THREE.Vector3, normal: THREE.Vector3, radius: number, amount: number): void {
    this.delugeDust.shedRim(point, normal, radius, amount);
  }

  /** Called by swept contact, never by flight guidance or score time. */
  public spawnDelugeContact(bolt: MagicBolt, point: THREE.Vector3, normal: THREE.Vector3, surface: DelugeSurface, pressureBreak = false): void {
    const variant = delugeRelicVariant(bolt.weaponVariant);
    const incoming = this.delugeIncoming.copy(bolt.vel).normalize();
    const strike = pressureBreak ? 'break' : variant;
    this.delugeStrikes.emit(point, normal, incoming, strike, surface, this.globalTime, bolt.id);
    this.delugeDust.impact(point, normal, incoming, strike);
    if (pressureBreak) this.audio.playDelugeBreak(surface === 'hex' ? 'hex' : 'body');
    else this.audio.playDelugeRelicContact(variant, surface);
  }

  private createRoyalImpact(variant: RoyalWeaponVariant): RoyalImpactEffect {
    const group = new THREE.Group();
    group.renderOrder = 18;
    const { ring: ringMat, flash: flashMat, ray: rayMat } = this.makeRoyalImpactMaterials(variant);
    const ringGeo = variant === 'spear' ? this.royalSpearRingGeo : variant === 'axe' ? this.royalAxeRingGeo : this.collarRingGeo;
    const ring = new THREE.Mesh(ringGeo, ringMat);
    const flash = new THREE.Mesh(this.flareGeo, flashMat);
    const rays = new THREE.LineSegments(variant === 'spear' ? this.royalNeedleRayGeo : this.royalImpactRaysGeo, rayMat);
    const extraRing = variant === 'royal' ? new THREE.Mesh(this.collarRingGeo, ringMat) : null;
    group.add(ring, flash, rays);
    if (extraRing) group.add(extraRing);
    return { group, ring, flash, rays, extraRing, ringMat, flashMat, rayMat, age: 0, scale: 1, life: ROYAL_IMPACT_PALETTE[variant].life, variant };
  }

  private poseRoyalImpact(fx: RoyalImpactEffect, t: number, dt: number): void {
    const fade = 1 - t;
    const spec = ROYAL_IMPACT_PALETTE[fx.variant];
    fx.ring.scale.setScalar(fx.scale * (0.32 + t * spec.ringGrow));
    fx.ring.rotation.z += dt * spec.ringSpin;
    fx.flash.scale.setScalar(fx.scale * (0.12 + fade * spec.flashSize * 0.65));
    fx.rays.scale.setScalar(fx.scale * (0.4 + t * spec.rayGrow));
    fx.rays.rotation.z -= dt * spec.raySpin;
    fx.ringMat.opacity = fade * 0.78;
    fx.flashMat.opacity = fade * fade * 0.46;
    fx.rayMat.opacity = fade * 0.92;
    if (fx.extraRing) fx.extraRing.scale.setScalar(fx.scale * (0.6 + t * spec.ringGrow * 1.4));
  }

  private releaseRoyalImpact(fx: RoyalImpactEffect): void {
    this.scene.remove(fx.group);
    const pool = this.royalImpactPool.get(fx.variant) ?? [];
    if (pool.length < 8) {
      pool.push(fx);
      this.royalImpactPool.set(fx.variant, pool);
    } else {
      fx.ringMat.dispose();
      fx.flashMat.dispose();
      fx.rayMat.dispose();
    }
  }

  private updateRoyalImpacts(dt: number): void {
    for (let i = this.royalImpactEffects.length - 1; i >= 0; i--) {
      const fx = this.royalImpactEffects[i];
      fx.age += dt;
      const t = Math.min(1, fx.age / fx.life);
      if (t >= 1) {
        this.releaseRoyalImpact(fx);
        this.royalImpactEffects.splice(i, 1);
      } else {
        this.poseRoyalImpact(fx, t, dt);
      }
    }
  }

  /** Animate the whole relic, but only give the release segment to combat. */
  private updateRoyalWeaponReveal(bolt: MagicBolt, reveal: StagedRoyalWeaponReveal, dt: number): number {
    reveal.age += dt;
    const stage = resolveRevealStage(reveal.age, reveal.timeline);
    if (stage === 'hidden') return 0;
    if (stage === 'peek' && reveal.parkAtPeek && reveal.peekFired) {
      // Keep the pose and collision frozen, but let a small foil glint run
      // along the armed blades at different times as they wait for release.
      const uniforms = bolt.royalModel?.mesh.material.uniforms;
      if (uniforms) {
        const glint = ((reveal.age - reveal.timeline.peekStart) * .53 + (bolt.id % 19) / 19) % 1;
        uniforms.uForgeSweep.value = -0.18 + 1.38 * THREE.MathUtils.smoothstep(glint, .69, .98);
      }
      return 0;
    }

    const flightDt = stage === 'flight' ? Math.min(dt, reveal.age - reveal.timeline.launchAt) : 0;
    const point = reveal.anchor(flightDt) ?? reveal.origin;
    const plan = reveal.aim(point);
    // Ease the presentation when a lock changes during the draw; at the snap's
    // endpoint the release uses the actual live aim, not an old display heading.
    const direction = stage === 'flight' ? plan.direction : reveal.drawDirection;
    if (stage !== 'flight') {
      revealTurn.setFromUnitVectors(reveal.drawDirection, plan.direction);
      revealStep.identity().slerp(revealTurn, 1 - Math.exp(-dt * (stage === 'snap' ? 48 : 17)));
      direction.applyQuaternion(revealStep).normalize();
    }
    const model = bolt.royalModel;
    const size = reveal.baseScale;
    const pose = sampleRevealPose(reveal.age, reveal.timeline, {
      revealDistance: (reveal.revealDistance + (model?.frontReach ?? 1)) * size,
      peekDistance: reveal.peekDistance * size,
      windUpPullback: reveal.windUpPullback * size,
      hoverAmplitude: reveal.hoverAmplitude * size,
      peekTilt: reveal.peekTilt,
      releaseDistance: reveal.launchOffset,
    });
    const apertureNormal = reveal.orientAperture(point, direction, pose);
    model?.clip.setFromNormalAndCoplanarPoint(apertureNormal, point);
    bolt.mesh.visible = true;
    bolt.mesh.position.copy(point);
    bolt.mesh.lookAt(point.clone().add(direction));
    bolt.mesh.quaternion.slerp(reveal.displayRotation, pose.profile);
    bolt.mesh.rotateX(pose.pitch);
    bolt.mesh.scale.setScalar(size * pose.scale);
    let clearance = 0;
    if (model) {
      const bounds = model.mesh.geometry.boundingBox!;
      clearance = relicExitClearance(bounds, bolt.mesh.quaternion, apertureNormal, direction, size * pose.scale);
      if (stage === 'windup' || stage === 'snap') {
        // Keep the root near the presentation pose as it retracts. Let the
        // grip sink through the lip briefly, then throw the whole relic clear.
        const hover = relicExitClearance(bounds, reveal.hoverRotation, apertureNormal, direction, size);
        clearance = THREE.MathUtils.lerp(hover, clearance, stage === 'windup' ? 0 : 1 - pose.charge);
      }
    }
    const distance = pose.distance + pose.extraction * clearance;

    if (!reveal.peekFired && reveal.age >= reveal.timeline.peekStart) {
      reveal.peekFired = true;
      reveal.onPeek(point);
    }

    if (stage !== 'flight') {
      bolt.pos.copy(point).addScaledVector(direction, distance);
      if (reveal.displayOffset) bolt.pos.addScaledVector(reveal.displayOffset, pose.profile);
      bolt.mesh.position.copy(bolt.pos);
      if (model) {
        model.mesh.material.uniforms.uForgeSweep.value = -0.16 + 1.34 * stageProgress(reveal.age, reveal.timeline.peekStart - 0.058, reveal.timeline.peekStart + 0.15);
        model.mesh.material.uniforms.uForgeHeat.value = 0.24 * pose.profile + 0.53 * pose.charge;
      }
      return 0;
    }

    // The visible snap ends at the same offset as the swept exit. Neither a
    // longer grip nor a point-blank wall can make a relic skip the muzzle segment.
    bolt.stagedReveal = null;
    bolt.royalTracking = bolt.team === 'player' && plan.mode === 'homing' ? 'tracking' : 'manual';
    bolt.pos.copy(point);
    bolt.royalExit = point.clone().addScaledVector(direction, distance);
    bolt.vel.copy(direction).multiplyScalar(bolt.speed);
    bolt.age = 0;
    if (model) {
      model.clipUntil = 0.035;
      model.mesh.material.uniforms.uForgeSweep.value = 2;
      model.mesh.material.uniforms.uForgeHeat.value = 0.72;
    }
    if (reveal.trailOnRelease) {
      const { width, age } = reveal.trailOnRelease;
      bolt.trail = this.acquireRoyalTrail(width, age, bolt.weaponVariant!, bolt.id, true);
    }
    bolt.trail?.addPoint(point);
    if (bolt.trail instanceof RoyalArtifactTrail) {
      if (bolt.royalDeluge) this.delugeDust.burst(point, direction, bolt.trail.emissionWidth, .73);
      else this.royalDust.burst(point, direction, bolt.trail.emissionWidth);
    }
    reveal.onLaunch(point, direction);
    return flightDt;
  }

  public spawnBolt(opts: BoltSpawnOptions): MagicBolt {
    const dir = opts.direction.clone().normalize();
    const speed = opts.speed ?? 100;
    const radius = opts.radius ?? 0.72;
    const heavyOrb = !!opts.heavyOrb;
    const style: BoltStyle =
      opts.style ??
      (heavyOrb ? 'cataclysm_orb' : opts.team === 'player' ? 'arcane_lance' : 'fireball');
    const royalReveal = style === 'royal_weapon' ? opts.royalReveal : undefined;
    const variant = style === 'royal_weapon' ? opts.weaponVariant ?? 'sword' : undefined;
    const royalModel = variant ? this.acquireRoyalModel(variant) : undefined;
    const initialPosition = opts.origin;
    const group = new THREE.Group();
    let trailColor = opts.colorGlow ?? (opts.team === 'player' ? 0x35d6ff : 0xff7b22);
    let trailWidth = radius * 0.62;
    let trailAge = 0.34;
    let trailPoints = 26;

    if (style === 'cataclysm_orb') {
      group.add(new THREE.Mesh(this.orbCoreGeo, this.matOrbCore));
      group.add(new THREE.Mesh(this.orbShellGeo, this.matOrbShell));
      trailColor = 0xffc84a;
      trailWidth = radius * 0.85;
      trailAge = 0.52;
      trailPoints = 36;
    } else if (style === 'sky_meteor') {
      // 3B: Faceted Obsidian-Magma Meteor + Re-entry Fire Teardrop Cone + Glowing Atmospheric Shock Ring!
      const rock = new THREE.Mesh(this.meteorRockGeo, this.matMeteorRock);
      rock.name = 'meteor_rock';
      group.add(rock);
      const fireCone = new THREE.Mesh(this.meteorFlameConeGeo, this.matFireCel);
      fireCone.scale.set(0.95, 0.95, 1.0);
      group.add(fireCone);
      const plasmaHalo = new THREE.Mesh(this.meteorFlameConeGeo, this.matFireSheath);
      plasmaHalo.scale.set(1.22, 1.22, 1.24);
      group.add(plasmaHalo);
      const machRing = new THREE.Mesh(this.meteorMachRingGeo, this.matMeteorRing);
      machRing.position.z = 0.35;
      machRing.name = 'mach_ring';
      group.add(machRing);
      const machRing2 = new THREE.Mesh(this.meteorMachRingGeo, this.matMeteorRing);
      machRing2.position.z = -1.2;
      machRing2.scale.setScalar(0.82);
      group.add(machRing2);
      trailColor = 0xff7a1c;
      trailWidth = radius * 1.48;
      trailAge = 0.72;
      trailPoints = 48;
    } else if (style === 'royal_weapon') {
      // Bevelled treasury relic emitted from a golden Gate.
      if (royalModel) group.add(royalModel.mesh);
      trailWidth = radius * 0.82;
      trailAge = 0.34;
    } else if (style === 'arcane_lance') {
      // High-Contrast Player Zoltraak Arcane Energy Spear (cel cobalt-cyan rim + blinding white core!)
      group.add(new THREE.Mesh(this.lanceCoreGeo, this.matArcaneCore));
      const celLance = new THREE.Mesh(this.teardropSheathGeo, this.matArcaneCel);
      celLance.scale.set(0.68, 0.68, 1.05);
      group.add(celLance);
      group.add(new THREE.Mesh(this.lanceSheathGeo, this.matArcaneSheath));
      group.add(new THREE.Mesh(this.wakeConeGeo, this.matArcaneSheath));
      const r1 = new THREE.Mesh(this.collarRingGeo, this.matArcaneRing);
      r1.position.z = 0.35;
      const r2 = new THREE.Mesh(this.collarRingGeo, this.matArcaneRing);
      r2.position.z = -0.55;
      r2.scale.setScalar(0.75);
      group.add(r1, r2);
      trailColor = 0x56e4ff;
      trailWidth = radius * 0.68;
      trailAge = 0.32;
    } else if (style === 'pink_orb') {
      // Sparkling Pink-Violet Orbiting Funnel Plasma Orb (reference.mp4 f88-f100!)
      group.add(new THREE.Mesh(this.pinkOrbCoreGeo, this.matPinkCore));
      group.add(new THREE.Mesh(this.pinkOrbHaloGeo, this.matPinkSheath));
      const haloRing = new THREE.Mesh(this.collarRingGeo, this.matPinkRing);
      haloRing.scale.setScalar(1.35);
      haloRing.rotation.x = Math.PI * 0.35;
      const haloRing2 = new THREE.Mesh(this.collarRingGeo, this.matPinkRing);
      haloRing2.scale.setScalar(1.15);
      haloRing2.rotation.y = Math.PI * 0.45;
      group.add(haloRing, haloRing2);
      trailColor = 0xea5cff;
      trailWidth = radius * 0.72;
      trailAge = 0.45;
      trailPoints = 32;
    } else if (style === 'curved_arc') {
      // High-Contrast Sweeping Cel Crimson-Gold Curved Homing Teardrop Bolt (reference.mp4 f19-f20!)
      group.add(new THREE.Mesh(this.teardropCoreGeo, this.matCurvedCore));
      group.add(new THREE.Mesh(this.teardropSheathGeo, this.matCurvedCel));
      group.add(new THREE.Mesh(this.wakeConeGeo, this.matCurvedSheath));
      trailColor = 0xff6214;
      trailWidth = radius * 1.15;
      trailAge = 0.75;
      trailPoints = 48;
    } else {
      // Section C11: High-Contrast Cel-Shaded Teardrop Solar Fireball (reference.mp4 f95 & reference2.mp4 f158-f186!)
      // Pure blazing white-yellow inner core + normal-blended crimson-orange cel teardrop + additive speed wake!
      group.add(new THREE.Mesh(this.teardropCoreGeo, this.matFireCore));
      group.add(new THREE.Mesh(this.teardropSheathGeo, this.matFireCel));
      group.add(new THREE.Mesh(this.wakeConeGeo, this.matFireSheath));
      trailColor = 0xff5a16;
      trailWidth = radius * 0.68;
      trailAge = 0.36;
    }

    if (opts.team === 'boss') {
      group.traverse(child => {
        if (!(child instanceof THREE.Mesh) || !(child.material instanceof THREE.ShaderMaterial) || !this.sharedShaderMats.includes(child.material)) return;
        const original = child.material;
        let material = this.bossShaderMats.get(original);
        if (!material) {
          material = original.clone();
          this.bossShaderMats.set(original, material);
        }
        material.uniforms.uTime.value = this.bossProjectileTime;
        child.material = material;
      });
    }

    group.position.copy(initialPosition);
    const visualScale = opts.visualScale ?? (heavyOrb ? radius : radius / 0.62);
    const drawScale = royalReveal && royalModel ? Math.min(visualScale, royalReveal.maxDrawSpan / royalModel.span) : visualScale;
    group.scale.setScalar(drawScale);
    group.lookAt(initialPosition.clone().add(dir));
    group.visible = !royalReveal;
    this.scene.add(group);

    if (opts.trailWidth !== undefined) trailWidth = opts.trailWidth;
    if (opts.trailAge !== undefined) {
      trailAge = opts.trailAge;
      trailPoints = Math.max(trailPoints, Math.min(54, Math.round(trailAge * 68)));
    }

    const drawTrailLater = !!(variant && royalReveal && opts.royalDeluge && opts.withTrail !== false);
    let trail: MagicBolt['trail'] = null;
    if (!drawTrailLater && opts.withTrail !== false) {
      // Royal relics reuse pooled golden trails; everything else allocates as before.
      trail =
        variant
          ? this.acquireRoyalTrail(trailWidth, trailAge, variant, this.nextId, opts.royalDeluge)
          : new RibbonTrail(this.scene, {
              maxPoints: trailPoints,
              width: trailWidth,
              maxAge: trailAge,
              color: trailColor,
              minSpacing: heavyOrb ? 0.85 : 0.6,
            });
      if (!royalReveal) {
        trail.addPoint(opts.origin);
        if (trail instanceof RoyalArtifactTrail) this.artifactDust(opts.royalDeluge).burst(opts.origin, dir, trail.emissionWidth);
      }
    }

    // Perpendicular swirl axis for sweeping curved anime missile arcs (reference.mp4 f19!)
    let curveAxis: THREE.Vector3;
    if (opts.curveAxis && opts.curveAxis.lengthSq() > 0.001) {
      curveAxis = opts.curveAxis.clone().normalize();
    } else {
      const randUp = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      curveAxis = new THREE.Vector3().crossVectors(dir, randUp).normalize();
      if (curveAxis.lengthSq() < 0.01) curveAxis.set(0, 1, 0);
    }

    const bolt: MagicBolt = {
      active: true,
      id: this.nextId++,
      team: opts.team,
      style,
      weaponVariant: variant,
      royalDeluge: opts.royalDeluge,
      royalModel,
      royalTracking: variant && opts.team === 'player' && opts.royalGuided ? 'tracking' : 'manual',
      royalDustToNext: 0,
      stagedReveal: royalReveal ? {
        ...royalReveal,
        age: 0,
        origin: initialPosition.clone(),
        baseScale: group.scale.x,
        peekFired: false,
        trailOnRelease: drawTrailLater ? { width: trailWidth, age: trailAge } : undefined,
        drawDirection: dir.clone(),
        hoverRotation: royalReveal.displayRotation.clone().multiply(new THREE.Quaternion().setFromAxisAngle(RELIC_PITCH_AXIS, -royalReveal.peekTilt)),
      } : null,
      pos: initialPosition.clone(),
      vel: royalReveal ? new THREE.Vector3() : dir.clone().multiplyScalar(speed),
      speed,
      damage: opts.damage ?? (heavyOrb ? 26 : 9),
      knockbackForce: opts.knockbackForce ?? (heavyOrb ? 195 : 118),
      radius,
      age: 0,
      maxAge: opts.maxAge ?? 18.0, // Persists until collision, with an optional per-spell range budget.
      homingStrength: opts.homingStrength ?? 0,
      aegisTarget: opts.aegisTarget,
      aegisCounterShot: opts.aegisCounterShot,
      curveAxis,
      curveStrength: opts.curveStrength ?? 0,
      dispersed: false,
      disperseAge: 0,
      disperseDuration:
        opts.royalDeluge ? DELUGE_DISPERSE_SECONDS : style === 'royal_weapon' ? 0.18 : style === 'curved_arc' || style === 'pink_orb' ? 0.25 : 0.21,
      disperseBaseScale: group.scale.clone(),
      piercesDefense: !!opts.piercesDefense || heavyOrb,
      heavyOrb,
      rawBossDamage: opts.rawBossDamage,
      weakenScaled: opts.weakenScaled,
      explosiveScale: opts.explosiveScale ?? (heavyOrb ? 13.0 : 1.9),
      mesh: group,
      trail,
    };
    bolt.onSpeechReturn = () => {
      if (bolt.team === 'boss') {
        bolt.team = 'player';
        bolt.speechReturned = true;
        if (bolt.rawBossDamage !== undefined) bolt.damage = bolt.rawBossDamage;
        bolt.weakenScaled = false;
      }
      bolt.curveStrength = 0;
      bolt.maxAge = Math.max(bolt.maxAge, bolt.age + 5);
      if (bolt.style === 'royal_weapon') bolt.royalTracking = 'tracking';
      else bolt.homingStrength = Math.max(bolt.homingStrength, 4.8);
    };
    bolt.onSpeechErase = () => {
      bolt.active = false;
      bolt.erased = true;
    };

    const deluge = !!bolt.royalDeluge;
    const bankCount = deluge ? this.delugeBoltCount : this.bolts.length - this.delugeBoltCount;
    if (bankCount >= (deluge ? DELUGE_BOLT_BUDGET : STANDARD_BOLT_BUDGET)) {
      // A saturated fight cannot evict a relic from the other bank. Deluge's
      // budget covers its scheduled draws and its full flight lifetimes.
      // If Stop froze this entire bank, keep one moving slot until it thaws.
      const inBank = (b: MagicBolt) => !!b.royalDeluge === deluge && !(this.bossProjectilesFrozen && b.team === 'boss');
      const flying = this.bolts.findIndex(b => inBank(b) && !b.stagedReveal);
      this.removeBoltAt(flying >= 0 ? flying : this.bolts.findIndex(inBank));
    }
    this.bolts.push(bolt);
    if (deluge) this.delugeBoltCount++;
    if (bolt.team === 'boss' && this.infinityVeil?.active) {
      const spawnEnd = bolt.pos.clone().addScaledVector(dir, Math.max(0.01, radius * 2));
      const hit = this.infinityVeil.interceptSegment(bolt.pos, spawnEnd, radius);
      if (hit) {
        bolt.active = false;
        this.removeBoltAt(this.bolts.length - 1, false);
      }
    }
    return bolt;
  }

  public spawnBeam(opts: BeamSpawnOptions): MagicBeam {
    const dir = opts.direction.clone().normalize();
    const maxLen = opts.maxLength ?? 380;
    const envHit = this.world.raycast(opts.origin, dir, maxLen);
    const fullLength = envHit ? envHit.distance : maxLen;

    const radius = opts.radius ?? (opts.massive ? 2.8 : 1.35);
    const duration = opts.duration ?? (opts.massive ? 0.88 : 0.56);

    // Infinity is checked before Hex Aegis so a new hostile beam can never get
    // a free frame inside the bubble, even when its origin is already inside.
    const explosionScale = opts.massive ? 12.5 : 5.6;
    const rayInfinityHit = opts.team === 'boss' && this.infinityVeil?.active
      ? this.infinityVeil.interceptRay(opts.origin, dir, fullLength, radius)
      : null;
    const areaInfinityHit = !rayInfinityHit && opts.team === 'boss' && envHit && this.infinityVeil?.active
      ? this.infinityVeil.interceptArea(envHit.point, explosionScale)
      : null;
    const infinityHit = rayInfinityHit ?? areaInfinityHit;
    const oppositeTeam: Team = opts.team === 'boss' ? 'player' : 'boss';
    const initialShieldHit = infinityHit
      ? null
      : this.hexShields?.interceptBeam(opts.origin, dir, fullLength, oppositeTeam) ?? null;

    const beamId = this.nextId++;
    const length = infinityHit ? 0 : initialShieldHit ? initialShieldHit.distance : fullLength;
    const endPoint = opts.origin.clone().addScaledVector(dir, length);

    const coreColor = opts.colorCore ?? (opts.team === 'player' ? 0xffffff : 0xfff8dc);
    const outerColor = opts.colorOuter ?? (opts.team === 'player' ? 0x2cd8ff : 0xff6218);

    const coreMat = new THREE.MeshBasicMaterial({
      color: coreColor,
      transparent: true,
      opacity: 0.99,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const outerMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0.94 },
        uColor: { value: new THREE.Color(outerColor) },
      },
      vertexShader: BEAM_OUTER_VERT,
      fragmentShader: BEAM_OUTER_FRAG,
    });
    const flareMat = new THREE.MeshBasicMaterial({
      color: coreColor,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const muzzleMat = new THREE.MeshBasicMaterial({
      color: outerColor,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const group = new THREE.Group();
    const coreMesh = new THREE.Mesh(this.beamCylGeo, coreMat);
    const outerMesh = new THREE.Mesh(this.beamCylGeo, outerMat);
    const flareMesh = new THREE.Mesh(this.flareGeo, flareMat);
    const endFlareMesh = new THREE.Mesh(this.flareGeo, flareMat);
    const muzzleRingMesh = new THREE.Mesh(this.muzzleRingGeo, muzzleMat);
    coreMesh.scale.set(radius * 0.54, radius * 0.54, length);
    outerMesh.scale.set(radius * 1.65, radius * 1.65, length);
    flareMesh.scale.setScalar(radius * 2.0);
    endFlareMesh.scale.setScalar(radius * (initialShieldHit ? 2.6 : 1.7));
    endFlareMesh.position.z = length;
    muzzleRingMesh.scale.setScalar(radius * 2.5);
    muzzleRingMesh.position.z = 0.6;
    group.add(coreMesh, outerMesh, flareMesh, endFlareMesh, muzzleRingMesh);
    group.position.copy(opts.origin);
    group.lookAt(opts.origin.clone().add(dir));
    group.renderOrder = 11;
    this.scene.add(group);

    if (!infinityHit) this.audio.playBeamFire(opts.massive);

    if (initialShieldHit && this.hexShields) {
      // Stopped dead on shield face — emit crisp cyan-white beam clash streaks right on the shield!
      this.hexShields.pulseBarrierHit(
        initialShieldHit.barrierIndex,
        initialShieldHit.point,
        initialShieldHit.normal,
        'beam',
        `beam:${beamId}`,
      );
      this.audio.playHexDeflect(false);
    } else if (envHit && !infinityHit) {
      const expScale = explosionScale;
      this.explosions.spawn(envHit.point, expScale, opts.massive ? 0.98 : 0.62, 'energy_clash');
      this.destruction.spawnCrater(envHit.point, envHit.normal, opts.massive ? 9.5 : 4.8);
      const broken = this.world.damageBreakableNear(envHit.point, opts.massive ? 9.0 : 4.5, opts.massive ? 120 : 55);
      for (const p of broken) {
        this.destruction.shatterPillar(p.center, p.size);
        this.explosions.spawn(p.center, 8.5, 0.72);
      }
      this.audio.playExplosion(opts.massive ? 1.7 : 0.95);
      this.onBeamImpact?.(envHit.point, envHit.normal, expScale, !!opts.massive);
    }

    const beam: MagicBeam = {
      id: beamId,
      active: true,
      team: opts.team,
      origin: opts.origin.clone(),
      dir,
      length,
      fullLength,
      maxLength: maxLen,
      radius,
      damagePerSecond: opts.damagePerSecond ?? (opts.massive ? 56 : 34),
      knockbackForce: opts.knockbackForce ?? (opts.massive ? 195 : 145),
      age: 0,
      maxAge: duration,
      massive: !!opts.massive,
      group,
      coreMesh,
      outerMesh,
      flareMesh,
      endFlareMesh,
      muzzleRingMesh,
      coreMat,
      outerMat,
      flareMat,
      muzzleMat,
      endPoint,
      hitGroundOrWall: !!envHit && !initialShieldHit && !infinityHit,
      hasTriggeredImpact: false,
      blockedByShield: !!initialShieldHit || !!infinityHit,
      shieldBlockAge: 0,
      shieldImpactTick: 0.08,
      inClash: false,
      weakenScaled: opts.weakenScaled,
    };

    this.beams.push(beam);
    if (infinityHit) {
      beam.active = false;
      this.removeBeamAt(this.beams.length - 1);
    }
    return beam;
  }

  public isBeamClashActive(): boolean {
    return this.clashActive;
  }

  public getBeamClashProgress(): number {
    return this.clashProgress;
  }

  /**
   * Computes closest approach between two 3D line segments (A0->A1 and B0->B1) and the midpoint.
   */
  private closestBetweenSegments(
    a0: THREE.Vector3,
    a1: THREE.Vector3,
    b0: THREE.Vector3,
    b1: THREE.Vector3
  ): { dist: number; mid: THREE.Vector3 } {
    const u = a1.clone().sub(a0);
    const v = b1.clone().sub(b0);
    const w = a0.clone().sub(b0);
    const a = u.dot(u);
    const b = u.dot(v);
    const c = v.dot(v);
    const d = u.dot(w);
    const e = v.dot(w);
    const denom = a * c - b * b;

    let sc = 0;
    let tc = 0;
    if (denom < 1e-5) {
      sc = 0;
      tc = b > c ? d / b : e / c;
    } else {
      sc = (b * e - c * d) / denom;
      tc = (a * e - b * d) / denom;
    }
    sc = THREE.MathUtils.clamp(sc, 0, 1);
    tc = THREE.MathUtils.clamp(tc, 0, 1);

    const pA = a0.clone().addScaledVector(u, sc);
    const pB = b0.clone().addScaledVector(v, tc);
    return {
      dist: pA.distanceTo(pB),
      mid: pA.add(pB).multiplyScalar(0.5),
    };
  }

  public get areBossProjectilesFrozen(): boolean { return this.bossProjectilesFrozen; }
  public get activeTimeFreezeZone(): FreezeTimeZone | null { return this.timeFreezeZone; }

  public setTimeFreezeZone(zone: FreezeTimeZone | null): void {
    this.timeFreezeZone = zone;
    if (zone && this.clashActive && isInsideFreezeZone(zone, this.clashPoint, 4)) {
      if (this.clashPlayerBeam) this.clashPlayerBeam.inClash = false;
      if (this.clashBossBeam) this.clashBossBeam.inClash = false;
      this.clashPlayerBeam = this.clashBossBeam = null;
      this.clashActive = false;
      this.clashGroup.visible = false;
    }
  }

  public isBoltTimeFrozen(b: MagicBolt): boolean {
    return !b.dispersed && isInsideFreezeZone(this.timeFreezeZone, b.pos, b.radius);
  }

  public isBeamTimeFrozen(bm: MagicBeam): boolean {
    const zone = this.timeFreezeZone;
    if (!zone || zone.remaining <= 1e-6) return false;
    const toCenter = zone.center.clone().sub(bm.origin);
    const proj = THREE.MathUtils.clamp(toCenter.dot(bm.dir), 0, bm.length);
    const closest = bm.origin.clone().addScaledVector(bm.dir, proj);
    return closest.distanceToSquared(zone.center) <= (zone.radius + bm.radius) ** 2;
  }

  private removeBeamAt(index: number): void {
    const bm = this.beams[index];
    if (!bm) return;
    bm.active = false;
    if (bm === this.clashPlayerBeam || bm === this.clashBossBeam) {
      if (this.clashPlayerBeam) this.clashPlayerBeam.inClash = false;
      if (this.clashBossBeam) this.clashBossBeam.inClash = false;
      this.clashPlayerBeam = this.clashBossBeam = null;
      this.clashActive = false;
      this.clashGroup.visible = false;
    }
    this.scene.remove(bm.group);
    bm.coreMat.dispose();
    bm.outerMat.dispose();
    bm.flareMat.dispose();
    bm.muzzleMat.dispose();
    this.beams.splice(index, 1);
  }

  /** Completely purges all bolts and beams of a team from existence in the arena. */
  public purgeTeam(team: Team): number {
    let purged = 0;
    for (let i = this.bolts.length - 1; i >= 0; i--) {
      if (this.bolts[i].team === team) {
        this.removeBoltAt(i, false);
        purged++;
      }
    }
    for (let i = this.beams.length - 1; i >= 0; i--) {
      if (this.beams[i].team === team) {
        this.removeBeamAt(i);
        purged++;
      }
    }
    return purged;
  }

  /** Erases active beams whose shaft intersects an Erase wave cone. */
  public eraseBeamsInCone(origin: THREE.Vector3, dir: THREE.Vector3, reach: number, baseRadius: number, spread: number): number {
    let erased = 0;
    for (let i = this.beams.length - 1; i >= 0; i--) {
      const bm = this.beams[i];
      if (!bm.active) continue;
      const { dist, mid } = this.closestBetweenSegments(origin, origin.clone().addScaledVector(dir, reach), bm.origin, bm.endPoint);
      const depth = mid.clone().sub(origin).dot(dir);
      if (depth >= -bm.radius && depth <= reach + bm.radius && dist <= baseRadius + Math.max(0, depth) * spread + bm.radius) {
        this.removeBeamAt(i);
        erased++;
      }
    }
    return erased;
  }

  public setBossProjectilesFrozen(frozen: boolean): void {
    this.bossProjectilesFrozen = frozen;
    if (frozen && this.clashActive) {
      // A word may be in flight when a clash starts. End the tug-of-war
      // without a win/launch, but preserve the visible rays and their ages.
      if (this.clashPlayerBeam) this.clashPlayerBeam.inClash = false;
      if (this.clashBossBeam) this.clashBossBeam.inClash = false;
      this.clashPlayerBeam = this.clashBossBeam = null;
      this.clashActive = false;
      this.clashGroup.visible = false;
    }
  }

  /** Detects and simulates the mid-air tug-of-war when opposing beams meet. */
  public stepBeamClash(
    dt: number,
    playerHoldPush: boolean,
    playerTapPush: boolean,
    bossPhase: 1 | 2 | 3,
    playerPos: THREE.Vector3,
    bossPos: THREE.Vector3,
    difficultyMult = 1.0
  ): BeamClashStepResult {
    let justStarted = false;
    if (this.infinityVeil?.active && this.clashActive) {
      const point = this.clashPoint.clone();
      this.infinityVeil.nullifyAt(point, new THREE.Vector3(0, 1, 0));
      this.endBeamClash();
      // Do not emit a draw/win outcome: Infinity cancels the clash itself, so
      // neither side receives damage, launch, recoil, or clash rewards.
      return {
        active: false, justStarted: false, outcome: 'none', clashPoint: point, progress: this.clashProgress,
      };
    }
    if (this.bossProjectilesFrozen) return {
      active: false, justStarted: false, outcome: 'none', clashPoint: this.clashPoint, progress: .5,
    };

    if (!this.clashActive) {
      let bestP: MagicBeam | null = null;
      let bestB: MagicBeam | null = null;
      let bestMid: THREE.Vector3 | null = null;

      for (const pb of this.beams) {
        if (!pb.active || pb.team !== 'player' || pb.inClash) continue;
        const pEnd = pb.origin.clone().addScaledVector(pb.dir, pb.fullLength);
        for (const bb of this.beams) {
          if (!bb.active || bb.team !== 'boss' || bb.inClash) continue;
          if (this.infinityVeil?.active) continue;
          // Beams must oppose each other head-on / diagonally
          if (pb.dir.dot(bb.dir) > -0.38) continue;
          const bEnd = bb.origin.clone().addScaledVector(bb.dir, bb.fullLength);
          const { dist, mid } = this.closestBetweenSegments(pb.origin, pEnd, bb.origin, bEnd);
          const clashRadius = pb.radius + bb.radius + 6.5;
          if (dist <= clashRadius) {
            bestP = pb;
            bestB = bb;
            bestMid = mid;
            break;
          }
        }
        if (bestP) break;
      }

      if (bestP && bestB && bestMid) {
        this.clashActive = true;
        this.clashPlayerBeam = bestP;
        this.clashBossBeam = bestB;
        bestP.inClash = true;
        bestB.inClash = true;
        bestP.blockedByShield = false;
        bestB.blockedByShield = false;
        this.clashProgress = 0.5;
        this.clashElapsed = 0;
        this.clashPulseTimer = 0;
        this.clashPoint.copy(bestMid);
        this.clashGroup.visible = true;
        this.clashGroup.position.copy(bestMid);
        this.explosions.spawn(bestMid, 7.2, 0.55, 'energy_clash');
        this.audio.playBeamClashPulse(0.5);
        justStarted = true;
      } else {
        return {
          active: false,
          justStarted: false,
          outcome: 'none',
          clashPoint: this.clashPoint,
          progress: 0.5,
        };
      }
    }

    const pb = this.clashPlayerBeam;
    const bb = this.clashBossBeam;
    if (!pb || !bb || !this.beams.includes(pb) || !this.beams.includes(bb)) {
      this.endBeamClash();
      return {
        active: false,
        justStarted: false,
        outcome: 'draw',
        clashPoint: this.clashPoint.clone(),
        progress: this.clashProgress,
      };
    }

    this.clashElapsed += dt;

    // Tug-of-war momentum: holding FIRE/BEAM steadily pushes + rapid taps surge forward!
    const playerHoldForce = playerHoldPush ? 0.44 : 0.04;
    const playerTapBurst = playerTapPush ? 0.095 : 0;
    const bossResist =
      (0.25 + (bossPhase - 1) * 0.08) * difficultyMult + Math.sin(this.clashElapsed * 7.5) * 0.045;
    this.clashProgress = THREE.MathUtils.clamp(
      this.clashProgress + (playerHoldForce - bossResist) * dt + playerTapBurst,
      0,
      1
    );

    // Anchor both beams cleanly between player & boss right onto the roaring clash sphere!
    const toBoss = bossPos.clone().sub(playerPos);
    const totalDist = Math.max(10, toBoss.length());
    const axis = toBoss.divideScalar(totalDist);
    const pOrigin = playerPos.clone().addScaledVector(axis, 2.8);
    const bOrigin = bossPos.clone().addScaledVector(axis, -3.2);

    const tClamped = THREE.MathUtils.clamp(this.clashProgress, 0.08, 0.92);
    this.clashPoint.lerpVectors(pOrigin, bOrigin, tClamped);

    const pLen = Math.max(1.5, pOrigin.distanceTo(this.clashPoint));
    const bLen = Math.max(1.5, bOrigin.distanceTo(this.clashPoint));

    pb.origin.copy(pOrigin);
    pb.dir.copy(axis);
    pb.length = pLen;
    pb.endPoint.copy(this.clashPoint);
    pb.group.position.copy(pOrigin);
    pb.group.lookAt(this.clashPoint);
    pb.age = Math.min(pb.age, pb.maxAge * 0.16);

    bb.origin.copy(bOrigin);
    bb.dir.copy(axis).negate();
    bb.length = bLen;
    bb.endPoint.copy(this.clashPoint);
    bb.group.position.copy(bOrigin);
    bb.group.lookAt(this.clashPoint);
    bb.age = Math.min(bb.age, bb.maxAge * 0.16);

    // Animate swirling yellow-violet clash orb & shockwave rings
    this.clashGroup.visible = true;
    this.clashGroup.position.copy(this.clashPoint);
    const clashScale = 0.92 + Math.sin(this.clashElapsed * 38) * 0.14 + Math.abs(this.clashProgress - 0.5) * 0.55;
    this.clashGroup.scale.setScalar(clashScale);
    this.clashAuraMat.uniforms.uTime.value = this.globalTime;
    this.clashAuraMat.uniforms.uProgress.value = this.clashProgress;
    this.clashRing1.rotation.z += dt * 9.5;
    this.clashRing1.rotation.x += dt * 4.2;
    this.clashRing2.rotation.y -= dt * 11.2;
    this.clashSpikes.rotation.y += dt * 14.0;
    this.clashSpikes.rotation.z -= dt * 8.5;

    this.clashPulseTimer -= dt;
    if (this.clashPulseTimer <= 0) {
      this.audio.playBeamClashPulse(this.clashProgress);
      this.clashPulseTimer = 0.16;
    }

    // Check decisive outcome or time limit
    let outcome: 'none' | 'player_win' | 'boss_win' | 'draw' = 'none';
    if (this.clashProgress >= 0.98) {
      outcome = 'player_win';
    } else if (this.clashProgress <= 0.02) {
      outcome = 'boss_win';
    } else if (this.clashElapsed >= this.clashMaxDuration) {
      if (this.clashProgress >= 0.58) outcome = 'player_win';
      else if (this.clashProgress <= 0.42) outcome = 'boss_win';
      else outcome = 'draw';
    }

    if (outcome !== 'none') {
      const finalPoint = this.clashPoint.clone();
      const finalProg = this.clashProgress;
      this.endBeamClash();
      return {
        active: false,
        justStarted,
        outcome,
        clashPoint: finalPoint,
        progress: finalProg,
      };
    }

    return {
      active: true,
      justStarted,
      outcome: 'none',
      clashPoint: this.clashPoint,
      progress: this.clashProgress,
    };
  }

  private endBeamClash(): void {
    const removeBeam = (target: MagicBeam | null) => {
      if (!target) return;
      target.active = false;
      target.inClash = false;
      const idx = this.beams.indexOf(target);
      if (idx !== -1) {
        this.scene.remove(target.group);
        target.coreMat.dispose();
        target.outerMat.dispose();
        target.flareMat.dispose();
        target.muzzleMat.dispose();
        this.beams.splice(idx, 1);
      }
    };
    const playerBeam = this.clashPlayerBeam;
    const bossBeam = this.clashBossBeam;
    this.clashPlayerBeam = null;
    this.clashBossBeam = null;
    this.clashActive = false;
    this.clashGroup.visible = false;
    removeBeam(playerBeam);
    removeBeam(bossBeam);
  }

  /** Remove a hostile beam at the Infinity boundary without applying player damage. */
  public nullifyBeam(bm: MagicBeam): void {
    if (bm.inClash) {
      this.endBeamClash();
      return;
    }
    const index = this.beams.indexOf(bm);
    if (index < 0) return;
    bm.active = false;
    this.removeBeamAt(index);
  }

  /**
   * Immediately clamps a beam's visual & physical endpoint right onto a blocking Hex Shield surface!
   */
  public truncateBeamAtShield(bm: MagicBeam, dist: number, hitPoint: THREE.Vector3): void {
    if (bm.team === 'boss' && this.bossProjectilesFrozen) return;
    const clamped = Math.max(0.5, Math.min(bm.fullLength, dist));
    bm.length = clamped;
    bm.endPoint.copy(hitPoint);
    bm.blockedByShield = true;
    bm.coreMesh.scale.z = clamped;
    bm.outerMesh.scale.z = clamped;
    bm.endFlareMesh.position.z = clamped;
  }

  /**
   * Smooth Progressive Shield-Impact Absorption (Point #1!):
   * Instead of snapping out of existence on Frame 0, locks the projectile flush against the Hex Shield face
   * and smoothly squashes, flares tangentially across the glass, and melts away with its ribbon trail over ~0.22s!
   */
  public absorbBoltOnShield(
    bolt: MagicBolt,
    shieldPos: THREE.Vector3,
    shieldNormal: THREE.Vector3,
    pressureBreak = false,
  ): void {
    if (bolt.dispersed || (bolt.team === 'boss' && this.bossProjectilesFrozen)) return;
    if (bolt.royalDeluge) this.spawnDelugeContact(bolt, shieldPos, shieldNormal, 'hex', pressureBreak);
    bolt.dispersed = true;
    bolt.disperseAge = 0;
    bolt.vel.set(0, 0, 0);
    const n = shieldNormal.clone().normalize();
    bolt.pos.copy(shieldPos).addScaledVector(n, 0.14);
    bolt.mesh.position.copy(bolt.pos);
    bolt.mesh.lookAt(this.boltLookTarget.copy(bolt.pos).add(n));
    bolt.disperseBaseScale.copy(bolt.mesh.scale);
  }

  public update(
    dt: number,
    cameraPos: THREE.Vector3,
    playerPos: THREE.Vector3,
    bossMotion: FlightTarget | null,
    decoyPos?: THREE.Vector3 | null,
    onDecoyHit?: () => void,
    eaVolume?: EaVolume | null,
    speech?: ProjectileTurnStep,
  ): void {
    this.globalTime += dt;
    if (!this.bossProjectilesFrozen) this.bossProjectileTime += dt;
    this.updateFadingRoyalTrails(dt, cameraPos);
    this.updateRoyalImpacts(dt);
    for (const sm of this.sharedShaderMats) sm.uniforms.uTime.value = this.globalTime;
    for (const sm of this.bossShaderMats.values()) sm.uniforms.uTime.value = this.bossProjectileTime;

    const frame: BoltTraceFrame = { cameraPos, dt, eaVolume, eaSparks: 0, speech };
    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i];
      if (!b.active) {
        this.removeBoltAt(i);
        continue;
      }

      if (b.team === 'boss' && this.infinityVeil?.active) {
        const contactOrigin = b.stagedReveal?.origin ?? b.pos;
        if (this.infinityVeil.interceptSegment(contactOrigin, contactOrigin, b.radius)) {
          this.removeBoltAt(i, false);
          continue;
        }
      }

      let frozenTurnStart = 0;
      const bossStopped = b.team === 'boss' && this.bossProjectilesFrozen;
      const zoneFrozen = !b.stagedReveal && this.isBoltTimeFrozen(b);
      if (bossStopped || zoneFrozen) {
        // Scatter bends suspended shots in place; Erase deletes them outright.
        // Return converts a Stop-frozen Boss shot immediately, while Freeze Time
        // holds all converted/poised shots suspended until the 7s stasis ends!
        if (speech && !b.dispersed && !b.stagedReveal && b.age < b.maxAge) {
          let start = 0, turned = false;
          while (start < 1) {
            const turn = speech.probe(b, b.pos, b.radius, start);
            if (!turn) break;
            turn.apply();
            turned = true;
            start += (1 - start) * turn.fraction;
          }
          if (b.erased || !b.active) {
            this.removeBoltAt(i, false);
            continue;
          }
          if (turned && b.style !== 'pink_orb' && !b.heavyOrb) {
            b.mesh.lookAt(this.boltLookTarget.copy(b.pos).add(b.vel));
          }
          if (!zoneFrozen && (b.team as Team) !== 'boss') frozenTurnStart = start;
        }
        if (zoneFrozen || (b.team as Team) === 'boss') continue;
      }

      // Smooth progressive impact squash-and-melt dispersion on shield contact!
      if (b.dispersed) {
        b.disperseAge += dt;
        const t = Math.min(1, b.disperseAge / Math.max(0.01, b.disperseDuration));
        const easeOut = 1 - Math.pow(1 - t, 2.4);
        // Squash flat into the Hex Shield surface while flaring smoothly outward then melting away
        const spreadXY = (1.0 + Math.sin(t * Math.PI) * 1.15) * (1.0 - Math.pow(t, 1.85) * 0.94);
        const flattenZ = Math.max(0.04, 1.0 - easeOut * 0.94);
        b.mesh.scale.set(
          Math.max(0.02, b.disperseBaseScale.x * spreadXY),
          Math.max(0.02, b.disperseBaseScale.y * spreadXY),
          Math.max(0.02, b.disperseBaseScale.z * flattenZ)
        );
        if (b.trail) {
          b.trail.addPoint(b.pos);
          b.trail.setFade(Math.max(0, 1 - Math.pow(t, 1.4)));
          b.trail.update(dt * 1.4, cameraPos);
        }
        if (t >= 1) {
          this.removeBoltAt(i);
        }
        continue;
      }

      const flightDt = b.stagedReveal ? this.updateRoyalWeaponReveal(b, b.stagedReveal, dt) : dt * (1 - frozenTurnStart);
      if (b.stagedReveal) continue;
      b.age += flightDt;
      const model = b.royalModel;
      if (model && model.clipUntil > 0 && b.age >= model.clipUntil) {
        model.clip.constant = 1e5;
        model.clipUntil = 0;
      }
      if (b.age >= b.maxAge || b.pos.lengthSq() > 1400 * 1400) {
        this.removeBoltAt(i);
        continue;
      }

      // Exit and the first partial flight substep share the exact release ray.
      // Steer subsequent segments before testing cover, shield and moving body.
      const steerDt = speechSteeringTime(b, flightDt);
      const playerHomingTarget = b.aegisTarget ?? bossMotion;
      if (b.royalTracking !== 'manual') {
        b.royalTracking = resolveRoyalFlightMode(b.royalTracking, bossMotion);
        if (bossMotion && !b.royalExit && steerDt > 0) {
          const turnScale = gateVariantSpec(b.weaponVariant ?? 'sword').homingScale;
          steerRoyalVelocity(b.vel, b.pos, bossMotion, b.speed, turnScale, steerDt);
        }
      } else if (steerDt > 0 && b.style !== 'royal_weapon' && (b.homingStrength > 0 || b.curveStrength > 0)) {
        const curveLimit = b.team === 'player' ? 0.26 : 0.75;
        if (b.curveStrength > 0 && b.age < curveLimit) {
          // Preserve the outward arc at launch before applying the existing homing pull.
          b.vel.applyAxisAngle(b.curveAxis, b.curveStrength * steerDt);
        }
        if (b.homingStrength > 0 && b.team === 'player' && playerHomingTarget) {
          const response = b.homingStrength * (b.age > 0.16 ? 1.65 : 1);
          steerSoftHoming(b.vel, b.pos, playerHomingTarget, b.speed, steerDt, response);
        } else if (b.homingStrength > 0 && b.team === 'boss') {
          // Enemy patterns and Astral Afterimage bait intentionally keep their old handling.
          const bait = decoyPos && b.pos.distanceToSquared(decoyPos) < 125 * 125 ? decoyPos : playerPos;
          const desired = this.bossHomingDesired.copy(bait).sub(b.pos).normalize();
          b.vel.normalize().lerp(desired, 1 - Math.exp(-b.homingStrength * steerDt)).setLength(b.speed);
        }
      }

      const tracksTarget = b.royalTracking === 'tracking' || (b.style !== 'royal_weapon' && b.homingStrength > 0);
      if (b.team === 'player' && playerHomingTarget && tracksTarget && !b.royalExit && steerDt > 0) {
        const radius = playerBoltContactRadius(playerHomingTarget.radius, b.radius);
        correctHomingApproach(b.vel, b.pos, playerHomingTarget, b.speed, radius, steerDt);
      }

      // Check if Boss projectile slams into our Astral Afterimage Decoy -> shatters decoy & destroys bolt!
      if (b.team === 'boss' && decoyPos && b.pos.distanceTo(decoyPos) <= 3.8 + b.radius) {
        this.explosions.spawn(decoyPos, Math.min(5.2, b.explosiveScale + 1.8), 0.55);
        this.removeBoltAt(i);
        onDecoyHit?.();
        continue;
      }

      const start = 1 - flightDt / Math.max(dt, 1e-6);
      // Speech probes can retain their offered endpoint, so keep that path fresh.
      // Non-speech endpoints are internal scratch unless a public resolver needs ownership.
      const nextPos = speech
        ? (b.royalExit ?? b.pos).clone().addScaledVector(b.vel, flightDt)
        : this.boltNextPos.copy(b.royalExit ?? b.pos).addScaledVector(b.vel, flightDt);
      const contact = speech && start < 1
        ? traceSpeechFlight(b, nextPos, b.radius, dt, start, speech.probe,
          (to, fromTime, toTime) => b.erased || !b.active ? 'spend' : this.traceBoltSegment(b, to, fromTime, toTime, frame))
        : this.traceBoltSegment(b, nextPos, start, 1, frame);
      if (b.erased || !b.active) {
        this.removeBoltAt(i, false);
        continue;
      }
      if (contact) {
        if (contact === 'spend') this.removeBoltAt(i);
        continue;
      }

      b.mesh.position.copy(b.pos);

      if (b.style === 'pink_orb') {
        b.mesh.rotation.y += dt * 7.0;
        b.mesh.rotation.x += dt * 4.5;
      } else if (b.style === 'sky_meteor') {
        b.mesh.lookAt(this.boltLookTarget.copy(b.pos).add(b.vel));
        const rock = b.mesh.children[0];
        if (rock) {
          rock.rotation.x += dt * 5.2;
          rock.rotation.y += dt * 7.4;
        }
        const pulse = 1 + Math.sin(b.age * 34) * 0.06;
        b.mesh.scale.setScalar(b.radius * pulse);
      } else if (b.style === 'royal_weapon') {
        b.mesh.lookAt(this.boltLookTarget.copy(b.pos).add(b.vel));
        if (model) {
          const u = model.mesh.material.uniforms;
          u.uForgeHeat.value = (b.royalDeluge ? .91 : .72) * Math.exp(-b.age * 10);
          if (b.royalDeluge) u.uForgeSweep.value = -0.23 + 1.68 * THREE.MathUtils.smoothstep(b.age, 0, .142);
          const axialRollRate =
            b.weaponVariant === 'spear'
              ? 0.4
              : b.weaponVariant === 'axe'
                ? 2.4
                : b.weaponVariant === 'royal'
                  ? 3.1
                  : 1.6;
          // The relic's +Z tip stays aligned to velocity; spin only around that axis so it flies point-first.
          model.mesh.rotation.set(0, 0, b.age * axialRollRate);
        }
      } else if (!b.heavyOrb) {
        b.mesh.lookAt(this.boltLookTarget.copy(b.pos).add(b.vel));
      } else {
        const pulse = 1 + Math.sin(b.age * 38) * 0.08;
        b.mesh.scale.setScalar(b.radius * pulse);
      }
    }
    this.delugeStrikes.update(this.globalTime);
    this.royalDust.update(dt);
    this.delugeDust.update(dt);

    for (let i = this.beams.length - 1; i >= 0; i--) {
      const bm = this.beams[i];
      if (!bm.inClash && bm.team === 'boss' && this.infinityVeil?.active) {
        const infinityHit = this.infinityVeil.interceptRay(bm.origin, bm.dir, bm.fullLength, bm.radius);
        if (infinityHit) {
          this.nullifyBeam(bm);
          continue;
        }
      }
      if ((bm.team === 'boss' && this.bossProjectilesFrozen) || this.isBeamTimeFrozen(bm)) continue;
      if (!bm.inClash) {
        bm.age += dt;
        if (bm.age >= bm.maxAge) {
          this.scene.remove(bm.group);
          bm.coreMat.dispose();
          bm.outerMat.dispose();
          bm.flareMat.dispose();
          bm.muzzleMat.dispose();
          this.beams.splice(i, 1);
          continue;
        }

        // Dynamically re-raycast active beam against ALL solid & falling sliced rocks every frame!
        const liveEnvHit = this.world.raycast(bm.origin, bm.dir, bm.maxLength);
        bm.fullLength = liveEnvHit ? liveEnvHit.distance : bm.maxLength;

        // Live Hex Shield Beam Interception — beams STOP DEAD at the shield surface and NEVER pierce through!
        if (this.hexShields) {
          const oppositeTeam: Team = bm.team === 'boss' ? 'player' : 'boss';
          const shieldHit = this.hexShields.interceptBeam(bm.origin, bm.dir, bm.fullLength, oppositeTeam);
          if (shieldHit) {
            bm.length = shieldHit.distance;
            bm.endPoint.copy(shieldHit.point);
            bm.blockedByShield = true;
            bm.shieldBlockAge += dt;
            bm.shieldImpactTick -= dt;
            if (bm.shieldImpactTick <= 0) {
              this.hexShields.pulseBarrierHit(
                shieldHit.barrierIndex,
                shieldHit.point,
                shieldHit.normal,
                'beam',
                `beam:${bm.id}`,
              );
              bm.shieldImpactTick = 0.085;
            }
          } else {
            bm.length = bm.fullLength;
            bm.endPoint.copy(bm.origin).addScaledVector(bm.dir, bm.fullLength);
            bm.blockedByShield = false;
            bm.shieldBlockAge = 0;
            bm.shieldImpactTick = 0;
          }
        } else {
          bm.length = bm.fullLength;
          bm.endPoint.copy(bm.origin).addScaledVector(bm.dir, bm.fullLength);
        }
      }

      const t = bm.inClash ? 0.14 : bm.age / bm.maxAge;
      const punch = bm.inClash
        ? 1.48
        : t < 0.12
          ? 0.55 + (t / 0.12) * 0.95
          : 1.5 - (t - 0.12) * 1.55;
      const pulse = 1 + Math.sin((bm.inClash ? this.globalTime : bm.age) * 78) * 0.11;
      const rScale = Math.max(0.02, punch * pulse);

      bm.coreMesh.scale.set(bm.radius * 0.54 * rScale, bm.radius * 0.54 * rScale, bm.length);
      bm.outerMesh.scale.set(bm.radius * 1.68 * rScale, bm.radius * 1.68 * rScale, bm.length);
      bm.flareMesh.scale.setScalar(bm.radius * 2.0 * rScale);
      bm.endFlareMesh.position.z = bm.length;
      bm.endFlareMesh.scale.setScalar(bm.radius * (bm.blockedByShield || bm.inClash ? 2.65 : 1.75) * rScale);
      bm.muzzleRingMesh.scale.setScalar(bm.radius * (2.0 + t * 3.2));

      bm.coreMat.opacity = bm.inClash ? 1.0 : Math.max(0, 1 - Math.pow(t, 2.2));
      bm.flareMat.opacity = bm.inClash ? 0.98 : Math.max(0, (1 - t) * 0.95);
      bm.muzzleMat.opacity = bm.inClash ? 0.9 : Math.max(0, (1 - t) * 0.88);
      bm.outerMat.uniforms.uTime.value = bm.inClash ? this.globalTime : bm.age;
      bm.outerMat.uniforms.uOpacity.value = bm.inClash ? 0.96 : Math.max(0, (1 - t) * 0.94);
    }
  }

  public removeBoltAt(index: number, fadeRoyalTrail = true): void {
    const b = this.bolts[index];
    if (!b) return;
    this.scene.remove(b.mesh);
    if (b.royalModel && b.weaponVariant) {
      const model = b.royalModel;
      model.mesh.removeFromParent();
      const pool = this.royalModelPool.get(b.weaponVariant) ?? [];
      const reserve = Math.max(10, Math.min(DELUGE_SITES.length, b.weaponVariant === 'royal' ? 1 : DELUGE_RELIC_COUNTS[b.weaponVariant]));
      if (pool.length < reserve) {
        pool.push(model);
        this.royalModelPool.set(b.weaponVariant, pool);
      } else {
        model.mesh.material.dispose();
      }
    }
    const trail = b.trail;
    if (trail instanceof RoyalArtifactTrail) {
      if (fadeRoyalTrail && !b.dispersed && trail.isDrawn) {
        if (this.fadingRoyalTrails.length >= (b.royalDeluge ? 24 : 12)) this.recycleRoyalTrail(this.fadingRoyalTrails.shift()!.trail);
        this.fadingRoyalTrails.push({ trail, remaining: 0.22 });
      } else {
        this.recycleRoyalTrail(trail);
      }
    } else {
      trail?.dispose(this.scene);
    }
    this.bolts.splice(index, 1);
    if (b.royalDeluge) this.delugeBoltCount--;
  }

  private artifactDust(isDeluge?: boolean): RoyalGoldDust {
    return isDeluge ? this.delugeDust : this.royalDust;
  }

  private traceBoltSegment(
    b: MagicBolt, nextPos: THREE.Vector3, stepStart: number, stepEnd: number, frame: BoltTraceFrame,
  ): 'spend' | 'shield' | null {
    const { eaVolume, cameraPos } = frame;
    const flightDt = frame.dt * (stepEnd - stepStart);
    const moveDir = this.boltMoveDir.subVectors(nextPos, b.pos);
    const stepDist = moveDir.length();
    if (stepDist < 1e-7) {
      if (b.team === 'boss' && this.infinityVeil?.active &&
        this.infinityVeil.interceptSegment(b.pos, nextPos, b.radius)) return 'spend';
      if (eaVolume && b.team === 'boss' && eaSphereContact(eaVolume, b.pos, b.pos, b.radius) !== null) return 'spend';
      const contact = b.team === 'boss' ? frame.speech?.resolveBossContact?.(b, nextPos, Infinity, stepStart, stepEnd) : null;
      return contact ? contact.kind === 'shield' ? 'shield' : 'spend' : null;
    }
    moveDir.divideScalar(stepDist);
    const grace = b.radius * 0.9;
    // Use the same segment and movement beat for wall, shield and body. The
    // world keeps its existing inflated reach + overlap for cut/dynamic rock.
    const radius = Math.max(0.35, b.radius * 0.85);
    const startOverlap = b.royalExit ? this.world.checkSphereHit(b.pos, radius) : null;
    const rayHit = startOverlap ? null : this.world.raycast(b.pos, moveDir, stepDist + grace);
    const envHit = startOverlap ?? rayHit ?? this.world.checkSphereHit(nextPos, radius);
    const wallDistance = startOverlap ? 0 : rayHit ? Math.max(0, rayHit.distance - grace) : envHit ? stepDist : Infinity;
    if (eaVolume && b.team === 'boss') {
      const wallTime = wallDistance / stepDist;
      const t = eaSphereContact(eaVolume, b.pos, nextPos, b.radius, wallTime);
      if (t !== null && t < wallTime) {
        if (frame.eaSparks++ < 6) {
          this.destruction.spawnDust(b.pos.clone().lerp(nextPos, t), eaVolume.path.dir.clone().multiplyScalar(26),
            .6, 3.4 + b.radius * .7, .46, .72, false, 0x9f1939);
        }
        return 'spend';
      }
    }
    b.royalExit = undefined;
    // A shield can reposition the absorbed bolt, so keep the true trail origin.
    const traceStart = b.trail instanceof RoyalArtifactTrail ? this.royalWakeStart.copy(b.pos) : b.pos;
    if (b.team === 'boss' && this.infinityVeil?.active) {
      const infinityHit = this.infinityVeil.interceptSegment(b.pos, nextPos, b.radius, wallDistance);
      if (infinityHit) {
        this.traceBoltTrail(b, traceStart, infinityHit.point, flightDt, cameraPos);
        return 'spend';
      }
    }
    const resolveContact = b.team === 'player' ? this.resolvePlayerContact : frame.speech?.resolveBossContact;
    // Speech traces already supply fresh segment vectors; never leak non-speech scratch to a resolver.
    const contact = resolveContact?.(b, frame.speech ? nextPos : nextPos.clone(), wallDistance, stepStart, stepEnd);
    if (contact) {
      this.traceBoltTrail(b, traceStart, contact.point, flightDt, cameraPos);
      return contact.kind === 'shield' ? 'shield' : 'spend';
    }
    if (envHit) {
      if (b.team === 'boss' && this.infinityVeil?.active &&
        this.infinityVeil.interceptArea(envHit.point, b.explosiveScale)) {
        // Heavy impacts can have an AoE even when the bolt itself stops at a
        // wall before the bubble. Touching that area is enough to nullify it.
        return 'spend';
      }
      if (b.team === 'player' && envHit.obstacle) {
        this.onPlayerBoltHitObstacle?.(envHit.obstacle, envHit.point);
      }
      if (b.style === 'royal_weapon') {
        this.traceBoltTrail(b, traceStart, envHit.point, flightDt, cameraPos);
        if (b.royalDeluge) {
          this.spawnDelugeContact(b, envHit.point, envHit.normal, 'stone');
        } else {
          this.spawnRoyalImpact(envHit.point, envHit.normal, gateVariantSpec(b.weaponVariant ?? 'sword').impactScale * 0.72, b.weaponVariant);
          this.audio.playGateOfBabylonImpact(b.weaponVariant ?? 'sword', 'stone');
        }
      }
      if (!b.royalDeluge) this.explosions.spawn(envHit.point, b.explosiveScale, b.heavyOrb ? 1.0 : .4);
      const broken = this.world.damageBreakableNear(
        envHit.point,
        b.heavyOrb ? 10.5 : 3.2,
        b.heavyOrb ? 140 : b.royalDeluge ? DELUGE_RELICS[delugeRelicVariant(b.weaponVariant)].stone : 28
      );
      for (const p of broken) {
        this.destruction.shatterPillar(p.center, p.size);
        this.explosions.spawn(p.center, 8.2, 0.7);
        this.audio.playExplosion(1.4);
      }
      if (b.heavyOrb) {
        this.destruction.spawnCrater(envHit.point, envHit.normal, 10.5);
        this.audio.playExplosion(1.85);
        this.onBeamImpact?.(envHit.point, envHit.normal, b.explosiveScale, true);
      } else if (b.explosiveScale >= 1.8) {
        this.destruction.spawnCrater(envHit.point, envHit.normal, b.explosiveScale * 1.55);
        this.audio.playExplosion(0.5);
      } else if (!b.royalDeluge) {
        this.destruction.spawnDust(
          envHit.point.clone().addScaledVector(envHit.normal, 0.5),
          envHit.normal.clone().multiplyScalar(4.0),
          1.4,
          4.2,
          0.65
        );
      }
      return 'spend';
    }

    b.pos.copy(nextPos);
    this.traceBoltTrail(b, traceStart, nextPos, flightDt, cameraPos);
    return null;
  }

  private traceBoltTrail(bolt: MagicBolt, from: THREE.Vector3, end: THREE.Vector3, dt: number, cameraPos: THREE.Vector3): void {
    const trail = bolt.trail;
    if (trail instanceof RoyalArtifactTrail) {
      bolt.royalDustToNext = this.artifactDust(bolt.royalDeluge).emitAlong(from, end, trail.emissionWidth, bolt.royalDustToNext);
    }
    trail?.addPoint(end);
    trail?.update(dt, cameraPos);
  }

  public setRoyalQuality(quality: GraphicsQuality): void {
    this.royalQuality = quality;
    this.royalDust.setQuality(quality);
    this.delugeDust.setQuality(quality);
    this.delugeStrikes.setQuality(quality);
    for (const b of this.bolts) if (b.trail instanceof RoyalArtifactTrail) b.trail.setQuality(quality);
    for (const { trail } of this.fadingRoyalTrails) trail.setQuality(quality);
  }

  private acquireRoyalTrail(width: number, age: number, variant: RoyalWeaponVariant, seed = this.nextId, deluge = false): RoyalArtifactTrail {
    const wake = this.royalTrailPool.pop() ?? new RoyalArtifactTrail(this.scene);
    wake.reset(width, age, variant, seed, this.royalQuality, deluge);
    return wake;
  }

  private recycleRoyalTrail(trail: RoyalArtifactTrail): void {
    trail.clear();
    if (this.royalTrailPool.length < this.maxRoyalTrails) this.royalTrailPool.push(trail);
    else trail.dispose(this.scene);
  }

  private updateFadingRoyalTrails(dt: number, cameraPos: THREE.Vector3): void {
    for (let i = this.fadingRoyalTrails.length - 1; i >= 0; i--) {
      const fade = this.fadingRoyalTrails[i];
      fade.remaining -= dt;
      fade.trail.setFade(THREE.MathUtils.smoothstep(fade.remaining, 0, 0.22));
      fade.trail.update(dt, cameraPos);
      if (fade.remaining <= 0 || !fade.trail.isDrawn) {
        this.recycleRoyalTrail(fade.trail);
        this.fadingRoyalTrails.splice(i, 1);
      }
    }
  }

  public removeBoltByRef(bolt: MagicBolt): void {
    const idx = this.bolts.indexOf(bolt);
    if (idx !== -1) this.removeBoltAt(idx);
  }

  /**
   * Dismantle Spatial Severance: slices & destroys all enemy bolts/orbs/meteors crossing the cut plane!
   */
  /**
   * Arcane Blink Arrival Spatial Shockwave: repels & vaporizes any enemy projectiles within `radius`
   * around the arrival point so the player NEVER spawns face-first into a stray fireball!
   */
  public deflectEnemyProjectilesInSphere(center: THREE.Vector3, radius = 18.0): number {
    if (this.bossProjectilesFrozen) return 0;
    let deflected = 0;
    const rSq = radius * radius;
    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i];
      if (!b.active || b.team !== 'boss' || b.dispersed) continue;
      if (b.pos.distanceToSquared(center) <= rSq) {
        this.explosions.spawn(b.pos, 2.4 + b.radius * 0.6, 0.34);
        this.removeBoltAt(i);
        deflected++;
      }
    }
    return deflected;
  }

  public severEnemyProjectilesAlongPlane(
    rayOrigin: THREE.Vector3,
    rayDir: THREE.Vector3,
    planeNormal: THREE.Vector3,
    maxDistance = 260,
    halfWidth = 44
  ): number {
    if (this.bossProjectilesFrozen) return 0;
    const dir = rayDir.clone().normalize();
    const n = planeNormal.clone().normalize();
    const right = new THREE.Vector3().crossVectors(dir, n).normalize();
    let severed = 0;

    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i];
      if (!b.active || b.team !== 'boss') continue;
      const rel = b.pos.clone().sub(rayOrigin);
      const fwd = rel.dot(dir);
      if (fwd < 0 || fwd > maxDistance) continue;
      const lat = Math.abs(rel.dot(right));
      if (lat > halfWidth) continue;
      const distToPlane = Math.abs(rel.dot(n));
      if (distToPlane <= 7.5 + b.radius) {
        this.explosions.spawn(b.pos, 2.2 + b.radius * 0.8, 0.36);
        this.removeBoltAt(i);
        severed++;
      }
    }

    return severed;
  }

  public disposeRoyalEffects(): void {
    this.delugeStrikes.dispose();
    this.audio.resetDelugeContactAudio();
    this.delugeDust.dispose();
    this.royalDust.dispose();
  }

  public disposeBossShaderClocks(): void {
    for (const material of this.bossShaderMats.values()) material.dispose();
    this.bossShaderMats.clear();
  }

  /** Exposes all live in-flight projectiles as swappable Boogie Woogie Cursed-Energy targets. */
  public collectBoogieProjectiles(getBossPos: () => THREE.Vector3): BoogieTargetCandidate[] {
    const out: BoogieTargetCandidate[] = [];
    for (const b of this.bolts) {
      if (!b.active || b.dispersed || b.stagedReveal) continue;
      const label =
        b.heavyOrb ? 'CATACLYSM ORB' :
        b.style === 'sky_meteor' ? 'SKY METEOR' :
        b.style === 'royal_weapon' ? 'ROYAL RELIC' :
        b.team === 'boss' ? 'CURSED BOLT' : 'ARCANE LANCE';
      out.push({
        id: `bolt_${b.id}`,
        kind: 'projectile',
        label,
        pos: b.pos.clone(),
        radius: Math.max(0.85, b.radius),
        team: b.team,
        vel: b.vel.clone(),
        isFinisher: b.team === 'player' && (b.heavyOrb || b.damage >= 26),
        applySwap: (newPos, _oldPartnerPos, partnerKind) => {
          b.pos.copy(newPos);
          b.royalExit = undefined;
          b.mesh.position.copy(b.pos);
          b.trail?.clear();
          b.trail?.addPoint(b.pos);
          const speed = Math.max(48, b.speed || b.vel.length());
          if (partnerKind === 'boss' && b.team === 'boss') {
            b.team = 'player';
            b.speechReturned = true;
            if (b.rawBossDamage !== undefined) b.damage = b.rawBossDamage;
            b.weakenScaled = false;
          }
          // 530,000 IQ Ballistic Vector Snap: any Player shot (or converted Boss shot) snaps onto Boss's core!
          if (b.team === 'player') {
            const toBoss = getBossPos().clone().sub(b.pos);
            if (toBoss.lengthSq() > 0.25) {
              b.vel.copy(toBoss.normalize().multiplyScalar(speed));
            }
            if (b.style !== 'royal_weapon') {
              b.homingStrength = Math.max(b.homingStrength, 4.2);
            }
          }
          if (!b.heavyOrb && b.vel.lengthSq() > 0.01) {
            b.mesh.lookAt(this.boltLookTarget.copy(b.pos).add(b.vel));
          }
        },
      });
    }
    return out;
  }

  /**
   * Instant-Transposition Beam Carry-Over: when the Player claps mid-beam,
   * any active non-clashing Player MagicBeam teleports & re-orients with the Player!
   */
  public relocateActivePlayerBeams(newOrigin: THREE.Vector3, newDir: THREE.Vector3): number {
    let moved = 0;
    const normDir = newDir.clone().normalize();
    for (const bm of this.beams) {
      if (!bm.active || bm.team !== 'player' || bm.inClash) continue;
      bm.origin.copy(newOrigin);
      bm.dir.copy(normDir);
      bm.endPoint.copy(newOrigin).addScaledVector(normDir, bm.length);
      moved++;
    }
    return moved;
  }

  /**
   * When Boogie Woogie swaps the Boss into the path of incoming Boss projectiles
   * (e.g. swapping places with the Boss right before its own Cataclysm Orb / barrage hits you!),
   * converts those incoming Boss bolts to hit the Boss along their current ballistic vector!
   */
  public armBoogieFriendlyFire(newBossPos: THREE.Vector3, radius: number): number {
    let armed = 0;
    const toBoss = new THREE.Vector3();
    const velDir = new THREE.Vector3();
    const rSq = radius * radius;
    for (const b of this.bolts) {
      if (!b.active || b.dispersed || b.stagedReveal || b.team !== 'boss') continue;
      toBoss.subVectors(newBossPos, b.pos);
      const distSq = toBoss.lengthSq();
      if (distSq > rSq) continue;
      const dist = Math.sqrt(distSq);
      velDir.copy(b.vel);
      if (velDir.lengthSq() < 1e-4) continue;
      velDir.normalize();
      const headingIntoBoss = dist <= 13.5 || toBoss.divideScalar(Math.max(0.001, dist)).dot(velDir) >= 0.42;
      if (headingIntoBoss) {
        b.team = 'player';
        b.speechReturned = true;
        if (b.rawBossDamage !== undefined) b.damage = b.rawBossDamage;
        b.weakenScaled = false;
        b.homingStrength = 0;
        b.curveStrength = 0;
        b.maxAge = Math.max(b.maxAge, b.age + 4);
        armed++;
      }
    }
    return armed;
  }

  public reset(): void {
    this.setBossProjectilesFrozen(false);
    this.setTimeFreezeZone(null);
    this.bossProjectileTime = this.globalTime;
    this.delugeStrikes.clear();
    this.audio.resetDelugeContactAudio();
    this.clashActive = false;
    this.clashPlayerBeam = null;
    this.clashBossBeam = null;
    this.clashGroup.visible = false;
    this.royalDust.clear();
    this.delugeDust.clear();
    while (this.bolts.length > 0) {
      this.removeBoltAt(0, false);
    }
    for (const { trail } of this.fadingRoyalTrails) this.recycleRoyalTrail(trail);
    this.fadingRoyalTrails.length = 0;
    for (const fx of this.royalImpactEffects) this.releaseRoyalImpact(fx);
    this.royalImpactEffects.length = 0;
    for (const bm of this.beams) {
      this.scene.remove(bm.group);
      bm.coreMat.dispose();
      bm.outerMat.dispose();
      bm.flareMat.dispose();
      bm.muzzleMat.dispose();
    }
    this.beams.length = 0;
  }
}

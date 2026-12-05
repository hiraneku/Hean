import * as THREE from 'three';
import type { Team } from '../types/game';
import type { ArenaWorld } from '../world/ArenaWorld';
import type { DestructionSystem } from '../world/DestructionSystem';
import type { ExplosionSystem } from '../vfx/ExplosionSystem';
import type { AudioSystem } from '../engine/AudioSystem';
import type { HexShieldSystem } from '../vfx/HexShieldSystem';
import { RibbonTrail } from '../vfx/RibbonTrail';
import type { RoyalWeaponVariant } from '../spells/gateOfBabylon/GateOfBabylonConfig';
import {
  buildRevealTimeline,
  resolveRevealStage,
  sampleRevealPose,
} from '../spells/gateOfBabylon/GateOrbitMath';
import type { RevealTimeline } from '../spells/gateOfBabylon/GateOrbitMath';

export type { RoyalWeaponVariant };

export type BoltStyle =
  | 'fireball'
  | 'arcane_lance'
  | 'pink_orb'
  | 'curved_arc'
  | 'cataclysm_orb'
  | 'sky_meteor'
  | 'royal_weapon';

export interface RoyalWeaponRevealOptions {
  /** Delay after the Gate opens before the relic begins to emerge. */
  revealDelay?: number;
  /** Time spent drawing the relic from hidden to the half-out "peek" pose. */
  drawIn?: number;
  /** Seconds the relic hovers half-drawn, glinting, before the wind-up. */
  peekHold?: number;
  /** Reverse-tension beat where the relic pulls back before the throw. */
  windUp?: number;
  /** Explosive snap out of the gate; physics starts at the end of this beat. */
  launchSharpness?: number;
  /** How far the weapon begins behind the Gate plane. */
  revealDistance?: number;
  /** How far in front of the Gate plane the weapon releases. */
  launchOffset?: number;
  /**
   * Live position of the gate hosting this relic. When provided, the drawn
   * weapon rides the aperture instead of being pinned to its spawn-time
   * snapshot: the treasury ring revolves and the caster can move during the
   * half-second draw, which used to leave relics stranded in empty air.
   */
  anchor?: () => THREE.Vector3 | null;
  /** Where the relic halts while it hovers half-drawn. */
  peekDistance?: number;
  /** How far the relic retreats during the wind-up. */
  windUpPullback?: number;
  /** Hover bob amplitude while peeking. */
  hoverAmplitude?: number;
  /** Nose-up tilt while peeking (radians). */
  peekTilt?: number;
  /** Cinematic callback fired on the exact launch beat. */
  onLaunch?: () => void;
  /** Fired once when the relic reaches its half-drawn pose (glint + cue). */
  onPeek?: () => void;
}

interface StagedRoyalWeaponReveal {
  age: number;
  timeline: RevealTimeline;
  startPosition: THREE.Vector3;
  releasePosition: THREE.Vector3;
  direction: THREE.Vector3;
  baseScale: THREE.Vector3;
  /** Choreography constants sampled per frame. */
  revealDistance: number;
  peekDistance: number;
  windUpPullback: number;
  hoverAmplitude: number;
  peekTilt: number;
  /** Distance from the aperture where physics takes over. */
  releaseDistance: number;
  /** Live gate position for mid-draw parenting (null once the gate closes). */
  anchor: (() => THREE.Vector3 | null) | null;
  anchorOffset: THREE.Vector3;
  /** Set once the peek beat fires its glint callback. */
  peekFired: boolean;
  onLaunch?: () => void;
  onPeek?: () => void;
}

export interface MagicBolt {
  active: boolean;
  id: number;
  team: Team;
  style: BoltStyle;
  weaponVariant?: RoyalWeaponVariant;
  stagedReveal: StagedRoyalWeaponReveal | null;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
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
  explosiveScale: number;
  mesh: THREE.Group;
  trail: RibbonTrail | null;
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
  inClash: boolean;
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
  royalReveal?: RoyalWeaponRevealOptions;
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
  private readonly royalImpactMatCache = new Map<RoyalWeaponVariant, {
    ring: THREE.MeshBasicMaterial;
    flash: THREE.MeshBasicMaterial;
    ray: THREE.LineBasicMaterial;
  }>();
  private royalBladeGeo: THREE.BufferGeometry;
  private royalBladeEdgeGeo: THREE.EdgesGeometry;
  private royalBladeRidgeGeo: THREE.BufferGeometry;
  private royalSpearHeadGeo: THREE.BufferGeometry;
  private royalSpearHeadEdgeGeo: THREE.EdgesGeometry;
  private royalShaftGeo: THREE.BufferGeometry;
  private royalGuardGeo: THREE.BufferGeometry;
  private royalRubyGeo: THREE.BufferGeometry;
  private royalAxeBladeGeo: THREE.BufferGeometry;
  private royalAxeEdgeGeo: THREE.EdgesGeometry;
  private royalSpearRingGeo!: THREE.BufferGeometry;
  private royalAxeRingGeo!: THREE.BufferGeometry;
  private royalNeedleRayGeo!: THREE.BufferGeometry;
  private haloRingGeo: THREE.TorusGeometry | null = null;
  /** Cached pristine royal weapon templates; spawns deep-clone them instead of rebuilding meshes. */
  private readonly royalTemplateCache = new Map<RoyalWeaponVariant, THREE.Group>();
  /** Pooled golden trails so held FIRE never allocates a shader program mid-fight. */
  private readonly royalTrailPool: RibbonTrail[] = [];
  /**
   * Trail pool ceiling. The unsealing can have ~40 relics in flight at once
   * (hero gates × reveal window), so the pool is sized for that instead of only
   * the single-gate volley cadence; anything above it allocates instead of
   * dropping the trail.
   */
  private readonly maxRoyalTrails = 56;
  /**
   * Hard ceiling on live bolts. The full unsealing fires ~240 relics in ten
   * seconds, so the pool is larger than the old 180 and prefers to cull bolts
   * that are already in flight.
   */
  private readonly maxBolts = 260;
  private royalImpactRaysGeo: THREE.BufferGeometry;

  // Pre-compiled SHARED Materials (ZERO runtime shader compiles -> silky 60 FPS on mobile!)
  private sharedShaderMats: THREE.ShaderMaterial[] = [];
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
  private matRoyalGold: THREE.MeshStandardMaterial;
  private matRoyalEdge: THREE.MeshBasicMaterial;
  private matRoyalGlow: THREE.MeshBasicMaterial;
  private matRoyalDark: THREE.MeshStandardMaterial;
  private matRoyalRuby: THREE.MeshStandardMaterial;
  private royalImpactEffects: RoyalImpactEffect[] = [];

  private onBeamImpact?: BeamHitCallback['onExplosion'];
  private hexShields?: HexShieldSystem;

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
    hexShields?: HexShieldSystem
  ) {
    this.scene = scene;
    this.world = world;
    this.destruction = destruction;
    this.explosions = explosions;
    this.audio = audio;
    this.onBeamImpact = onBeamImpact;
    this.hexShields = hexShields;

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

    // King Gilgamesh's 3D treasury relic silhouettes, shared across every primary projectile.
    this.royalBladeGeo = this.buildRoyalBladeGeometry();
    this.royalBladeEdgeGeo = new THREE.EdgesGeometry(this.royalBladeGeo, 16);
    this.royalBladeRidgeGeo = new THREE.BoxGeometry(0.042, 0.028, 1.72);
    this.royalSpearHeadGeo = this.buildRoyalSpearHeadGeometry();
    this.royalSpearHeadEdgeGeo = new THREE.EdgesGeometry(this.royalSpearHeadGeo, 14);
    this.royalShaftGeo = new THREE.CylinderGeometry(0.075, 0.095, 2.7, 10, 1, false);
    this.royalShaftGeo.rotateX(Math.PI / 2);
    this.royalGuardGeo = this.buildRoyalGuardGeometry();
    this.royalRubyGeo = new THREE.OctahedronGeometry(0.145, 1);

    const axeShape = new THREE.Shape();
    axeShape.moveTo(0.02, 0.36);
    axeShape.quadraticCurveTo(0.45, 0.62, 1.08, 1.1);
    axeShape.quadraticCurveTo(1.43, 0.56, 1.2, -0.24);
    axeShape.quadraticCurveTo(0.91, -0.77, 0.54, -0.64);
    axeShape.quadraticCurveTo(0.29, -0.54, 0.22, -0.24);
    axeShape.lineTo(0.03, -0.3);
    axeShape.lineTo(0.17, -0.02);
    axeShape.lineTo(0.01, 0.2);
    axeShape.closePath();
    this.royalAxeBladeGeo = new THREE.ExtrudeGeometry(axeShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.04,
      bevelThickness: 0.045,
    });
    this.royalAxeBladeGeo.translate(0, 0, -0.07);
    this.royalAxeEdgeGeo = new THREE.EdgesGeometry(this.royalAxeBladeGeo, 18);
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

    this.matRoyalGold = new THREE.MeshStandardMaterial({
      color: 0xf3c34c,
      metalness: 0.82,
      roughness: 0.17,
      emissive: new THREE.Color().setRGB(0.95, 0.38, 0.025),
      emissiveIntensity: 1.75,
    });
    this.matRoyalEdge = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(2.45, 1.86, 0.74),
    });
    this.matRoyalGlow = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(2.65, 1.28, 0.12),
      transparent: true,
      opacity: 0.38,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.matRoyalDark = new THREE.MeshStandardMaterial({
      color: 0x54320e,
      metalness: 0.72,
      roughness: 0.32,
      emissive: 0x251100,
    });
    this.matRoyalRuby = new THREE.MeshStandardMaterial({
      color: 0xd31838,
      metalness: 0.5,
      roughness: 0.2,
      emissive: 0x5b0618,
      emissiveIntensity: 1.1,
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

  private buildRoyalBladeGeometry(): THREE.BufferGeometry {
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 2.28);
    bladeShape.bezierCurveTo(0.1, 2.02, 0.24, 1.25, 0.34, 0.62);
    bladeShape.quadraticCurveTo(0.41, 0.17, 0.2, 0);
    bladeShape.lineTo(-0.2, 0);
    bladeShape.quadraticCurveTo(-0.41, 0.17, -0.34, 0.62);
    bladeShape.bezierCurveTo(-0.24, 1.25, -0.1, 2.02, 0, 2.28);

    const blade = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.045,
      bevelThickness: 0.04,
    });
    blade.rotateX(Math.PI / 2);
    blade.translate(0, 0.05, 0);
    blade.computeVertexNormals();
    return blade;
  }

  private buildRoyalSpearHeadGeometry(): THREE.BufferGeometry {
    const headShape = new THREE.Shape();
    headShape.moveTo(0, 1.48);
    headShape.quadraticCurveTo(0.11, 1.16, 0.2, 0.7);
    headShape.lineTo(0.12, 0.3);
    headShape.lineTo(0.3, 0.02);
    headShape.lineTo(0.14, -0.18);
    headShape.lineTo(0, -0.06);
    headShape.lineTo(-0.14, -0.18);
    headShape.lineTo(-0.3, 0.02);
    headShape.lineTo(-0.12, 0.3);
    headShape.quadraticCurveTo(-0.11, 1.16, 0, 1.48);
    headShape.closePath();

    const head = new THREE.ExtrudeGeometry(headShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.03,
      bevelThickness: 0.035,
    });
    head.rotateX(Math.PI / 2);
    head.translate(0, 0.05, 0);
    head.computeVertexNormals();
    return head;
  }

  private buildRoyalGuardGeometry(): THREE.BufferGeometry {
    const guardShape = new THREE.Shape();
    guardShape.moveTo(-0.68, 0.1);
    guardShape.quadraticCurveTo(-0.58, -0.04, -0.38, 0.02);
    guardShape.lineTo(-0.16, 0.13);
    guardShape.quadraticCurveTo(0, 0.04, 0.16, 0.13);
    guardShape.lineTo(0.38, 0.02);
    guardShape.quadraticCurveTo(0.58, -0.04, 0.68, 0.1);
    guardShape.lineTo(0.54, 0.29);
    guardShape.quadraticCurveTo(0.34, 0.23, 0.17, 0.32);
    guardShape.quadraticCurveTo(0, 0.39, -0.17, 0.32);
    guardShape.quadraticCurveTo(-0.34, 0.23, -0.54, 0.29);
    guardShape.closePath();

    const guard = new THREE.ExtrudeGeometry(guardShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.025,
      bevelThickness: 0.025,
    });
    guard.translate(0, 0, -0.08);
    guard.computeVertexNormals();
    return guard;
  }

  /**
   * Cached royal weapon factory. The first call builds a pristine template for
   * each archetype; every later spawn deep-clones it so held FIRE (4 shots per
   * second) never rebuilds materials/meshes mid-fight.
   */
  private createRoyalWeaponModel(variant: RoyalWeaponVariant): THREE.Group {
    let cacheKey: RoyalWeaponVariant = variant === 'royal' ? 'sword' : variant;
    let template = this.royalTemplateCache.get(cacheKey);
    if (!template) {
      template = this.buildRoyalWeaponTemplate(cacheKey);
      this.royalTemplateCache.set(cacheKey, template);
    }
    const clone = template.clone(true);
    if (variant === 'royal') {
      // Jackpot relic: overgrown blade, extra gilding ring, hotter aura scale.
      clone.scale.setScalar(1.34);
      const crown = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.05, 6, 24), this.matRoyalGlow);
      crown.position.z = -0.28;
      crown.rotation.x = Math.PI * 0.5;
      clone.add(crown);
      const innerCrown = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.03, 6, 20), this.matRoyalRuby);
      innerCrown.position.z = -0.28;
      innerCrown.rotation.x = Math.PI * 0.5;
      clone.add(innerCrown);
    }
    return clone;
  }

  private buildRoyalWeaponTemplate(variant: RoyalWeaponVariant): THREE.Group {
    const weapon = new THREE.Group();

    if (variant === 'sword') {
      const blade = new THREE.Mesh(this.royalBladeGeo, this.matRoyalGold);
      blade.position.z = 0.04;
      const bladeAura = new THREE.Mesh(this.royalBladeGeo, this.matRoyalGlow);
      bladeAura.position.copy(blade.position);
      bladeAura.scale.set(1.18, 1.3, 1.04);
      const bladeEdge = new THREE.LineSegments(this.royalBladeEdgeGeo, this.matRoyalEdge);
      bladeEdge.position.copy(blade.position);
      const fuller = new THREE.Mesh(this.royalBladeRidgeGeo, this.matRoyalEdge);
      fuller.position.set(0, 0.062, 0.9);

      const guard = new THREE.Mesh(this.royalGuardGeo, this.matRoyalGold);
      guard.position.set(0, 0, 0.02);
      guard.rotation.z = 0.08;
      const grip = new THREE.Mesh(this.royalShaftGeo, this.matRoyalDark);
      grip.scale.set(0.38, 0.38, 0.4);
      grip.position.z = -0.54;
      const gripBand = new THREE.Mesh(this.royalShaftGeo, this.matRoyalGold);
      gripBand.scale.set(0.47, 0.47, 0.09);
      gripBand.position.z = -0.16;
      const ruby = new THREE.Mesh(this.royalRubyGeo, this.matRoyalRuby);
      ruby.position.set(0, 0.105, 0.12);
      ruby.scale.set(0.74, 0.82, 0.65);
      const pommel = new THREE.Mesh(this.royalRubyGeo, this.matRoyalGold);
      pommel.position.z = -1.08;
      pommel.scale.setScalar(0.62);

      weapon.add(bladeAura, blade, bladeEdge, fuller, guard, grip, gripBand, ruby, pommel);
    } else if (variant === 'spear') {
      const shaft = new THREE.Mesh(this.royalShaftGeo, this.matRoyalGold);
      shaft.scale.set(0.78, 0.78, 1.58);
      const shaftAura = new THREE.Mesh(this.royalShaftGeo, this.matRoyalGlow);
      shaftAura.scale.set(1.22, 1.22, 1.6);
      const tip = new THREE.Mesh(this.royalSpearHeadGeo, this.matRoyalGold);
      tip.position.z = 1.34;
      tip.scale.set(0.96, 0.92, 0.9);
      const tipAura = new THREE.Mesh(this.royalSpearHeadGeo, this.matRoyalGlow);
      tipAura.position.copy(tip.position);
      tipAura.scale.set(1.08, 1.04, 0.98);
      const tipEdge = new THREE.LineSegments(this.royalSpearHeadEdgeGeo, this.matRoyalEdge);
      tipEdge.position.copy(tip.position);
      tipEdge.scale.copy(tip.scale);
      const spearFuller = new THREE.Mesh(this.royalBladeRidgeGeo, this.matRoyalEdge);
      spearFuller.position.set(0, 0.065, 1.95);
      spearFuller.scale.set(0.52, 0.58, 0.66);
      const guard = new THREE.Mesh(this.royalGuardGeo, this.matRoyalGold);
      guard.position.z = 1.27;
      guard.scale.set(0.68, 0.8, 0.72);
      const ruby = new THREE.Mesh(this.royalRubyGeo, this.matRoyalRuby);
      ruby.position.set(0, 0.09, 1.45);
      ruby.scale.set(0.74, 0.85, 0.68);
      const buttCap = new THREE.Mesh(this.royalRubyGeo, this.matRoyalEdge);
      buttCap.position.z = -2.04;
      buttCap.scale.set(0.5, 0.5, 0.78);

      weapon.add(shaftAura, shaft, tipAura, tip, tipEdge, spearFuller, guard, ruby, buttCap);
    } else {
      const haft = new THREE.Mesh(this.royalShaftGeo, this.matRoyalDark);
      haft.scale.set(0.82, 0.82, 1.5);
      const haftInlay = new THREE.Mesh(this.royalShaftGeo, this.matRoyalGold);
      haftInlay.scale.set(0.34, 0.34, 0.82);
      haftInlay.position.z = -0.12;
      const blade = new THREE.Mesh(this.royalAxeBladeGeo, this.matRoyalGold);
      blade.position.z = 1.02;
      blade.scale.set(0.9, 0.9, 0.92);
      const bladeAura = new THREE.Mesh(this.royalAxeBladeGeo, this.matRoyalGlow);
      bladeAura.position.copy(blade.position);
      bladeAura.scale.set(1.04, 1.05, 1.08);
      const bladeEdge = new THREE.LineSegments(this.royalAxeEdgeGeo, this.matRoyalEdge);
      bladeEdge.position.copy(blade.position);
      bladeEdge.scale.copy(blade.scale);
      const ruby = new THREE.Mesh(this.royalRubyGeo, this.matRoyalRuby);
      ruby.position.set(0.22, 0.14, 1.12);
      ruby.scale.set(0.82, 0.9, 0.68);
      const collar = new THREE.Mesh(this.collarRingGeo, this.matRoyalGlow);
      collar.position.z = -1.1;
      collar.scale.setScalar(0.32);
      const pommel = new THREE.Mesh(this.royalRubyGeo, this.matRoyalGold);
      pommel.position.z = -1.96;
      pommel.scale.set(0.62, 0.62, 0.78);

      weapon.add(haft, haftInlay, bladeAura, blade, bladeEdge, ruby, collar, pommel);
    }

    // Two incandescent rings give every physical relic a short-lived golden launch wake.
    const wakeZ = variant === 'spear' ? -1.92 : variant === 'axe' ? -1.48 : -1.08;
    const wakeRing = new THREE.Mesh(this.collarRingGeo, this.matRoyalGlow);
    wakeRing.position.z = wakeZ;
    wakeRing.scale.setScalar(variant === 'spear' ? 0.25 : 0.32);
    const wakeRing2 = new THREE.Mesh(this.collarRingGeo, this.matRoyalEdge);
    wakeRing2.position.set(0, 0, wakeZ - 0.16);
    wakeRing2.rotation.x = 0.16;
    wakeRing2.scale.setScalar(variant === 'spear' ? 0.19 : 0.24);
    weapon.add(wakeRing, wakeRing2);
    weapon.renderOrder = 12;
    return weapon;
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
  private impactMaterialsFor(variant: RoyalWeaponVariant): {
    ring: THREE.MeshBasicMaterial;
    flash: THREE.MeshBasicMaterial;
    ray: THREE.LineBasicMaterial;
  } {
    const cached = this.royalImpactMatCache.get(variant);
    if (cached) return cached;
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
    this.royalImpactMatCache.set(variant, entry);
    return entry;
  }

  public spawnRoyalImpact(
    position: THREE.Vector3,
    normal: THREE.Vector3,
    scale = 1.0,
    variant: RoyalWeaponVariant = 'sword'
  ): void {
    const group = new THREE.Group();
    group.position.copy(position);
    const n = normal.lengthSq() > 1e-5 ? normal.clone().normalize() : new THREE.Vector3(0, 1, 0);
    group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
    group.renderOrder = 18;

    const { ring: ringMat, flash: flashMat, ray: rayMat } = this.impactMaterialsFor(variant);

    const ringGeo =
      variant === 'spear'
        ? this.royalSpearRingGeo
        : variant === 'axe'
          ? this.royalAxeRingGeo
          : this.collarRingGeo;
    const ring = new THREE.Mesh(ringGeo, ringMat);
    if (variant === 'spear') ring.rotation.x = Math.PI * 0.5;
    const flash = new THREE.Mesh(this.flareGeo, flashMat);
    const rays = new THREE.LineSegments(
      variant === 'spear' ? this.royalNeedleRayGeo : this.royalImpactRaysGeo,
      rayMat
    );
    group.add(ring, flash, rays);

    let extraRing: THREE.Mesh | null = null;
    if (variant === 'royal') {
      extraRing = new THREE.Mesh(this.haloRingGeo ?? this.collarRingGeo, ringMat);
      extraRing.scale.setScalar(0.6);
      group.add(extraRing);
    }

    this.scene.add(group);
    this.royalImpactEffects.push({
      group,
      ring,
      flash,
      rays,
      extraRing,
      ringMat,
      flashMat,
      rayMat,
      age: 0,
      life: ROYAL_IMPACT_PALETTE[variant].life,
      scale,
      variant,
    });
  }

  private updateRoyalImpacts(dt: number): void {
    for (let i = this.royalImpactEffects.length - 1; i >= 0; i--) {
      const fx = this.royalImpactEffects[i];
      fx.age += dt;
      const t = THREE.MathUtils.clamp(fx.age / fx.life, 0, 1);
      const fade = 1 - t;
      const spec = ROYAL_IMPACT_PALETTE[fx.variant];
      fx.ring.scale.setScalar(fx.scale * (0.3 + t * spec.ringGrow));
      fx.ring.rotation.z += dt * spec.ringSpin;
      fx.flash.scale.setScalar(fx.scale * (0.22 + fade * spec.flashSize));
      fx.rays.scale.setScalar(fx.scale * (0.3 + t * spec.rayGrow));
      fx.rays.rotation.z -= dt * spec.raySpin;
      fx.ringMat.opacity = fade * 0.96;
      fx.flashMat.opacity = fade * 0.78;
      fx.rayMat.opacity = fade * 0.94;
      if (fx.extraRing) {
        fx.extraRing.scale.setScalar(fx.scale * (0.6 + t * spec.ringGrow * 1.4));
        fx.extraRing.rotation.z -= dt * 5.2;
      }

      if (t >= 1) {
        // Materials are shared per variant, so only the group is detached.
        this.scene.remove(fx.group);
        this.royalImpactEffects.splice(i, 1);
      }
    }
  }

  /**
   * Sample-by-sample playback of the cinematic relic choreography.
   *
   * Beat order: hidden -> drawn (half-out) -> peek (hover + glint) -> wind-up
   * (pull back) -> snap (explode forward) -> flight. Physics and collision stay
   * frozen until the snap completes, so no phantom hits land while the sword is
   * still hanging in its gate.
   */
  private updateRoyalWeaponReveal(bolt: MagicBolt, dt: number): boolean {
    const reveal = bolt.stagedReveal;
    if (!reveal) return true;

    reveal.age += dt;
    const stage = resolveRevealStage(reveal.age, reveal.timeline);

    if (stage === 'hidden') {
      bolt.mesh.visible = false;
      return false;
    }

    bolt.mesh.visible = true;
    const pose = sampleRevealPose(reveal.age, reveal.timeline, {
      revealDistance: reveal.revealDistance,
      peekDistance: reveal.peekDistance,
      windUpPullback: reveal.windUpPullback,
      hoverAmplitude: reveal.hoverAmplitude,
      peekTilt: reveal.peekTilt,
      releaseDistance: reveal.releaseDistance,
    });

    // Forward motion along the launch line, so the relic reads as emerging from
    // the aperture instead of sliding sideways through it.
    const local = reveal.startPosition.clone().addScaledVector(reveal.direction, pose.distance);
    const liveAnchor = reveal.anchor?.() ?? null;
    if (liveAnchor) {
      // Ride the aperture: subtract the original snapshot so the draw offsets
      // stay relative to the gate, then add the gate's live position.
      bolt.pos.copy(local).add(liveAnchor).sub(reveal.startPosition);
      reveal.releasePosition.copy(liveAnchor).addScaledVector(reveal.direction, reveal.releaseDistance);
    } else {
      bolt.pos.copy(local);
      reveal.releasePosition.copy(reveal.startPosition).addScaledVector(reveal.direction, reveal.releaseDistance);
    }
    bolt.mesh.position.copy(bolt.pos);

    // Aim the relic down its launch line, then add the staged pitch tilt.
    bolt.mesh.lookAt(bolt.pos.clone().add(reveal.direction));
    const variant = bolt.weaponVariant ?? 'sword';
    const axialRollRate = variant === 'spear' ? 0.4 : variant === 'axe' ? 2.4 : variant === 'royal' ? 3.1 : 1.6;
    const weapon = bolt.mesh.children[0];
    if (weapon) {
      const spin = reveal.age * axialRollRate * 0.35 + Math.sin(reveal.age * 10.0) * 0.02;
      weapon.rotation.set(pose.pitch, 0, spin);
    }
    bolt.mesh.scale.copy(reveal.baseScale).multiplyScalar(pose.scale);

    if (stage === 'peek' && !reveal.peekFired) {
      reveal.peekFired = true;
      // Glint cue: the gate pulses and the relic catches the light.
      reveal.onPeek?.();
    }

    if (reveal.age < reveal.timeline.launchAt) return false;

    // --- Release ---------------------------------------------------------
    bolt.stagedReveal = null;
    bolt.pos.copy(reveal.releasePosition);
    bolt.vel.copy(reveal.direction).multiplyScalar(bolt.speed);
    bolt.age = 0;
    bolt.mesh.position.copy(bolt.pos);
    bolt.mesh.scale.copy(reveal.baseScale);
    if (weapon) weapon.rotation.set(0, 0, 0);
    bolt.trail?.addPoint(bolt.pos);
    this.audio.playGateOfBabylonLaunch(variant);
    reveal.onLaunch?.();
    return true;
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
    const revealDistance = Math.max(0, royalReveal?.revealDistance ?? 0.58);
    const launchOffset = Math.max(0, royalReveal?.launchOffset ?? 0.16);
    const revealTimeline = royalReveal
      ? buildRevealTimeline({
          start: Math.max(0, royalReveal.revealDelay ?? 0.1),
          drawIn: royalReveal.drawIn ?? 0.2,
          peekHold: royalReveal.peekHold ?? 0.13,
          windUp: royalReveal.windUp ?? 0.09,
          snap: royalReveal.launchSharpness ?? 0.05,
        })
      : null;
    // The mesh lives at the aperture plane; the reveal timeline animates it out
    // from inside the gate and back in, so the bolt must start at the origin.
    const initialPosition = opts.origin;
    const releasePosition = royalReveal
      ? opts.origin.clone().addScaledVector(dir, launchOffset)
      : opts.origin;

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
      // Jewel-set royal sword, leaf-pointed spear, or crescent axe emitted from a golden Gate.
      group.add(this.createRoyalWeaponModel(opts.weaponVariant ?? 'sword'));
      trailColor = 0xffc344;
      trailWidth = radius * 0.82;
      trailAge = 0.34;
      trailPoints = 32;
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

    group.position.copy(initialPosition);
    group.scale.setScalar(opts.visualScale ?? (heavyOrb ? radius : radius / 0.62));
    group.lookAt(initialPosition.clone().add(dir));
    group.visible = !royalReveal;
    this.scene.add(group);

    if (opts.trailWidth !== undefined) trailWidth = opts.trailWidth;
    if (opts.trailAge !== undefined) {
      trailAge = opts.trailAge;
      trailPoints = Math.max(trailPoints, Math.min(54, Math.round(trailAge * 68)));
    }

    let trail: RibbonTrail | null = null;
    if (opts.withTrail !== false) {
      // Royal relics reuse pooled golden trails; everything else allocates as before.
      trail =
        style === 'royal_weapon'
          ? this.acquireRoyalTrail(trailWidth, trailAge)
          : new RibbonTrail(this.scene, {
              maxPoints: trailPoints,
              width: trailWidth,
              maxAge: trailAge,
              color: trailColor,
              minSpacing: heavyOrb ? 0.85 : 0.6,
            });
      if (!royalReveal) trail.addPoint(opts.origin);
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
      weaponVariant: style === 'royal_weapon' ? opts.weaponVariant ?? 'sword' : undefined,
      stagedReveal:
        royalReveal && revealTimeline
          ? {
              age: 0,
              timeline: revealTimeline,
              startPosition: initialPosition.clone(),
              releasePosition: releasePosition.clone(),
              direction: dir.clone(),
              baseScale: group.scale.clone(),
              revealDistance,
              peekDistance: Math.max(0, royalReveal.peekDistance ?? 0.12),
              windUpPullback: Math.max(0, royalReveal.windUpPullback ?? 0.1),
              hoverAmplitude: Math.max(0, royalReveal.hoverAmplitude ?? 0.03),
              peekTilt: Math.max(0, royalReveal.peekTilt ?? 0.1),
              releaseDistance: launchOffset,
              anchor: royalReveal.anchor ?? null,
              anchorOffset: new THREE.Vector3(),
              peekFired: false,
              onLaunch: royalReveal.onLaunch,
              onPeek: royalReveal.onPeek,
            }
          : null,
      pos: initialPosition.clone(),
      vel: royalReveal ? new THREE.Vector3() : dir.clone().multiplyScalar(speed),
      speed,
      damage: opts.damage ?? (heavyOrb ? 26 : 9),
      knockbackForce: opts.knockbackForce ?? (heavyOrb ? 195 : 118),
      radius,
      age: 0,
      maxAge: opts.maxAge ?? 18.0, // Persists until collision, with an optional per-spell range budget.
      homingStrength: opts.homingStrength ?? 0,
      curveAxis,
      curveStrength: opts.curveStrength ?? 0,
      dispersed: false,
      disperseAge: 0,
      disperseDuration:
        style === 'royal_weapon' ? 0.18 : style === 'curved_arc' || style === 'pink_orb' ? 0.25 : 0.21,
      disperseBaseScale: group.scale.clone(),
      piercesDefense: !!opts.piercesDefense || heavyOrb,
      heavyOrb,
      explosiveScale: opts.explosiveScale ?? (heavyOrb ? 13.0 : 1.9),
      mesh: group,
      trail,
    };

    if (this.bolts.length > this.maxBolts) {
      // Drop the oldest bolt, but never one that is still being drawn out of its
      // gate: the reveal is a cinematic the player is actively watching.
      const index = this.bolts.findIndex((b) => !b.stagedReveal);
      this.removeBoltAt(index >= 0 ? index : 0);
    }
    this.bolts.push(bolt);
    return bolt;
  }

  public spawnBeam(opts: BeamSpawnOptions): MagicBeam {
    const dir = opts.direction.clone().normalize();
    const maxLen = opts.maxLength ?? 380;
    const envHit = this.world.raycast(opts.origin, dir, maxLen);
    const fullLength = envHit ? envHit.distance : maxLen;

    // Check immediately if an active opposing Hex Shield already sits in the beam's path (ZERO pierce on Frame 0!)
    const oppositeTeam: Team = opts.team === 'boss' ? 'player' : 'boss';
    const initialShieldHit = this.hexShields?.interceptBeam(opts.origin, dir, fullLength, oppositeTeam) ?? null;

    const length = initialShieldHit ? initialShieldHit.distance : fullLength;
    const endPoint = opts.origin.clone().addScaledVector(dir, length);

    const radius = opts.radius ?? (opts.massive ? 2.8 : 1.35);
    const duration = opts.duration ?? (opts.massive ? 0.88 : 0.56);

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
    group.lookAt(endPoint);
    group.renderOrder = 11;
    this.scene.add(group);

    this.audio.playBeamFire(opts.massive);

    if (initialShieldHit && this.hexShields) {
      // Stopped dead on shield face — emit crisp cyan-white beam clash streaks right on the shield!
      this.hexShields.pulseBarrierHit(initialShieldHit.barrierIndex, initialShieldHit.point, initialShieldHit.normal, 'beam');
      this.audio.playHexDeflect(false);
    } else if (envHit) {
      const expScale = opts.massive ? 12.5 : 5.6;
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
      hitGroundOrWall: !!envHit && !initialShieldHit,
      hasTriggeredImpact: false,
      blockedByShield: !!initialShieldHit,
      shieldBlockAge: 0,
      shieldImpactTick: 0.08,
      inClash: false,
    };

    this.beams.push(beam);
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

  /**
   * Section 2.2: Detects & simulates Mid-Air Beam Clash tug-of-war when Player Zoltraak meets Boss Beam!
   */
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

    if (!this.clashActive) {
      let bestP: MagicBeam | null = null;
      let bestB: MagicBeam | null = null;
      let bestMid: THREE.Vector3 | null = null;

      for (const pb of this.beams) {
        if (!pb.active || pb.team !== 'player' || pb.inClash) continue;
        const pEnd = pb.origin.clone().addScaledVector(pb.dir, pb.fullLength);
        for (const bb of this.beams) {
          if (!bb.active || bb.team !== 'boss' || bb.inClash) continue;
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
    removeBeam(this.clashPlayerBeam);
    removeBeam(this.clashBossBeam);
    this.clashPlayerBeam = null;
    this.clashBossBeam = null;
    this.clashActive = false;
    this.clashGroup.visible = false;
  }

  /**
   * Immediately clamps a beam's visual & physical endpoint right onto a blocking Hex Shield surface!
   */
  public truncateBeamAtShield(bm: MagicBeam, dist: number, hitPoint: THREE.Vector3): void {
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
    shieldNormal: THREE.Vector3
  ): void {
    if (bolt.dispersed) return;
    bolt.dispersed = true;
    bolt.disperseAge = 0;
    bolt.vel.set(0, 0, 0);
    const n = shieldNormal.clone().normalize();
    bolt.pos.copy(shieldPos).addScaledVector(n, 0.14);
    bolt.mesh.position.copy(bolt.pos);
    bolt.mesh.lookAt(bolt.pos.clone().add(n));
    bolt.disperseBaseScale.copy(bolt.mesh.scale);
  }

  public update(
    dt: number,
    cameraPos: THREE.Vector3,
    playerPos: THREE.Vector3,
    bossPos: THREE.Vector3,
    decoyPos?: THREE.Vector3 | null,
    onDecoyHit?: () => void
  ): void {
    this.globalTime += dt;
    this.updateRoyalImpacts(dt);
    for (const sm of this.sharedShaderMats) {
      sm.uniforms.uTime.value = this.globalTime;
    }

    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i];
      if (!b.active) {
        this.removeBoltAt(i);
        continue;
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

      if (b.stagedReveal && !this.updateRoyalWeaponReveal(b, dt)) continue;

      b.age += dt;
      if (b.age >= b.maxAge || b.pos.lengthSq() > 1400 * 1400) {
        this.removeBoltAt(i);
        continue;
      }

      // Sweeping anime curved arc steering (reference.mp4 f19!) + smooth homing
      if ((b.homingStrength > 0 || b.curveStrength > 0) && !b.dispersed) {
        const curDir = b.vel.clone().normalize();
        const curveLimit = b.team === 'player' ? 0.26 : 0.75;
        if (b.curveStrength > 0 && b.age < curveLimit) {
          // Sweep cleanly outward in an anime arc before curving sharply into target
          curDir.applyAxisAngle(b.curveAxis, b.curveStrength * dt).normalize();
        }
        if (b.homingStrength > 0) {
          // Astral Afterimage Decoy baits Boss homing bolts within 125m!
          const baitDecoy =
            b.team === 'boss' &&
            decoyPos != null &&
            b.pos.distanceToSquared(decoyPos) < 125 * 125;
          const target = b.team === 'boss' ? (baitDecoy ? decoyPos! : playerPos) : bossPos;
          const desired = target.clone().sub(b.pos).normalize();
          // Player Homing Zoltraak Barrage ramps up lock-on sharply right after initial outward fan!
          const effHoming =
            b.team === 'player' && b.age > 0.16 ? b.homingStrength * 1.65 : b.homingStrength;
          const blend = 1 - Math.exp(-effHoming * dt);
          curDir.lerp(desired, blend).normalize();
        }
        b.vel.copy(curDir).multiplyScalar(b.speed);
      }

      // Check if Boss projectile slams into our Astral Afterimage Decoy -> shatters decoy & destroys bolt!
      if (b.team === 'boss' && decoyPos && b.pos.distanceTo(decoyPos) <= 3.8 + b.radius) {
        this.explosions.spawn(decoyPos, Math.min(5.2, b.explosiveScale + 1.8), 0.55);
        this.removeBoltAt(i);
        onDecoyHit?.();
        continue;
      }

      const stepDist = b.vel.length() * dt;
      const moveDir = b.vel.clone().normalize();

      // 1. Exact swept raycast + 2. Solid sphere overlap fallback (blocks ALL bolts/orbs/meteors on sliced & moving rocks!)
      let envHit = this.world.raycast(b.pos, moveDir, stepDist + b.radius * 0.9);
      if (!envHit) {
        const nextPos = b.pos.clone().addScaledVector(b.vel, dt);
        envHit = this.world.checkSphereHit(nextPos, Math.max(0.35, b.radius * 0.85));
      }
      if (envHit) {
        if (b.style === 'royal_weapon') {
          this.spawnRoyalImpact(envHit.point, envHit.normal, 0.78);
          this.audio.playGateOfBabylonImpact(b.weaponVariant ?? 'sword');
        }
        this.explosions.spawn(envHit.point, b.explosiveScale, b.heavyOrb ? 1.0 : 0.4);
        const broken = this.world.damageBreakableNear(
          envHit.point,
          b.heavyOrb ? 10.5 : 3.2,
          b.heavyOrb ? 140 : 28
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
        } else {
          this.destruction.spawnDust(
            envHit.point.clone().addScaledVector(envHit.normal, 0.5),
            envHit.normal.clone().multiplyScalar(4.0),
            1.4,
            4.2,
            0.65
          );
        }
        this.removeBoltAt(i);
        continue;
      }

      b.pos.addScaledVector(b.vel, dt);
      b.mesh.position.copy(b.pos);

      if (b.style === 'pink_orb') {
        b.mesh.rotation.y += dt * 7.0;
        b.mesh.rotation.x += dt * 4.5;
      } else if (b.style === 'sky_meteor') {
        b.mesh.lookAt(b.pos.clone().add(b.vel));
        const rock = b.mesh.children[0];
        if (rock) {
          rock.rotation.x += dt * 5.2;
          rock.rotation.y += dt * 7.4;
        }
        const pulse = 1 + Math.sin(b.age * 34) * 0.06;
        b.mesh.scale.setScalar(b.radius * pulse);
      } else if (b.style === 'royal_weapon') {
        b.mesh.lookAt(b.pos.clone().add(b.vel));
        const weapon = b.mesh.children[0];
        if (weapon) {
          const axialRollRate =
            b.weaponVariant === 'spear'
              ? 0.4
              : b.weaponVariant === 'axe'
                ? 2.4
                : b.weaponVariant === 'royal'
                  ? 3.1
                  : 1.6;
          // The relic's +Z tip stays aligned to velocity; spin only around that axis so it flies point-first.
          weapon.rotation.set(0, 0, b.age * axialRollRate);
        }
      } else if (!b.heavyOrb) {
        b.mesh.lookAt(b.pos.clone().add(b.vel));
      } else {
        const pulse = 1 + Math.sin(b.age * 38) * 0.08;
        b.mesh.scale.setScalar(b.radius * pulse);
      }

      if (b.trail) {
        b.trail.addPoint(b.pos);
        b.trail.update(dt, cameraPos);
      }
    }

    for (let i = this.beams.length - 1; i >= 0; i--) {
      const bm = this.beams[i];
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
              this.hexShields.pulseBarrierHit(shieldHit.barrierIndex, shieldHit.point, shieldHit.normal, 'beam');
              bm.shieldImpactTick = 0.085;
            }
          } else {
            bm.length = bm.fullLength;
            bm.endPoint.copy(bm.origin).addScaledVector(bm.dir, bm.fullLength);
            bm.blockedByShield = false;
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

  public removeBoltAt(index: number): void {
    const b = this.bolts[index];
    if (!b) return;
    this.scene.remove(b.mesh);
    if (b.trail) {
      if (b.style === 'royal_weapon' && this.royalTrailPool.length < this.maxRoyalTrails) {
        b.trail.setFade(1);
        b.trail.clear();
        b.trail.mesh.visible = false;
        this.royalTrailPool.push(b.trail);
      } else {
        b.trail.dispose(this.scene);
      }
    }
    this.bolts.splice(index, 1);
  }

  private acquireRoyalTrail(width: number, age: number): RibbonTrail {
    const pooled = this.royalTrailPool.pop();
    if (pooled) {
      pooled.reset(width, age);
      return pooled;
    }
    return new RibbonTrail(this.scene, {
      maxPoints: Math.max(32, Math.min(54, Math.round(age * 68))),
      width,
      maxAge: age,
      color: 0xffc344,
      minSpacing: 0.6,
    });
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

  public reset(): void {
    this.clashActive = false;
    this.clashPlayerBeam = null;
    this.clashBossBeam = null;
    this.clashGroup.visible = false;
    while (this.bolts.length > 0) {
      this.removeBoltAt(0);
    }
    for (const fx of this.royalImpactEffects) {
      this.scene.remove(fx.group);
      fx.ringMat.dispose();
      fx.flashMat.dispose();
      fx.rayMat.dispose();
    }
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

import * as THREE from 'three';
import type { Team } from '../types/game';
import type { ArenaWorld } from '../world/ArenaWorld';
import type { DestructionSystem } from '../world/DestructionSystem';
import type { ExplosionSystem } from '../vfx/ExplosionSystem';
import type { AudioSystem } from '../engine/AudioSystem';
import type { HexShieldSystem } from '../vfx/HexShieldSystem';
import { RibbonTrail } from '../vfx/RibbonTrail';

export type BoltStyle = 'fireball' | 'arcane_lance' | 'pink_orb' | 'curved_arc' | 'cataclysm_orb';

export interface MagicBolt {
  active: boolean;
  id: number;
  team: Team;
  style: BoltStyle;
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

export interface MagicBeam {
  active: boolean;
  team: Team;
  origin: THREE.Vector3;
  dir: THREE.Vector3;
  length: number;
  fullLength: number;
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
}

export interface BoltSpawnOptions {
  team: Team;
  style?: BoltStyle;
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
  private beamCylGeo: THREE.CylinderGeometry;
  private flareGeo: THREE.SphereGeometry;
  private muzzleRingGeo: THREE.RingGeometry;

  // Pre-compiled SHARED Materials (ZERO runtime shader compiles -> silky 60 FPS on mobile!)
  private sharedShaderMats: THREE.ShaderMaterial[] = [];
  private matFireCore: THREE.MeshBasicMaterial;
  private matFireSheath: THREE.ShaderMaterial;
  private matArcaneCore: THREE.MeshBasicMaterial;
  private matArcaneSheath: THREE.ShaderMaterial;
  private matArcaneRing: THREE.MeshBasicMaterial;
  private matPinkCore: THREE.MeshBasicMaterial;
  private matPinkSheath: THREE.ShaderMaterial;
  private matPinkRing: THREE.MeshBasicMaterial;
  private matCurvedCore: THREE.MeshBasicMaterial;
  private matCurvedSheath: THREE.ShaderMaterial;
  private matOrbCore: THREE.ShaderMaterial;
  private matOrbShell: THREE.ShaderMaterial;

  private onBeamImpact?: BeamHitCallback['onExplosion'];
  private hexShields?: HexShieldSystem;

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

    // 1. Enemy Teardrop Fireball geometry (exact sleek anime teardrop from reference.mp4 f100 & reference2.mp4 f179!)
    this.teardropCoreGeo = new THREE.SphereGeometry(0.46, 12, 10);
    this.teardropCoreGeo.scale(0.66, 0.66, 2.35);

    this.teardropSheathGeo = new THREE.SphereGeometry(0.84, 14, 10);
    this.teardropSheathGeo.scale(0.9, 0.9, 3.2);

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

    // 4. Giant Cataclysm Orb (reference2.mp4 f273!)
    this.orbCoreGeo = new THREE.SphereGeometry(1.0, 20, 14);
    this.orbShellGeo = new THREE.SphereGeometry(1.56, 20, 14);

    // 5. Volumetric Beams + Muzzle Ring
    this.beamCylGeo = new THREE.CylinderGeometry(1, 1, 1, 16, 1, true);
    this.beamCylGeo.rotateX(Math.PI / 2);
    this.beamCylGeo.translate(0, 0, 0.5);

    this.flareGeo = new THREE.SphereGeometry(1, 12, 10);
    this.muzzleRingGeo = new THREE.RingGeometry(0.75, 1.05, 24);

    // Pre-compile ALL shared bolt materials ONCE at startup -> zero runtime GPU stalls!
    this.matFireCore = new THREE.MeshBasicMaterial({ color: 0xfffee6 });
    this.matFireSheath = this.makePlasmaMat(0xfffce0, 0xffaa26, 0xff4514, 24.0);

    this.matArcaneCore = new THREE.MeshBasicMaterial({ color: 0xffffff });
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

    this.matCurvedCore = new THREE.MeshBasicMaterial({ color: 0xfffbe0 });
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

  public spawnBolt(opts: BoltSpawnOptions): MagicBolt {
    const dir = opts.direction.clone().normalize();
    const speed = opts.speed ?? 100;
    const radius = opts.radius ?? 0.72;
    const heavyOrb = !!opts.heavyOrb;
    const style: BoltStyle =
      opts.style ??
      (heavyOrb ? 'cataclysm_orb' : opts.team === 'player' ? 'arcane_lance' : 'fireball');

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
    } else if (style === 'arcane_lance') {
      // High-Quality Player Zoltraak Arcane Energy Spear!
      group.add(new THREE.Mesh(this.lanceCoreGeo, this.matArcaneCore));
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
      // Sweeping Glowing Orange-Gold Curved Homing Ribbon Bolt (reference.mp4 f19-f20!)
      group.add(new THREE.Mesh(this.teardropCoreGeo, this.matCurvedCore));
      group.add(new THREE.Mesh(this.teardropSheathGeo, this.matCurvedSheath));
      group.add(new THREE.Mesh(this.wakeConeGeo, this.matCurvedSheath));
      trailColor = 0xff8c2b;
      trailWidth = radius * 1.15;
      trailAge = 0.75;
      trailPoints = 48;
    } else {
      // High-Quality Blazing Teardrop Solar Fireball (reference.mp4 f92-f100 & reference2.mp4 f159-f179!)
      group.add(new THREE.Mesh(this.teardropCoreGeo, this.matFireCore));
      group.add(new THREE.Mesh(this.teardropSheathGeo, this.matFireSheath));
      group.add(new THREE.Mesh(this.wakeConeGeo, this.matFireSheath));
      trailColor = 0xff6e24;
      trailWidth = radius * 0.65;
      trailAge = 0.34;
    }

    group.position.copy(opts.origin);
    group.scale.setScalar(heavyOrb ? radius : radius / 0.62);
    group.lookAt(opts.origin.clone().add(dir));
    this.scene.add(group);

    let trail: RibbonTrail | null = null;
    if (opts.withTrail !== false) {
      trail = new RibbonTrail(this.scene, {
        maxPoints: trailPoints,
        width: trailWidth,
        maxAge: trailAge,
        color: trailColor,
        minSpacing: heavyOrb ? 0.85 : 0.6,
      });
      trail.addPoint(opts.origin);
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
      pos: opts.origin.clone(),
      vel: dir.multiplyScalar(speed),
      speed,
      damage: opts.damage ?? (heavyOrb ? 26 : 9),
      knockbackForce: opts.knockbackForce ?? (heavyOrb ? 195 : 118),
      radius,
      age: 0,
      maxAge: 18.0, // Persists long across entire arena until hitting something!
      homingStrength: opts.homingStrength ?? 0,
      curveAxis,
      curveStrength: opts.curveStrength ?? 0,
      dispersed: false,
      disperseAge: 0,
      disperseDuration: style === 'curved_arc' || style === 'pink_orb' ? 0.25 : 0.21,
      disperseBaseScale: group.scale.clone(),
      piercesDefense: !!opts.piercesDefense || heavyOrb,
      heavyOrb,
      explosiveScale: opts.explosiveScale ?? (heavyOrb ? 13.0 : 1.9),
      mesh: group,
      trail,
    };

    if (this.bolts.length > 180) {
      this.removeBoltAt(0);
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
    };

    this.beams.push(beam);
    return beam;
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
    bossPos: THREE.Vector3
  ): void {
    this.globalTime += dt;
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

      b.age += dt;
      if (b.age >= b.maxAge || b.pos.lengthSq() > 750 * 750) {
        this.removeBoltAt(i);
        continue;
      }

      // Sweeping anime curved arc steering (reference.mp4 f19!) + smooth homing
      if ((b.homingStrength > 0 || b.curveStrength > 0) && !b.dispersed) {
        const curDir = b.vel.clone().normalize();
        if (b.curveStrength > 0 && b.age < 0.75) {
          // Sweep cleanly outward in an anime arc before curving sharply into target
          curDir.applyAxisAngle(b.curveAxis, b.curveStrength * dt).normalize();
        }
        if (b.homingStrength > 0) {
          const target = b.team === 'boss' ? playerPos : bossPos;
          const desired = target.clone().sub(b.pos).normalize();
          const blend = 1 - Math.exp(-b.homingStrength * dt);
          curDir.lerp(desired, blend).normalize();
        }
        b.vel.copy(curDir).multiplyScalar(b.speed);
      }

      const stepDist = b.vel.length() * dt;
      const moveDir = b.vel.clone().normalize();

      const envHit = this.world.raycast(b.pos, moveDir, stepDist + b.radius * 0.6);
      if (envHit) {
        this.explosions.spawn(envHit.point, b.explosiveScale, b.heavyOrb ? 1.0 : 0.4);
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
      }

      const t = bm.age / bm.maxAge;
      const punch = t < 0.12 ? 0.55 + (t / 0.12) * 0.95 : 1.5 - (t - 0.12) * 1.55;
      const pulse = 1 + Math.sin(bm.age * 78) * 0.11;
      const rScale = Math.max(0.02, punch * pulse);

      bm.coreMesh.scale.set(bm.radius * 0.54 * rScale, bm.radius * 0.54 * rScale, bm.length);
      bm.outerMesh.scale.set(bm.radius * 1.68 * rScale, bm.radius * 1.68 * rScale, bm.length);
      bm.flareMesh.scale.setScalar(bm.radius * 2.0 * rScale);
      bm.endFlareMesh.position.z = bm.length;
      bm.endFlareMesh.scale.setScalar(bm.radius * (bm.blockedByShield ? 2.65 : 1.75) * rScale);
      bm.muzzleRingMesh.scale.setScalar(bm.radius * (2.0 + t * 3.2));

      bm.coreMat.opacity = Math.max(0, 1 - Math.pow(t, 2.2));
      bm.flareMat.opacity = Math.max(0, (1 - t) * 0.95);
      bm.muzzleMat.opacity = Math.max(0, (1 - t) * 0.88);
      bm.outerMat.uniforms.uTime.value = bm.age;
      bm.outerMat.uniforms.uOpacity.value = Math.max(0, (1 - t) * 0.94);
    }
  }

  public removeBoltAt(index: number): void {
    const b = this.bolts[index];
    if (!b) return;
    this.scene.remove(b.mesh);
    if (b.trail) {
      b.trail.dispose(this.scene);
    }
    this.bolts.splice(index, 1);
  }

  public removeBoltByRef(bolt: MagicBolt): void {
    const idx = this.bolts.indexOf(bolt);
    if (idx !== -1) this.removeBoltAt(idx);
  }

  public reset(): void {
    while (this.bolts.length > 0) {
      this.removeBoltAt(0);
    }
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

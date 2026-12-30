import * as THREE from 'three';
import { isInsideFreezeZone, type FreezeTimeZone } from '../combat/CursedSpeech';
import type { BoogieTargetCandidate } from '../spells/BoogieWoogieConfig.ts';
import { FUGA_ARROW_SPEED, FUGA_WALL_REACH, steerFugaVelocity } from '../combat/FugaFlight';
import type { FlightTarget } from '../combat/HomingFlight';
import { speechSteeringTime, traceSpeechFlight, type SpeechProjectile, type SpeechTurnProbe } from '../combat/SpeechProjectile';

type ArrowTrace = (pos: THREE.Vector3, prevPos: THREE.Vector3, dustStacks: number, start: number, end: number) => boolean;

interface FugaArrow extends SpeechProjectile {
  group: THREE.Group;
  age: number;
  maxAge: number;
  dustStacks: number;
  sheathMat: THREE.ShaderMaterial;
  cones: THREE.Mesh[];
  fletchMats: THREE.Material[];
  emberTimer: number;
  erased?: boolean;
  homingTarget?: () => FlightTarget | null;
  onTickFlight: ArrowTrace;
}

interface FugaPillar {
  group: THREE.Group;
  origin: THREE.Vector3;
  smokeMat: THREE.ShaderMaterial;
  coreMat: THREE.ShaderMaterial;
  outerMat: THREE.ShaderMaterial;
  domeMat: THREE.ShaderMaterial;
  crownSmokeMat: THREE.ShaderMaterial;
  scorchMat: THREE.ShaderMaterial;
  fissureMat: THREE.ShaderMaterial;
  rings: Array<{
    mesh: THREE.Mesh;
    mat: THREE.MeshBasicMaterial;
    delay: number;
    maxScale: number;
    duration: number;
  }>;
  wilsonRings: Array<{
    mesh: THREE.Mesh;
    mat: THREE.MeshBasicMaterial;
    baseY: number;
    maxScale: number;
  }>;
  helixGroup: THREE.Group;
  pointLight: THREE.PointLight;
  age: number;
  duration: number;
  radius: number;
  height: number;
  dustStacks: number;
  burnTimer: number;
  onBurnTick?: (center: THREE.Vector3, radius: number, height: number) => void;
}

interface EmberParticle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  angVel: THREE.Vector3;
  age: number;
  life: number;
  baseScale: THREE.Vector3;
  swirlCenter: THREE.Vector3;
  swirlStrength: number;
  active: boolean;
}

const FIRE_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;
void main() {
  vUv = uv;
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(-mvPos.xyz);
  gl_Position = projectionMatrix * mvPos;
}
`;

// Animated Bow Plasma Flame Shader (for the living Recurve Divine Flame Bow!)
// ALL smoothstep(edge0, edge1, x) strictly satisfy edge0 < edge1.
const BOW_FLAME_FRAG = /* glsl */ `
uniform float uTime;
uniform float uDraw;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  float wave = 0.5 + 0.5 * sin(vUv.x * 28.0 - uTime * 22.0 + sin(vUv.y * 12.0) * 1.4);
  float wave2 = 0.5 + 0.5 * cos(vUv.x * 42.0 + uTime * 31.0);
  float centerHot = 1.0 - smoothstep(0.0, 0.5, abs(vUv.x - 0.5));
  float ndotv = abs(dot(normalize(vNormal), normalize(vViewDir)));

  float heat = clamp(ndotv * 0.65 + wave * 0.35 + centerHot * 0.35 + uDraw * 0.25, 0.0, 1.0);
  vec3 crimson = vec3(0.95, 0.14, 0.04);
  vec3 orange = vec3(1.0, 0.48, 0.08);
  vec3 gold = vec3(1.0, 0.88, 0.42);
  vec3 whiteHot = vec3(1.0, 0.99, 0.95);

  vec3 col = mix(crimson, orange, smoothstep(0.1, 0.42, heat));
  col = mix(col, gold, smoothstep(0.38, 0.72, heat));
  col = mix(col, whiteHot, smoothstep(0.68, 0.94, heat));

  float alpha = clamp(0.65 + wave2 * 0.35, 0.0, 1.0);
  gl_FragColor = vec4(col * (1.45 + uDraw * 0.65), alpha);
}
`;

// MAPPA-style Dark Volcanic Smoke & Crimson Underlit Mantle (NormalBlending -> POPS in Daylight!)
const SMOKE_MANTLE_FRAG = /* glsl */ `
uniform float uTime;
uniform float uProgress;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.5);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.06 + vec2(1.3, -2.7);
    a *= 0.5;
  }
  return v;
}

void main() {
  float riseFront = clamp(uProgress / 0.14, 0.0, 1.0);
  float topMask = 1.0 - smoothstep(riseFront - 0.14, riseFront + 0.03, vUv.y);
  if (topMask <= 0.005) discard;

  vec2 uvFlow = vec2(vUv.x * 6.0, vUv.y * 3.8 - uTime * 2.6);
  float billow = fbm(uvFlow) * 0.65 + fbm(uvFlow * 2.1 + vec2(-uTime * 1.4, -uTime * 3.8)) * 0.35;

  float ndotv = abs(dot(normalize(vNormal), normalize(vViewDir)));
  float edgeSoft = smoothstep(0.06, 0.38, ndotv);
  float topSoft = 1.0 - smoothstep(0.78, 1.0, vUv.y);
  float lifeFade = 1.0 - smoothstep(0.58, 1.0, uProgress);

  float erode = smoothstep(0.42, 0.96, uProgress) * 0.68;
  float smokeMask = smoothstep(erode, erode + 0.25, billow);

  float alpha = smokeMask * edgeSoft * topMask * (0.4 + topSoft * 0.6) * lifeFade * 0.86;
  if (alpha <= 0.01) discard;

  // Deep obsidian ash billow lit from within by fierce furnace crimson-orange!
  vec3 obsidianAsh = vec3(0.08, 0.025, 0.02);
  vec3 emberRed = vec3(0.85, 0.14, 0.03);
  vec3 furnaceGlow = vec3(1.0, 0.56, 0.12);

  float innerLit = smoothstep(0.45, 0.88, billow) * (1.0 - smoothstep(0.2, 0.85, uProgress));
  float rimLit = (1.0 - smoothstep(0.15, 0.7, ndotv)) * 0.7;
  vec3 col = mix(obsidianAsh, emberRed, clamp(innerLit * 0.9 + rimLit * 0.65, 0.0, 1.0));
  col = mix(col, furnaceGlow, smoothstep(0.68, 0.95, billow) * (1.0 - smoothstep(0.15, 0.68, uProgress)));

  gl_FragColor = vec4(col, alpha);
}
`;

// Blazing Shibuya Thermobaric Flame Column Shader (Core & Roaring Outer Inferno)
const PILLAR_FRAG = /* glsl */ `
uniform float uTime;
uniform float uProgress;
uniform float uLayer; // 0.0 = blinding white-gold core, 1.0 = roaring orange-crimson tongues
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.5);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.04 + vec2(1.7, -3.1);
    a *= 0.5;
  }
  return v;
}

void main() {
  float riseFront = clamp(uProgress / 0.13, 0.0, 1.0);
  float topMask = 1.0 - smoothstep(riseFront - 0.12, riseFront + 0.03, vUv.y);
  if (topMask <= 0.005) discard;

  vec2 flowUv = vec2(vUv.x * 8.0 + sin(vUv.y * 6.5 - uTime * 5.2) * 0.42, vUv.y * 4.8 - uTime * 4.6);
  float n1 = fbm(flowUv);
  float n2 = fbm(flowUv * 2.1 + vec2(uTime * 2.0, -uTime * 6.0));
  float flames = n1 * 0.58 + n2 * 0.42;

  // Sharp cel-shaded fire streak contrast (gives iconic MAPPA anime look!)
  float celFlames = mix(flames, smoothstep(0.32, 0.76, flames), 0.55);

  float ndotv = abs(dot(normalize(vNormal), normalize(vViewDir)));
  float edgeFade = smoothstep(0.04, 0.36, ndotv);

  float topSoft = 1.0 - smoothstep(0.78, 1.0, vUv.y);
  float baseHot = 1.0 - smoothstep(0.0, 0.32, vUv.y);
  float lifeFade = 1.0 - smoothstep(0.55, 1.0, uProgress);

  float erodeThresh = smoothstep(0.42, 0.95, uProgress) * 0.74;
  float fireMask = smoothstep(erodeThresh, erodeThresh + 0.24, celFlames + baseHot * 0.38);

  float alpha = fireMask * edgeFade * topMask * (0.38 + topSoft * 0.62) * lifeFade;
  if (alpha <= 0.01) discard;

  vec3 deepRed = vec3(0.95, 0.08, 0.03);
  vec3 furnaceOrange = vec3(1.0, 0.42, 0.05);
  vec3 divineGold = vec3(1.0, 0.86, 0.32);
  vec3 blindingWhite = vec3(1.0, 0.99, 0.94);

  float heat = clamp(celFlames * 0.86 + baseHot * 0.42 + (1.0 - uLayer) * 0.48, 0.0, 1.0);
  vec3 col = mix(deepRed, furnaceOrange, smoothstep(0.10, 0.38, heat));
  col = mix(col, divineGold, smoothstep(0.35, 0.68, heat));
  col = mix(col, blindingWhite, smoothstep(0.64, 0.92, heat));

  float burstBoost = 1.0 + (1.0 - smoothstep(0.0, 0.22, uProgress)) * 0.85;
  gl_FragColor = vec4(col * mix(2.15, 1.5, uLayer) * burstBoost, clamp(alpha * mix(1.0, 0.88, uLayer), 0.0, 1.0));
}
`;

// Blazing Thermal Dome & Mushroom Crown Fireball Shader
const DOME_FRAG = /* glsl */ `
uniform float uTime;
uniform float uProgress;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  float ndotv = abs(dot(normalize(vNormal), normalize(vViewDir)));
  float rim = 1.0 - smoothstep(0.06, 0.76, ndotv);
  float bands = 0.5 + 0.5 * sin(vUv.y * 22.0 - uTime * 16.0 + sin(vUv.x * 18.0) * 1.5);
  float fade = 1.0 - smoothstep(0.24, 0.86, uProgress);

  float a = (rim * 0.95 + bands * 0.38) * fade;
  if (a <= 0.01) discard;

  vec3 col = mix(vec3(1.0, 0.32, 0.04), vec3(1.0, 0.95, 0.72), smoothstep(0.22, 0.86, rim + bands * 0.35 + (1.0 - uProgress) * 0.35));
  gl_FragColor = vec4(col * 1.8, clamp(a, 0.0, 0.96));
}
`;

const SCORCH_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SCORCH_FRAG = /* glsl */ `
uniform float uTime;
uniform float uProgress;
varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;

  float ang = atan(p.y, p.x);
  float jagged = 0.86 + 0.1 * sin(ang * 11.0 + uTime * 1.5) + 0.04 * cos(ang * 19.0);
  float mask = 1.0 - smoothstep(jagged - 0.22, jagged, r);
  float ring = 1.0 - smoothstep(0.03, 0.22, abs(r - 0.66));
  float fade = 1.0 - smoothstep(0.64, 1.0, uProgress);

  float heat = (1.0 - smoothstep(0.0, 0.78, r)) * (1.0 - smoothstep(0.28, 0.96, uProgress));
  vec3 charCol = vec3(0.06, 0.02, 0.015);
  vec3 lavaCol = vec3(1.0, 0.42, 0.06);
  vec3 goldCol = vec3(1.0, 0.92, 0.58);

  vec3 col = mix(charCol, lavaCol, clamp(heat * 1.2 + ring * 0.75, 0.0, 1.0));
  col = mix(col, goldCol, smoothstep(0.52, 0.92, heat));

  float alpha = mask * fade * 0.94;
  if (alpha <= 0.01) discard;
  gl_FragColor = vec4(col * (1.0 + heat * 0.85), alpha);
}
`;

// Radial Ground Fire Fissures / Starburst Scorch Rays exploding out along the floor!
const FISSURE_FRAG = /* glsl */ `
uniform float uTime;
uniform float uProgress;
varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;

  float expand = clamp(uProgress / 0.22, 0.0, 1.0);
  float reachMask = 1.0 - smoothstep(expand - 0.14, expand + 0.02, r);
  if (reachMask <= 0.005) discard;

  float ang = atan(p.y, p.x);
  float rays = pow(abs(sin(ang * 6.0 + 0.35 * sin(r * 10.0))), 6.0);
  float rays2 = pow(abs(cos(ang * 10.0 - 0.25 * r * 8.0)), 8.0) * 0.65;
  float crack = clamp(rays + rays2, 0.0, 1.0);

  float radialFade = (1.0 - smoothstep(0.4, 1.0, r)) * smoothstep(0.04, 0.16, r);
  float lifeFade = 1.0 - smoothstep(0.45, 0.96, uProgress);
  float a = crack * radialFade * reachMask * lifeFade;
  if (a <= 0.01) discard;

  vec3 col = mix(vec3(1.0, 0.34, 0.04), vec3(1.0, 0.96, 0.72), smoothstep(0.35, 0.9, crack));
  gl_FragColor = vec4(col * 1.85, clamp(a, 0.0, 1.0));
}
`;

// Blazing Spiral Flame Sheath wrapping the flying Divine Arrow (oriented along +Z, tip at vUv.y = 1!)
const ARROW_SHEATH_FRAG = /* glsl */ `
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  float spiral = 0.5 + 0.5 * sin(vUv.x * 25.13 + vUv.y * 26.0 - uTime * 34.0);
  float tipHot = smoothstep(0.35, 0.96, vUv.y);
  float tailFade = smoothstep(0.0, 0.22, vUv.y);
  float ndotv = abs(dot(normalize(vNormal), normalize(vViewDir)));
  float core = smoothstep(0.12, 0.7, ndotv);

  vec3 crimson = vec3(1.0, 0.18, 0.04);
  vec3 orange = vec3(1.0, 0.52, 0.08);
  vec3 gold = vec3(1.0, 0.88, 0.38);
  vec3 whiteHot = vec3(1.0, 0.99, 0.94);

  vec3 col = mix(crimson, orange, smoothstep(0.1, 0.5, spiral));
  col = mix(col, gold, spiral * 0.55 + tipHot * 0.45);
  col = mix(col, whiteHot, smoothstep(0.42, 0.92, core * 0.65 + tipHot * 0.55));

  float alpha = tailFade * (0.52 + spiral * 0.48);
  gl_FragColor = vec4(col * 1.9, clamp(alpha, 0.0, 1.0));
}
`;

export class FugaVFX {
  private scene: THREE.Scene;

  // Canon JJK "Open" Direct Divine Flame Arrow Forge (NO physical bow — forges & draws the Flame Arrow directly!)
  private bowGroup: THREE.Group;
  private bowFlameMat: THREE.ShaderMaterial;
  private forgeFireball: THREE.Mesh;
  private forgeSpiralGroup: THREE.Group;
  private forgeStarFlare: THREE.Group;
  private bowArrowGroup: THREE.Group;
  private bowCoreOrb: THREE.Mesh;
  private bowHaloOuter: THREE.Mesh;
  private bowHaloInner: THREE.Mesh;
  private bowLight: THREE.PointLight;
  private bowVortexTimer = 0;

  private arrows: FugaArrow[] = [];
  private pillars: FugaPillar[] = [];
  private embers: EmberParticle[] = [];
  private emberPoolIdx = 0;

  // Shared Geometries & Materials
  private readonly pillarSmokeGeo = new THREE.CylinderGeometry(1.18, 1.32, 1.0, 32, 16, true);
  private readonly pillarCoreGeo = new THREE.CylinderGeometry(0.44, 0.62, 1.0, 28, 12, true);
  private readonly pillarOuterGeo = new THREE.CylinderGeometry(0.96, 1.14, 1.0, 32, 16, true);
  private readonly domeGeo = new THREE.SphereGeometry(1, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.56);
  private readonly crownGeo = new THREE.SphereGeometry(1, 28, 18);
  private readonly ringGeo = new THREE.RingGeometry(0.72, 1.0, 48);
  private readonly wilsonGeo = new THREE.TorusGeometry(1.0, 0.14, 12, 48);
  private readonly scorchGeo = new THREE.PlaneGeometry(1, 1);

  // Flying Arrow Geometries (ALL strictly oriented with spearhead pointing toward +Z!)
  private readonly arrowSheathGeo = new THREE.ConeGeometry(1.85, 22.0, 18, 1, true);
  private readonly arrowCoreGeo = new THREE.CylinderGeometry(0.18, 0.34, 18.5, 10);
  private readonly arrowBladeGeo = new THREE.ConeGeometry(1.25, 5.8, 4);
  private readonly arrowFletchGeo = new THREE.PlaneGeometry(2.6, 5.2);
  private readonly machConeGeo = new THREE.ConeGeometry(3.4, 4.6, 22, 1, true);

  private readonly emberGeo = new THREE.BoxGeometry(1, 1, 1);
  private readonly emberGoldMat: THREE.MeshBasicMaterial;
  private readonly emberCrimsonMat: THREE.MeshBasicMaterial;
  private readonly emberCharMat: THREE.MeshStandardMaterial;

  private readonly tmpUp = new THREE.Vector3(0, 1, 0);
  private readonly tmpZ = new THREE.Vector3(0, 0, 1);
  private readonly arrowDirection = new THREE.Vector3();
  private readonly emberPositionJitter = new THREE.Vector3();
  private readonly emberVelocityJitter = new THREE.Vector3();
  private readonly bowForward = new THREE.Vector3();
  private readonly bowXAxis = new THREE.Vector3();
  private readonly bowYAxis = new THREE.Vector3();
  private readonly bowBasis = new THREE.Matrix4();
  private readonly bowTipWorld = new THREE.Vector3();
  private readonly bowInward = new THREE.Vector3();

  constructor(scene: THREE.Scene, isMobile = false) {
    this.scene = scene;

    // Shift pillar cylinders so y = 0 sits right at ground impact base
    this.pillarSmokeGeo.translate(0, 0.5, 0);
    this.pillarCoreGeo.translate(0, 0.5, 0);
    this.pillarOuterGeo.translate(0, 0.5, 0);
    this.wilsonGeo.rotateX(Math.PI * 0.5);

    // CRITICAL ORIENTATION FIX:
    // Three.js ConeGeometry apex starts at +Y. rotateX(+PI/2) moves +Y -> +Z (FORWARD toward target!).
    // Mach cones ALSO use rotateX(+PI/2) so their pointed nose cuts forward (+Z) and their flared skirt trails backward (-Z)!
    this.arrowSheathGeo.rotateX(Math.PI * 0.5);
    this.arrowCoreGeo.rotateX(Math.PI * 0.5);
    this.arrowBladeGeo.rotateX(Math.PI * 0.5);
    this.machConeGeo.rotateX(Math.PI * 0.5);

    this.emberGoldMat = new THREE.MeshBasicMaterial({
      color: 0xffe07a,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.emberCrimsonMat = new THREE.MeshBasicMaterial({
      color: 0xff3b0e,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.emberCharMat = new THREE.MeshStandardMaterial({
      color: 0x20100d,
      emissive: new THREE.Color(0xff4a10),
      emissiveIntensity: 2.1,
      roughness: 0.55,
    });

    const poolSize = isMobile ? 96 : 168;
    for (let i = 0; i < poolSize; i++) {
      const mat = i % 3 === 0 ? this.emberGoldMat : i % 3 === 1 ? this.emberCrimsonMat : this.emberCharMat;
      const mesh = new THREE.Mesh(this.emberGeo, mat);
      mesh.visible = false;
      scene.add(mesh);
      this.embers.push({
        mesh,
        vel: new THREE.Vector3(),
        angVel: new THREE.Vector3(),
        age: 0,
        life: 1,
        baseScale: new THREE.Vector3(1, 1, 1),
        swirlCenter: new THREE.Vector3(),
        swirlStrength: 0,
        active: false,
      });
    }

    // =========================================================================
    // CANON JJK 「竈 開」 DIRECT DIVINE FLAME ARROW FORGE (NO PHYSICAL BOW!)
    // Opens an incandescent Furnace Fireball directly between the caster's hands
    // and elongates the 4-winged Divine Flame Arrow itself straight along +Z!
    // =========================================================================
    this.bowGroup = new THREE.Group();
    this.bowGroup.visible = false;

    this.bowFlameMat = new THREE.ShaderMaterial({
      vertexShader: FIRE_VERT,
      fragmentShader: BOW_FLAME_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
        uDraw: { value: 0 },
      },
    });

    // 1. "OPEN" Incandescent Furnace Fireball Core (ignites between hands then condenses into the Arrow!)
    this.forgeFireball = new THREE.Mesh(
      new THREE.SphereGeometry(0.92, 24, 18),
      this.bowFlameMat
    );
    this.forgeFireball.position.z = 0.25;
    this.forgeFireball.renderOrder = 15;
    this.bowGroup.add(this.forgeFireball);

    // Subtle dark volcanic contrast ring behind the ignition point so flames pop sharply in bright Daylight!
    const darkContrastRing = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 1.52, 32),
      new THREE.MeshBasicMaterial({
        color: 0x1a0602,
        transparent: true,
        opacity: 0.48,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    darkContrastRing.position.z = 0.05;
    darkContrastRing.renderOrder = 13;
    this.bowGroup.add(darkContrastRing);

    // 2. Twin Helical Living-Flame Streams spiraling tightly around the arrow as it forges & lengthens!
    this.forgeSpiralGroup = new THREE.Group();
    for (let s = 0; s < 2; s++) {
      const pts: THREE.Vector3[] = [];
      const phase = s * Math.PI;
      for (let k = 0; k <= 24; k++) {
        const t = k / 24;
        const ang = phase + t * Math.PI * 5.2;
        const rad = 0.42 * (1.0 - t * 0.65) + 0.08;
        pts.push(new THREE.Vector3(Math.cos(ang) * rad, Math.sin(ang) * rad, -1.8 + t * 4.4));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const spiralMesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 32, 0.075, 6, false),
        this.bowFlameMat
      );
      spiralMesh.renderOrder = 16;
      this.forgeSpiralGroup.add(spiralMesh);
    }
    this.bowGroup.add(this.forgeSpiralGroup);

    // 3. Direct-Forged Bespoke 4-Wing Broadhead Flame Arrow (strictly points along +Z toward target!)
    this.bowArrowGroup = new THREE.Group();
    const shaftMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.99,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const auraMat = new THREE.MeshBasicMaterial({
      color: 0xff5a12,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const bladeMat = new THREE.MeshBasicMaterial({
      color: 0xfff5c8,
      transparent: true,
      opacity: 0.99,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const fletchMat = new THREE.MeshBasicMaterial({
      color: 0xff6e18,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });

    const drawShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.068, 0.105, 4.6, 10).rotateX(Math.PI * 0.5),
      shaftMat
    );
    const drawGlow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.20, 0.30, 4.8, 12).rotateX(Math.PI * 0.5),
      auraMat
    );

    // 4-winged Diamond Broadhead Spearhead at +Z tip!
    const headCore = new THREE.Mesh(
      new THREE.ConeGeometry(0.30, 1.55, 4).rotateX(Math.PI * 0.5),
      bladeMat
    );
    headCore.position.z = 2.68;
    const headWingH = new THREE.Mesh(
      new THREE.ConeGeometry(0.52, 1.72, 4).rotateX(Math.PI * 0.5),
      auraMat
    );
    headWingH.scale.set(1.3, 0.24, 1.0);
    headWingH.position.z = 2.52;
    const headWingV = new THREE.Mesh(
      new THREE.ConeGeometry(0.52, 1.72, 4).rotateX(Math.PI * 0.5),
      auraMat
    );
    headWingV.scale.set(0.24, 1.3, 1.0);
    headWingV.position.z = 2.52;

    // 3 Swept Flame Fletching Fins at -Z tail!
    for (let f = 0; f < 3; f++) {
      const fin = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 1.3), fletchMat);
      const ang = (f * Math.PI * 2) / 3;
      fin.position.set(Math.cos(ang) * 0.30, Math.sin(ang) * 0.30, -1.78);
      fin.rotation.set(Math.PI * 0.5, 0, ang + Math.PI * 0.5);
      fin.renderOrder = 15;
      this.bowArrowGroup.add(fin);
    }

    // Incandescent "Open" Core Orb + 4-Ray Starburst Flare blazing at the spearhead!
    this.bowCoreOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.38, 12, 10),
      new THREE.MeshBasicMaterial({
        color: 0xffe894,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.bowCoreOrb.position.z = 2.42;

    this.forgeStarFlare = new THREE.Group();
    this.forgeStarFlare.position.z = 2.65;
    const flareMat = new THREE.MeshBasicMaterial({
      color: 0xfff8dc,
      transparent: true,
      opacity: 0.94,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const flareH = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.14), flareMat);
    const flareV = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 2.6), flareMat);
    flareH.renderOrder = 18;
    flareV.renderOrder = 18;
    this.forgeStarFlare.add(flareH, flareV);

    drawShaft.renderOrder = 16;
    drawGlow.renderOrder = 15;
    headCore.renderOrder = 17;
    headWingH.renderOrder = 16;
    headWingV.renderOrder = 16;
    this.bowCoreOrb.renderOrder = 17;
    this.bowArrowGroup.add(
      drawShaft,
      drawGlow,
      headCore,
      headWingH,
      headWingV,
      this.bowCoreOrb,
      this.forgeStarFlare
    );
    this.bowGroup.add(this.bowArrowGroup);

    // Double Counter-Rotating Furnace Seal Rings around the direct arrow forge
    this.bowHaloOuter = new THREE.Mesh(
      new THREE.RingGeometry(1.42, 1.62, 40),
      new THREE.MeshBasicMaterial({
        color: 0xff6e18,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    this.bowHaloOuter.position.z = 0.2;
    this.bowHaloOuter.renderOrder = 14;

    this.bowHaloInner = new THREE.Mesh(
      new THREE.RingGeometry(0.86, 1.0, 6), // Hexagonal furnace seal!
      new THREE.MeshBasicMaterial({
        color: 0xffe68a,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    this.bowHaloInner.position.z = 0.25;
    this.bowHaloInner.renderOrder = 14;
    this.bowGroup.add(this.bowHaloOuter, this.bowHaloInner);

    this.bowLight = new THREE.PointLight(0xff7e20, 0, 34);
    this.bowGroup.add(this.bowLight);
    scene.add(this.bowGroup);
  }

  /**
   * Positions & animates Canon JJK "Open" Direct Flame Arrow Formation strictly FORWARD along `forwardDir`!
   * NO curved bow — ignites a living Furnace Fireball then directly draws & elongates the Flame Arrow itself!
   */
  public setBowDraw(
    visible: boolean,
    anchorPos: THREE.Vector3,
    forwardDir: THREE.Vector3,
    drawProgress: number,
    isFirstPerson: boolean,
    dt: number
  ): void {
    this.bowGroup.visible = visible;
    if (!visible) {
      this.bowLight.intensity = 0;
      return;
    }

    const fwd = this.bowForward.copy(forwardDir).normalize();
    // STRICT RIGHT-HANDED BASIS (det = +1): X = up × fwd, Y = fwd × X, Z = fwd!
    const xAxis = this.bowXAxis.crossVectors(this.tmpUp, fwd);
    if (xAxis.lengthSq() < 1e-4) xAxis.set(1, 0, 0);
    xAxis.normalize();
    const yAxis = this.bowYAxis.crossVectors(fwd, xAxis).normalize();

    this.bowGroup.position.copy(anchorPos);
    const basis = this.bowBasis.makeBasis(xAxis, yAxis, fwd);
    this.bowGroup.quaternion.setFromRotationMatrix(basis);

    const baseScale = isFirstPerson ? 0.48 : 1.35;
    const grow = 0.78 + 0.28 * Math.sin(drawProgress * Math.PI * 0.5);
    this.bowGroup.scale.setScalar(baseScale * grow);

    // Update animated living-flame shader
    this.bowFlameMat.uniforms.uTime.value += dt;
    this.bowFlameMat.uniforms.uDraw.value = drawProgress;

    // 1. Furnace Fireball ignites huge at "Open" (0..0.35), then condenses tightly into the drawn Arrow!
    const ballPulse = 1.0 + Math.sin(performance.now() * 0.032) * 0.08;
    const ballSize = THREE.MathUtils.lerp(1.18, 0.42, THREE.MathUtils.smoothstep(drawProgress, 0.22, 0.95));
    this.forgeFireball.scale.setScalar(ballSize * ballPulse);
    this.forgeFireball.rotation.y += dt * 4.2;
    this.forgeFireball.rotation.x += dt * 2.6;

    // 2. Twin Helical Flame Streams spin faster & stretch forward as the arrow elongates!
    this.forgeSpiralGroup.rotation.z += dt * (5.5 + drawProgress * 12.0);
    const spiralLen = THREE.MathUtils.lerp(0.25, 1.15, drawProgress);
    const spiralRad = THREE.MathUtils.lerp(1.35, 0.65, drawProgress);
    this.forgeSpiralGroup.scale.set(spiralRad, spiralRad, spiralLen);

    // 3. The Divine Flame Arrow itself materializes & stretches forward from the fireball!
    const vib = drawProgress > 0.66 ? (Math.random() - 0.5) * 0.04 : 0;
    const arrowStretchZ = THREE.MathUtils.lerp(0.22, 1.18, THREE.MathUtils.smoothstep(drawProgress, 0.06, 0.88));
    const arrowHeat = 0.72 + drawProgress * 0.42;
    const drawOffsetZ = THREE.MathUtils.lerp(0.35, -0.35, drawProgress);
    this.bowArrowGroup.position.set(vib, vib, drawOffsetZ);
    this.bowArrowGroup.scale.set(arrowHeat, arrowHeat, arrowStretchZ);

    this.bowCoreOrb.scale.setScalar(0.55 + drawProgress * 1.1 + Math.sin(performance.now() * 0.04) * 0.12);
    const flareAmt = THREE.MathUtils.smoothstep(drawProgress, 0.45, 1.0);
    this.forgeStarFlare.visible = flareAmt > 0.01;
    this.forgeStarFlare.scale.setScalar(0.25 + flareAmt * 1.15);
    this.forgeStarFlare.rotation.z += dt * 3.8;

    this.bowHaloOuter.rotation.z += dt * 4.5;
    this.bowHaloInner.rotation.z -= dt * 6.4;
    this.bowHaloOuter.scale.setScalar(0.55 + drawProgress * 0.68);
    this.bowHaloInner.scale.setScalar(0.52 + drawProgress * 0.62);
    this.bowLight.intensity = 3.5 + drawProgress * 7.2;

    // Thermal Vortex Embers spiraling inward into the forging arrow!
    this.bowVortexTimer -= dt;
    if (this.bowVortexTimer <= 0) {
      this.bowVortexTimer = 0.018;
      const tipWorld = this.bowTipWorld.copy(anchorPos).addScaledVector(fwd, isFirstPerson ? 1.05 : 2.6);
      for (let k = 0; k < 3; k++) {
        const e = this.embers[this.emberPoolIdx];
        this.emberPoolIdx = (this.emberPoolIdx + 1) % this.embers.length;
        const rad = (isFirstPerson ? 2.4 : 6.2) + Math.random() * 3.8;
        const theta = Math.random() * Math.PI * 2;
        e.mesh.position
          .copy(tipWorld)
          .addScaledVector(xAxis, Math.cos(theta) * rad)
          .addScaledVector(yAxis, Math.sin(theta) * rad * 0.85)
          .addScaledVector(fwd, (Math.random() - 0.5) * 2.5);
        const inward = this.bowInward.copy(tipWorld).sub(e.mesh.position).normalize();
        e.vel.copy(inward).multiplyScalar(15 + drawProgress * 18);
        e.angVel.set(9, 11, 7);
        const s = isFirstPerson ? 0.1 + Math.random() * 0.12 : 0.24 + Math.random() * 0.28;
        e.baseScale.set(s, s, s * 2.6);
        e.mesh.scale.copy(e.baseScale);
        e.mesh.visible = true;
        e.age = 0;
        e.life = 0.24 + Math.random() * 0.14;
        e.swirlCenter.copy(tipWorld);
        e.swirlStrength = 0;
        e.active = true;
      }
    }
  }

  /**
   * Launches the Bespoke Supersonic Broadhead Divine Flame Arrow (+Z nose strictly pointing forward!)
   */
  public launchArrow(opts: {
    origin: THREE.Vector3;
    direction: THREE.Vector3;
    dustStacks: number;
    homingTarget?: () => FlightTarget | null;
    returnTarget?: () => FlightTarget | null;
    onTickFlight: ArrowTrace;
  }): void {
    const group = new THREE.Group();
    group.position.copy(opts.origin);

    const whiteMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.99,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const goldMat = new THREE.MeshBasicMaterial({
      color: 0xffe47a,
      transparent: true,
      opacity: 0.97,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const fletchMat = new THREE.MeshBasicMaterial({
      color: 0xff5a12,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });

    // 1. Blinding White Plasma Shaft
    const core = new THREE.Mesh(this.arrowCoreGeo, whiteMat);
    core.renderOrder = 16;
    group.add(core);

    // 2. Sculpted 4-Winged Broadhead Flame Spearhead at +Z NOSE!
    const spearMain = new THREE.Mesh(this.arrowBladeGeo, whiteMat);
    spearMain.position.z = 10.6;
    spearMain.renderOrder = 17;
    const spearFinH = new THREE.Mesh(this.arrowBladeGeo, goldMat);
    spearFinH.position.z = 9.8;
    spearFinH.scale.set(1.85, 0.28, 1.25);
    spearFinH.renderOrder = 16;
    const spearFinV = new THREE.Mesh(this.arrowBladeGeo, goldMat);
    spearFinV.position.z = 9.8;
    spearFinV.scale.set(0.28, 1.85, 1.25);
    spearFinV.renderOrder = 16;
    group.add(spearMain, spearFinH, spearFinV);

    // 3. Three Swept Blazing Fletching Wings at -Z TAIL!
    for (let f = 0; f < 3; f++) {
      const fin = new THREE.Mesh(this.arrowFletchGeo, fletchMat);
      const ang = (f * Math.PI * 2) / 3;
      fin.position.set(Math.cos(ang) * 1.15, Math.sin(ang) * 1.15, -7.8);
      fin.rotation.set(Math.PI * 0.5, 0, ang + Math.PI * 0.5);
      fin.renderOrder = 15;
      group.add(fin);
    }

    // 4. Spiral Plasma Fire Sheath wrapping the arrow nose-to-tail!
    const sheathMat = new THREE.ShaderMaterial({
      vertexShader: FIRE_VERT,
      fragmentShader: ARROW_SHEATH_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
      },
    });
    const sheath = new THREE.Mesh(this.arrowSheathGeo, sheathMat);
    sheath.position.z = 1.4;
    sheath.renderOrder = 15;
    group.add(sheath);

    // 5. Triple Forward-Pointed Sonic-Flame Mach Cones (nose cutting forward +Z, flared skirt trailing -Z!)
    const cones: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const cMat = new THREE.MeshBasicMaterial({
        color: i === 0 ? 0xfff0a0 : i === 1 ? 0xff7b1c : 0xff2e0e,
        transparent: true,
        opacity: 0.75 - i * 0.16,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
      });
      const cone = new THREE.Mesh(this.machConeGeo, cMat);
      cone.position.z = 5.2 - i * 5.2;
      const sc = 0.75 + i * 0.45;
      cone.scale.set(sc, sc, 1.25);
      cone.renderOrder = 15;
      group.add(cone);
      cones.push(cone);
    }

    const dir = opts.direction.clone().normalize();
    group.quaternion.setFromUnitVectors(this.tmpZ, dir);
    const stackScale = 1.08 + opts.dustStacks * 0.09;
    group.scale.setScalar(stackScale);
    this.scene.add(group);

    // Keep the flame arrow alive across the arena, unless its traced path hits first.
    const arrow: FugaArrow = {
      group,
      pos: opts.origin.clone(),
      vel: dir.multiplyScalar(FUGA_ARROW_SPEED),
      age: 0,
      maxAge: 9.0,
      dustStacks: opts.dustStacks,
      sheathMat,
      cones,
      fletchMats: [whiteMat, goldMat, fletchMat],
      emberTimer: 0,
      homingTarget: opts.homingTarget,
      onTickFlight: opts.onTickFlight,
    };
    arrow.onSpeechReturn = () => {
      arrow.maxAge = Math.max(arrow.maxAge, arrow.age + 6);
      if (opts.returnTarget) arrow.homingTarget = opts.returnTarget;
    };
    arrow.onSpeechErase = () => {
      arrow.erased = true;
    };
    this.arrows.push(arrow);
  }

  /**
   * Detonates the COLOSSAL MAPPA-STYLE SHIBUYA THERMOBARIC FLAME PILLAR (310m+ towering furnace!)
   * ALWAYS ANCHORED STRICTLY ON THE GROUND (y = 0) — NEVER FLOATS IN MID-AIR!
   * Even when the arrow hits a high-flying Boss or tall monolith top, the thermobaric furnace erupts
   * directly from the earth up through the impact point into the sky!
   */
  public spawnThermobaricPillar(opts: {
    point: THREE.Vector3;
    dustStacks: number;
    onBurnTick?: (center: THREE.Vector3, radius: number, height: number) => void;
  }): void {
    const scaleBoost = 1 + opts.dustStacks * 0.085;
    const radius = 31 * scaleBoost;
    const height = Math.max(315 * scaleBoost, opts.point.y + 230);

    const group = new THREE.Group();
    // ALWAYS grounded strictly at y = 0.05 — NEVER floating in mid-air!
    const basePos = new THREE.Vector3(opts.point.x, 0.05, opts.point.z);
    group.position.copy(basePos);

    // 0. DARK VOLCANIC SMOKE & CRIMSON MANTLE (NormalBlending + fog:false -> titanic anime contrast even far away!)
    const smokeMat = new THREE.ShaderMaterial({
      vertexShader: FIRE_VERT,
      fragmentShader: SMOKE_MANTLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
      },
    });
    const smokeMesh = new THREE.Mesh(this.pillarSmokeGeo, smokeMat);
    smokeMesh.scale.set(radius * 1.08, height * 0.96, radius * 1.08);
    smokeMesh.renderOrder = 14;
    group.add(smokeMesh);

    // 1. Inner Blinding White-Gold Plasma Core Column
    const coreMat = new THREE.ShaderMaterial({
      vertexShader: FIRE_VERT,
      fragmentShader: PILLAR_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uLayer: { value: 0.0 },
      },
    });
    const coreMesh = new THREE.Mesh(this.pillarCoreGeo, coreMat);
    coreMesh.scale.set(radius, height, radius);
    coreMesh.renderOrder = 16;
    group.add(coreMesh);

    // 2. Outer Roaring Orange-Crimson Cel-Fire Column
    const outerMat = new THREE.ShaderMaterial({
      vertexShader: FIRE_VERT,
      fragmentShader: PILLAR_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uLayer: { value: 1.0 },
      },
    });
    const outerMesh = new THREE.Mesh(this.pillarOuterGeo, outerMat);
    outerMesh.scale.set(radius * 1.04, height * 0.95, radius * 1.04);
    outerMesh.renderOrder = 15;
    group.add(outerMesh);

    // 3. Grounded Base Thermobaric Fireball Dome + Huge Shibuya Mushroom Crown (Dark Ash + Blazing Core!)
    const domeMat = new THREE.ShaderMaterial({
      vertexShader: FIRE_VERT,
      fragmentShader: DOME_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
      },
    });
    const crownSmokeMat = new THREE.ShaderMaterial({
      vertexShader: FIRE_VERT,
      fragmentShader: SMOKE_MANTLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
      },
    });

    const baseDome = new THREE.Mesh(this.domeGeo, domeMat);
    baseDome.scale.set(radius * 2.4, radius * 1.8, radius * 2.4);
    baseDome.renderOrder = 16;
    group.add(baseDome);

    const crownDark = new THREE.Mesh(this.crownGeo, crownSmokeMat);
    crownDark.position.y = height * 0.74;
    crownDark.scale.set(radius * 2.95, radius * 1.32, radius * 2.95);
    crownDark.renderOrder = 14;
    group.add(crownDark);

    const crownGlow = new THREE.Mesh(this.crownGeo, domeMat);
    crownGlow.position.y = height * 0.72;
    crownGlow.scale.set(radius * 2.65, radius * 1.15, radius * 2.65);
    crownGlow.renderOrder = 15;
    group.add(crownGlow);

    // 4. Molten Ground Scorch Crater + Radial Starburst Fire Fissures (ALWAYS anchored at ground y = 0!)
    const scorchMat = new THREE.ShaderMaterial({
      vertexShader: SCORCH_VERT,
      fragmentShader: SCORCH_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
      },
    });
    const scorchMesh = new THREE.Mesh(this.scorchGeo, scorchMat);
    scorchMesh.rotation.x = -Math.PI * 0.5;
    scorchMesh.position.y = 0.25;
    scorchMesh.scale.setScalar(radius * 5.2);
    scorchMesh.renderOrder = 12;
    group.add(scorchMesh);

    const fissureMat = new THREE.ShaderMaterial({
      vertexShader: SCORCH_VERT,
      fragmentShader: FISSURE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
      },
    });
    const fissureMesh = new THREE.Mesh(this.scorchGeo, fissureMat);
    fissureMesh.rotation.x = -Math.PI * 0.5;
    fissureMesh.position.y = 0.42;
    fissureMesh.scale.setScalar(radius * 6.8);
    fissureMesh.renderOrder = 15;
    group.add(fissureMesh);

    // 5. Four Helical Fire-Tornado Ribbons spiraling violently up the column!
    const helixGroup = new THREE.Group();
    for (let h = 0; h < 4; h++) {
      const pts: THREE.Vector3[] = [];
      const phase = (h * Math.PI * 2) / 4;
      for (let s = 0; s <= 20; s++) {
        const t = s / 20;
        const a = phase + t * Math.PI * 5.0;
        const rad = radius * (1.15 + 0.42 * Math.sin(t * Math.PI));
        pts.push(new THREE.Vector3(Math.cos(a) * rad, t * height * 0.88, Math.sin(a) * rad));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const ribbonMesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 38, 1.75 * scaleBoost, 6, false),
        new THREE.MeshBasicMaterial({
          color: h % 2 === 0 ? 0xffea85 : 0xff420e,
          transparent: true,
          opacity: 0.82,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          fog: false,
        })
      );
      ribbonMesh.renderOrder = 16;
      helixGroup.add(ribbonMesh);
    }
    group.add(helixGroup);

    // 6. Double Wilson Condensation Cloud Rings (iconic Shibuya thermobaric air-compression rings!)
    const wilsonRings: FugaPillar['wilsonRings'] = [];
    const wilsonSpecs = [
      { y: height * 0.24, maxScale: radius * 3.1, col: 0xffe8cc },
      { y: height * 0.52, maxScale: radius * 3.6, col: 0xffc694 },
    ];
    for (const ws of wilsonSpecs) {
      const wMat = new THREE.MeshBasicMaterial({
        color: ws.col,
        transparent: true,
        opacity: 0.54,
        blending: THREE.NormalBlending,
        depthWrite: false,
        fog: false,
      });
      const wMesh = new THREE.Mesh(this.wilsonGeo, wMat);
      wMesh.position.y = ws.y;
      wMesh.scale.setScalar(radius * 0.6);
      wMesh.renderOrder = 15;
      group.add(wMesh);
      wilsonRings.push({
        mesh: wMesh,
        mat: wMat,
        baseY: ws.y,
        maxScale: ws.maxScale,
      });
    }

    // 7. Four Concentric Ground-Scorching Shockwave Rings sweeping 140m+!
    const rings: FugaPillar['rings'] = [];
    const ringSpecs = [
      { col: 0xffffff, delay: 0.0, maxScale: radius * 4.8, dur: 0.8, y: 1.6 },
      { col: 0xffd268, delay: 0.07, maxScale: radius * 5.8, dur: 1.1, y: 4.5 },
      { col: 0xff6214, delay: 0.14, maxScale: radius * 6.4, dur: 1.35, y: 8.5 },
      { col: 0xff220c, delay: 0.22, maxScale: radius * 4.6, dur: 1.45, y: height * 0.4 },
    ];
    for (const spec of ringSpecs) {
      const rMat = new THREE.MeshBasicMaterial({
        color: spec.col,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const rMesh = new THREE.Mesh(this.ringGeo, rMat);
      rMesh.rotation.x = -Math.PI * 0.5;
      rMesh.position.y = spec.y;
      rMesh.scale.setScalar(3);
      rMesh.renderOrder = 16;
      group.add(rMesh);
      rings.push({
        mesh: rMesh,
        mat: rMat,
        delay: spec.delay,
        maxScale: spec.maxScale,
        duration: spec.dur,
      });
    }

    const pointLight = new THREE.PointLight(0xff7418, 16 * scaleBoost, radius * 10, 1.3);
    pointLight.position.y = 32;
    group.add(pointLight);
    this.scene.add(group);

    // 8. Spawn 72 swirling molten stone shards & blazing firestorm embers surging upward!
    const emberCount = 72;
    for (let i = 0; i < emberCount; i++) {
      const e = this.embers[this.emberPoolIdx];
      this.emberPoolIdx = (this.emberPoolIdx + 1) % this.embers.length;
      const ang = Math.random() * Math.PI * 2;
      const rDist = Math.random() * radius * 1.65;
      e.mesh.position.set(
        basePos.x + Math.cos(ang) * rDist,
        basePos.y + 1.5 + Math.random() * 18,
        basePos.z + Math.sin(ang) * rDist
      );
      const outSpd = 14 + Math.random() * 44;
      e.vel.set(Math.cos(ang) * outSpd, 42 + Math.random() * 92, Math.sin(ang) * outSpd);
      e.angVel.set((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12);
      const s = 0.85 + Math.random() * 2.4;
      e.baseScale.set(s, s * (0.8 + Math.random() * 0.9), s);
      e.mesh.scale.copy(e.baseScale);
      e.mesh.visible = true;
      e.age = 0;
      e.life = 1.8 + Math.random() * 1.5;
      e.swirlCenter.copy(basePos);
      e.swirlStrength = 28 + Math.random() * 22;
      e.active = true;
    }

    this.pillars.push({
      group,
      origin: basePos,
      smokeMat,
      coreMat,
      outerMat,
      domeMat,
      crownSmokeMat,
      scorchMat,
      fissureMat,
      rings,
      wilsonRings,
      helixGroup,
      pointLight,
      age: 0,
      duration: 3.35,
      radius,
      height,
      dustStacks: opts.dustStacks,
      burnTimer: 0.35,
      onBurnTick: opts.onBurnTick,
    });
  }

  public update(dt: number, speechTurn?: SpeechTurnProbe, freezeZone?: FreezeTimeZone | null): void {
    // 1. Update Flying Divine Flame Arrows
    for (let i = this.arrows.length - 1; i >= 0; i--) {
      const a = this.arrows[i];
      if (isInsideFreezeZone(freezeZone, a.pos, FUGA_WALL_REACH)) {
        if (speechTurn) {
          let start = 0;
          while (start < 1) {
            const turn = speechTurn(a, a.pos, FUGA_WALL_REACH, start);
            if (!turn) break;
            turn.apply();
            start += (1 - start) * turn.fraction;
          }
          if (a.erased) {
            this.scene.remove(a.group);
            a.sheathMat.dispose();
            for (const c of a.cones) (c.material as THREE.Material).dispose();
            for (const m of a.fletchMats) m.dispose();
            this.arrows.splice(i, 1);
          } else if (a.vel.lengthSq() > 1e-6) {
            a.group.quaternion.setFromUnitVectors(this.tmpZ, this.arrowDirection.copy(a.vel).normalize());
          }
        }
        continue;
      }
      a.age += dt;
      a.sheathMat.uniforms.uTime.value += dt;

      const target = a.homingTarget?.();
      const steerDt = speechSteeringTime(a, dt);
      if (target && steerDt > 0) steerFugaVelocity(a.vel, a.pos, target, steerDt);

      const end = a.pos.clone().addScaledVector(a.vel, dt);
      const trace = (to: THREE.Vector3, start: number, stop: number): true | null => {
        if (a.erased || a.onTickFlight(to, a.pos, a.dustStacks, start, stop)) return true;
        a.pos.copy(to);
        return null;
      };
      const hit = speechTurn
        ? traceSpeechFlight(a, end, FUGA_WALL_REACH, dt, 0, speechTurn, trace)
        : trace(end, 0, 1);
      if (a.erased || hit || a.age >= a.maxAge) {
        this.scene.remove(a.group);
        a.sheathMat.dispose();
        for (const c of a.cones) (c.material as THREE.Material).dispose();
        for (const m of a.fletchMats) m.dispose();
        this.arrows.splice(i, 1);
        continue;
      }

      a.group.position.copy(a.pos);
      const dir = this.arrowDirection.copy(a.vel).normalize();
      a.group.quaternion.setFromUnitVectors(this.tmpZ, dir);
      a.group.rotateZ(a.age * 14);

      // Fiery blazing comet wake behind the broadhead arrow!
      a.emberTimer -= dt;
      if (a.emberTimer <= 0) {
        a.emberTimer = 0.012;
        for (let k = 0; k < 2; k++) {
          const e = this.embers[this.emberPoolIdx];
          this.emberPoolIdx = (this.emberPoolIdx + 1) % this.embers.length;
          e.mesh.position
            .copy(a.pos)
            .addScaledVector(dir, -4.0)
            .add(this.emberPositionJitter.set((Math.random() - 0.5) * 3.2, (Math.random() - 0.5) * 3.2, (Math.random() - 0.5) * 3.2));
          e.vel
            .copy(dir)
            .multiplyScalar(-22)
            .add(this.emberVelocityJitter.set((Math.random() - 0.5) * 16, Math.random() * 9, (Math.random() - 0.5) * 16));
          e.angVel.set(9, 9, 9);
          const s = 0.5 + Math.random() * 0.8;
          e.baseScale.set(s, s, s);
          e.mesh.scale.copy(e.baseScale);
          e.mesh.visible = true;
          e.age = 0;
          e.life = 0.42 + Math.random() * 0.28;
          e.swirlStrength = 0;
          e.active = true;
        }
      }
    }

    // 2. Update Colossal Shibuya Thermobaric Flame Pillars
    for (let i = this.pillars.length - 1; i >= 0; i--) {
      const p = this.pillars[i];
      p.age += dt;
      const prog = THREE.MathUtils.clamp(p.age / p.duration, 0, 1);

      p.smokeMat.uniforms.uTime.value += dt;
      p.smokeMat.uniforms.uProgress.value = prog;
      p.coreMat.uniforms.uTime.value += dt;
      p.coreMat.uniforms.uProgress.value = prog;
      p.outerMat.uniforms.uTime.value += dt;
      p.outerMat.uniforms.uProgress.value = prog;
      p.domeMat.uniforms.uTime.value += dt;
      p.domeMat.uniforms.uProgress.value = prog;
      p.crownSmokeMat.uniforms.uTime.value += dt;
      p.crownSmokeMat.uniforms.uProgress.value = prog;
      p.scorchMat.uniforms.uTime.value += dt;
      p.scorchMat.uniforms.uProgress.value = prog;
      p.fissureMat.uniforms.uTime.value += dt;
      p.fissureMat.uniforms.uProgress.value = prog;

      // Spin 4 helical tornado fire ribbons!
      p.helixGroup.rotation.y += dt * 4.8;
      const helixFade = 1 - THREE.MathUtils.smoothstep(prog, 0.45, 0.95);
      p.helixGroup.scale.set(1 + prog * 0.34, Math.min(1, prog / 0.14), 1 + prog * 0.34);
      for (const child of p.helixGroup.children) {
        const m = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
        m.opacity = 0.78 * helixFade;
      }

      // Expand & drift Wilson condensation cloud rings gently upward!
      for (const wr of p.wilsonRings) {
        const wt = THREE.MathUtils.clamp((p.age - 0.06) / 1.85, 0, 1);
        const ease = 1 - Math.pow(1 - wt, 3);
        wr.mesh.scale.setScalar(THREE.MathUtils.lerp(p.radius * 0.8, wr.maxScale, ease));
        wr.mesh.position.y = wr.baseY + wt * 22;
        wr.mat.opacity = (1 - wt) * 0.58;
      }

      // Animate 4 concentric shockwave rings
      for (const r of p.rings) {
        const localAge = p.age - r.delay;
        if (localAge <= 0) {
          r.mat.opacity = 0;
          continue;
        }
        const rt = THREE.MathUtils.clamp(localAge / r.duration, 0, 1);
        const ease = 1 - Math.pow(1 - rt, 3);
        r.mesh.scale.setScalar(THREE.MathUtils.lerp(5, r.maxScale, ease));
        r.mat.opacity = (1 - rt) * 0.94;
      }

      p.pointLight.intensity = 16 * (1 + p.dustStacks * 0.12) * Math.max(0, 1 - prog * 1.1);

      if (p.onBurnTick && prog < 0.74) {
        p.burnTimer -= dt;
        if (p.burnTimer <= 0) {
          p.burnTimer = 0.36;
          p.onBurnTick(p.origin, p.radius * 1.6, p.height);
        }
      }

      if (p.age >= p.duration) {
        this.scene.remove(p.group);
        p.smokeMat.dispose();
        p.coreMat.dispose();
        p.outerMat.dispose();
        p.domeMat.dispose();
        p.crownSmokeMat.dispose();
        p.scorchMat.dispose();
        p.fissureMat.dispose();
        for (const r of p.rings) r.mat.dispose();
        for (const wr of p.wilsonRings) wr.mat.dispose();
        for (const child of p.helixGroup.children) {
          const m = child as THREE.Mesh;
          m.geometry.dispose();
          (m.material as THREE.Material).dispose();
        }
        this.pillars.splice(i, 1);
      }
    }

    // 3. Update Swirling Embers & Flaming Debris
    for (let i = 0; i < this.embers.length; i++) {
      const e = this.embers[i];
      if (!e.active) continue;
      e.age += dt;
      if (e.age >= e.life) {
        e.active = false;
        e.mesh.visible = false;
        continue;
      }

      if (e.swirlStrength > 0) {
        const dx = e.mesh.position.x - e.swirlCenter.x;
        const dz = e.mesh.position.z - e.swirlCenter.z;
        const dist = Math.max(2, Math.hypot(dx, dz));
        const tx = -dz / dist;
        const tz = dx / dist;
        e.vel.x += tx * e.swirlStrength * dt;
        e.vel.z += tz * e.swirlStrength * dt;
        e.vel.y -= 16 * dt;
      }

      e.mesh.position.addScaledVector(e.vel, dt);
      e.mesh.rotation.x += e.angVel.x * dt;
      e.mesh.rotation.y += e.angVel.y * dt;
      e.mesh.rotation.z += e.angVel.z * dt;

      const rem = 1 - e.age / e.life;
      if (rem < 0.35) {
        e.mesh.scale.copy(e.baseScale).multiplyScalar(Math.max(0.01, rem / 0.35));
      }
    }
  }

  public reset(): void {
    this.bowGroup.visible = false;
    this.bowLight.intensity = 0;

    for (const a of this.arrows) {
      this.scene.remove(a.group);
      a.sheathMat.dispose();
      for (const c of a.cones) (c.material as THREE.Material).dispose();
      for (const m of a.fletchMats) m.dispose();
    }
    this.arrows = [];

    for (const p of this.pillars) {
      this.scene.remove(p.group);
      p.smokeMat.dispose();
      p.coreMat.dispose();
      p.outerMat.dispose();
      p.domeMat.dispose();
      p.crownSmokeMat.dispose();
      p.scorchMat.dispose();
      p.fissureMat.dispose();
      for (const r of p.rings) r.mat.dispose();
      for (const wr of p.wilsonRings) wr.mat.dispose();
      for (const child of p.helixGroup.children) {
        const m = child as THREE.Mesh;
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      }
    }
    this.pillars = [];

    for (const e of this.embers) {
      e.active = false;
      e.mesh.visible = false;
    }
  }

  /** Exposes active in-flight Fuga thermobaric arrows as swappable Boogie Woogie targets. */
  public collectBoogieArrows(getBossPos: () => THREE.Vector3): BoogieTargetCandidate[] {
    const out: BoogieTargetCandidate[] = [];
    for (let i = 0; i < this.arrows.length; i++) {
      const a = this.arrows[i];
      if (a.erased || a.age >= a.maxAge) continue;
      out.push({
        id: `fuga_${i}`,
        kind: 'fuga',
        label: 'FUGA ARROW',
        pos: a.pos.clone(),
        radius: 2.2,
        team: 'player',
        vel: a.vel.clone(),
        isFinisher: true,
        applySwap: (newPos) => {
          a.pos.copy(newPos);
          a.group.position.copy(a.pos);
          const toBoss = getBossPos().clone().sub(a.pos);
          if (toBoss.lengthSq() > 0.25) {
            const spd = Math.max(FUGA_ARROW_SPEED, a.vel.length());
            a.vel.copy(toBoss.normalize().multiplyScalar(spd));
            a.group.lookAt(a.pos.clone().add(a.vel));
          }
        },
      });
    }
    return out;
  }
}

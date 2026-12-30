import * as THREE from 'three';
import type { Team } from '../types/game';
import type { BoogieTargetCandidate } from '../spells/BoogieWoogieConfig';
import {
  DEFENSE_CATALOG,
  getDefenseDefinition,
  type HexAegisDefinition,
  type DefenseId,
} from '../defense/DefenseCatalog.ts';

export type ShieldHitKind = 'bolt' | 'beam' | 'heavy';

export interface BarrierThreatForecast {
  defenderVelocity?: THREE.Vector3;
  defenderRadius?: number;
  boltRadius?: number;
  boltSpeed?: number;
  boltAge?: number;
  homingStrength?: number;
  curveStrength?: number;
  curveAxis?: THREE.Vector3;
  /** Returns true when solid arena cover blocks this section of the forecast path. */
  isPathBlocked?: (from: THREE.Vector3, to: THREE.Vector3) => boolean;
}

export interface BarrierBeamForecast {
  defenderVelocity?: THREE.Vector3;
  defenderRadius?: number;
  /** Returns true when solid arena cover lies between the beam and the predicted defender position. */
  isPathBlocked?: (from: THREE.Vector3, to: THREE.Vector3) => boolean;
}

interface ThreatInterceptPrediction {
  point: THREE.Vector3;
  defenderPoint: THREE.Vector3;
  tangent: THREE.Vector3;
  time: number;
  distance: number;
  path: { time: number; point: THREE.Vector3 }[];
}

interface HexBarrier {
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  pos: THREE.Vector3;
  targetPos: THREE.Vector3;
  normal: THREE.Vector3;
  radius: number;
  team: Team;
  age: number;
  maxAge: number;
  hitFlash: number;
  hitCount: number;
  strain: number;
  shatter: boolean;
  quenched: boolean;
  suspended: boolean;
  driftVel: THREE.Vector3;
  seed: number;
  pattern: number;
  baseColor: number;
  anchorTimer: number;
  resonanceHits: { time: number; key: string }[];
  resonanceSeenAttacks: Set<string>;
  resonanceGlowTimer: number;
  resonanceCooldownUntil: number;
  sacrificialGroupId: number | null;
  sacrificialBoltId: number | null;
  sacrificialBeamId: number | null;
  sacrificialLayer: number;
  /** Catalog-owned player formation metadata; boss panels leave these null. */
  defenseId: DefenseId | null;
  guardCenter: THREE.Vector3 | null;
  guardDirection: THREE.Vector3 | null;
  guardArcIndex: number;
}

interface ShieldHitEffect {
  group: THREE.Group;
  kind: ShieldHitKind;
  flashMesh: THREE.Mesh;
  flashMat: THREE.ShaderMaterial;
  age: number;
  maxAge: number;
  baseScale: number;
  maxScale: number;
}

interface ShieldGlanceEffect {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  age: number;
  maxAge: number;
}

interface ShieldSmokePuff {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  startScale: number;
  maxScale: number;
  rot: number;
  rotSpeed: number;
  age: number;
  maxAge: number;
  baseAlpha: number;
  color: number;
}

interface HitSpeck {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  age: number;
  maxAge: number;
  size: number;
  bright: boolean;
}

export interface SpawnBarrierOptions {
  team?: Team;
  anchorCenter?: THREE.Vector3;
  shellRadius?: number;
  scale?: number;
  duration?: number;
  color?: number;
  shatter?: boolean;
  sparkCount?: number;
  minSpacing?: number;
  pattern?: number;
}

export interface ShieldInterceptHit {
  point: THREE.Vector3;
  normal: THREE.Vector3;
  panelPos: THREE.Vector3;
  distance: number;
  barrierIndex: number;
  resonanceCount?: number;
  overcharged?: boolean;
}

const HEX_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * High-Quality Mobile-Safe Regular Honeycomb Hex Shield Shader (matches reference.mp4 & reference2.mp4!)
 * - Exact pointy-top regular hexagon SDF
 * - 100% mobile-GPU compliant ascending smoothsteps (`lo < hi`)
 * - 6 DISTINCT honeycomb cell layout PATTERNS (`uPattern = 0..5`)
 */
const HEX_FRAG = /* glsl */ `
  uniform float uAge;
  uniform float uMaxAge;
  uniform float uHitFlash;
  uniform float uStrain;
  uniform float uShatter;
  uniform float uSeed;
  uniform float uPattern;
  uniform vec3 uColor;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 41.3);
    return fract(p.x * p.y);
  }

  void axialHex(vec2 p, out vec2 qr, out vec2 local) {
    const float SQRT3 = 1.7320508;
    float rf = p.y * (2.0 / SQRT3);
    float qf = p.x - rf * 0.5;
    float sf = -qf - rf;

    float q = floor(qf + 0.5);
    float r = floor(rf + 0.5);
    float s = floor(sf + 0.5);

    float dq = abs(q - qf);
    float dr = abs(r - rf);
    float ds = abs(s - sf);

    if (dq > dr && dq > ds) {
      q = -r - s;
    } else if (dr > ds) {
      r = -q - s;
    }

    qr = vec2(q, r);
    vec2 center = vec2(q + r * 0.5, r * (SQRT3 * 0.5));
    local = p - center;
  }

  float hexDist(vec2 p) {
    p = abs(p);
    return max(dot(p, vec2(0.5, 0.8660254)), p.x);
  }

  bool isCellInPattern(vec2 qr, float pat, float seed) {
    float q = qr.x;
    float r = qr.y;
    float s = -q - r;
    float hexRing = max(max(abs(q), abs(r)), abs(s));
    if (hexRing > 2.5) return false;

    float col = q + floor(r * 0.5);
    float row = r;
    float rnd = hash21(qr + vec2(seed * 7.3, pat * 19.1));

    if (pat < 0.5) {
      bool box = (col >= -1.5 && col <= 1.5 && row >= -1.5 && row <= 1.5);
      if (box && abs(col) > 0.9 && abs(row) > 0.9 && rnd < 0.35) return false;
      return box;
    } else if (pat < 1.5) {
      bool strip = (row >= -0.5 && row <= 1.5 && col >= -2.0 && col <= 1.5);
      if (row > 0.5 && col < -1.2) return false;
      if (row < 0.5 && col > 1.2) return false;
      return strip;
    } else if (pat < 2.5) {
      bool arm1 = (row >= -1.5 && row <= 0.5 && col >= -1.5 && col <= 0.5);
      bool arm2 = (row >= -0.5 && row <= 1.5 && col >= 0.0 && col <= 2.0);
      return (arm1 || arm2) && hexRing <= 2.1;
    } else if (pat < 3.5) {
      if (row < -1.5 || row > 1.5) return false;
      if (row > 0.5) return (col >= -1.5 && col <= 1.5);
      if (row > -0.5) return (col >= -1.0 && col <= 1.5);
      return (col >= -0.5 && col <= 1.5);
    } else if (pat < 4.5) {
      if (hexRing <= 0.5) return true;
      if (hexRing <= 1.5) return rnd > 0.16;
      return false;
    } else {
      bool tall = (col >= -1.0 && col <= 1.0 && row >= -2.0 && row <= 1.5);
      if (row < -1.5 && abs(col) > 0.5) return false;
      return tall;
    }
  }

  void main() {
    vec2 p = (vUv - 0.5) * 6.2;
    vec2 qr, local;
    axialHex(p, qr, local);

    if (!isCellInPattern(qr, uPattern, uSeed)) discard;

    vec2 cellCenter = p - local;
    float cellDist = length(cellCenter);
    float cellRand = hash21(qr + uSeed * 11.7);

    float spawnDuration = 0.11;
    float fadeDuration = 0.25;

    float spawnDelay = clamp(cellDist * 0.025 + cellRand * 0.02, 0.0, 0.062);
    float spawnT = clamp((uAge - spawnDelay) / spawnDuration, 0.0, 1.0);
    float spawnScale = smoothstep(0.0, 0.72, spawnT) * (1.0 + sin(spawnT * 3.14159) * 0.05);

    float timeLeft = uMaxAge - uAge;
    float fadeDelay = cellRand * 0.08;
    float despawnT = clamp((timeLeft - fadeDelay) / fadeDuration, 0.0, 1.0);
    float despawnScale = smoothstep(0.0, 1.0, despawnT);

    float cellScale = spawnScale * despawnScale;
    if (cellScale < 0.08) discard;

    vec2 localP = local / max(0.08, cellScale);
    if (uShatter > 0.5) {
      float t = clamp(uAge / max(0.01, uMaxAge), 0.0, 1.0);
      localP += normalize(cellCenter + vec2(0.001)) * t * 0.65;
    }

    float d = hexDist(localP);
    if (d > 0.495) discard;

    float outerCut = 1.0 - smoothstep(0.455, 0.490, d);
    float crispRim = smoothstep(0.355, 0.415, d) * outerCut;
    float interior = 1.0 - smoothstep(0.365, 0.415, d);
    float innerBevel = smoothstep(0.22, 0.37, d) * interior;
    float innerCore = 1.0 - smoothstep(0.0, 0.28, d);
    float outerHalo = smoothstep(0.28, 0.43, d) * (1.0 - smoothstep(0.45, 0.495, d));

    float diagSheen = smoothstep(0.48, 0.96, sin((cellCenter.x * 1.1 + cellCenter.y * 0.9) * 1.5 - uAge * 7.5 + uSeed));
    float cellGlow = 0.88 + 0.14 * sin(uAge * 13.0 + cellRand * 6.2831);

    vec3 rimCol = mix(vec3(1.18, 1.56, 1.85), vec3(2.05, 2.10, 2.15), uHitFlash);
    // Rich translucent sky-azure crystal fill stays vividly readable even against bright daylight sky!
    vec3 fillCol = mix(uColor * vec3(0.55, 0.92, 1.15), vec3(1.55, 1.82, 2.05), uHitFlash * 0.78);
    vec3 crystalCol = vec3(0.88, 1.18, 1.38);
    vec3 haloCol = uColor * 1.28;

    vec3 col =
      fillCol * interior * (0.68 + innerBevel * 0.48) +
      crystalCol * (innerCore * 0.24 + diagSheen * interior * 0.42) +
      rimCol * crispRim * (1.28 + uHitFlash * 0.85) +
      haloCol * outerHalo * 0.55;
    col *= cellGlow;
    if (uStrain > 0.0) {
      float skew = 1.9 * (cellRand - .5);
      float fault = 1.0 - smoothstep(.016, .063, abs(localP.y + localP.x * skew - skew * .125));
      float stress = uStrain * smoothstep(.21, .91, uStrain + cellRand * .25);
      col += vec3(2.55, 1.03, .16) * stress * (fault * interior + crispRim * .43);
    }

    float alpha = (interior * 0.34 + crispRim * 0.98 + outerHalo * 0.32) * smoothstep(0.08, 0.24, cellScale);
    if (uShatter > 0.5) {
      float t = clamp(uAge / max(0.01, uMaxAge), 0.0, 1.0);
      alpha *= (1.0 - t);
      col = mix(col, vec3(1.75, 1.9, 2.05), (1.0 - t) * 0.55);
    }

    if (alpha < 0.015) discard;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.99));
  }
`;

/**
 * SMOOTH PROGRESSIVE VIDEO-FAITHFUL SHIELD HIT SHADER (Points #1 & #2!):
 * - uMode = 0 ('bolt', reference2.mp4 f178-f220):
 *     Progressive 3-stage impact melt — incandescent contact core -> smooth expanding ripple ring + plasma flare -> soft dissolving ember halo!
 * - uMode = 1 ('beam', reference.mp4 f112-f117):
 *     Blazing icy white-cyan core flare + RAZOR-THIN crisp anime radial energy streaks fanning outward!
 * - uMode = 2 ('heavy', reference.mp4 f153-f157):
 *     Crisp luminous golden ring framing soft stylized golden-cream burst cloud inside!
 */
const SHIELD_HIT_FRAG = /* glsl */ `
  uniform float uProgress;
  uniform float uSeed;
  uniform float uMode;
  varying vec2 vUv;

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = atan(p.y, p.x);

    if (uMode < 0.5) {
      // MODE 0: SMOOTH PROGRESSIVE BOLT DISSIPATION ON SHIELD (matches reference2.mp4 f178-f220!)
      float ease = 1.0 - pow(1.0 - uProgress, 2.4);
      // Stage 1: Contact flare blooms quickly then softens smoothly as bolt melts into the shield
      float coreGrow = smoothstep(0.0, 0.18, uProgress);
      float coreFade = 1.0 - smoothstep(0.18, 0.88, uProgress);
      float coreRadius = mix(0.24, 0.52, ease);
      float core = (1.0 - smoothstep(0.0, coreRadius, r)) * (0.45 + coreGrow * 0.55) * coreFade;

      // Stage 2: Smooth primary & secondary energy ripple rings gliding across the hex glass
      float ring1R = mix(0.14, 0.92, ease);
      float ring1 = (1.0 - smoothstep(0.0, 0.055, abs(r - ring1R))) * (1.0 - smoothstep(0.25, 1.0, uProgress));
      float ring2R = mix(0.06, 0.66, ease);
      float ring2 = (1.0 - smoothstep(0.0, 0.045, abs(r - ring2R))) * (1.0 - smoothstep(0.15, 0.85, uProgress)) * 0.65;

      // Stage 3: Soft organic plasma splash tendrils fading smoothly outward
      float splashWobble = sin(ang * 6.0 + uSeed) * 0.07 + cos(ang * 4.0 - uSeed * 1.7) * 0.06;
      float plasmaSplash = (1.0 - smoothstep(0.12 + splashWobble, 0.48 + ease * 0.36 + splashWobble, r))
                         * smoothstep(0.0, 0.14, uProgress)
                         * (1.0 - smoothstep(0.32, 1.0, uProgress)) * 0.52;

      vec3 warmImpact = vec3(1.75, 1.48, 1.05);
      vec3 cyanShield = vec3(0.88, 1.42, 1.82);
      vec3 whiteHot = vec3(1.98, 1.96, 1.92);
      vec3 col = mix(cyanShield, warmImpact, clamp(plasmaSplash * 1.4 + ring2, 0.0, 1.0));
      col = mix(col, whiteHot, clamp(core * 1.15, 0.0, 1.0));

      float alpha = clamp(core * 0.94 + ring1 * 0.72 + ring2 * 0.58 + plasmaSplash, 0.0, 0.96);
      if (alpha < 0.015) discard;
      gl_FragColor = vec4(col, alpha);
      return;
    }

    if (uMode < 1.5) {
      // MODE 1: BEAM CLASH ON SHIELD (reference.mp4 f112, f114, f115, f117!)
      float core = (1.0 - smoothstep(0.0, 0.34, r)) * (1.0 - smoothstep(0.15, 1.0, uProgress));
      float outerHalo = (1.0 - smoothstep(0.12, 0.64, r)) * 0.45 * (1.0 - uProgress);

      float sectorCount = 12.0;
      float normA = (ang + 3.14159265) / 6.2831853 * sectorCount;
      float idx = floor(normA);
      float localA = abs(fract(normA) - 0.5) * 2.0;
      float rnd = hash11(idx + uSeed * 13.7);
      float rnd2 = hash11(idx * 3.1 + uSeed * 7.1);

      float rayStart = mix(0.06, 0.42, uProgress) * (0.6 + rnd2 * 0.6);
      float rayEnd = mix(0.45, 0.98, 1.0 - pow(1.0 - uProgress, 2.2)) * (0.55 + rnd * 0.45);
      float inLen = smoothstep(rayStart, rayStart + 0.05, r) * (1.0 - smoothstep(rayEnd - 0.08, rayEnd, r));
      float thinWidth = mix(0.16, 0.025, clamp(r / max(0.05, rayEnd), 0.0, 1.0));
      float streak = (1.0 - smoothstep(thinWidth * 0.4, thinWidth, localA)) * inLen * step(0.22, rnd);

      float ringR = mix(0.14, 0.76, 1.0 - pow(1.0 - uProgress, 2.5));
      float ring = (1.0 - smoothstep(0.0, 0.04, abs(r - ringR))) * (1.0 - uProgress) * 0.68;

      vec3 col = mix(vec3(0.55, 1.32, 1.95), vec3(1.95, 2.0, 2.1), clamp(core + streak * 0.75, 0.0, 1.0));
      float alpha = clamp(core * 0.96 + outerHalo + streak * 0.94 + ring, 0.0, 0.98);
      if (alpha < 0.015) discard;
      gl_FragColor = vec4(col, alpha);
      return;
    }

    // MODE 2: HEAVY GOLDEN ORB IMPACT ON SHIELD (reference.mp4 f153, f155, f157!)
    float ringR = mix(0.28, 0.94, 1.0 - pow(1.0 - uProgress, 2.6));
    float ring = (1.0 - smoothstep(0.0, 0.075, abs(r - ringR))) * (1.0 - smoothstep(0.35, 1.0, uProgress));
    float puffNoise = sin(ang * 5.0 + uSeed) * 0.08 + cos(ang * 3.0 - uSeed * 2.0) * 0.07;
    float innerCloud = (1.0 - smoothstep(0.26 + puffNoise, 0.72 + puffNoise, r)) * (1.0 - smoothstep(0.25, 1.0, uProgress));
    float brightCenter = (1.0 - smoothstep(0.0, 0.36, r)) * (1.0 - smoothstep(0.0, 0.65, uProgress));

    vec3 col = mix(vec3(1.55, 1.02, 0.32), vec3(1.98, 1.85, 1.38), clamp(brightCenter + ring * 0.65, 0.0, 1.0));
    float alpha = clamp(ring * 0.95 + innerCloud * 0.62 + brightCenter * 0.85, 0.0, 0.97);
    if (alpha < 0.015) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

function createSoftWispTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  const circles: [number, number, number, number][] = [
    [64, 64, 46, 0.42],
    [46, 58, 32, 0.34],
    [82, 62, 34, 0.34],
    [62, 46, 28, 0.30],
    [58, 80, 30, 0.28],
  ];
  for (const [cx, cy, r, a] of circles) {
    const g = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(0.55, `rgba(220,224,230,${a * 0.55})`);
    g.addColorStop(1, 'rgba(200,205,212,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export class HexShieldSystem {
  private scene: THREE.Scene;
  private barriers: HexBarrier[] = [];
  private hitEffects: ShieldHitEffect[] = [];
  private glanceEffects: ShieldGlanceEffect[] = [];
  private smokePuffs: ShieldSmokePuff[] = [];
  private smokeSprites: THREE.Sprite[] = [];
  private specks: HitSpeck[] = [];

  private quadGeo: THREE.PlaneGeometry;
  private wispTex: THREE.CanvasTexture;
  private darkSpeckMesh: THREE.InstancedMesh;
  private brightSpeckMesh: THREE.InstancedMesh;
  private readonly maxSpecks = 160;
  private readonly maxSmokePuffs = 96;
  private readonly maxPanelsPerTeam = 6; // Clean, bold, uncluttered video count (NO spam!)

  private dummy = new THREE.Object3D();
  private zeroMat = new THREE.Matrix4().makeScale(0, 0, 0);
  private boltCheckCooldown = new Map<number, number>();
  private suppressedTeams = new Set<Team>();
  private elapsedTime = 0;
  private lastPattern = -1;
  private nextSacrificialGroupId = 1;
  private nextImpactId = 1;
  private onResonanceOvercharge?: (position: THREE.Vector3) => void;
  private playerDefense: HexAegisDefinition = DEFENSE_CATALOG.hex_aegis;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.quadGeo = new THREE.PlaneGeometry(1, 1);
    this.wispTex = createSoftWispTexture();

    for (let i = 0; i < this.maxSmokePuffs; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.wispTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        color: 0xd4d8df,
      });
      const sp = new THREE.Sprite(mat);
      sp.visible = false;
      sp.renderOrder = 13;
      scene.add(sp);
      this.smokeSprites.push(sp);

      this.smokePuffs.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        startScale: 1,
        maxScale: 3,
        rot: 0,
        rotSpeed: 0,
        age: 0,
        maxAge: 0.45,
        baseAlpha: 0.45,
        color: 0xd4d8df,
      });
    }

    const speckGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
    const darkMat = new THREE.MeshBasicMaterial({ color: 0x16181e });
    const brightMat = new THREE.MeshBasicMaterial({
      color: 0xffdf9e,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.darkSpeckMesh = new THREE.InstancedMesh(speckGeo, darkMat, this.maxSpecks);
    this.darkSpeckMesh.frustumCulled = false;
    scene.add(this.darkSpeckMesh);

    this.brightSpeckMesh = new THREE.InstancedMesh(speckGeo, brightMat, this.maxSpecks);
    this.brightSpeckMesh.frustumCulled = false;
    scene.add(this.brightSpeckMesh);

    for (let i = 0; i < this.maxSpecks; i++) {
      this.specks.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        age: 0,
        maxAge: 0.35,
        size: 1,
        bright: false,
      });
      this.darkSpeckMesh.setMatrixAt(i, this.zeroMat);
      this.brightSpeckMesh.setMatrixAt(i, this.zeroMat);
    }
    this.darkSpeckMesh.instanceMatrix.needsUpdate = true;
    this.brightSpeckMesh.instanceMatrix.needsUpdate = true;
  }

  /** Select a Hex behavior without changing the boss's independent Hex Guard. */
  public setPlayerDefense(id: DefenseId): boolean {
    const definition = getDefenseDefinition(id);
    if (!definition || definition.behavior !== 'hex_aegis' || definition.id === this.playerDefense.id) return false;
    this.playerDefense = definition;
    this.quenchTeam('player');
    this.boltCheckCooldown.clear();
    return true;
  }

  public getPlayerDefense(): HexAegisDefinition {
    return this.playerDefense;
  }

  /** Catalog panels only intercept from the incoming side of their defender. */
  private isCatalogPanelUpstream(barrier: HexBarrier, direction: THREE.Vector3, team: Team): boolean {
    if (team !== 'player' || !barrier.defenseId || !barrier.guardCenter) return true;
    const dx = barrier.pos.x - barrier.guardCenter.x;
    const dy = barrier.pos.y - barrier.guardCenter.y;
    const dz = barrier.pos.z - barrier.guardCenter.z;
    return dx * direction.x + dy * direction.y + dz * direction.z <= 0.05;
  }

  /** Keep the close formation centered on the moving character between threat plans. */
  public updatePlayerGuardAnchor(center: THREE.Vector3): void {
    for (const barrier of this.barriers) {
      if (barrier.team !== 'player' || !barrier.guardCenter || barrier.shatter || barrier.quenched) continue;
      const dx = center.x - barrier.guardCenter.x;
      const dy = center.y - barrier.guardCenter.y;
      const dz = center.z - barrier.guardCenter.z;
      if (dx * dx + dy * dy + dz * dz < 1e-8) continue;
      barrier.targetPos.x += dx;
      barrier.targetPos.y += dy;
      barrier.targetPos.z += dz;
      barrier.pos.x += dx;
      barrier.pos.y += dy;
      barrier.pos.z += dz;
      barrier.mesh.position.x += dx;
      barrier.mesh.position.y += dy;
      barrier.mesh.position.z += dz;
      barrier.guardCenter.copy(center);
    }
  }

  private pickNextPattern(): number {
    let pat = Math.floor(Math.random() * 6);
    if (pat === this.lastPattern) {
      pat = (pat + 1 + Math.floor(Math.random() * 4)) % 6;
    }
    this.lastPattern = pat;
    return pat;
  }

  /** Rotate a guard toward the player's lateral drift without making its face too edge-on to incoming fire. */
  private getGuardNormal(incomingDir: THREE.Vector3, defenderVelocity?: THREE.Vector3): THREE.Vector3 {
    const towardThreat = incomingDir.clone().normalize().negate();
    if (!defenderVelocity) return towardThreat;
    const lateral = defenderVelocity.clone().addScaledVector(incomingDir, -defenderVelocity.dot(incomingDir));
    const lateralSpeed = lateral.length();
    if (lateralSpeed < 14) return towardThreat;
    lateral.divideScalar(lateralSpeed);
    const tilt = THREE.MathUtils.smoothstep(lateralSpeed, 14, 82) * THREE.MathUtils.degToRad(38);
    return towardThreat.multiplyScalar(Math.cos(tilt)).addScaledVector(lateral, Math.sin(tilt)).normalize();
  }

  /**
   * Forecast a Boss projectile against the Player's moving body, including the
   * same gentle curve and homing turns used by ProjectileSystem. Solid cover
   * clips the forecast before it can create a needless shield panel.
   */
  private predictThreatApproach(
    defenderPos: THREE.Vector3,
    boltPos: THREE.Vector3,
    boltVel: THREE.Vector3,
    forecast: BarrierThreatForecast = {}
  ): ThreatInterceptPrediction | null {
    const baseSpeed = Math.max(1, forecast.boltSpeed ?? boltVel.length());
    if (baseSpeed < 1) return null;
    const defenderVelocity = forecast.defenderVelocity?.clone() ?? new THREE.Vector3();
    const defenderSpeed = defenderVelocity.length();
    if (defenderSpeed > 112) defenderVelocity.multiplyScalar(112 / defenderSpeed);

    const initialDistance = boltPos.distanceTo(defenderPos);
    const horizon = THREE.MathUtils.clamp((initialDistance + 14) / baseSpeed, 0.16, 1.25);
    const stepSize = 0.055;
    const steps = Math.ceil(horizon / stepSize);
    const boltPoint = boltPos.clone();
    const velocity = boltVel.clone();
    const playerPoint = defenderPos.clone();
    const pathPoints: { time: number; point: THREE.Vector3 }[] = [{ time: 0, point: boltPoint.clone() }];
    let best: ThreatInterceptPrediction | null = null;
    let time = 0;

    for (let i = 0; i < steps; i++) {
      const dt = Math.min(stepSize, horizon - time);
      if (dt <= 0) break;

      if (forecast.curveStrength && forecast.curveAxis && (forecast.boltAge ?? 0) + time < 0.75) {
        velocity.applyAxisAngle(forecast.curveAxis, forecast.curveStrength * dt);
      }
      if ((forecast.homingStrength ?? 0) > 0) {
        const target = defenderPos.clone().addScaledVector(defenderVelocity, time + dt);
        const desired = target.sub(boltPoint);
        if (desired.lengthSq() > 1e-5) {
          velocity.normalize().lerp(desired.normalize(), 1 - Math.exp(-(forecast.homingStrength ?? 0) * dt)).setLength(baseSpeed);
        }
      }

      const nextBolt = boltPoint.clone().addScaledVector(velocity, dt);
      pathPoints.push({ time: time + dt, point: nextBolt.clone() });
      const nextPlayer = defenderPos.clone().addScaledVector(defenderVelocity, time + dt);
      const relative = playerPoint.clone().sub(boltPoint);
      const relativeVelocity = nextPlayer.clone().sub(playerPoint).multiplyScalar(1 / dt).sub(velocity);
      const relativeSpeedSq = relativeVelocity.lengthSq();
      const closestTime = relativeSpeedSq > 1e-6
        ? THREE.MathUtils.clamp(-relative.dot(relativeVelocity) / relativeSpeedSq, 0, dt)
        : 0;
      const closestBolt = boltPoint.clone().addScaledVector(velocity, closestTime);
      const closestPlayer = playerPoint.clone().lerp(nextPlayer, closestTime / dt);
      const missDistance = closestBolt.distanceTo(closestPlayer);
      if (!best || missDistance < best.distance) {
        best = {
          point: closestBolt,
          defenderPoint: closestPlayer,
          tangent: velocity.clone().normalize(),
          time: time + closestTime,
          distance: missDistance,
          path: pathPoints,
        };
      }

      boltPoint.copy(nextBolt);
      playerPoint.copy(nextPlayer);
      time += dt;
      if (boltPoint.distanceTo(defenderPos) > initialDistance + 32 && time > 0.16) break;
    }
    if (best && forecast.isPathBlocked) {
      for (let i = 1; i < pathPoints.length; i++) {
        const from = pathPoints[i - 1];
        const to = pathPoints[i];
        if (from.time >= best.time) break;
        const clippedEnd = to.time > best.time
          ? from.point.clone().lerp(to.point, (best.time - from.time) / Math.max(1e-6, to.time - from.time))
          : to.point;
        if (forecast.isPathBlocked(from.point, clippedEnd)) return null;
        if (to.time >= best.time) break;
      }
    }
    return best;
  }

  private sampleThreatPath(path: { time: number; point: THREE.Vector3 }[], time: number): THREE.Vector3 {
    if (path.length === 0) return new THREE.Vector3();
    if (time <= path[0].time) return path[0].point.clone();
    for (let i = 1; i < path.length; i++) {
      const to = path[i];
      if (time > to.time) continue;
      const from = path[i - 1];
      const t = (time - from.time) / Math.max(1e-6, to.time - from.time);
      return from.point.clone().lerp(to.point, THREE.MathUtils.clamp(t, 0, 1));
    }
    return path[path.length - 1].point.clone();
  }

  private chooseSeparatedPanelPosition(
    candidates: THREE.Vector3[],
    team: Team,
    minSpacing: number,
  ): THREE.Vector3 | null {
    if (candidates.length === 0) return null;
    const minSpacingSq = minSpacing * minSpacing;
    let best: THREE.Vector3 | null = null;
    let bestClearanceSq = -1;
    for (const candidate of candidates) {
      let clearanceSq = Infinity;
      for (const barrier of this.barriers) {
        if (barrier.shatter || barrier.quenched || barrier.suspended || barrier.team !== team) continue;
        clearanceSq = Math.min(clearanceSq, barrier.pos.distanceToSquared(candidate));
      }
      if (clearanceSq >= minSpacingSq) return candidate.clone();
      if (clearanceSq > bestClearanceSq) {
        best = candidate;
        bestClearanceSq = clearanceSq;
      }
    }
    return best?.clone() ?? null;
  }

  private getPanelPlaneAxes(normal: THREE.Vector3): { right: THREE.Vector3; up: THREE.Vector3 } {
    const reference = Math.abs(normal.y) < 0.92
      ? new THREE.Vector3(0, 1, 0)
      : new THREE.Vector3(1, 0, 0);
    const right = new THREE.Vector3().crossVectors(reference, normal).normalize();
    const up = new THREE.Vector3().crossVectors(normal, right).normalize();
    return { right, up };
  }

  private getSacrificialLayerOffset(normal: THREE.Vector3, layer: number, radius: number, phase: number): THREE.Vector3 {
    const { right, up } = this.getPanelPlaneAxes(normal);
    const angle = phase + (layer * Math.PI * 2) / 3;
    return right.multiplyScalar(Math.cos(angle) * radius).addScaledVector(up, Math.sin(angle) * radius);
  }

  private linePanelPosition(
    origin: THREE.Vector3,
    dir: THREE.Vector3,
    preferredDistance: number,
    minDistance: number,
    maxDistance: number,
    floorY: number,
    team: Team,
    minSpacing: number,
  ): THREE.Vector3 {
    const boundedMaxDistance = Math.max(minDistance, maxDistance);
    const step = minSpacing * 1.08;
    const distances = [
      preferredDistance,
      preferredDistance + step,
      preferredDistance - step,
      preferredDistance + step * 2,
      preferredDistance - step * 2,
      preferredDistance + step * 3,
      preferredDistance - step * 3,
    ];
    const candidates: THREE.Vector3[] = [];
    const used = new Set<string>();
    for (const distance of distances) {
      if (distance < minDistance || distance > boundedMaxDistance) continue;
      const key = distance.toFixed(3);
      if (used.has(key)) continue;
      used.add(key);
      const point = origin.clone().addScaledVector(dir, distance);
      if (point.y < floorY) point.y = floorY;
      candidates.push(point);
    }
    const fallback = origin.clone().addScaledVector(dir, THREE.MathUtils.clamp(preferredDistance, minDistance, boundedMaxDistance));
    if (fallback.y < floorY) fallback.y = floorY;
    return this.chooseSeparatedPanelPosition(candidates, team, minSpacing) ?? fallback;
  }

  public setOnResonanceOvercharge(handler: ((position: THREE.Vector3) => void) | undefined): void {
    this.onResonanceOvercharge = handler;
  }

  private markBarrierImpact(barrier: HexBarrier, attackId?: string | number): { resonanceCount: number; overcharged: boolean } {
    barrier.hitFlash = 1;
    barrier.hitCount++;
    barrier.anchorTimer = Math.max(barrier.anchorTimer, 1.2);
    barrier.maxAge = Math.max(barrier.maxAge, barrier.age + 0.48);
    barrier.resonanceHits = barrier.resonanceHits.filter((hit) => this.elapsedTime - hit.time <= 1.2);
    const key = attackId === undefined
      ? `event:${this.nextImpactId++}`
      : `${typeof attackId}:${String(attackId)}`;
    if (!barrier.resonanceSeenAttacks.has(key)) {
      barrier.resonanceSeenAttacks.add(key);
      barrier.resonanceHits.push({ time: this.elapsedTime, key });
    }

    if (barrier.resonanceHits.length >= 4 && this.elapsedTime >= barrier.resonanceCooldownUntil) {
      barrier.resonanceHits.length = 0;
      barrier.resonanceGlowTimer = 0.78;
      barrier.resonanceCooldownUntil = this.elapsedTime + 1.35;
      barrier.mat.uniforms.uColor.value.setHex(0xffd36b);
      barrier.hitFlash = 1;
      if (barrier.team === 'player') this.onResonanceOvercharge?.(barrier.pos.clone());
      return { resonanceCount: 4, overcharged: true };
    }
    return { resonanceCount: Math.min(4, barrier.resonanceHits.length), overcharged: false };
  }

  /** Lightweight diagnostics used by the HUD and deterministic combat tests. */
  public getActivePanelCount(team?: Team): number {
    return this.barriers.filter((barrier) =>
      !barrier.shatter && !barrier.quenched && !barrier.suspended && (team === undefined || barrier.team === team)
    ).length;
  }

  public getActiveSacrificialLayerCount(boltId: number): number {
    return this.barriers.filter((barrier) =>
      barrier.sacrificialBoltId === boltId && !barrier.shatter && !barrier.quenched
    ).length;
  }

  /** Live resonance readout for the compact HUD; the strongest active lattice wins. */
  public getResonanceStatus(team: Team = 'player'): { progress: number; overcharged: boolean } {
    let progress = 0;
    let overcharged = false;
    for (const barrier of this.barriers) {
      if (barrier.team !== team || barrier.shatter || barrier.quenched) continue;
      if (barrier.resonanceGlowTimer > 0) overcharged = true;
      const hits = barrier.resonanceHits.filter((hit) => this.elapsedTime - hit.time <= 1.2).length;
      progress = Math.max(progress, Math.min(4, hits));
    }
    return { progress: overcharged ? 4 : progress, overcharged };
  }

  /** A freshly struck Hex panel leaves a short-lived, swappable cursed-energy anchor for Boogie Woogie. */
  public collectBoogieAnchors(): BoogieTargetCandidate[] {
    const out: BoogieTargetCandidate[] = [];
    for (let i = 0; i < this.barriers.length; i++) {
      const barrier = this.barriers[i];
      if (barrier.shatter || barrier.quenched || barrier.suspended || barrier.anchorTimer <= 0) continue;
      out.push({
        id: `aegis_${i}`,
        kind: 'barrier',
        label: 'AEGIS ANCHOR',
        pos: barrier.pos.clone(),
        radius: barrier.radius,
        team: 'player',
        applySwap: (newPos) => {
          if (barrier.shatter || barrier.quenched || barrier.suspended || barrier.anchorTimer <= 0) return;
          barrier.pos.copy(newPos);
          barrier.targetPos.copy(newPos);
          barrier.mesh.position.copy(newPos);
          barrier.anchorTimer = 0.85;
        },
      });
    }
    return out;
  }

  /**
   * Plan reactive defense for a bolt.
   * Player panels use the catalog's close surrounding arc; Boss panels retain
   * the independent adaptive standoff planner below.
   */
  public planDefenseForThreat(
    defenderPos: THREE.Vector3,
    boltId: number,
    boltPos: THREE.Vector3,
    boltVel: THREE.Vector3,
    team: Team,
    color = 0x76e8ff,
    forecast: BarrierThreatForecast = {}
  ): boolean {
    if (team === 'player') {
      if (this.suppressedTeams.has(team)) return false;
      return this.planPredictedPlayerThreat(defenderPos, boltId, boltPos, boltVel, this.playerDefense.color, forecast);
    }

    const nextAllowed = this.boltCheckCooldown.get(boltId) ?? 0;
    if (this.elapsedTime < nextAllowed) return false;

    const speed = boltVel.length();
    if (speed < 1) return false;
    const dir = boltVel.clone().divideScalar(speed);
    const toDefender = defenderPos.clone().sub(boltPos);
    const distToDefender = toDefender.length();

    if (distToDefender > 78 || distToDefender < 2.4) return false;
    const along = toDefender.dot(dir);
    if (along <= 1.2) return false;

    const closestPt = boltPos.clone().addScaledVector(dir, along);
    const missDist = closestPt.distanceTo(defenderPos);

    const threatRadius = 15.5;
    if (missDist > threatRadius) return false;

    // 1. Check active panels: ONLY reuse if bolt hits CLEANLY inside inner center sweet-spot (<= 0.52 * radius)!
    //    If bolt would awkwardly graze an outer tip/corner, adaptively RE-CENTER that fresh panel onto the bolt!
    let edgeCandidate: { barrier: HexBarrier; hitPt: THREE.Vector3 } | null = null;
    for (const b of this.barriers) {
      if (b.shatter || b.quenched || b.suspended || b.team !== team) continue;
      const hitInfo = this.rayHitPanelInfo(boltPos, dir, along + 2.5, b);
      if (!hitInfo) continue;

      // Dead-center sweet spot -> reuse cleanly!
      if (hitInfo.radialDist <= b.radius * 0.52) {
        this.boltCheckCooldown.set(boltId, this.elapsedTime + (distToDefender < 16 ? 0.12 : 0.32));
        b.maxAge = Math.max(b.maxAge, b.age + 0.62);
        return false;
      }

      // Edge-graze detected -> remember fresh panel so we can glide it dead-center onto the bolt!
      if (!edgeCandidate && hitInfo.radialDist <= b.radius * 1.22 && b.hitCount === 0 && b.age < 0.45) {
        edgeCandidate = { barrier: b, hitPt: hitInfo.point };
      }
    }

    if (edgeCandidate) {
      const b = edgeCandidate.barrier;
      const shiftedPos = edgeCandidate.hitPt.clone();
      if (shiftedPos.y < 2.5) shiftedPos.y = 2.5;
      if (this.isClearOfActivePanels(shiftedPos, b.radius * 1.45, team, b)) {
        b.targetPos.copy(shiftedPos);
        b.maxAge = Math.max(b.maxAge, b.age + 0.65);
        this.boltCheckCooldown.set(boltId, this.elapsedTime + 0.14);
        return true;
      }
    }

    // 2. Adaptive Far-to-Close Depth Placement (3.6m .. 21.5m) — deploys further out like reference.mp4 f110-145 & reference2.mp4 f154-224
    //    while STILL guaranteeing tight close-range blocking all the way down to 3.6m!
    const maxPhysDist = Math.max(3.6, Math.min(21.5, along - 1.4));
    let desiredShellDist: number;
    if (along >= 30) {
      desiredShellDist = Math.min(maxPhysDist, 14.5 + Math.random() * 6.0);
    } else if (along >= 15) {
      desiredShellDist = THREE.MathUtils.clamp(along * 0.64, 9.5, maxPhysDist);
    } else {
      desiredShellDist = THREE.MathUtils.clamp(along * 0.64, 3.6, maxPhysDist);
    }

    const shellSq = desiredShellDist * desiredShellDist;
    const perpSq = Math.min(missDist * missDist, shellSq * 0.72);
    const rayBack = Math.sqrt(Math.max(1.2, shellSq - perpSq));
    const baseT = Math.max(1.2, along - rayBack);

    // Big bold video-faithful Hex Barrier size (`6.0m – 7.8m`, scaling cleanly with standoff depth!)
    const depthBonus = THREE.MathUtils.clamp((desiredShellDist - 5.5) * 0.09, 0, 1.35);
    const panelSize = 5.95 + depthBonus + (Math.random() - 0.5) * 0.6;
    const minSpacing = panelSize * 0.86;

    const candidateOffsets = [0, 3.0, -3.0, 5.8, -5.4, 8.6, -7.8];
    let chosenPos: THREE.Vector3 | null = null;
    for (const off of candidateOffsets) {
      const t = baseT + off;
      if (t < 1.1 || t > along - 1.1) continue;
      const cand = boltPos.clone().addScaledVector(dir, t);
      if (cand.y < 2.6) cand.y = 2.6;
      const dDef = cand.distanceTo(defenderPos);
      if (dDef < 3.4 || dDef > 23.0) continue;
      if (this.isClearOfActivePanels(cand, minSpacing, team)) {
        chosenPos = cand;
        break;
      }
    }

    // Urgent close-range guarantee: NEVER let a threatening bolt leak through unblocked!
    if (!chosenPos) {
      const urgentT = Math.max(1.0, along - Math.min(5.6, along * 0.56));
      chosenPos = this.linePanelPosition(
        boltPos,
        dir,
        urgentT,
        1.0,
        Math.max(1.0, along - 1.1),
        2.5,
        team,
        panelSize * 0.98,
      );
    }

    const panelNormal = dir.clone().negate();
    this.createPanel(chosenPos, panelNormal, {
      team,
      scale: panelSize,
      duration: 1.12 + Math.random() * 0.32,
      color,
      shatter: false,
      pattern: this.pickNextPattern(),
    });
    this.boltCheckCooldown.set(boltId, this.elapsedTime + 0.16);
    return true;
  }

  /** Build a compact, catalog-driven arc centered on the defender, not on a distant projectile lane. */
  private createPlayerGuardArc(
    defenderPos: THREE.Vector3,
    nearDirection: THREE.Vector3,
    color: number,
    scale = this.playerDefense.panelScale,
    duration = this.playerDefense.duration,
  ): void {
    const config = this.playerDefense;
    const near = nearDirection.clone();
    if (near.lengthSq() < 1e-6) near.set(0, 0, 1);
    near.normalize();
    const { right, up } = this.getPanelPlaneAxes(near);

    config.arcOffsets.forEach(([horizontal, vertical], index) => {
      const tangent = right.clone().multiplyScalar(horizontal * config.arcSpread)
        .addScaledVector(up, vertical * config.arcSpread);
      const radial = near.clone().add(tangent).normalize();
      const offset = radial.clone().multiplyScalar(config.guardRadius);
      // Keep the panel center above the arena floor without pushing it
      // outside the catalog radius when the defender is standing on the ground.
      const floorY = Math.min(1.8, defenderPos.y + config.guardRadius);
      if (defenderPos.y + offset.y < floorY) {
        const verticalOffset = floorY - defenderPos.y;
        const horizontal = new THREE.Vector3(offset.x, 0, offset.z);
        const maxHorizontal = Math.sqrt(Math.max(0, config.guardRadius ** 2 - verticalOffset ** 2));
        if (horizontal.lengthSq() > 1e-8 && maxHorizontal > 0) horizontal.setLength(maxHorizontal);
        else horizontal.set(0, 0, 0);
        offset.set(horizontal.x, verticalOffset, horizontal.z);
      }
      const pos = defenderPos.clone().add(offset);
      const normal = offset.clone().normalize();
      const existing = this.barriers.find(barrier =>
        barrier.team === 'player' &&
        !barrier.shatter && !barrier.quenched && !barrier.suspended &&
        barrier.defenseId === config.id && barrier.guardArcIndex === index &&
        barrier.guardCenter && barrier.guardDirection
      );
      const directionChanged = !!existing?.guardDirection && existing.guardDirection.dot(normal) < 0.35;

      if (existing?.guardCenter && existing.guardDirection) {
        existing.targetPos.copy(pos);
        existing.normal.copy(normal);
        existing.radius = scale * 0.48;
        existing.mesh.scale.setScalar(scale * 1.18);
        existing.guardCenter.copy(defenderPos);
        existing.guardDirection.copy(normal);
        existing.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
        if (directionChanged) {
          // A large threat-direction change must be usable on this frame;
          // do not leave the old arc behind the defender while it glides.
          existing.pos.copy(pos);
          existing.mesh.position.copy(pos);
        }
        existing.maxAge = Math.max(existing.maxAge, existing.age + duration);
        return;
      }

      this.createPanel(pos, normal, {
        team: 'player',
        scale,
        duration,
        color,
        shatter: false,
        pattern: this.pickNextPattern(),
        defenseId: config.id,
        guardCenter: defenderPos.clone(),
        guardDirection: normal.clone(),
        guardArcIndex: index,
      });
    });
  }

  private planPredictedPlayerThreat(
    defenderPos: THREE.Vector3,
    boltId: number,
    boltPos: THREE.Vector3,
    boltVel: THREE.Vector3,
    color: number,
    forecast: BarrierThreatForecast,
  ): boolean {
    const nextAllowed = this.boltCheckCooldown.get(boltId) ?? 0;
    if (this.elapsedTime < nextAllowed) return false;
    this.updatePlayerGuardAnchor(defenderPos);
    const speed = boltVel.length();
    const toDefender = defenderPos.clone().sub(boltPos);
    if (speed < 1 || toDefender.length() > 92) return false;

    const prediction = this.predictThreatApproach(defenderPos, boltPos, boltVel, forecast);
    if (!prediction) {
      this.boltCheckCooldown.set(boltId, this.elapsedTime + 0.14);
      return false;
    }
    const threatRadius = (forecast.defenderRadius ?? 1.25) + (forecast.boltRadius ?? 0.72) + 0.82;
    if (prediction.distance > threatRadius) {
      this.boltCheckCooldown.set(boltId, this.elapsedTime + 0.10);
      return false;
    }

    // Aim the arc toward the incoming lane, not toward a closest-approach
    // point that may be almost perpendicular for a glancing shot.
    const nearDirection = prediction.tangent.clone().negate();
    const maxCheckDist = boltPos.distanceTo(defenderPos) + this.playerDefense.guardRadius + this.playerDefense.panelScale;

    // Only a close, catalog-owned panel can satisfy this lane. Old far-away
    // panels must not suppress the new surrounding formation.
    for (const barrier of this.barriers) {
      if (barrier.shatter || barrier.quenched || barrier.suspended || barrier.team !== 'player' ||
        barrier.defenseId !== this.playerDefense.id || !barrier.guardCenter || !barrier.guardDirection ||
        barrier.guardDirection.dot(nearDirection) < 0.25 ||
        !this.isCatalogPanelUpstream(barrier, prediction.tangent, 'player')) continue;
      const info = this.rayHitPanelInfo(boltPos, prediction.tangent, maxCheckDist, barrier);
      if (!info) continue;
      const safeCoreRadius = barrier.radius * 0.80 + (forecast.boltRadius ?? 0.72) * 0.25 - 0.18;
      if (info.radialDist <= Math.max(barrier.radius * 0.58, safeCoreRadius)) {
        barrier.maxAge = Math.max(barrier.maxAge, barrier.age + 0.62);
        this.boltCheckCooldown.set(boltId, this.elapsedTime + 0.16);
        return false;
      }
    }

    this.createPlayerGuardArc(defenderPos, nearDirection, color);
    this.boltCheckCooldown.set(boltId, this.elapsedTime + 0.16);
    return true;
  }

  /**
   * Deploy a visually staggered three-panel stack only for a predicted heavy / piercing hit.
   * Each face stays inside the bolt's intercept radius while the projectile pays the layers in steps.
   */
  public planSacrificialDefenseForThreat(
    defenderPos: THREE.Vector3,
    boltId: number,
    boltPos: THREE.Vector3,
    boltVel: THREE.Vector3,
    forecast: BarrierThreatForecast = {},
    color = 0xffd58a,
  ): boolean {
    if (this.suppressedTeams.has('player') || (this.boltCheckCooldown.get(boltId) ?? 0) > this.elapsedTime) return false;
    const existing = this.barriers.some((barrier) =>
      barrier.sacrificialBoltId === boltId && !barrier.shatter && !barrier.quenched
    );
    if (existing) return false;

    const prediction = this.predictThreatApproach(defenderPos, boltPos, boltVel, forecast);
    const threatRadius = (forecast.defenderRadius ?? 1.25) + (forecast.boltRadius ?? 1.2) + 1.15;
    if (!prediction || prediction.distance > threatRadius) {
      this.boltCheckCooldown.set(boltId, this.elapsedTime + 0.12);
      return false;
    }

    const speed = Math.max(1, forecast.boltSpeed ?? boltVel.length());
    const groupId = this.nextSacrificialGroupId++;
    const offsets = this.playerDefense.sacrificialBoltOffsets;
    const normal = this.getGuardNormal(prediction.tangent, forecast.defenderVelocity);
    const phase = (boltId * 2.399963229728653) % (Math.PI * 2);
    const spreadRadius = Math.min(2.1, 7.2 * 0.48 * 0.62);
    for (let layer = 0; layer < offsets.length; layer++) {
      const layerTime = Math.max(0, prediction.time - offsets[layer] / speed);
      const pos = this.sampleThreatPath(prediction.path, layerTime)
        .add(this.getSacrificialLayerOffset(normal, layer, spreadRadius, phase));
      if (pos.y < 1.8) pos.y = 1.8;
      this.createPanel(pos, normal, {
        team: 'player',
        scale: 7.2,
        duration: 1.35,
        color,
        shatter: false,
        pattern: this.pickNextPattern(),
        sacrificialGroupId: groupId,
        sacrificialBoltId: boltId,
        sacrificialLayer: layer,
      });
    }
    this.boltCheckCooldown.set(boltId, this.elapsedTime + 0.22);
    return true;
  }

  /** Triple-stack planner for sustained Massive Beams; each face collapses under pressure in turn. */
  public planSacrificialDefenseForBeam(
    defenderPos: THREE.Vector3,
    beamId: number,
    beamOrigin: THREE.Vector3,
    beamDir: THREE.Vector3,
    beamMaxLength: number,
    beamRadius: number,
    massive: boolean,
    forecast: BarrierBeamForecast = {},
    color = 0xffd58a,
  ): ShieldInterceptHit | null {
    if (!massive || this.suppressedTeams.has('player')) return null;
    const dir = beamDir.clone().normalize();
    const velocity = forecast.defenderVelocity?.clone() ?? new THREE.Vector3();
    const velocityLength = velocity.length();
    if (velocityLength > 112) velocity.multiplyScalar(112 / velocityLength);
    const horizon = velocity.length() > 1 ? 0.62 : 0;
    const samples = Math.max(1, Math.ceil(horizon / 0.07));
    let best: { along: number; miss: number } | null = null;
    for (let i = 0; i <= samples; i++) {
      const t = horizon * i / samples;
      const futurePlayer = defenderPos.clone().addScaledVector(velocity, t);
      const along = futurePlayer.clone().sub(beamOrigin).dot(dir);
      if (along < 2.5 || along > beamMaxLength) continue;
      const beamPoint = beamOrigin.clone().addScaledVector(dir, along);
      if (forecast.isPathBlocked?.(beamOrigin, beamPoint)) continue;
      const miss = beamPoint.distanceTo(futurePlayer);
      if (!best || miss < best.miss) best = { along, miss };
    }
    if (!best || best.miss > beamRadius * 1.15 + (forecast.defenderRadius ?? 1.25) + 0.72) return null;

    const stackExists = this.barriers.some((barrier) =>
      barrier.sacrificialBeamId === beamId && !barrier.shatter && !barrier.quenched
    );
    if (stackExists) return this.interceptBeam(beamOrigin, dir, best.along + 1.5, 'player');

    const requiredScale = Math.max(10.6, beamRadius * 3.15);
    const normal = this.getGuardNormal(dir, velocity);
    const phase = (beamId * 2.399963229728653) % (Math.PI * 2);
    const spreadRadius = Math.min(3.8, requiredScale * 0.48 * 0.77);
    for (let layer = 0; layer < 3; layer++) {
      const requestedOffset = this.playerDefense.sacrificialBeamOffsets[layer] ?? 1.5;
      const offset = Math.min(requestedOffset, Math.max(0.8, best.along - 1.5));
      const pos = beamOrigin.clone().addScaledVector(dir, best.along - offset)
        .add(this.getSacrificialLayerOffset(normal, layer, spreadRadius, phase));
      if (pos.y < 1.8) pos.y = 1.8;
      this.createPanel(pos, normal, {
        team: 'player',
        scale: requiredScale,
        duration: 1.35,
        color,
        shatter: false,
        pattern: this.pickNextPattern(),
        sacrificialGroupId: this.nextSacrificialGroupId,
        sacrificialBeamId: beamId,
        sacrificialLayer: layer,
      });
    }
    this.nextSacrificialGroupId++;
    return this.interceptBeam(beamOrigin, dir, best.along + 1.5, 'player');
  }

  public shatterSacrificialBeamLayer(barrierIndex: number, beamId: number): boolean {
    const barrier = this.barriers[barrierIndex];
    if (!barrier || barrier.sacrificialBeamId !== beamId || barrier.shatter || barrier.quenched) return false;
    this.shatterBarrierAt(barrierIndex);
    return true;
  }

  /** Returns and shatters every sacrificial layer crossed by this swept projectile segment. */
  public interceptSacrificialLayers(
    prevPos: THREE.Vector3,
    nextPos: THREE.Vector3,
    boltRadius: number,
    defenderTeam: Team,
    boltId: number,
    maxContactDistance = Infinity,
  ): ShieldInterceptHit[] {
    const segment = nextPos.clone().sub(prevPos);
    const segmentLength = segment.length();
    if (segmentLength < 1e-5 || maxContactDistance <= 0) return [];
    const dir = segment.divideScalar(segmentLength);
    const allowedLength = Math.min(segmentLength, maxContactDistance);
    const hits: ShieldInterceptHit[] = [];
    for (let i = 0; i < this.barriers.length; i++) {
      const barrier = this.barriers[i];
      if (barrier.shatter || barrier.quenched || barrier.suspended || barrier.team !== defenderTeam || barrier.sacrificialBoltId !== boltId) continue;
      const denom = dir.dot(barrier.normal);
      if (Math.abs(denom) < 0.08) continue;
      const distance = barrier.pos.clone().sub(prevPos).dot(barrier.normal) / denom;
      if (distance < -boltRadius || distance > allowedLength + boltRadius || Math.max(0, distance) > maxContactDistance) continue;
      const point = prevPos.clone().addScaledVector(dir, THREE.MathUtils.clamp(distance, 0, allowedLength));
      if (point.distanceTo(barrier.pos) > barrier.radius * 0.80 + boltRadius * 0.25) continue;
      const impact = this.markBarrierImpact(barrier, `bolt:${boltId}`);
      hits.push({
        point,
        normal: barrier.normal.clone(),
        panelPos: barrier.pos.clone(),
        distance: Math.max(0, distance),
        barrierIndex: i,
        resonanceCount: impact.resonanceCount,
        overcharged: impact.overcharged,
      });
    }
    hits.sort((a, b) => a.distance - b.distance);
    for (const hit of hits) this.shatterBarrierAt(hit.barrierIndex);
    return hits;
  }

  /**
   * BEAM-ADAPTIVE HEX SHIELD PLANNER (Points #1, #3, #4!):
   * Scales Hex Shield size proportionally to the incoming laser beam's thickness:
   * - Funnel / Thin Blue Beam (`radius ~1.35`): `~6.4m` hex shield
   * - Medium Boss Beam (`radius ~2.35`): `~8.4m` commanding hex barrier
   * - Colossal Massive Cataclysm Beam (`radius >= 3.0` / `massive`): `~10.8m` giant fortress hex shield!
   */
  public planDefenseForBeam(
    defenderPos: THREE.Vector3,
    beamOrigin: THREE.Vector3,
    beamDir: THREE.Vector3,
    beamMaxLength: number,
    beamRadius: number,
    massive: boolean,
    team: Team,
    color = 0x76e8ff,
    forecast: BarrierBeamForecast = {}
  ): ShieldInterceptHit | null {
    const dir = beamDir.clone().normalize();
    if (team === 'player') {
      if (this.suppressedTeams.has(team)) return null;
      return this.planPredictedPlayerBeam(
        defenderPos, beamOrigin, dir, beamMaxLength, beamRadius, massive, this.playerDefense.color, forecast
      );
    }
    const toDef = defenderPos.clone().sub(beamOrigin);
    const along = toDef.dot(dir);
    if (along <= 2.5 || along > beamMaxLength + 6) return null;

    const closestPt = beamOrigin.clone().addScaledVector(dir, along);
    const missDist = closestPt.distanceTo(defenderPos);
    if (missDist > 13.4 + beamRadius) return null;

    // Required shield scale tailored cleanly to the beam's size!
    const requiredScale = massive
      ? Math.max(10.6, beamRadius * 3.15)
      : THREE.MathUtils.clamp(beamRadius * 3.45 + 1.6, 6.2, 9.2);
    const minNeededRadius = requiredScale * 0.42;

    // 1. Check if an active panel ALREADY blocks this beam cleanly near its center AND is large enough for this beam!
    const existing = this.interceptBeam(beamOrigin, dir, along + 1.0, team);
    if (existing) {
      const b = this.barriers[existing.barrierIndex];
      if (b && b.radius >= minNeededRadius * 0.85 && existing.point.distanceTo(b.pos) <= b.radius * 0.90) {
        b.maxAge = Math.max(b.maxAge, b.age + 0.36);
        return existing;
      }
    }

    // 2. Spawn a properly-sized, DEAD-CENTER Hex Barrier further out along the beam (while still blocking close-range down to 4.8m!)
    const adaptiveDist = THREE.MathUtils.clamp(along * 0.48, 4.8, Math.min(18.5, along - 2.2));
    const spawnT = Math.max(2.0, along - adaptiveDist);
    const panelPos = this.linePanelPosition(
      beamOrigin,
      dir,
      spawnT,
      2.0,
      Math.max(2.0, along - 1.1),
      requiredScale * 0.36,
      team,
      requiredScale * 0.98,
    );
    const panelNormal = dir.clone().negate();

    this.createPanel(panelPos, panelNormal, {
      team,
      scale: requiredScale,
      duration: massive ? 0.95 : 0.88,
      color,
      shatter: false,
      pattern: this.pickNextPattern(),
    });

    return this.interceptBeam(beamOrigin, dir, along + 1.5, team);
  }

  private planPredictedPlayerBeam(
    defenderPos: THREE.Vector3,
    beamOrigin: THREE.Vector3,
    dir: THREE.Vector3,
    beamMaxLength: number,
    beamRadius: number,
    massive: boolean,
    color: number,
    forecast: BarrierBeamForecast,
  ): ShieldInterceptHit | null {
    const velocity = forecast.defenderVelocity?.clone() ?? new THREE.Vector3();
    const speed = velocity.length();
    if (speed > 112) velocity.multiplyScalar(112 / speed);
    const horizon = speed > 1 ? 0.62 : 0;
    const samples = Math.max(1, Math.ceil(horizon / 0.07));
    let best: { player: THREE.Vector3; point: THREE.Vector3; along: number; miss: number } | null = null;

    for (let i = 0; i <= samples; i++) {
      const t = samples > 0 ? (horizon * i) / samples : 0;
      const predictedPlayer = defenderPos.clone().addScaledVector(velocity, t);
      const along = predictedPlayer.clone().sub(beamOrigin).dot(dir);
      if (along < 2.5 || along > beamMaxLength) continue;
      const beamPoint = beamOrigin.clone().addScaledVector(dir, along);
      if (forecast.isPathBlocked?.(beamOrigin, beamPoint)) continue;
      const miss = beamPoint.distanceTo(predictedPlayer);
      if (!best || miss < best.miss) best = { player: predictedPlayer, point: beamPoint, along, miss };
    }

    if (!best) return null;
    const defenderRadius = forecast.defenderRadius ?? 1.25;
    const threatRadius = beamRadius * 1.15 + defenderRadius + 0.72;
    if (best.miss > threatRadius) return null;

    this.updatePlayerGuardAnchor(defenderPos);
    const requiredScale = massive
      ? Math.max(10.6, beamRadius * 3.15)
      : THREE.MathUtils.clamp(beamRadius * 3.45 + 1.6, 6.2, 9.2);
    const minNeededRadius = requiredScale * 0.42;
    const existing = this.interceptBeam(beamOrigin, dir, best.along + 1.0, 'player');
    if (existing) {
      const barrier = this.barriers[existing.barrierIndex];
      if (barrier && barrier.defenseId === this.playerDefense.id && barrier.guardCenter &&
        barrier.radius >= minNeededRadius * 0.85 && existing.point.distanceTo(barrier.pos) <= barrier.radius * 0.90) {
        barrier.maxAge = Math.max(barrier.maxAge, barrier.age + 0.36);
        return existing;
      }
    }

    const nearDirection = dir.clone().negate();
    this.createPlayerGuardArc(
      defenderPos,
      nearDirection,
      color,
      Math.max(this.playerDefense.panelScale, requiredScale),
      massive ? 1.0 : 0.9,
    );
    return this.interceptBeam(beamOrigin, dir, best.along + 1.5, 'player');
  }

  /**
   * RAYCAST BEAM AGAINST ALL ACTIVE HEX SHIELDS (Point #1!):
   */
  public interceptBeam(
    origin: THREE.Vector3,
    dir: THREE.Vector3,
    maxDist: number,
    defenderTeam: Team
  ): ShieldInterceptHit | null {
    let bestHit: ShieldInterceptHit | null = null;
    let bestT = Infinity;

    for (let i = 0; i < this.barriers.length; i++) {
      const b = this.barriers[i];
      if (b.shatter || b.quenched || b.suspended || b.team !== defenderTeam) continue;
      if (b.maxAge - b.age < 0.03 || !this.isCatalogPanelUpstream(b, dir, defenderTeam)) continue;

      const denom = dir.dot(b.normal);
      if (Math.abs(denom) < 0.08) continue;

      const t = b.pos.clone().sub(origin).dot(b.normal) / denom;
      if (t < 0.5 || t > maxDist) continue;

      const hitPt = origin.clone().addScaledVector(dir, t);
      const radialDist = hitPt.distanceTo(b.pos);

      if (radialDist <= b.radius * 0.96 && t < bestT) {
        bestT = t;
        bestHit = {
          point: hitPt,
          normal: b.normal.clone(),
          panelPos: b.pos.clone(),
          distance: t,
          barrierIndex: i,
        };
      }
    }

    return bestHit;
  }

  public pulseBarrierHit(
    barrierIndex: number,
    hitPoint: THREE.Vector3,
    hitNormal: THREE.Vector3,
    kind: ShieldHitKind,
    attackId?: string | number,
  ): boolean {
    let overcharged = false;
    const barrier = this.barriers[barrierIndex];
    if (barrier && !barrier.shatter && !barrier.quenched) {
      overcharged = this.markBarrierImpact(barrier, attackId).overcharged;
    }
    this.spawnShieldHitVfx(hitPoint, hitNormal, kind);
    return overcharged;
  }

  /** Add a fraction of integrity loss to a panel that intercepted the shot. */
  public stressBarrierAt(barrierIndex: number, strain: number): boolean {
    const b = this.barriers[barrierIndex];
    if (!b || b.shatter || b.quenched || strain <= 0) return false;
    b.strain = Math.min(1, b.strain + strain);
    b.mat.uniforms.uStrain.value = b.strain;
    if (b.strain < 1) return false;
    this.shatterBarrierAt(barrierIndex);
    return true;
  }

  /** A silenced caster's reactive panels go inert immediately, then fade
   * through the same expiry path as a spent panel. Other teams are untouched. */
  public quenchTeam(team: Team): void {
    for (const b of this.barriers) {
      if (b.team !== team || b.shatter || b.quenched) continue;
      b.quenched = true;
      b.maxAge = Math.min(b.maxAge, b.age + .22);
    }
  }

  /** Temporarily yield active panels to Domain Amplification / Chainsaw Guard without destroying them. */
  public setTeamSuppressed(team: Team, suppressed: boolean): void {
    if (suppressed) this.suppressedTeams.add(team);
    else this.suppressedTeams.delete(team);
    for (const barrier of this.barriers) {
      if (barrier.team === team && !barrier.shatter && !barrier.quenched) {
        barrier.suspended = suppressed;
        barrier.mesh.visible = !suppressed;
      }
    }
  }

  public shatterBarrierAt(barrierIndex: number): void {
    const b = this.barriers[barrierIndex];
    if (!b || b.shatter || b.quenched) return;
    b.shatter = true;
    b.age = 0;
    b.maxAge = 0.42;
    b.hitFlash = 1.0;
    b.driftVel.copy(b.normal).multiplyScalar(-11.0);
    b.mat.uniforms.uShatter.value = 1.0;
    this.spawnShieldHitVfx(b.pos, b.normal, 'heavy');
  }

  /**
   * VISUAL-FAITHFUL TIGHT HEX INTERCEPTION (Point #2!):
   * Only intercepts bolts that genuinely contact the visible glowing hex core (`b.radius * 0.80 + boltRadius * 0.25`) —
   * NEVER absorbing projectiles in empty space past the visual corners!
   */
  public interceptBolt(
    prevPos: THREE.Vector3,
    nextPos: THREE.Vector3,
    boltRadius: number,
    defenderTeam: Team,
    hitKind: ShieldHitKind = 'bolt',
    maxContactDistance = Infinity,
    attackId?: string | number,
  ): ShieldInterceptHit | null {
    const seg = nextPos.clone().sub(prevPos);
    const segLen = seg.length();
    if (segLen < 1e-5) return null;
    const dir = seg.clone().divideScalar(segLen);

    let bestHit: ShieldInterceptHit | null = null;
    let bestT = Infinity;
    let hitBarrier: HexBarrier | null = null;

    for (let i = 0; i < this.barriers.length; i++) {
      const b = this.barriers[i];
      if (b.shatter || b.quenched || b.suspended || b.team !== defenderTeam) continue;
      if (b.maxAge - b.age < 0.04 || !this.isCatalogPanelUpstream(b, dir, defenderTeam)) continue;

      const denom = dir.dot(b.normal);
      if (Math.abs(denom) < 0.08) continue;

      const t = b.pos.clone().sub(prevPos).dot(b.normal) / denom;
      if (t < -boltRadius * 1.1 || t > segLen + boltRadius * 1.1 || Math.max(0, t) > maxContactDistance) continue;

      const hitPt = prevPos.clone().addScaledVector(dir, THREE.MathUtils.clamp(t, 0, segLen));
      const radialDist = hitPt.distanceTo(b.pos);

      // Tight visual-faithful hex boundary so bolts NEVER vanish in empty air off the extreme corner!
      if (radialDist <= b.radius * 0.80 + boltRadius * 0.25 && t < bestT) {
        bestT = t;
        hitBarrier = b;
        bestHit = {
          point: hitPt,
          normal: b.normal.clone(),
          panelPos: b.pos.clone(),
          distance: Math.max(0, t),
          barrierIndex: i,
        };
      }
    }

    if (hitBarrier && bestHit) {
      const impact = this.markBarrierImpact(hitBarrier, attackId);
      bestHit.resonanceCount = impact.resonanceCount;
      bestHit.overcharged = impact.overcharged;
      this.spawnShieldHitVfx(bestHit.point, bestHit.normal, hitKind);
      return bestHit;
    }

    return null;
  }

  public spawnCluster(
    position: THREE.Vector3,
    normal: THREE.Vector3,
    opts: SpawnBarrierOptions = {}
  ): THREE.Vector3 {
    const team: Team = opts.team ?? 'player';
    const scale = opts.scale ?? 6.2;
    const duration = opts.duration ?? 0.95;
    const shatter = !!opts.shatter;
    const minSpacing = opts.minSpacing ?? scale * 0.88;
    const n = normal.clone().normalize();
    let finalPos = position.clone();

    if (!shatter && !this.isClearOfActivePanels(finalPos, minSpacing, team)) {
      const anchor = opts.anchorCenter;
      const shellR = opts.shellRadius ?? (anchor ? position.distanceTo(anchor) : 8.5);
      const upRef = Math.abs(n.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      const t1 = new THREE.Vector3().crossVectors(n, upRef).normalize();
      const t2 = new THREE.Vector3().crossVectors(n, t1).normalize();

      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const cand = anchor
          ? anchor
              .clone()
              .add(
                n
                  .clone()
                  .addScaledVector(t1, Math.cos(a) * 0.58)
                  .addScaledVector(t2, Math.sin(a) * 0.58)
                  .normalize()
                  .multiplyScalar(shellR)
              )
          : position.clone().addScaledVector(t1, Math.cos(a) * minSpacing).addScaledVector(t2, Math.sin(a) * minSpacing);
        if (cand.y < 2.2) cand.y = 2.2;
        if (this.isClearOfActivePanels(cand, minSpacing, team)) {
          finalPos = cand;
          break;
        }
      }
    }

    this.createPanel(finalPos, n, {
      team,
      scale,
      duration,
      color: opts.color ?? 0x76e8ff,
      shatter,
      pattern: opts.pattern ?? this.pickNextPattern(),
    });

    if (shatter) {
      this.spawnShieldHitVfx(finalPos, n, 'heavy');
    }

    return finalPos;
  }

  /**
   * SMOOTH PROGRESSIVE VIDEO-FAITHFUL SHIELD IMPACT VFX (Points #1 & #2!):
   */
  public spawnShieldHitVfx(
    pos: THREE.Vector3,
    normal: THREE.Vector3,
    kind: ShieldHitKind = 'bolt'
  ): void {
    const n = normal.clone().normalize();
    const hitPos = pos.clone().addScaledVector(n, 0.14);

    const modeNum = kind === 'bolt' ? 0.0 : kind === 'beam' ? 1.0 : 2.0;
    const flashMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uProgress: { value: 0 },
        uSeed: { value: Math.random() * 50 },
        uMode: { value: modeNum },
      },
      vertexShader: HEX_VERT,
      fragmentShader: SHIELD_HIT_FRAG,
    });

    const group = new THREE.Group();
    group.position.copy(hitPos);
    group.lookAt(hitPos.clone().add(n));
    group.renderOrder = 14;

    const flashMesh = new THREE.Mesh(this.quadGeo, flashMat);
    flashMesh.rotation.z = Math.random() * Math.PI * 2;
    group.add(flashMesh);
    this.scene.add(group);

    const baseScale = kind === 'bolt' ? 1.45 : kind === 'beam' ? 2.6 : 2.2;
    const maxScale = kind === 'bolt' ? 4.2 : kind === 'beam' ? 7.6 : 6.2;
    const maxAge = kind === 'bolt' ? 0.27 : kind === 'beam' ? 0.23 : 0.30;
    flashMesh.scale.setScalar(baseScale);

    this.hitEffects.push({
      group,
      kind,
      flashMesh,
      flashMat,
      age: 0,
      maxAge,
      baseScale,
      maxScale,
    });

    const upRef = Math.abs(n.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const t1 = new THREE.Vector3().crossVectors(n, upRef).normalize();
    const t2 = new THREE.Vector3().crossVectors(n, t1).normalize();

    const wispCount = kind === 'bolt' ? 3 : kind === 'beam' ? 2 : 4;
    const wispColor = kind === 'beam' ? 0xbceeff : kind === 'heavy' ? 0xffe4b2 : 0xcad0d8;
    for (let w = 0; w < wispCount; w++) {
      const a = Math.random() * Math.PI * 2;
      const spreadSpeed = (kind === 'bolt' ? 3.2 : 5.6) + Math.random() * 3.8;
      const vel = n
        .clone()
        .multiplyScalar(1.8 + Math.random() * 2.4)
        .addScaledVector(t1, Math.cos(a) * spreadSpeed)
        .addScaledVector(t2, Math.sin(a) * spreadSpeed);
      this.spawnSmokeWisp(
        hitPos.clone().addScaledVector(t1, (Math.random() - 0.5) * 0.4).addScaledVector(t2, (Math.random() - 0.5) * 0.4),
        vel,
        kind === 'heavy' ? 1.35 : 0.85,
        kind === 'heavy' ? 4.6 : 2.95,
        kind === 'bolt' ? 0.48 + Math.random() * 0.22 : 0.54 + Math.random() * 0.22,
        kind === 'bolt' ? 0.44 : 0.52,
        wispColor
      );
    }

    const speckCount = kind === 'bolt' ? 13 : kind === 'beam' ? 16 : 22;
    let spawned = 0;
    for (let i = 0; i < this.specks.length && spawned < speckCount; i++) {
      const s = this.specks[i];
      if (s.active) continue;

      const a = Math.random() * Math.PI * 2;
      const radialSpeed = (kind === 'bolt' ? 6.0 : 10.0) + Math.random() * (kind === 'bolt' ? 10.5 : 15.0);
      const outSpeed = (kind === 'bolt' ? 2.4 : 5.2) + Math.random() * 5.0;

      s.active = true;
      s.pos
        .copy(hitPos)
        .addScaledVector(t1, (Math.random() - 0.5) * 0.35)
        .addScaledVector(t2, (Math.random() - 0.5) * 0.35);
      s.vel
        .copy(n)
        .multiplyScalar(outSpeed)
        .addScaledVector(t1, Math.cos(a) * radialSpeed)
        .addScaledVector(t2, Math.sin(a) * radialSpeed);
      s.age = 0;
      s.maxAge = 0.28 + Math.random() * 0.28;
      s.bright = kind === 'beam' ? spawned % 2 === 0 : spawned % 3 === 0;
      s.size = s.bright ? 0.58 + Math.random() * 0.48 : 0.62 + Math.random() * 0.62;
      spawned++;
    }
  }

  /** A short, side-swept prism trail makes a high-speed glancing guard readable. */
  public spawnGlancingDeflection(
    position: THREE.Vector3,
    incomingDir: THREE.Vector3,
    lateralDir: THREE.Vector3,
    length = 7.5,
  ): void {
    const incoming = incomingDir.clone().normalize();
    const lateral = lateralDir.clone().addScaledVector(incoming, -lateralDir.dot(incoming));
    if (lateral.lengthSq() < 1e-5) {
      lateral.crossVectors(incoming, Math.abs(incoming.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0));
    }
    lateral.normalize();
    const outgoing = incoming.multiplyScalar(0.34).addScaledVector(lateral, 0.94).normalize();
    const geometry = new THREE.CylinderGeometry(0.035, 0.24, 1, 7, 1, true);
    const material = new THREE.MeshBasicMaterial({
      color: 0xb9f5ff,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.copy(position).addScaledVector(outgoing, length * 0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), outgoing);
    mesh.scale.set(1, length, 1);
    mesh.renderOrder = 15;
    this.scene.add(mesh);
    this.glanceEffects.push({ mesh, mat: material, age: 0, maxAge: 0.22 });
    while (this.glanceEffects.length > 16) {
      const oldest = this.glanceEffects.shift()!;
      this.scene.remove(oldest.mesh);
      oldest.mesh.geometry.dispose();
      oldest.mat.dispose();
    }
  }

  private spawnSmokeWisp(
    pos: THREE.Vector3,
    vel: THREE.Vector3,
    startScale: number,
    maxScale: number,
    maxAge: number,
    baseAlpha: number,
    color: number
  ): void {
    for (let i = 0; i < this.smokePuffs.length; i++) {
      const p = this.smokePuffs[i];
      if (!p.active) {
        p.active = true;
        p.pos.copy(pos);
        p.vel.copy(vel);
        p.startScale = startScale;
        p.maxScale = maxScale;
        p.rot = Math.random() * Math.PI * 2;
        p.rotSpeed = (Math.random() - 0.5) * 1.4;
        p.age = 0;
        p.maxAge = maxAge;
        p.baseAlpha = baseAlpha;
        p.color = color;
        return;
      }
    }
  }

  private createPanel(
    pos: THREE.Vector3,
    normal: THREE.Vector3,
    opts: {
      team: Team;
      scale: number;
      duration: number;
      color: number;
      shatter: boolean;
      pattern: number;
      sacrificialGroupId?: number;
      sacrificialBoltId?: number;
      sacrificialBeamId?: number;
      sacrificialLayer?: number;
      defenseId?: DefenseId;
      guardCenter?: THREE.Vector3;
      guardDirection?: THREE.Vector3;
      guardArcIndex?: number;
    }
  ): void {
    // Keep normal defense uncluttered; a single 3-panel stack is an intentional boss-attack counter.
    if (!opts.shatter && opts.sacrificialGroupId === undefined) {
      let teamCount = 0;
      let oldestIdx = -1;
      for (let i = 0; i < this.barriers.length; i++) {
        const b = this.barriers[i];
        if (!b.shatter && !b.quenched && b.team === opts.team && b.sacrificialGroupId === null) {
          teamCount++;
          if (oldestIdx === -1) oldestIdx = i;
        }
      }
      const maxPanels = opts.team === 'player' ? this.playerDefense.maxPanelsPerTeam : this.maxPanelsPerTeam;
      if (teamCount >= maxPanels && oldestIdx !== -1) {
        const old = this.barriers[oldestIdx];
        // Accelerate fade of the oldest panel smoothly instead of popping out abruptly
        old.maxAge = Math.min(old.maxAge, old.age + 0.24);
      }
    }

    const seed = Math.random() * 50;
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.NormalBlending,
      uniforms: {
        uAge: { value: 0 },
        uMaxAge: { value: opts.duration },
        uHitFlash: { value: opts.shatter ? 1.0 : 0.26 },
        uStrain: { value: 0 },
        uShatter: { value: opts.shatter ? 1.0 : 0.0 },
        uSeed: { value: seed },
        uPattern: { value: opts.pattern },
        uColor: { value: new THREE.Color(opts.color) },
      },
      vertexShader: HEX_VERT,
      fragmentShader: HEX_FRAG,
    });

    const mesh = new THREE.Mesh(this.quadGeo, mat);
    mesh.position.copy(pos);
    mesh.scale.setScalar(opts.scale * 1.18);
    mesh.lookAt(pos.clone().add(normal));
    mesh.rotateZ(Math.floor(Math.random() * 6) * (Math.PI / 3));
    mesh.renderOrder = 12;
    this.scene.add(mesh);

    this.barriers.push({
      mesh,
      mat,
      pos: pos.clone(),
      targetPos: pos.clone(),
      normal: normal.clone().normalize(),
      radius: opts.scale * 0.48,
      team: opts.team,
      age: 0,
      maxAge: opts.duration,
      hitFlash: opts.shatter ? 1.0 : 0.26,
      hitCount: 0,
      strain: 0,
      shatter: opts.shatter,
      quenched: false,
      suspended: false,
      driftVel: opts.shatter ? normal.clone().multiplyScalar(-9.5) : new THREE.Vector3(),
      seed,
      pattern: opts.pattern,
      baseColor: opts.color,
      anchorTimer: 0,
      resonanceHits: [],
      resonanceSeenAttacks: new Set(),
      resonanceGlowTimer: 0,
      resonanceCooldownUntil: 0,
      sacrificialGroupId: opts.sacrificialGroupId ?? null,
      sacrificialBoltId: opts.sacrificialBoltId ?? null,
      sacrificialBeamId: opts.sacrificialBeamId ?? null,
      sacrificialLayer: opts.sacrificialLayer ?? -1,
      defenseId: opts.defenseId ?? null,
      guardCenter: opts.guardCenter?.clone() ?? null,
      guardDirection: opts.guardDirection?.clone() ?? null,
      guardArcIndex: opts.guardArcIndex ?? -1,
    });

    if (this.barriers.length > 16) {
      const oldest = this.barriers.shift()!;
      this.scene.remove(oldest.mesh);
      oldest.mat.dispose();
    }
  }

  private rayHitPanelInfo(
    origin: THREE.Vector3,
    dir: THREE.Vector3,
    maxDist: number,
    b: HexBarrier
  ): { point: THREE.Vector3; radialDist: number } | null {
    const denom = dir.dot(b.normal);
    if (Math.abs(denom) < 0.08) return null;
    const t = b.pos.clone().sub(origin).dot(b.normal) / denom;
    if (t < 0 || t > maxDist) return null;
    const hitPt = origin.clone().addScaledVector(dir, t);
    return { point: hitPt, radialDist: hitPt.distanceTo(b.pos) };
  }

  private isClearOfActivePanels(
    pos: THREE.Vector3,
    minSpacing: number,
    team: Team,
    ignore?: HexBarrier
  ): boolean {
    const minSq = minSpacing * minSpacing;
    for (const b of this.barriers) {
      if (b === ignore || b.shatter || b.quenched || b.suspended || b.team !== team) continue;
      if (b.pos.distanceToSquared(pos) < minSq) return false;
    }
    return true;
  }

  public update(dt: number): void {
    this.elapsedTime += dt;
    const glideSmooth = 1 - Math.exp(-16.0 * dt);

    for (let i = this.barriers.length - 1; i >= 0; i--) {
      const b = this.barriers[i];
      b.age += dt;
      b.hitFlash = Math.max(0, b.hitFlash - dt * 6.5);
      b.anchorTimer = Math.max(0, b.anchorTimer - dt);
      if (b.resonanceGlowTimer > 0) {
        b.resonanceGlowTimer = Math.max(0, b.resonanceGlowTimer - dt);
        if (b.resonanceGlowTimer <= 0) b.mat.uniforms.uColor.value.setHex(b.baseColor);
      }
      if (b.age >= b.maxAge) {
        this.scene.remove(b.mesh);
        b.mat.dispose();
        this.barriers.splice(i, 1);
        continue;
      }

      b.mat.uniforms.uAge.value = b.age;
      b.mat.uniforms.uMaxAge.value = b.maxAge;
      b.mat.uniforms.uHitFlash.value = b.hitFlash;

      if (b.shatter) {
        b.mesh.position.addScaledVector(b.driftVel, dt);
        b.pos.copy(b.mesh.position);
      } else {
        // Silky smooth adaptive re-centering glide!
        b.pos.lerp(b.targetPos, glideSmooth);
        b.mesh.position.copy(b.pos);
      }
    }

    if (this.boltCheckCooldown.size > 320) {
      this.boltCheckCooldown.clear();
    }

    for (let i = this.hitEffects.length - 1; i >= 0; i--) {
      const fx = this.hitEffects[i];
      fx.age += dt;
      if (fx.age >= fx.maxAge) {
        this.scene.remove(fx.group);
        fx.flashMat.dispose();
        this.hitEffects.splice(i, 1);
        continue;
      }
      const t = fx.age / fx.maxAge;
      const easeOut = 1 - Math.pow(1 - t, 2.8);
      fx.flashMesh.scale.setScalar(THREE.MathUtils.lerp(fx.baseScale, fx.maxScale, easeOut));
      fx.flashMat.uniforms.uProgress.value = t;
    }

    for (let i = this.glanceEffects.length - 1; i >= 0; i--) {
      const effect = this.glanceEffects[i];
      effect.age += dt;
      if (effect.age >= effect.maxAge) {
        this.scene.remove(effect.mesh);
        effect.mesh.geometry.dispose();
        effect.mat.dispose();
        this.glanceEffects.splice(i, 1);
        continue;
      }
      effect.mat.opacity = (1 - effect.age / effect.maxAge) * 0.88;
    }

    for (let i = 0; i < this.smokePuffs.length; i++) {
      const p = this.smokePuffs[i];
      const sp = this.smokeSprites[i];
      if (!p.active) {
        sp.visible = false;
        continue;
      }
      p.age += dt;
      if (p.age >= p.maxAge) {
        p.active = false;
        sp.visible = false;
        continue;
      }
      p.vel.multiplyScalar(Math.exp(-3.2 * dt));
      p.pos.addScaledVector(p.vel, dt);
      p.rot += p.rotSpeed * dt;

      const t = p.age / p.maxAge;
      const easeOut = 1 - Math.pow(1 - t, 2.4);
      const sc = THREE.MathUtils.lerp(p.startScale, p.maxScale, easeOut);
      const alpha = t < 0.16 ? (t / 0.16) * p.baseAlpha : (1 - (t - 0.16) / 0.84) * p.baseAlpha;

      sp.visible = true;
      sp.position.copy(p.pos);
      sp.scale.set(sc, sc, 1);
      sp.material.rotation = p.rot;
      sp.material.color.setHex(p.color);
      sp.material.opacity = Math.max(0, alpha);
    }

    let darkCount = 0;
    let brightCount = 0;
    for (let i = 0; i < this.specks.length; i++) {
      const s = this.specks[i];
      if (!s.active) continue;

      s.age += dt;
      if (s.age >= s.maxAge) {
        s.active = false;
        continue;
      }

      s.vel.y -= 8.5 * dt;
      s.vel.multiplyScalar(Math.exp(-3.4 * dt));
      s.pos.addScaledVector(s.vel, dt);

      const t = s.age / s.maxAge;
      const sc = s.size * (1 - t);
      this.dummy.position.copy(s.pos);
      this.dummy.rotation.set(s.age * 10, s.age * 7, 0);
      this.dummy.scale.setScalar(Math.max(0.05, sc));
      this.dummy.updateMatrix();

      if (s.bright) {
        this.brightSpeckMesh.setMatrixAt(brightCount++, this.dummy.matrix);
      } else {
        this.darkSpeckMesh.setMatrixAt(darkCount++, this.dummy.matrix);
      }
    }

    for (let i = darkCount; i < this.maxSpecks; i++) {
      this.darkSpeckMesh.setMatrixAt(i, this.zeroMat);
    }
    for (let i = brightCount; i < this.maxSpecks; i++) {
      this.brightSpeckMesh.setMatrixAt(i, this.zeroMat);
    }
    this.darkSpeckMesh.instanceMatrix.needsUpdate = true;
    this.brightSpeckMesh.instanceMatrix.needsUpdate = true;
  }

  public reset(): void {
    for (const b of this.barriers) {
      this.scene.remove(b.mesh);
      b.mat.dispose();
    }
    this.barriers.length = 0;
    this.boltCheckCooldown.clear();
    this.suppressedTeams.clear();

    for (const fx of this.hitEffects) {
      this.scene.remove(fx.group);
      fx.flashMat.dispose();
    }
    this.hitEffects.length = 0;

    for (const effect of this.glanceEffects) {
      this.scene.remove(effect.mesh);
      effect.mesh.geometry.dispose();
      effect.mat.dispose();
    }
    this.glanceEffects.length = 0;
    this.nextSacrificialGroupId = 1;
    this.nextImpactId = 1;
    this.elapsedTime = 0;

    for (let i = 0; i < this.smokePuffs.length; i++) {
      this.smokePuffs[i].active = false;
      this.smokeSprites[i].visible = false;
    }

    for (let i = 0; i < this.specks.length; i++) {
      this.specks[i].active = false;
      this.darkSpeckMesh.setMatrixAt(i, this.zeroMat);
      this.brightSpeckMesh.setMatrixAt(i, this.zeroMat);
    }
    this.darkSpeckMesh.instanceMatrix.needsUpdate = true;
    this.brightSpeckMesh.instanceMatrix.needsUpdate = true;
  }
}

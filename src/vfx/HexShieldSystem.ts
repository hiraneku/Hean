import * as THREE from 'three';
import type { Team } from '../types/game';

export type ShieldHitKind = 'bolt' | 'beam' | 'heavy';

interface HexBarrier {
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  pos: THREE.Vector3;
  normal: THREE.Vector3;
  radius: number;
  team: Team;
  age: number;
  maxAge: number;
  hitFlash: number;
  shatter: boolean;
  driftVel: THREE.Vector3;
  seed: number;
  pattern: number;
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
}

const HEX_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * High-Quality Mobile-Safe Regular Honeycomb Hex Shield Shader (matches reference.mp4 f110-f150 & reference2.mp4 f158-f224!)
 * - Exact pointy-top regular hexagon SDF
 * - 100% mobile-GPU compliant ascending smoothsteps (`lo < hi`)
 * - 6 DISTINCT honeycomb cell layout PATTERNS (`uPattern = 0..5`)
 */
const HEX_FRAG = /* glsl */ `
  uniform float uAge;
  uniform float uMaxAge;
  uniform float uHitFlash;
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
    float fadeDuration = 0.24;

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

    vec3 rimCol = mix(vec3(0.98, 1.18, 1.32), vec3(1.95, 2.02, 2.1), uHitFlash);
    vec3 fillCol = mix(uColor * 0.92, vec3(1.55, 1.75, 2.0), uHitFlash * 0.82);
    vec3 crystalCol = vec3(0.75, 0.98, 1.15);
    vec3 haloCol = uColor * 1.35;

    vec3 col =
      fillCol * interior * (0.40 + innerBevel * 0.42) +
      crystalCol * (innerCore * 0.22 + diagSheen * interior * 0.32) +
      rimCol * crispRim * (1.52 + uHitFlash * 1.05) +
      haloCol * outerHalo * 0.62;
    col *= cellGlow;

    float alpha = (interior * 0.36 + crispRim * 0.98 + outerHalo * 0.36) * smoothstep(0.08, 0.24, cellScale);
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
 * VIDEO-FAITHFUL SHIELD HIT SHADER (matches BOTH reference2.mp4 f174-f224 & reference.mp4 f110-f157!):
 * - uMode = 0 ('bolt', reference2.mp4 f178-f220): Clean tight white-cream flash bloom + crisp thin expanding contact ring (NO ugly cones or blobs!)
 * - uMode = 1 ('beam', reference.mp4 f112-f117): Blazing white-cyan core flare + RAZOR-THIN crisp anime radial energy streaks fanning outward!
 * - uMode = 2 ('heavy', reference.mp4 f153-f157): Crisp luminous golden ring enclosing soft stylized golden-cream burst cloud!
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
      // MODE 0: BOLT HIT ON SHIELD (reference2.mp4 f178, f190, f204, f216!)
      // Crisp bright white-cream core glow + delicate thin expanding shock ring
      float coreFade = 1.0 - smoothstep(0.0, 0.65, uProgress);
      float core = (1.0 - smoothstep(0.0, 0.42, r)) * coreFade;
      float ringR = mix(0.16, 0.88, 1.0 - pow(1.0 - uProgress, 2.6));
      float ring = (1.0 - smoothstep(0.0, 0.055, abs(r - ringR))) * (1.0 - smoothstep(0.25, 1.0, uProgress));
      // Subtle 4-point tiny anime glint sparkle on the exact hit point
      float crossGlint = (1.0 - smoothstep(0.0, 0.05, abs(p.x))) * (1.0 - smoothstep(0.0, 0.48, abs(p.y)))
                       + (1.0 - smoothstep(0.0, 0.05, abs(p.y))) * (1.0 - smoothstep(0.0, 0.48, abs(p.x)));
      crossGlint *= (1.0 - smoothstep(0.0, 0.45, uProgress)) * 0.65;

      vec3 col = mix(vec3(1.15, 1.38, 1.55), vec3(1.85, 1.82, 1.72), clamp(core + crossGlint, 0.0, 1.0));
      float alpha = clamp(core * 0.92 + ring * 0.68 + crossGlint * 0.85, 0.0, 0.96);
      if (alpha < 0.015) discard;
      gl_FragColor = vec4(col, alpha);
      return;
    }

    if (uMode < 1.5) {
      // MODE 1: BEAM CLASH ON SHIELD (reference.mp4 f112, f114, f115, f117!)
      // Bright icy white-cyan core + razor-thin crisp anime electric streaks radiating outward!
      float core = (1.0 - smoothstep(0.0, 0.34, r)) * (1.0 - smoothstep(0.15, 1.0, uProgress));
      float outerHalo = (1.0 - smoothstep(0.12, 0.62, r)) * 0.45 * (1.0 - uProgress);

      // 12 razor-thin irregular anime shock streaks
      float sectorCount = 12.0;
      float normA = (ang + 3.14159265) / 6.2831853 * sectorCount;
      float idx = floor(normA);
      float localA = abs(fract(normA) - 0.5) * 2.0;
      float rnd = hash11(idx + uSeed * 13.7);
      float rnd2 = hash11(idx * 3.1 + uSeed * 7.1);

      float rayStart = mix(0.06, 0.42, uProgress) * (0.6 + rnd2 * 0.6);
      float rayEnd = mix(0.45, 0.98, 1.0 - pow(1.0 - uProgress, 2.2)) * (0.55 + rnd * 0.45);
      float inLen = smoothstep(rayStart, rayStart + 0.05, r) * (1.0 - smoothstep(rayEnd - 0.08, rayEnd, r));
      // Razor-sharp tapering width (thin lines, NEVER thick cones!)
      float thinWidth = mix(0.16, 0.025, clamp(r / max(0.05, rayEnd), 0.0, 1.0));
      float streak = (1.0 - smoothstep(thinWidth * 0.4, thinWidth, localA)) * inLen * step(0.22, rnd);

      float ringR = mix(0.14, 0.72, 1.0 - pow(1.0 - uProgress, 2.5));
      float ring = (1.0 - smoothstep(0.0, 0.04, abs(r - ringR))) * (1.0 - uProgress) * 0.65;

      vec3 col = mix(vec3(0.55, 1.32, 1.95), vec3(1.95, 2.0, 2.1), clamp(core + streak * 0.75, 0.0, 1.0));
      float alpha = clamp(core * 0.96 + outerHalo + streak * 0.94 + ring, 0.0, 0.98);
      if (alpha < 0.015) discard;
      gl_FragColor = vec4(col, alpha);
      return;
    }

    // MODE 2: HEAVY GOLDEN ORB IMPACT ON SHIELD (reference.mp4 f153, f155, f157!)
    // Clean glowing golden shock ring framing soft stylized golden-cream burst inside!
    float ringR = mix(0.32, 0.92, 1.0 - pow(1.0 - uProgress, 2.6));
    float ring = (1.0 - smoothstep(0.0, 0.075, abs(r - ringR))) * (1.0 - smoothstep(0.35, 1.0, uProgress));
    float puffNoise = sin(ang * 5.0 + uSeed) * 0.08 + cos(ang * 3.0 - uSeed * 2.0) * 0.07;
    float innerCloud = (1.0 - smoothstep(0.28 + puffNoise, 0.72 + puffNoise, r)) * (1.0 - smoothstep(0.25, 1.0, uProgress));
    float brightCenter = (1.0 - smoothstep(0.0, 0.35, r)) * (1.0 - smoothstep(0.0, 0.6, uProgress));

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
  private smokePuffs: ShieldSmokePuff[] = [];
  private smokeSprites: THREE.Sprite[] = [];
  private specks: HitSpeck[] = [];

  private quadGeo: THREE.PlaneGeometry;
  private wispTex: THREE.CanvasTexture;
  private darkSpeckMesh: THREE.InstancedMesh;
  private brightSpeckMesh: THREE.InstancedMesh;
  private readonly maxSpecks = 160;
  private readonly maxSmokePuffs = 96;

  private dummy = new THREE.Object3D();
  private zeroMat = new THREE.Matrix4().makeScale(0, 0, 0);
  // Adaptive per-bolt cooldown map so homing/curved shots that slip past an outer shield trigger a closer adaptive shield!
  private boltCheckCooldown = new Map<number, number>();
  private elapsedTime = 0;
  private lastPattern = -1;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.quadGeo = new THREE.PlaneGeometry(1, 1);
    this.wispTex = createSoftWispTexture();

    // Soft smoky wisps that puff gently off shield hits (exact match to reference2.mp4 f182-f220!)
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

  private pickNextPattern(): number {
    let pat = Math.floor(Math.random() * 6);
    if (pat === this.lastPattern) {
      pat = (pat + 1 + Math.floor(Math.random() * 4)) % 6;
    }
    this.lastPattern = pat;
    return pat;
  }

  /**
   * ADAPTIVE FAR-TO-CLOSE HEX SHIELD PLANNER (3.8m .. 13.0m!):
   * - Long-range threats (`along >= 22m`): intercepts cleanly at the FURTHER outer dome (`9.0m – 12.8m`).
   * - Mid-range threats (`11m <= along < 22m`): adapts smoothly to `5.8m – 10.2m`.
   * - Close-range / curving threats (`along < 11m`): adapts right down to `3.6m – 6.2m`, ALWAYS placing
   *   a fresh panel cleanly BETWEEN the player and the threat so nothing slips inside the outer dome!
   */
  public planDefenseForThreat(
    defenderPos: THREE.Vector3,
    boltId: number,
    boltPos: THREE.Vector3,
    boltVel: THREE.Vector3,
    team: Team,
    color = 0x76e8ff
  ): boolean {
    const nextAllowed = this.boltCheckCooldown.get(boltId) ?? 0;
    if (this.elapsedTime < nextAllowed) return false;

    const speed = boltVel.length();
    if (speed < 1) return false;
    const dir = boltVel.clone().divideScalar(speed);
    const toDefender = defenderPos.clone().sub(boltPos);
    const distToDefender = toDefender.length();

    // Watch threats from far away (55m) all the way down to point-blank (2.8m)!
    if (distToDefender > 55 || distToDefender < 2.8) return false;
    const along = toDefender.dot(dir);
    if (along <= 1.2) return false;

    const closestPt = boltPos.clone().addScaledVector(dir, along);
    const missDist = closestPt.distanceTo(defenderPos);

    // Wide adaptive safety perimeter matching the further outer dome
    const threatRadius = 13.2;
    if (missDist > threatRadius) return false;

    // 1. If an active panel ALREADY covers this bolt's current trajectory ray, reuse & refresh it!
    for (const b of this.barriers) {
      if (b.shatter || b.team !== team) continue;
      if (this.rayHitsPanel(boltPos, dir, along + 3.0, b)) {
        // Re-check sooner if homing/curved bolt is getting close, otherwise relax
        this.boltCheckCooldown.set(boltId, this.elapsedTime + (distToDefender < 16 ? 0.14 : 0.35));
        b.maxAge = Math.max(b.maxAge, b.age + 0.58);
        return false;
      }
    }

    // 2. ADAPTIVE SHELL DISTANCE from FAR (`~12.8m`) down to CLOSE (`~3.8m`)!
    const maxPhysDist = Math.max(3.6, Math.min(12.8, along - 1.35));
    let desiredShellDist: number;
    if (along >= 22) {
      // Far incoming volley -> intercept comfortably further out (9.2m .. 12.6m)
      desiredShellDist = Math.min(maxPhysDist, 9.2 + Math.random() * 3.4);
    } else if (along >= 11) {
      // Mid-range threat -> adapt proportionally (5.6m .. 10.4m)
      desiredShellDist = THREE.MathUtils.clamp(along * 0.58, 5.2, maxPhysDist);
    } else {
      // Close-range / slipped-inside threat -> snap tightly between player & bolt (3.6m .. 6.4m)!
      desiredShellDist = THREE.MathUtils.clamp(along * 0.62, 3.6, maxPhysDist);
    }

    const shellSq = desiredShellDist * desiredShellDist;
    const perpSq = Math.min(missDist * missDist, shellSq * 0.72);
    const rayBack = Math.sqrt(Math.max(1.2, shellSq - perpSq));
    const baseT = Math.max(1.2, along - rayBack);

    // Slightly larger crisp regular-hex panels when further out, tight crisp panels when close
    const depthScaleBonus = THREE.MathUtils.clamp((desiredShellDist - 5.0) * 0.08, 0, 0.55);
    const panelSize = 4.35 + depthScaleBonus + (Math.random() - 0.5) * 0.55; // ~4.1m .. 5.2m
    const minSpacing = Math.max(4.2, panelSize * 0.94);

    // Try desired adaptive depth first, then step smoothly inward/outward across the FULL 3.6m..13.0m range!
    const candidateOffsets = [0, 2.2, -2.2, 4.4, -4.2, 6.2, -5.8];
    let chosenPos: THREE.Vector3 | null = null;
    for (const off of candidateOffsets) {
      const t = baseT + off;
      if (t < 1.1 || t > along - 1.1) continue;
      const cand = boltPos.clone().addScaledVector(dir, t);
      if (cand.y < 2.2) cand.y = 2.2;
      const dDef = cand.distanceTo(defenderPos);
      if (dDef < 3.4 || dDef > 13.8) continue;
      if (this.isClearOfActivePanels(cand, minSpacing, team)) {
        chosenPos = cand;
        break;
      }
    }

    if (!chosenPos) {
      // Urgent close-range fallback: allow tighter spacing so a close threat is NEVER left unblocked!
      const urgentT = Math.max(1.0, along - Math.min(4.8, along * 0.52));
      const basePt = boltPos.clone().addScaledVector(dir, urgentT);
      if (basePt.y < 2.2) basePt.y = 2.2;
      if (this.isClearOfActivePanels(basePt, minSpacing * 0.68, team)) {
        chosenPos = basePt;
      }
    }

    if (!chosenPos) {
      this.boltCheckCooldown.set(boltId, this.elapsedTime + 0.12);
      return false;
    }

    const panelNormal = dir.clone().negate();
    this.createPanel(chosenPos, panelNormal, {
      team,
      scale: panelSize,
      duration: 1.08 + Math.random() * 0.35,
      color,
      shatter: false,
      pattern: this.pickNextPattern(),
    });
    this.boltCheckCooldown.set(boltId, this.elapsedTime + 0.18);

    // Optional adaptive flanking panel (non-overlapping, scattered depth like reference2.mp4 f174-f220!)
    const teamCount = this.countTeamPanels(team);
    if (teamCount < 6 && along > 14) {
      const flankNormal = chosenPos.clone().sub(defenderPos).normalize();
      const upRef = Math.abs(flankNormal.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      const right = new THREE.Vector3().crossVectors(flankNormal, upRef).normalize();
      const up = new THREE.Vector3().crossVectors(right, flankNormal).normalize();
      const side = Math.random() > 0.5 ? 1 : -1;
      const flankDir = flankNormal
        .clone()
        .addScaledVector(right, side * (0.45 + Math.random() * 0.32))
        .addScaledVector(up, (Math.random() - 0.35) * 0.42)
        .normalize();
      const flankDist = THREE.MathUtils.clamp(desiredShellDist + (Math.random() - 0.5) * 3.4, 5.2, 12.6);
      const flankPos = defenderPos.clone().addScaledVector(flankDir, flankDist);
      if (flankPos.y > 2.2 && this.isClearOfActivePanels(flankPos, minSpacing, team)) {
        this.createPanel(flankPos, panelNormal, {
          team,
          scale: panelSize * (0.86 + Math.random() * 0.2),
          duration: 0.96 + Math.random() * 0.32,
          color,
          shatter: false,
          pattern: this.pickNextPattern(),
        });
      }
    }

    return true;
  }

  /**
   * PROACTIVE BEAM SHIELD PLANNER (Point #1 + #3!):
   * Places a crisp Hex Shield panel directly across an incoming enemy Laser Beam at adaptive distance (4.0m .. 12.6m)
   * so the beam terminates cleanly ON the shield face and NEVER pierces through!
   */
  public planDefenseForBeam(
    defenderPos: THREE.Vector3,
    beamOrigin: THREE.Vector3,
    beamDir: THREE.Vector3,
    beamMaxLength: number,
    team: Team,
    color = 0x76e8ff
  ): ShieldInterceptHit | null {
    const dir = beamDir.clone().normalize();
    const toDef = defenderPos.clone().sub(beamOrigin);
    const along = toDef.dot(dir);
    if (along <= 2.5 || along > beamMaxLength + 6) return null;

    const closestPt = beamOrigin.clone().addScaledVector(dir, along);
    const missDist = closestPt.distanceTo(defenderPos);
    if (missDist > 13.0) return null;

    // 1. Already blocked by an active panel along this beam ray?
    const existing = this.interceptBeam(beamOrigin, dir, along + 1.0, team);
    if (existing) {
      const b = this.barriers[existing.barrierIndex];
      if (b) {
        b.maxAge = Math.max(b.maxAge, b.age + 0.35);
      }
      return existing;
    }

    // 2. Spawn an adaptive Hex Shield panel directly ON the beam ray between origin and defender!
    const adaptiveDist = THREE.MathUtils.clamp(along * 0.42, 4.4, Math.min(11.8, along - 2.0));
    const spawnT = Math.max(2.0, along - adaptiveDist);
    const panelPos = beamOrigin.clone().addScaledVector(dir, spawnT);
    if (panelPos.y < 2.2) panelPos.y = 2.2;
    const panelNormal = dir.clone().negate();

    this.createPanel(panelPos, panelNormal, {
      team,
      scale: 4.85,
      duration: 0.85,
      color,
      shatter: false,
      pattern: this.pickNextPattern(),
    });

    return this.interceptBeam(beamOrigin, dir, along + 1.5, team);
  }

  /**
   * RAYCAST BEAM AGAINST ALL ACTIVE HEX SHIELDS (Point #1!):
   * Returns the closest blocking panel along `(origin, dir, maxDist)` so ProjectileSystem can
   * physically & visually TRUNCATE the laser beam right ON the shield surface!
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
      if (b.shatter || b.team !== defenderTeam) continue;
      if (b.maxAge - b.age < 0.03) continue;

      const denom = dir.dot(b.normal);
      if (Math.abs(denom) < 0.08) continue;

      const t = b.pos.clone().sub(origin).dot(b.normal) / denom;
      if (t < 0.5 || t > maxDist) continue;

      const hitPt = origin.clone().addScaledVector(dir, t);
      const radialDist = hitPt.distanceTo(b.pos);

      if (radialDist <= b.radius * 1.28 && t < bestT) {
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

  /**
   * Triggers active clash flash & video-faithful beam-vs-shield VFX on a blocking barrier!
   */
  public pulseBarrierHit(barrierIndex: number, hitPoint: THREE.Vector3, hitNormal: THREE.Vector3, kind: ShieldHitKind): void {
    const b = this.barriers[barrierIndex];
    if (b && !b.shatter) {
      b.hitFlash = 1.0;
      b.maxAge = Math.max(b.maxAge, b.age + 0.32);
    }
    this.spawnShieldHitVfx(hitPoint, hitNormal, kind);
  }

  /**
   * Shatters a specific barrier when overpowered by a Massive Cataclysm Beam or depleted mana!
   */
  public shatterBarrierAt(barrierIndex: number): void {
    const b = this.barriers[barrierIndex];
    if (!b || b.shatter) return;
    b.shatter = true;
    b.age = 0;
    b.maxAge = 0.42;
    b.hitFlash = 1.0;
    b.driftVel.copy(b.normal).multiplyScalar(-11.0);
    b.mat.uniforms.uShatter.value = 1.0;
    this.spawnShieldHitVfx(b.pos, b.normal, 'heavy');
  }

  public interceptBolt(
    prevPos: THREE.Vector3,
    nextPos: THREE.Vector3,
    boltRadius: number,
    defenderTeam: Team,
    hitKind: ShieldHitKind = 'bolt'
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
      if (b.shatter || b.team !== defenderTeam) continue;
      if (b.maxAge - b.age < 0.04) continue;

      const denom = dir.dot(b.normal);
      if (Math.abs(denom) < 0.08) continue;

      const t = b.pos.clone().sub(prevPos).dot(b.normal) / denom;
      if (t < -boltRadius * 1.2 || t > segLen + boltRadius * 1.2) continue;

      const hitPt = prevPos.clone().addScaledVector(dir, THREE.MathUtils.clamp(t, 0, segLen));
      const radialDist = hitPt.distanceTo(b.pos);

      if (radialDist <= b.radius + boltRadius * 0.95 && t < bestT) {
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
      hitBarrier.hitFlash = 1.0;
      hitBarrier.maxAge = Math.max(hitBarrier.maxAge, hitBarrier.age + 0.45);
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
    const scale = opts.scale ?? 4.6;
    const duration = opts.duration ?? 0.95;
    const shatter = !!opts.shatter;
    const minSpacing = opts.minSpacing ?? Math.max(4.3, scale * 0.94);
    const n = normal.clone().normalize();
    let finalPos = position.clone();

    if (!shatter && !this.isClearOfActivePanels(finalPos, minSpacing, team)) {
      const anchor = opts.anchorCenter;
      const shellR = opts.shellRadius ?? (anchor ? position.distanceTo(anchor) : 8.2);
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
        if (cand.y < 2.0) cand.y = 2.0;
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
   * 100% VIDEO-FAITHFUL SHIELD IMPACT VFX (Point #2!):
   * - 'bolt' (reference2.mp4 f178-f220): Clean tight white-cream flash + delicate translucent pale-grey smoky puff + tiny dark charcoal & warm ember specks!
   * - 'beam' (reference.mp4 f112-f117): Icy bright white-cyan flare + RAZOR-THIN anime radial energy streaks + misty cyan wisps!
   * - 'heavy' (reference.mp4 f153-f157): Clean luminous golden halo ring framing stylized golden-cream burst + wisps & specks!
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

    const baseScale = kind === 'bolt' ? 1.3 : kind === 'beam' ? 2.4 : 2.1;
    const maxScale = kind === 'bolt' ? 3.1 : kind === 'beam' ? 6.8 : 5.6;
    const maxAge = kind === 'bolt' ? 0.17 : kind === 'beam' ? 0.21 : 0.28;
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

    // Tangents along shield plane
    const upRef = Math.abs(n.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const t1 = new THREE.Vector3().crossVectors(n, upRef).normalize();
    const t2 = new THREE.Vector3().crossVectors(n, t1).normalize();

    // Soft delicate translucent smoky wisps drifting off the shield hit (exact match to reference2.mp4 f182-f220!)
    const wispCount = kind === 'bolt' ? 2 : kind === 'beam' ? 2 : 4;
    const wispColor = kind === 'beam' ? 0xbceeff : kind === 'heavy' ? 0xffe4b2 : 0xc8ccd4;
    for (let w = 0; w < wispCount; w++) {
      const a = Math.random() * Math.PI * 2;
      const spreadSpeed = (kind === 'bolt' ? 2.8 : 5.2) + Math.random() * 3.5;
      const vel = n
        .clone()
        .multiplyScalar(2.0 + Math.random() * 2.5)
        .addScaledVector(t1, Math.cos(a) * spreadSpeed)
        .addScaledVector(t2, Math.sin(a) * spreadSpeed);
      this.spawnSmokeWisp(
        hitPos.clone().addScaledVector(t1, (Math.random() - 0.5) * 0.4).addScaledVector(t2, (Math.random() - 0.5) * 0.4),
        vel,
        kind === 'heavy' ? 1.3 : 0.75,
        kind === 'heavy' ? 4.4 : 2.55,
        kind === 'bolt' ? 0.42 + Math.random() * 0.2 : 0.52 + Math.random() * 0.22,
        kind === 'bolt' ? 0.44 : 0.52,
        wispColor
      );
    }

    // Crisp tiny dark charcoal cinder flecks + sparse glowing ember dots (reference2.mp4 f186-f208!)
    const speckCount = kind === 'bolt' ? 11 : kind === 'beam' ? 14 : 20;
    let spawned = 0;
    for (let i = 0; i < this.specks.length && spawned < speckCount; i++) {
      const s = this.specks[i];
      if (s.active) continue;

      const a = Math.random() * Math.PI * 2;
      const radialSpeed = (kind === 'bolt' ? 5.5 : 9.5) + Math.random() * (kind === 'bolt' ? 9.5 : 14.5);
      const outSpeed = (kind === 'bolt' ? 2.5 : 5.0) + Math.random() * 5.0;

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
      s.maxAge = 0.26 + Math.random() * 0.26;
      // More delicate dark flecks like reference2.mp4 f186-f212, with sparse glowing ember sparks
      s.bright = kind === 'beam' ? spawned % 2 === 0 : spawned % 3 === 0;
      s.size = s.bright ? 0.55 + Math.random() * 0.48 : 0.62 + Math.random() * 0.62;
      spawned++;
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
    opts: { team: Team; scale: number; duration: number; color: number; shatter: boolean; pattern: number }
  ): void {
    const seed = Math.random() * 50;
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uAge: { value: 0 },
        uMaxAge: { value: opts.duration },
        uHitFlash: { value: opts.shatter ? 1.0 : 0.26 },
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
      normal: normal.clone().normalize(),
      radius: opts.scale * 0.48,
      team: opts.team,
      age: 0,
      maxAge: opts.duration,
      hitFlash: opts.shatter ? 1.0 : 0.26,
      shatter: opts.shatter,
      driftVel: opts.shatter ? normal.clone().multiplyScalar(-9.5) : new THREE.Vector3(),
      seed,
      pattern: opts.pattern,
    });

    if (this.barriers.length > 22) {
      const oldest = this.barriers.shift()!;
      this.scene.remove(oldest.mesh);
      oldest.mat.dispose();
    }
  }

  private rayHitsPanel(
    origin: THREE.Vector3,
    dir: THREE.Vector3,
    maxDist: number,
    b: HexBarrier
  ): boolean {
    const denom = dir.dot(b.normal);
    if (Math.abs(denom) < 0.08) return false;
    const t = b.pos.clone().sub(origin).dot(b.normal) / denom;
    if (t < 0 || t > maxDist) return false;
    const hitPt = origin.clone().addScaledVector(dir, t);
    return hitPt.distanceTo(b.pos) <= b.radius * 1.15;
  }

  private isClearOfActivePanels(pos: THREE.Vector3, minSpacing: number, team: Team): boolean {
    const minSq = minSpacing * minSpacing;
    for (const b of this.barriers) {
      if (b.shatter || b.team !== team) continue;
      if (b.pos.distanceToSquared(pos) < minSq) return false;
    }
    return true;
  }

  private countTeamPanels(team: Team): number {
    let n = 0;
    for (const b of this.barriers) {
      if (!b.shatter && b.team === team) n++;
    }
    return n;
  }

  public update(dt: number): void {
    this.elapsedTime += dt;

    for (let i = this.barriers.length - 1; i >= 0; i--) {
      const b = this.barriers[i];
      b.age += dt;
      b.hitFlash = Math.max(0, b.hitFlash - dt * 7.5);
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
      }
    }

    if (this.boltCheckCooldown.size > 320) {
      this.boltCheckCooldown.clear();
    }

    // Update video-faithful shield impact effects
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
      const easeOut = 1 - Math.pow(1 - t, 3);
      fx.flashMesh.scale.setScalar(THREE.MathUtils.lerp(fx.baseScale, fx.maxScale, easeOut));
      fx.flashMat.uniforms.uProgress.value = t;
    }

    // Update delicate shield smoke wisps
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

    // Update crisp dark charcoal & glowing ember specks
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

    for (const fx of this.hitEffects) {
      this.scene.remove(fx.group);
      fx.flashMat.dispose();
    }
    this.hitEffects.length = 0;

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

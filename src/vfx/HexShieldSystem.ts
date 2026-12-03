import * as THREE from 'three';
import type { Team } from '../types/game';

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

interface ShieldImpactEffect {
  group: THREE.Group;
  ringMesh: THREE.Mesh;
  ringMat: THREE.MeshBasicMaterial;
  bubbleMesh: THREE.Mesh;
  bubbleMat: THREE.ShaderMaterial;
  slashesGroup: THREE.Group;
  slashMat: THREE.MeshBasicMaterial;
  age: number;
  maxAge: number;
  maxRadius: number;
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
}

const HEX_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * High-Quality Mobile-Safe Regular Honeycomb Hex Shield Shader (matches reference.mp4 f108-f112 & reference2.mp4!)
 * - Exact pointy-top regular hexagon SDF (`max(dot(abs(p), vec2(0.5, 0.8660254)), abs(p.x))`)
 * - 100% mobile-GPU compliant ascending smoothsteps (`lo < hi`)
 * - 6 DISTINCT honeycomb cell layout PATTERNS (`uPattern = 0..5`)
 * - Luminous crystalline cyan-white glass, crisp inner crystal highlight, bright HDR hex borders & soft glow!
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

    float spawnDuration = 0.12;
    float fadeDuration = 0.25;

    float spawnDelay = clamp(cellDist * 0.028 + cellRand * 0.022, 0.0, 0.068);
    float spawnT = clamp((uAge - spawnDelay) / spawnDuration, 0.0, 1.0);
    float spawnScale = smoothstep(0.0, 0.72, spawnT) * (1.0 + sin(spawnT * 3.14159) * 0.06);

    float timeLeft = uMaxAge - uAge;
    float fadeDelay = cellRand * 0.085;
    float despawnT = clamp((timeLeft - fadeDelay) / fadeDuration, 0.0, 1.0);
    float despawnScale = smoothstep(0.0, 1.0, despawnT);

    float cellScale = spawnScale * despawnScale;
    if (cellScale < 0.08) discard;

    vec2 localP = local / max(0.08, cellScale);
    if (uShatter > 0.5) {
      float t = clamp(uAge / max(0.01, uMaxAge), 0.0, 1.0);
      localP += normalize(cellCenter + vec2(0.001)) * t * 0.62;
    }

    float d = hexDist(localP);
    if (d > 0.495) discard;

    float outerCut = 1.0 - smoothstep(0.455, 0.490, d);
    float crispRim = smoothstep(0.355, 0.415, d) * outerCut;
    float interior = 1.0 - smoothstep(0.365, 0.415, d);
    float innerBevel = smoothstep(0.22, 0.37, d) * interior;
    float innerCore = 1.0 - smoothstep(0.0, 0.28, d);
    float outerHalo = smoothstep(0.28, 0.43, d) * (1.0 - smoothstep(0.45, 0.495, d));

    // Crystalline specular sheen sweeping smoothly across the honeycomb glass
    float diagSheen = smoothstep(0.45, 0.96, sin((cellCenter.x * 1.1 + cellCenter.y * 0.9) * 1.5 - uAge * 7.8 + uSeed));
    float cellGlow = 0.88 + 0.14 * sin(uAge * 13.0 + cellRand * 6.2831);

    vec3 rimCol = mix(vec3(0.98, 1.18, 1.32), vec3(1.9, 2.0, 2.1), uHitFlash);
    vec3 fillCol = mix(uColor * 0.92, vec3(1.45, 1.68, 1.95), uHitFlash * 0.78);
    vec3 crystalCol = vec3(0.75, 0.98, 1.15);
    vec3 haloCol = uColor * 1.35;

    vec3 col =
      fillCol * interior * (0.42 + innerBevel * 0.42) +
      crystalCol * (innerCore * 0.24 + diagSheen * interior * 0.34) +
      rimCol * crispRim * (1.52 + uHitFlash * 1.0) +
      haloCol * outerHalo * 0.62;
    col *= cellGlow;

    float alpha = (interior * 0.38 + crispRim * 0.98 + outerHalo * 0.36) * smoothstep(0.08, 0.24, cellScale);
    if (uShatter > 0.5) {
      float t = clamp(uAge / max(0.01, uMaxAge), 0.0, 1.0);
      alpha *= (1.0 - t);
      col = mix(col, vec3(1.7, 1.85, 2.0), (1.0 - t) * 0.55);
    }

    if (alpha < 0.015) discard;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.99));
  }
`;

// Translucent golden-white expanding impact shock bubble shader (reference.mp4 f152!)
const IMPACT_BUBBLE_VERT = /* glsl */ `
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const IMPACT_BUBBLE_FRAG = /* glsl */ `
  uniform float uProgress;
  uniform vec3 uColor;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  void main() {
    float ndv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float rim = pow(1.0 - ndv, 1.75);
    vec3 col = mix(uColor * 1.1, vec3(1.85, 1.92, 2.0), rim);
    float alpha = (0.14 + rim * 0.85) * (1.0 - smoothstep(0.25, 1.0, uProgress));
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

export class HexShieldSystem {
  private scene: THREE.Scene;
  private barriers: HexBarrier[] = [];
  private impactEffects: ShieldImpactEffect[] = [];
  private specks: HitSpeck[] = [];

  private quadGeo: THREE.PlaneGeometry;
  private ringGeo: THREE.RingGeometry;
  private bubbleGeo: THREE.SphereGeometry;
  private slashGeo: THREE.ConeGeometry;
  private darkSpeckMesh: THREE.InstancedMesh;
  private brightSpeckMesh: THREE.InstancedMesh;
  private readonly maxSpecks = 180;

  private dummy = new THREE.Object3D();
  private zeroMat = new THREE.Matrix4().makeScale(0, 0, 0);
  private plannedBoltIds = new Set<number>();
  private lastPattern = -1;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.quadGeo = new THREE.PlaneGeometry(1, 1);
    this.ringGeo = new THREE.RingGeometry(0.74, 1.0, 28);
    this.bubbleGeo = new THREE.SphereGeometry(0.5, 16, 12);
    // Crisp radial anime impact slash blade (reference.mp4 f112!)
    this.slashGeo = new THREE.ConeGeometry(0.11, 1.0, 4);
    this.slashGeo.translate(0, 0.5, 0);

    const speckGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
    const darkMat = new THREE.MeshBasicMaterial({ color: 0x181a20 });
    const brightMat = new THREE.MeshBasicMaterial({
      color: 0xc8faff,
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
   * Smart & Adaptive Safety-Perimeter Defense Planner:
   * - Larger crisp regular-hex panels (`4.1m - 4.9m`) matched to the size of incoming enemy projectiles!
   * - Medium protective dome (`5.6m - 8.8m` around defender) covering safety perimeter (`threatRadius = 11.8m`).
   * - Zero overlap & 6 distinct honeycomb patterns!
   */
  public planDefenseForThreat(
    defenderPos: THREE.Vector3,
    boltId: number,
    boltPos: THREE.Vector3,
    boltVel: THREE.Vector3,
    team: Team,
    color = 0x76e8ff
  ): boolean {
    if (this.plannedBoltIds.has(boltId)) return false;

    const speed = boltVel.length();
    if (speed < 1) return false;
    const dir = boltVel.clone().divideScalar(speed);
    const toDefender = defenderPos.clone().sub(boltPos);
    const distToDefender = toDefender.length();

    if (distToDefender > 42 || distToDefender < 4.5) return false;
    const along = toDefender.dot(dir);
    if (along <= 0) return false;

    const closestPt = boltPos.clone().addScaledVector(dir, along);
    const missDist = closestPt.distanceTo(defenderPos);

    const threatRadius = 11.8;
    if (missDist > threatRadius) return false;

    // 1. Reuse if an active panel ALREADY covers this bolt's flight ray!
    for (const b of this.barriers) {
      if (b.shatter || b.team !== team) continue;
      if (this.rayHitsPanel(boltPos, dir, distToDefender + 6, b)) {
        this.plannedBoltIds.add(boltId);
        b.maxAge = Math.max(b.maxAge, b.age + 0.6);
        return false;
      }
    }

    // 2. Larger, stately hexagonal shield panel (`4.1m - 4.9m`) proportional to enemy magic projectiles!
    const desiredShellDist = 5.8 + Math.random() * 3.0; // 5.8m .. 8.8m
    const shellSq = desiredShellDist * desiredShellDist;
    const perpSq = Math.min(missDist * missDist, shellSq * 0.72);
    const rayBack = Math.sqrt(Math.max(1.4, shellSq - perpSq));
    const baseT = Math.max(2.0, along - rayBack);

    const panelSize = 4.45 + (Math.random() - 0.5) * 0.75; // 4.08m .. 4.82m!
    const minSpacing = Math.max(4.4, panelSize * 0.98);

    const candidateOffsets = [0, -2.0, 2.0, -3.8, 3.8, -5.4];
    let chosenPos: THREE.Vector3 | null = null;
    for (const off of candidateOffsets) {
      const t = baseT + off;
      if (t < 1.5 || t > along - 1.5) continue;
      const cand = boltPos.clone().addScaledVector(dir, t);
      if (cand.y < 2.2) cand.y = 2.2;
      const dDef = cand.distanceTo(defenderPos);
      if (dDef < 4.8 || dDef > 12.2) continue;
      if (this.isClearOfActivePanels(cand, minSpacing, team)) {
        chosenPos = cand;
        break;
      }
    }

    if (!chosenPos) {
      const basePt = boltPos.clone().addScaledVector(dir, Math.max(2.0, along - 6.2));
      const upRef = Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      const t1 = new THREE.Vector3().crossVectors(dir, upRef).normalize();
      const t2 = new THREE.Vector3().crossVectors(dir, t1).normalize();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const cand = basePt.clone().addScaledVector(t1, Math.cos(a) * 1.35).addScaledVector(t2, Math.sin(a) * 1.35);
        if (cand.y < 2.2) cand.y = 2.2;
        if (this.isClearOfActivePanels(cand, minSpacing * 0.9, team)) {
          chosenPos = cand;
          break;
        }
      }
    }

    if (!chosenPos) return false;

    const panelNormal = dir.clone().negate();
    this.createPanel(chosenPos, panelNormal, {
      team,
      scale: panelSize,
      duration: 1.08 + Math.random() * 0.35,
      color,
      shatter: false,
      pattern: this.pickNextPattern(),
    });
    this.plannedBoltIds.add(boltId);

    const teamCount = this.countTeamPanels(team);
    if (teamCount < 5) {
      const flankNormal = chosenPos.clone().sub(defenderPos).normalize();
      const upRef = Math.abs(flankNormal.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      const right = new THREE.Vector3().crossVectors(flankNormal, upRef).normalize();
      const up = new THREE.Vector3().crossVectors(right, flankNormal).normalize();
      const side = Math.random() > 0.5 ? 1 : -1;
      const flankDir = flankNormal
        .clone()
        .addScaledVector(right, side * (0.5 + Math.random() * 0.3))
        .addScaledVector(up, (Math.random() - 0.32) * 0.42)
        .normalize();
      const flankDist = 5.8 + Math.random() * 3.0;
      const flankPos = defenderPos.clone().addScaledVector(flankDir, flankDist);
      if (flankPos.y > 2.2 && this.isClearOfActivePanels(flankPos, minSpacing, team)) {
        this.createPanel(flankPos, panelNormal, {
          team,
          scale: panelSize * (0.86 + Math.random() * 0.2),
          duration: 0.98 + Math.random() * 0.32,
          color,
          shatter: false,
          pattern: this.pickNextPattern(),
        });
      }
    }

    return true;
  }

  public interceptBolt(
    prevPos: THREE.Vector3,
    nextPos: THREE.Vector3,
    boltRadius: number,
    defenderTeam: Team
  ): ShieldInterceptHit | null {
    const seg = nextPos.clone().sub(prevPos);
    const segLen = seg.length();
    if (segLen < 1e-5) return null;
    const dir = seg.clone().divideScalar(segLen);

    let bestHit: ShieldInterceptHit | null = null;
    let bestT = Infinity;
    let hitBarrier: HexBarrier | null = null;

    for (const b of this.barriers) {
      if (b.shatter || b.team !== defenderTeam) continue;
      if (b.maxAge - b.age < 0.05) continue;

      const denom = dir.dot(b.normal);
      if (Math.abs(denom) < 0.08) continue;

      const t = b.pos.clone().sub(prevPos).dot(b.normal) / denom;
      if (t < -boltRadius * 1.2 || t > segLen + boltRadius * 1.2) continue;

      const hitPt = prevPos.clone().addScaledVector(dir, THREE.MathUtils.clamp(t, 0, segLen));
      const radialDist = hitPt.distanceTo(b.pos);

      if (radialDist <= b.radius + boltRadius * 0.9 && t < bestT) {
        bestT = t;
        hitBarrier = b;
        bestHit = {
          point: hitPt,
          normal: b.normal.clone(),
          panelPos: b.pos.clone(),
        };
      }
    }

    if (hitBarrier && bestHit) {
      hitBarrier.hitFlash = 1.0;
      hitBarrier.maxAge = Math.max(hitBarrier.maxAge, hitBarrier.age + 0.45);
      this.spawnShieldHitVfx(bestHit.point, bestHit.normal, 18, false);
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
    const scale = opts.scale ?? 4.5;
    const duration = opts.duration ?? 0.95;
    const shatter = !!opts.shatter;
    const minSpacing = opts.minSpacing ?? Math.max(4.4, scale * 0.98);
    const n = normal.clone().normalize();
    let finalPos = position.clone();

    if (!shatter && !this.isClearOfActivePanels(finalPos, minSpacing, team)) {
      const anchor = opts.anchorCenter;
      const shellR = opts.shellRadius ?? (anchor ? position.distanceTo(anchor) : 6.6);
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
      this.spawnShieldHitVfx(finalPos, n, opts.sparkCount ?? 26, true);
    }

    return finalPos;
  }

  /**
   * HIGH-QUALITY SHIELD HIT VFX (matches reference.mp4 f112 & f152 — ZERO fireball explosion!):
   * - Translucent luminous golden-white Fresnel shockwave bubble expanding on the shield face (f152!)
   * - Electric cyan-white radial anime slash blades shooting out along the shield surface (f112!)
   * - Crisp expanding energy halo ring + tiny dark charcoal & glowing cyan glint specks!
   */
  public spawnShieldHitVfx(
    pos: THREE.Vector3,
    normal: THREE.Vector3,
    speckCount = 18,
    heavy = false
  ): void {
    const n = normal.clone().normalize();
    const hitPos = pos.clone().addScaledVector(n, 0.16);
    const group = new THREE.Group();
    group.position.copy(hitPos);
    group.lookAt(hitPos.clone().add(n));
    group.renderOrder = 14;

    // 1. Crisp expanding impact halo ring
    const ringMat = new THREE.MeshBasicMaterial({
      color: heavy ? 0x9cf6ff : 0xffe8a8,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ringMesh = new THREE.Mesh(this.ringGeo, ringMat);
    ringMesh.scale.setScalar(0.35);
    group.add(ringMesh);

    // 2. Translucent glowing golden-white Fresnel impact shock bubble (reference.mp4 f152!)
    const bubbleMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
      uniforms: {
        uProgress: { value: 0 },
        uColor: { value: new THREE.Color(heavy ? 0x7eeeff : 0xffd678) },
      },
      vertexShader: IMPACT_BUBBLE_VERT,
      fragmentShader: IMPACT_BUBBLE_FRAG,
    });
    const bubbleMesh = new THREE.Mesh(this.bubbleGeo, bubbleMat);
    bubbleMesh.scale.setScalar(0.55);
    group.add(bubbleMesh);

    // 3. Sharp electric cyan-white radial anime slash spikes fanning across the shield plane (reference.mp4 f112!)
    const slashesGroup = new THREE.Group();
    const slashMat = new THREE.MeshBasicMaterial({
      color: heavy ? 0xd8fcff : 0x9ef4ff,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const bladeCount = heavy ? 10 : 7;
    for (let i = 0; i < bladeCount; i++) {
      const a = (i / bladeCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
      const blade = new THREE.Mesh(this.slashGeo, slashMat);
      blade.rotation.z = a;
      blade.rotation.x = (Math.random() - 0.5) * 0.45;
      const len = (heavy ? 2.4 : 1.35) + Math.random() * (heavy ? 1.8 : 1.0);
      blade.scale.set(0.85 + Math.random() * 0.5, len, 0.85);
      slashesGroup.add(blade);
    }
    group.add(slashesGroup);
    this.scene.add(group);

    this.impactEffects.push({
      group,
      ringMesh,
      ringMat,
      bubbleMesh,
      bubbleMat,
      slashesGroup,
      slashMat,
      age: 0,
      maxAge: heavy ? 0.28 : 0.19,
      maxRadius: heavy ? 4.4 : 2.35,
    });

    // 4. Crisp dark charcoal chips & bright cyan-white glint specks bursting outward
    const upRef = Math.abs(n.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const t1 = new THREE.Vector3().crossVectors(n, upRef).normalize();
    const t2 = new THREE.Vector3().crossVectors(n, t1).normalize();

    let spawned = 0;
    for (let i = 0; i < this.specks.length && spawned < speckCount; i++) {
      const s = this.specks[i];
      if (s.active) continue;

      const a = Math.random() * Math.PI * 2;
      const radialSpeed = (heavy ? 12 : 6.8) + Math.random() * (heavy ? 20 : 12.5);
      const outSpeed = (heavy ? 8 : 3.8) + Math.random() * 7.0;

      s.active = true;
      s.pos.copy(hitPos).addScaledVector(t1, (Math.random() - 0.5) * 0.5).addScaledVector(t2, (Math.random() - 0.5) * 0.5);
      s.vel
        .copy(n)
        .multiplyScalar(outSpeed)
        .addScaledVector(t1, Math.cos(a) * radialSpeed)
        .addScaledVector(t2, Math.sin(a) * radialSpeed);
      s.age = 0;
      s.maxAge = 0.24 + Math.random() * 0.28;
      s.bright = spawned % 2 === 0;
      s.size = s.bright ? 0.65 + Math.random() * 0.65 : 0.7 + Math.random() * 0.78;
      spawned++;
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
        uHitFlash: { value: opts.shatter ? 1.0 : 0.28 },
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
      hitFlash: opts.shatter ? 1.0 : 0.28,
      shatter: opts.shatter,
      driftVel: opts.shatter ? normal.clone().multiplyScalar(-9.5) : new THREE.Vector3(),
      seed,
      pattern: opts.pattern,
    });

    if (this.barriers.length > 18) {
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

    if (this.plannedBoltIds.size > 300) {
      this.plannedBoltIds.clear();
    }

    for (let i = this.impactEffects.length - 1; i >= 0; i--) {
      const fx = this.impactEffects[i];
      fx.age += dt;
      if (fx.age >= fx.maxAge) {
        this.scene.remove(fx.group);
        fx.ringMat.dispose();
        fx.bubbleMat.dispose();
        fx.slashMat.dispose();
        this.impactEffects.splice(i, 1);
        continue;
      }
      const t = fx.age / fx.maxAge;
      const easeOut = 1 - Math.pow(1 - t, 3);
      fx.ringMesh.scale.setScalar(0.35 + easeOut * fx.maxRadius);
      fx.ringMat.opacity = (1 - t) * 0.95;

      fx.bubbleMesh.scale.setScalar(0.55 + easeOut * fx.maxRadius * 1.15);
      fx.bubbleMat.uniforms.uProgress.value = t;

      fx.slashesGroup.scale.setScalar(0.5 + easeOut * 1.45);
      fx.slashMat.opacity = Math.max(0, 1 - Math.pow(t, 1.4));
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

      s.vel.y -= 9.5 * dt;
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
    this.plannedBoltIds.clear();

    for (const fx of this.impactEffects) {
      this.scene.remove(fx.group);
      fx.ringMat.dispose();
      fx.bubbleMat.dispose();
      fx.slashMat.dispose();
    }
    this.impactEffects.length = 0;

    for (let i = 0; i < this.specks.length; i++) {
      this.specks[i].active = false;
      this.darkSpeckMesh.setMatrixAt(i, this.zeroMat);
      this.brightSpeckMesh.setMatrixAt(i, this.zeroMat);
    }
    this.darkSpeckMesh.instanceMatrix.needsUpdate = true;
    this.brightSpeckMesh.instanceMatrix.needsUpdate = true;
  }
}

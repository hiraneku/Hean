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

interface HitRing {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  coreMesh: THREE.Mesh;
  coreMat: THREE.MeshBasicMaterial;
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
 * Exact 100% Mobile-Safe Regular Honeycomb Hex Shield Shader (matches reference2.mp4 & reference.mp4!):
 * - Mathematically exact pointy-top regular hexagon SDF (`max(dot(abs(p), vec2(0.5, 0.8660254)), abs(p.x))`)
 *   paired with exact axial hex tiling (`center = vec2(q + 0.5*r, r * 0.8660254)`).
 * - Strictly spec-compliant WebGL smoothstep(lo, hi, x) with lo < hi EVERYWHERE (fixes ARM Mali/Adreno GPU bugs!).
 * - 6 DISTINCT honeycomb cell layout PATTERNS (uPattern = 0..5) using crisp regular hexagons!
 * - Staggered per-hex pop-in (0 -> 1) on spawn and per-hex in-place shrink (1 -> 0) on fade!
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

  // Exact pointy-top axial hex tiling with flat-to-flat unit spacing = 1.0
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

  // Exact regular pointy-top hexagon SDF: 0.0 at center, 0.5 at all 6 straight edges & all 6 vertices!
  float hexDist(vec2 p) {
    p = abs(p);
    return max(dot(p, vec2(0.5, 0.8660254)), p.x);
  }

  // 6 DISTINCT video-authentic honeycomb cell layout patterns (all made of crisp regular hexagons!)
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
      // Pattern 0: Classic 4x4 staggered honeycomb block (zoom_v2_f179 bottom-left!)
      bool box = (col >= -1.5 && col <= 1.5 && row >= -1.5 && row <= 1.5);
      if (box && abs(col) > 0.9 && abs(row) > 0.9 && rnd < 0.35) return false;
      return box;
    } else if (pat < 1.5) {
      // Pattern 1: Wide 2-row horizontal strip / wing bar (zoom_v2_f179 top-center!)
      bool strip = (row >= -0.5 && row <= 1.5 && col >= -2.0 && col <= 1.5);
      if (row > 0.5 && col < -1.2) return false;
      if (row < 0.5 && col > 1.2) return false;
      return strip;
    } else if (pat < 2.5) {
      // Pattern 2: Diagonal L-Wing / Chevron cluster (zoom_v2_f193 lower-left!)
      bool arm1 = (row >= -1.5 && row <= 0.5 && col >= -1.5 && col <= 0.5);
      bool arm2 = (row >= -0.5 && row <= 1.5 && col >= 0.0 && col <= 2.0);
      return (arm1 || arm2) && hexRing <= 2.1;
    } else if (pat < 3.5) {
      // Pattern 3: Stepped asymmetric 3-row staircase patch (zoom_v2_f179 middle-right!)
      if (row < -1.5 || row > 1.5) return false;
      if (row > 0.5) return (col >= -1.5 && col <= 1.5);
      if (row > -0.5) return (col >= -1.0 && col <= 1.5);
      return (col >= -0.5 && col <= 1.5);
    } else if (pat < 4.5) {
      // Pattern 4: Tight 5-to-7 hex rosette / flower cluster (zoom_v2_f148 left!)
      if (hexRing <= 0.5) return true;
      if (hexRing <= 1.5) return rnd > 0.16;
      return false;
    } else {
      // Pattern 5: Tall vertical staggered shield column (zoom_v2_f179 bottom-right!)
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

    // Individual-cell SPAWN (0 -> 1) & DESPAWN (1 -> 0 in-place shrink!)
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

    // Exact regular hexagon distance: 0 at center, 0.5 at outer edge (small 0.04 gap between neighbor hexes!)
    float d = hexDist(localP);
    if (d > 0.495) discard;

    // 100% mobile-safe ascending smoothsteps ONLY (lo < hi everywhere!)
    float outerCut = 1.0 - smoothstep(0.455, 0.490, d);
    float crispRim = smoothstep(0.355, 0.415, d) * outerCut;
    float interior = 1.0 - smoothstep(0.365, 0.415, d);
    float innerBevel = smoothstep(0.24, 0.37, d) * interior;
    float outerHalo = smoothstep(0.30, 0.43, d) * (1.0 - smoothstep(0.45, 0.495, d));

    float diagSheen = smoothstep(0.5, 0.95, sin((cellCenter.x + cellCenter.y) * 1.4 - uAge * 7.5 + uSeed));
    float cellGlow = 0.88 + 0.14 * sin(uAge * 13.0 + cellRand * 6.2831);

    // Luminous icy-cyan crystal glass + bright pure-white-cyan glowing hexagonal edges!
    vec3 rimCol = mix(vec3(0.95, 1.12, 1.24), vec3(1.80, 1.90, 2.0), uHitFlash);
    vec3 fillCol = mix(uColor * 0.88, vec3(1.38, 1.58, 1.85), uHitFlash * 0.72);
    vec3 haloCol = uColor * 1.3;

    vec3 col =
      fillCol * interior * (0.44 + innerBevel * 0.36 + diagSheen * 0.20) +
      rimCol * crispRim * (1.42 + uHitFlash * 0.95) +
      haloCol * outerHalo * 0.55;
    col *= cellGlow;

    float alpha = (interior * 0.34 + crispRim * 0.96 + outerHalo * 0.32) * smoothstep(0.08, 0.24, cellScale);
    if (uShatter > 0.5) {
      float t = clamp(uAge / max(0.01, uMaxAge), 0.0, 1.0);
      alpha *= (1.0 - t);
      col = mix(col, vec3(1.6, 1.75, 1.95), (1.0 - t) * 0.5);
    }

    if (alpha < 0.015) discard;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.99));
  }
`;

export class HexShieldSystem {
  private scene: THREE.Scene;
  private barriers: HexBarrier[] = [];
  private hitRings: HitRing[] = [];
  private specks: HitSpeck[] = [];

  private quadGeo: THREE.PlaneGeometry;
  private ringGeo: THREE.RingGeometry;
  private coreGeo: THREE.CircleGeometry;
  private darkSpeckMesh: THREE.InstancedMesh;
  private brightSpeckMesh: THREE.InstancedMesh;
  private readonly maxSpecks = 160;

  private dummy = new THREE.Object3D();
  private zeroMat = new THREE.Matrix4().makeScale(0, 0, 0);
  private plannedBoltIds = new Set<number>();
  private lastPattern = -1;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.quadGeo = new THREE.PlaneGeometry(1, 1);
    this.ringGeo = new THREE.RingGeometry(0.75, 1.0, 32);
    this.coreGeo = new THREE.CircleGeometry(0.5, 20);

    const speckGeo = new THREE.BoxGeometry(0.13, 0.13, 0.13);
    const darkMat = new THREE.MeshBasicMaterial({ color: 0x181a20 });
    const brightMat = new THREE.MeshBasicMaterial({
      color: 0xffeaf8,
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
   * Smart & Adaptive Safety-Perimeter Proactive Defense Planner:
   * - Shield dome sits at the sweet-spot medium distance (`5.2m - 8.2m` around the defender!).
   * - Blocks ALL enemy attacks entering the defender's protective safety perimeter (`threatRadius = 11.5m`),
   *   even shots skimming near the player's safety zone, creating a vibrant multi-panel honeycomb array!
   * - Reuses existing panels when already covering a shot's ray, guarantees ZERO overlap & varied patterns!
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

    // Smart anticipation window (5.0m..40m away)
    if (distToDefender > 40 || distToDefender < 4.0) return false;
    const along = toDefender.dot(dir);
    if (along <= 0) return false;

    const closestPt = boltPos.clone().addScaledVector(dir, along);
    const missDist = closestPt.distanceTo(defenderPos);

    // Wide protective safety zone (`11.5m`): blocks nearby attacks around player's safe boundary!
    const threatRadius = 11.5;
    if (missDist > threatRadius) return false;

    // 1. Reuse if an active panel ALREADY covers this bolt's flight ray!
    for (const b of this.barriers) {
      if (b.shatter || b.team !== team) continue;
      if (this.rayHitsPanel(boltPos, dir, distToDefender + 6, b)) {
        this.plannedBoltIds.add(boltId);
        b.maxAge = Math.max(b.maxAge, b.age + 0.58);
        return false;
      }
    }

    // 2. Place compact hexagonal panel on a clean medium dome (`5.2m - 8.2m` around defender)
    //    directly along the incoming bolt's flight ray!
    const desiredShellDist = 5.4 + Math.random() * 2.8; // 5.4m .. 8.2m sweet spot!
    const shellSq = desiredShellDist * desiredShellDist;
    const perpSq = Math.min(missDist * missDist, shellSq * 0.72);
    const rayBack = Math.sqrt(Math.max(1.2, shellSq - perpSq));
    const baseT = Math.max(2.0, along - rayBack);

    const panelSize = 3.05 + (Math.random() - 0.5) * 0.55; // crisp ~2.8-3.3m hexagonal cluster!
    const minSpacing = Math.max(3.15, panelSize * 1.02);

    // Search along bolt's actual ray (keeping panel comfortably within 4.5m..10.5m around defender!)
    const candidateOffsets = [0, -1.6, 1.6, -3.0, 3.0, -4.5];
    let chosenPos: THREE.Vector3 | null = null;
    for (const off of candidateOffsets) {
      const t = baseT + off;
      if (t < 1.5 || t > along - 1.5) continue;
      const cand = boltPos.clone().addScaledVector(dir, t);
      if (cand.y < 1.6) cand.y = 1.6;
      const dDef = cand.distanceTo(defenderPos);
      if (dDef < 4.4 || dDef > 11.5) continue;
      if (this.isClearOfActivePanels(cand, minSpacing, team)) {
        chosenPos = cand;
        break;
      }
    }

    if (!chosenPos) {
      const basePt = boltPos.clone().addScaledVector(dir, Math.max(2.0, along - 5.8));
      const upRef = Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      const t1 = new THREE.Vector3().crossVectors(dir, upRef).normalize();
      const t2 = new THREE.Vector3().crossVectors(dir, t1).normalize();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const cand = basePt.clone().addScaledVector(t1, Math.cos(a) * 1.05).addScaledVector(t2, Math.sin(a) * 1.05);
        if (cand.y < 1.6) cand.y = 1.6;
        if (this.isClearOfActivePanels(cand, minSpacing * 0.92, team)) {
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
      duration: 1.05 + Math.random() * 0.35,
      color,
      shatter: false,
      pattern: this.pickNextPattern(),
    });
    this.plannedBoltIds.add(boltId);

    // Adaptive constellation flank panel so multiple different hex patterns guard the safety perimeter!
    const teamCount = this.countTeamPanels(team);
    if (teamCount < 5) {
      const flankNormal = chosenPos.clone().sub(defenderPos).normalize();
      const upRef = Math.abs(flankNormal.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      const right = new THREE.Vector3().crossVectors(flankNormal, upRef).normalize();
      const up = new THREE.Vector3().crossVectors(right, flankNormal).normalize();
      const side = Math.random() > 0.5 ? 1 : -1;
      const flankDir = flankNormal
        .clone()
        .addScaledVector(right, side * (0.46 + Math.random() * 0.28))
        .addScaledVector(up, (Math.random() - 0.32) * 0.42)
        .normalize();
      const flankDist = 5.4 + Math.random() * 2.8;
      const flankPos = defenderPos.clone().addScaledVector(flankDir, flankDist);
      if (flankPos.y > 1.8 && this.isClearOfActivePanels(flankPos, minSpacing, team)) {
        this.createPanel(flankPos, panelNormal, {
          team,
          scale: panelSize * (0.86 + Math.random() * 0.22),
          duration: 0.95 + Math.random() * 0.32,
          color,
          shatter: false,
          pattern: this.pickNextPattern(),
        });
      }
    }

    return true;
  }

  /**
   * TRUE 3D PHYSICAL INTERCEPT CHECK:
   * Blocks a bolt when its swept segment [prevPos -> nextPos] hits an active Hex Shield panel!
   */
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

      if (radialDist <= b.radius + boltRadius * 0.85 && t < bestT) {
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
      this.spawnShieldHitVfx(bestHit.point, bestHit.normal);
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
    const scale = opts.scale ?? 3.1;
    const duration = opts.duration ?? 0.95;
    const shatter = !!opts.shatter;
    const minSpacing = opts.minSpacing ?? Math.max(3.1, scale * 1.02);
    const n = normal.clone().normalize();
    let finalPos = position.clone();

    if (!shatter && !this.isClearOfActivePanels(finalPos, minSpacing, team)) {
      const anchor = opts.anchorCenter;
      const shellR = opts.shellRadius ?? (anchor ? position.distanceTo(anchor) : 6.2);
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
        if (cand.y < 1.6) cand.y = 1.6;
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
      this.spawnShieldHitVfx(finalPos, n, opts.sparkCount ?? 22, true);
    }

    return finalPos;
  }

  public spawnShieldHitVfx(
    pos: THREE.Vector3,
    normal: THREE.Vector3,
    speckCount = 14,
    heavy = false
  ): void {
    const n = normal.clone().normalize();
    const hitPos = pos.clone().addScaledVector(n, 0.14);

    const ringMat = new THREE.MeshBasicMaterial({
      color: heavy ? 0xa0f6ff : 0xfff2cc,
      transparent: true,
      opacity: 0.94,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ringMesh = new THREE.Mesh(this.ringGeo, ringMat);
    ringMesh.position.copy(hitPos);
    ringMesh.lookAt(hitPos.clone().add(n));
    ringMesh.scale.setScalar(0.24);
    ringMesh.renderOrder = 14;
    this.scene.add(ringMesh);

    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coreMesh = new THREE.Mesh(this.coreGeo, coreMat);
    coreMesh.position.copy(hitPos);
    coreMesh.lookAt(hitPos.clone().add(n));
    coreMesh.scale.setScalar(heavy ? 1.05 : 0.52);
    coreMesh.renderOrder = 15;
    this.scene.add(coreMesh);

    this.hitRings.push({
      mesh: ringMesh,
      mat: ringMat,
      coreMesh,
      coreMat,
      age: 0,
      maxAge: heavy ? 0.24 : 0.13,
      maxRadius: heavy ? 3.0 : 1.15,
    });

    const upRef = Math.abs(n.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const t1 = new THREE.Vector3().crossVectors(n, upRef).normalize();
    const t2 = new THREE.Vector3().crossVectors(n, t1).normalize();

    let spawned = 0;
    for (let i = 0; i < this.specks.length && spawned < speckCount; i++) {
      const s = this.specks[i];
      if (s.active) continue;

      const a = Math.random() * Math.PI * 2;
      const radialSpeed = (heavy ? 10 : 5.2) + Math.random() * (heavy ? 18 : 10.5);
      const outSpeed = (heavy ? 7 : 3.0) + Math.random() * 6.0;

      s.active = true;
      s.pos.copy(hitPos).addScaledVector(t1, (Math.random() - 0.5) * 0.35).addScaledVector(t2, (Math.random() - 0.5) * 0.35);
      s.vel
        .copy(n)
        .multiplyScalar(outSpeed)
        .addScaledVector(t1, Math.cos(a) * radialSpeed)
        .addScaledVector(t2, Math.sin(a) * radialSpeed);
      s.age = 0;
      s.maxAge = 0.22 + Math.random() * 0.26;
      s.bright = spawned % 3 === 0;
      s.size = s.bright ? 0.55 + Math.random() * 0.55 : 0.65 + Math.random() * 0.72;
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

    for (let i = this.hitRings.length - 1; i >= 0; i--) {
      const r = this.hitRings[i];
      r.age += dt;
      if (r.age >= r.maxAge) {
        this.scene.remove(r.mesh);
        this.scene.remove(r.coreMesh);
        r.mat.dispose();
        r.coreMat.dispose();
        this.hitRings.splice(i, 1);
        continue;
      }
      const t = r.age / r.maxAge;
      const easeOut = 1 - Math.pow(1 - t, 3);
      r.mesh.scale.setScalar(0.24 + easeOut * r.maxRadius);
      r.mat.opacity = (1 - t) * 0.94;
      r.coreMesh.scale.setScalar((1 - t * 0.65) * 0.62);
      r.coreMat.opacity = Math.max(0, 1 - t * 1.8);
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

    for (const r of this.hitRings) {
      this.scene.remove(r.mesh);
      this.scene.remove(r.coreMesh);
      r.mat.dispose();
      r.coreMat.dispose();
    }
    this.hitRings.length = 0;

    for (let i = 0; i < this.specks.length; i++) {
      this.specks[i].active = false;
      this.darkSpeckMesh.setMatrixAt(i, this.zeroMat);
      this.brightSpeckMesh.setMatrixAt(i, this.zeroMat);
    }
    this.darkSpeckMesh.instanceMatrix.needsUpdate = true;
    this.brightSpeckMesh.instanceMatrix.needsUpdate = true;
  }
}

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
 * Exact video-faithful glowing honeycomb Hex Shield shader (matches zoom_v2_f148/f179/f193/f232!):
 * - Irregular cluster of ~10-15 crisp interlocking hexagons (organic honeycomb patch, NOT a solid disc!)
 * - Luminous icy-cyan-white rim outlines with soft additive outer glow
 * - Individual hex cells ripple open (scale 0->1) on SPAWN and shrink individually in-place (1->0) on DESPAWN!
 */
const HEX_FRAG = /* glsl */ `
  uniform float uAge;
  uniform float uMaxAge;
  uniform float uHitFlash;
  uniform float uShatter;
  uniform float uSeed;
  uniform vec3 uColor;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  // Exact pointy-top hex grid coordinates: returns (localXY inside hex, cellID)
  vec4 hexCoords(vec2 uv) {
    vec2 r = vec2(1.0, 1.7320508);
    vec2 h = r * 0.5;
    vec2 a = mod(uv, r) - h;
    vec2 b = mod(uv - h, r) - h;
    vec2 gv = dot(a, a) < dot(b, b) ? a : b;
    vec2 id = floor((uv - gv) * 2.0 + 0.5);
    return vec4(gv.x, gv.y, id.x, id.y);
  }

  // Signed distance to unit hexagon border (0 at center, 0.5 at edge)
  float hexDist(vec2 p) {
    p = abs(p);
    float c = dot(p, normalize(vec2(1.0, 1.7320508)));
    return max(c, p.x);
  }

  void main() {
    // Centered coordinates scaled for ~4x4 honeycomb cells across the quad
    vec2 p = (vUv - 0.5) * 4.35;
    vec4 hc = hexCoords(p);
    vec2 gv = hc.xy;
    vec2 cellId = hc.zw;

    // Cell center in p-space so we shape an organic ~10-15 hex honeycomb cluster!
    vec2 cellCenter = p - gv;
    float cellRad = length(cellCenter);
    float cellRand = hash21(cellId + uSeed * 13.7);

    // Keep core cells + organic perimeter cells (creates exact jagged honeycomb cluster shape from reference2.mp4!)
    float maxClusterR = 1.48 + (cellRand - 0.5) * 0.55;
    if (cellRad > maxClusterR) discard;
    if (cellRad > 1.05 && cellRand < 0.24) discard;

    // Individual-cell SPAWN (staggered pop-in 0 -> 1) and DESPAWN (individual hexes shrink in-place 1 -> 0!)
    float spawnDuration = 0.13;
    float fadeDuration = 0.26;

    // Center cells pop in slightly first, outer cells follow milliseconds later (zoom_v2_f148!)
    float spawnDelay = clamp(cellRad * 0.035 + cellRand * 0.025, 0.0, 0.075);
    float spawnT = clamp((uAge - spawnDelay) / spawnDuration, 0.0, 1.0);
    // Slight elastic pop overshoot on spawn
    float spawnScale = smoothstep(0.0, 0.75, spawnT) * (1.0 + sin(spawnT * 3.14159) * 0.08);

    // On fade-out, each hex cell shrinks individually in-place into tiny separated mini-hexes (zoom_v2_f179/f232!)
    float timeLeft = uMaxAge - uAge;
    float fadeDelay = cellRand * 0.09;
    float despawnT = clamp((timeLeft - fadeDelay) / fadeDuration, 0.0, 1.0);
    float despawnScale = smoothstep(0.0, 1.0, despawnT);

    float cellScale = spawnScale * despawnScale;
    if (cellScale < 0.08) discard;

    // Shatter fracture displacement if broken by Cataclysm Orb / Giant Beam
    vec2 localP = gv / max(0.08, cellScale);
    if (uShatter > 0.5) {
      float t = clamp(uAge / max(0.01, uMaxAge), 0.0, 1.0);
      localP += normalize(cellCenter + vec2(0.001)) * t * 0.55;
    }

    float d = hexDist(localP); // 0 at center, 0.5 at outer border

    // Soft outer cyan glow halo around each individual hexagon edge!
    float outerHalo = smoothstep(0.56, 0.45, d) * smoothstep(0.32, 0.46, d);
    // Crisp bright white-cyan hexagon wireframe rim (zoom_v2_f148/f179!)
    float crispRim = smoothstep(0.37, 0.45, d) * smoothstep(0.505, 0.465, d);
    // Translucent icy-cyan glass interior fill
    float interior = smoothstep(0.46, 0.40, d);

    // Subtle shimmering highlight wave across cells
    float shimmer = 0.88 + 0.12 * sin(uAge * 14.0 + cellRand * 6.2831);

    // Color palette: luminous icy-cyan core + pure-white glowing borders + hit flash boost!
    vec3 rimCol = mix(vec3(0.86, 0.99, 1.0), vec3(1.55, 1.65, 1.80), uHitFlash);
    vec3 fillCol = mix(uColor * 0.82, vec3(1.25, 1.45, 1.65), uHitFlash * 0.75);
    vec3 haloCol = uColor * 1.15;

    vec3 col = fillCol * interior * 0.48 + rimCol * crispRim * (1.28 + uHitFlash * 0.9) + haloCol * outerHalo * 0.55;
    col *= shimmer;

    float alpha = (interior * 0.30 + crispRim * 0.94 + outerHalo * 0.34) * smoothstep(0.08, 0.25, cellScale);
    if (uShatter > 0.5) {
      float t = clamp(uAge / max(0.01, uMaxAge), 0.0, 1.0);
      alpha *= (1.0 - t);
      col = mix(col, vec3(1.5, 1.6, 1.75), (1.0 - t) * 0.45);
    }

    if (alpha < 0.015) discard;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.98));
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

  // Track which bolts already triggered a proactive shield so we don't spawn duplicates for the same bolt
  private plannedBoltIds = new Set<number>();

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.quadGeo = new THREE.PlaneGeometry(1, 1);
    this.ringGeo = new THREE.RingGeometry(0.76, 1.0, 28);
    this.coreGeo = new THREE.CircleGeometry(0.5, 18);

    // Tiny crisp dark charcoal/black impact specks + bright pinkish-white spark glints (zoom_v2_f179/f193/f232!)
    const speckGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
    const darkMat = new THREE.MeshBasicMaterial({ color: 0x1a1c22 });
    const brightMat = new THREE.MeshBasicMaterial({
      color: 0xffe8f6,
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

  /**
   * Smart & Adaptive Proactive Defense Planner:
   * - Evaluates whether an incoming bolt ACTUALLY threatens the target (`closestDist <= threatRadius`).
   * - If the bolt is flying wide/missing, does NOTHING (no phantom shields, no phantom blocks!).
   * - If an existing active Hex Panel ALREADY intercepts the bolt's flight line, reuses it!
   * - Otherwise materializes a non-overlapping Hex Panel directly along the bolt's real trajectory
   *   slightly ahead of the bolt (`0.09s-0.16s` lead), creating an organic multi-panel constellation
   *   around the character just like reference2.mp4 @ 5.43s-8.58s!
   */
  public planDefenseForThreat(
    defenderPos: THREE.Vector3,
    boltId: number,
    boltPos: THREE.Vector3,
    boltVel: THREE.Vector3,
    team: Team,
    color = 0x76e6ff
  ): boolean {
    if (this.plannedBoltIds.has(boltId)) return false;

    const speed = boltVel.length();
    if (speed < 1) return false;
    const dir = boltVel.clone().divideScalar(speed);
    const toDefender = defenderPos.clone().sub(boltPos);
    const distToDefender = toDefender.length();

    // Only react to threats within smart lookahead window (10m..46m away) and genuinely heading toward defender
    if (distToDefender > 46 || distToDefender < 4.5) return false;
    const along = toDefender.dot(dir);
    if (along <= 0) return false; // already passed!

    // Closest point of approach to defender along bolt's actual ray
    const closestPt = boltPos.clone().addScaledVector(dir, along);
    const missDist = closestPt.distanceTo(defenderPos);

    // Wide shots (> 9.2m off-axis) are NOT blocked — they whiz past naturally like in reference2.mp4!
    const threatRadius = 9.2;
    if (missDist > threatRadius) return false;

    // 1. Check if ANY existing active panel for this team ALREADY intercepts this bolt's ray!
    for (const b of this.barriers) {
      if (b.shatter || b.team !== team) continue;
      if (this.rayHitsPanel(boltPos, dir, distToDefender + 6, b)) {
        this.plannedBoltIds.add(boltId);
        // Slightly extend panel life so it stays up until the bolt slams into it
        b.maxAge = Math.max(b.maxAge, b.age + 0.55);
        return false;
      }
    }

    // 2. Place a crisp compact honeycomb shield directly ON this bolt's trajectory at a smart shell distance!
    // Put panel slightly ahead of the bolt (0.08s..0.15s before impact) so player sees it materialize right in front!
    const leadDist = THREE.MathUtils.clamp(speed * 0.11, 8.5, 16.5);
    const desiredT = Math.max(3.5, Math.min(along - 4.2, leadDist));
    const panelSize = 3.25 + (Math.random() - 0.5) * 0.55; // exact compact size relative to player (zoom_v2_f179!)
    const minSpacing = Math.max(3.45, panelSize * 1.06);

    // Search along the bolt's actual ray first so the panel STILL physically blocks THIS bolt with ZERO overlap!
    const candidateOffsets = [0, -2.6, 2.6, -5.0, 5.0, -7.2];
    let chosenPos: THREE.Vector3 | null = null;
    for (const off of candidateOffsets) {
      const t = desiredT + off;
      if (t < 2.0 || t > along - 3.6) continue;
      const cand = boltPos.clone().addScaledVector(dir, t);
      if (cand.y < 1.8) cand.y = 1.8;
      if (this.isClearOfActivePanels(cand, minSpacing, team)) {
        chosenPos = cand;
        break;
      }
    }

    if (!chosenPos) {
      // Fallback: place slightly offset tangent to the bolt's ray (within panel radius so it still blocks cleanly)
      const basePt = boltPos.clone().addScaledVector(dir, Math.max(3.0, along - 6.5));
      const upRef = Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      const t1 = new THREE.Vector3().crossVectors(dir, upRef).normalize();
      const t2 = new THREE.Vector3().crossVectors(dir, t1).normalize();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const cand = basePt.clone().addScaledVector(t1, Math.cos(a) * 1.1).addScaledVector(t2, Math.sin(a) * 1.1);
        if (cand.y < 1.8) cand.y = 1.8;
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
    });
    this.plannedBoltIds.add(boltId);

    // Adaptive constellation polish: if fewer than 3 shields are currently up during an active volley,
    // materialize 1 subtle flank guard panel slightly offset on the defense dome (zero overlap)
    // so defense reads as a smart living multi-panel array like reference2.mp4!
    const teamCount = this.countTeamPanels(team);
    if (teamCount < 4) {
      const flankNormal = chosenPos.clone().sub(defenderPos).normalize();
      const upRef = Math.abs(flankNormal.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      const right = new THREE.Vector3().crossVectors(flankNormal, upRef).normalize();
      const up = new THREE.Vector3().crossVectors(right, flankNormal).normalize();
      const side = Math.random() > 0.5 ? 1 : -1;
      const flankDir = flankNormal
        .clone()
        .addScaledVector(right, side * (0.42 + Math.random() * 0.25))
        .addScaledVector(up, (Math.random() - 0.35) * 0.38)
        .normalize();
      const flankDist = THREE.MathUtils.clamp(chosenPos.distanceTo(defenderPos) + (Math.random() - 0.5) * 2.0, 6.2, 11.2);
      const flankPos = defenderPos.clone().addScaledVector(flankDir, flankDist);
      if (flankPos.y > 2.2 && this.isClearOfActivePanels(flankPos, minSpacing, team)) {
        this.createPanel(flankPos, panelNormal, {
          team,
          scale: panelSize * (0.85 + Math.random() * 0.2),
          duration: 0.95 + Math.random() * 0.3,
          color,
          shatter: false,
        });
      }
    }

    return true;
  }

  /**
   * TRUE 3D PHYSICAL INTERCEPT CHECK:
   * A projectile is ONLY blocked when its swept segment [prevPos -> nextPos] actually hits
   * an active Hex Shield panel's physical 3D face!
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
      // Ignore panels that are already almost completely faded out
      if (b.maxAge - b.age < 0.05) continue;

      const denom = dir.dot(b.normal);
      if (Math.abs(denom) < 0.08) continue;

      const t = b.pos.clone().sub(prevPos).dot(b.normal) / denom;
      if (t < -boltRadius * 1.2 || t > segLen + boltRadius * 1.2) continue;

      const hitPt = prevPos.clone().addScaledVector(dir, THREE.MathUtils.clamp(t, 0, segLen));
      const radialDist = hitPt.distanceTo(b.pos);

      // Physical panel hitbox matches visible honeycomb patch radius!
      if (radialDist <= b.radius + boltRadius * 0.75 && t < bestT) {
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
      // Brighten impacted hex cells & refresh lifetime briefly
      hitBarrier.hitFlash = 1.0;
      hitBarrier.maxAge = Math.max(hitBarrier.maxAge, hitBarrier.age + 0.42);
      // Spawn exact video-faithful small shield hit VFX (NO explosion!)
      this.spawnShieldHitVfx(bestHit.point, bestHit.normal);
      return bestHit;
    }

    return null;
  }

  /**
   * Direct spawn (used for Shield Shatter on Cataclysm Orb / Giant Beam, or Boss barrier block).
   */
  public spawnCluster(
    position: THREE.Vector3,
    normal: THREE.Vector3,
    opts: SpawnBarrierOptions = {}
  ): THREE.Vector3 {
    const team: Team = opts.team ?? 'player';
    const scale = opts.scale ?? 3.4;
    const duration = opts.duration ?? 0.9;
    const shatter = !!opts.shatter;
    const minSpacing = opts.minSpacing ?? Math.max(3.6, scale * 1.08);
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
                  .addScaledVector(t1, Math.cos(a) * 0.55)
                  .addScaledVector(t2, Math.sin(a) * 0.55)
                  .normalize()
                  .multiplyScalar(shellR)
              )
          : position.clone().addScaledVector(t1, Math.cos(a) * minSpacing).addScaledVector(t2, Math.sin(a) * minSpacing);
        if (cand.y < 1.8) cand.y = 1.8;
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
      color: opts.color ?? 0x76e6ff,
      shatter,
    });

    if (shatter) {
      this.spawnShieldHitVfx(finalPos, n, opts.sparkCount ?? 22, true);
    }

    return finalPos;
  }

  /**
   * EXACT small-bolt Hex Shield hit VFX from reference2.mp4 (zoom_v2_f179/f183/f193/f232):
   * - NO fireball explosion!
   * - Crisp white-gold contact flash + thin expanding luminous ring (~1.15m)
   * - Tiny dark charcoal ember chips + tiny bright pinkish-white glint specks scattering outward!
   */
  public spawnShieldHitVfx(
    pos: THREE.Vector3,
    normal: THREE.Vector3,
    speckCount = 14,
    heavy = false
  ): void {
    const n = normal.clone().normalize();
    const hitPos = pos.clone().addScaledVector(n, 0.14);

    // 1. Crisp expanding glowing white-gold impact ring + tiny contact core (zoom_v2_f193!)
    const ringMat = new THREE.MeshBasicMaterial({
      color: heavy ? 0x9cf4ff : 0xfff0c8,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ringMesh = new THREE.Mesh(this.ringGeo, ringMat);
    ringMesh.position.copy(hitPos);
    ringMesh.lookAt(hitPos.clone().add(n));
    ringMesh.scale.setScalar(0.25);
    ringMesh.renderOrder = 14;
    this.scene.add(ringMesh);

    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coreMesh = new THREE.Mesh(this.coreGeo, coreMat);
    coreMesh.position.copy(hitPos);
    coreMesh.lookAt(hitPos.clone().add(n));
    coreMesh.scale.setScalar(heavy ? 1.1 : 0.55);
    coreMesh.renderOrder = 15;
    this.scene.add(coreMesh);

    this.hitRings.push({
      mesh: ringMesh,
      mat: ringMat,
      coreMesh,
      coreMat,
      age: 0,
      maxAge: heavy ? 0.24 : 0.14,
      maxRadius: heavy ? 3.2 : 1.25,
    });

    // 2. Tiny dark charcoal chips + bright pink-white glint specks bursting off shield face!
    const upRef = Math.abs(n.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const t1 = new THREE.Vector3().crossVectors(n, upRef).normalize();
    const t2 = new THREE.Vector3().crossVectors(n, t1).normalize();

    let spawned = 0;
    for (let i = 0; i < this.specks.length && spawned < speckCount; i++) {
      const s = this.specks[i];
      if (s.active) continue;

      const a = Math.random() * Math.PI * 2;
      const radialSpeed = (heavy ? 10 : 5.5) + Math.random() * (heavy ? 18 : 11);
      const outSpeed = (heavy ? 7 : 3.2) + Math.random() * 6.5;

      s.active = true;
      s.pos.copy(hitPos).addScaledVector(t1, (Math.random() - 0.5) * 0.4).addScaledVector(t2, (Math.random() - 0.5) * 0.4);
      s.vel
        .copy(n)
        .multiplyScalar(outSpeed)
        .addScaledVector(t1, Math.cos(a) * radialSpeed)
        .addScaledVector(t2, Math.sin(a) * radialSpeed);
      s.age = 0;
      s.maxAge = 0.22 + Math.random() * 0.28;
      s.bright = spawned % 3 === 0; // ~1/3 bright pinkish-white glints, ~2/3 tiny dark specks (zoom_v2_f179/f232!)
      s.size = s.bright ? 0.55 + Math.random() * 0.55 : 0.65 + Math.random() * 0.75;
      spawned++;
    }
  }

  private createPanel(
    pos: THREE.Vector3,
    normal: THREE.Vector3,
    opts: { team: Team; scale: number; duration: number; color: number; shatter: boolean }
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
        uHitFlash: { value: opts.shatter ? 1.0 : 0.25 },
        uShatter: { value: opts.shatter ? 1.0 : 0.0 },
        uSeed: { value: seed },
        uColor: { value: new THREE.Color(opts.color) },
      },
      vertexShader: HEX_VERT,
      fragmentShader: HEX_FRAG,
    });

    const mesh = new THREE.Mesh(this.quadGeo, mat);
    mesh.position.copy(pos);
    mesh.scale.setScalar(opts.scale);
    mesh.lookAt(pos.clone().add(normal));
    mesh.rotateZ(Math.random() * Math.PI * 2);
    mesh.renderOrder = 12;
    this.scene.add(mesh);

    this.barriers.push({
      mesh,
      mat,
      pos: pos.clone(),
      normal: normal.clone().normalize(),
      radius: opts.scale * 0.44,
      team: opts.team,
      age: 0,
      maxAge: opts.duration,
      hitFlash: opts.shatter ? 1.0 : 0.25,
      shatter: opts.shatter,
      driftVel: opts.shatter ? normal.clone().multiplyScalar(-9.5) : new THREE.Vector3(),
      seed,
    });

    // Hard cap: keep up to 16 crisp non-overlapping honeycomb panels active at once
    if (this.barriers.length > 16) {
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
    // 1. Update Hex Panels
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

    // Keep plannedBoltIds bounded
    if (this.plannedBoltIds.size > 200) {
      this.plannedBoltIds.clear();
    }

    // 2. Update tiny shield impact flash rings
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
      r.mesh.scale.setScalar(0.25 + easeOut * r.maxRadius);
      r.mat.opacity = (1 - t) * 0.92;
      r.coreMesh.scale.setScalar((1 - t * 0.65) * 0.65);
      r.coreMat.opacity = Math.max(0, 1 - t * 1.8);
    }

    // 3. Update tiny dark & bright shield hit specks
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

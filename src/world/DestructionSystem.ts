import * as THREE from 'three';
import { isInsideFreezeZone, type FreezeTimeZone } from '../combat/CursedSpeech.ts';
import type { BoxObstacle } from '../types/game';

interface FlyingChunk {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  rot: THREE.Euler;
  angVel: THREE.Vector3;
  scale: THREE.Vector3;
  age: number;
  maxAge: number;
}

interface DustPuff {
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
  flatGround: boolean;
  color: number;
}

interface StaticSlab {
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
  scale: THREE.Vector3;
  age: number;
  maxAge: number;
}

interface GroundDustRing {
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  age: number;
  maxAge: number;
  startScale: number;
  maxScale: number;
}

interface ScorchDecal {
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  age: number;
  maxAge: number;
}

const GROUND_RING_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Wide flat floor-hugging anime dust shockwave ring (exact match to reference.mp4 f32-f42!)
const GROUND_RING_FRAG = /* glsl */ `
  uniform float uProgress;
  uniform float uSeed;
  varying vec2 vUv;

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  float noise1D(float x) {
    float i = floor(x);
    float f = fract(x);
    float u = f * f * (3.0 - 2.0 * f);
    return mix(hash11(i), hash11(i + 1.0), u);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = atan(p.y, p.x);
    float n1 = noise1D(ang * 5.0 + uSeed * 4.0);
    float n2 = noise1D(ang * 11.0 - uSeed * 7.0 + uProgress * 2.5);
    float wobble = (n1 * 0.6 + n2 * 0.4 - 0.5) * 0.16;

    float innerR = mix(0.22, 0.64, uProgress) + wobble;
    float outerR = mix(0.76, 0.98, uProgress) + wobble * 0.7;
    float band = smoothstep(innerR, innerR + 0.16, r) * (1.0 - smoothstep(outerR - 0.14, outerR, r));

    // Soft smoky rim breakup so it reads as creeping pale concrete floor dust
    float cloud = 0.62 + 0.38 * sin(ang * 7.0 + r * 9.0 + uSeed);
    float fade = smoothstep(0.0, 0.14, uProgress) * (1.0 - smoothstep(0.32, 1.0, uProgress));
    float alpha = band * cloud * fade * 0.56;
    if (alpha < 0.015) discard;

    vec3 col = mix(vec3(0.68, 0.66, 0.63), vec3(0.84, 0.81, 0.78), smoothstep(innerR, max(innerR + 0.05, outerR), r));
    gl_FragColor = vec4(col, alpha);
  }
`;

// Section 1D: Charred Impact Crater Burn + Glowing Molten Orange-Amber Fracture Cracks (fades over ~10s!)
const SCORCH_DECAL_FRAG = /* glsl */ `
  uniform float uAge;
  uniform float uMaxAge;
  uniform float uSeed;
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
    float sector = (ang + 3.14159265) / 6.2831853 * 13.0;
    float idx = floor(sector);
    float rnd = hash11(idx + uSeed * 17.1);
    float jagged = sin(r * 16.0 + rnd * 6.28) * 0.09;
    float localA = abs(fract(sector) - 0.5 + jagged) * 2.0;

    // Jagged radial fracture veins radiating from center burn
    float crackLen = 0.55 + rnd * 0.42;
    float crackWidth = mix(0.24, 0.03, clamp(r / max(0.08, crackLen), 0.0, 1.0));
    float crack = (1.0 - smoothstep(crackWidth * 0.25, crackWidth, localA)) * (1.0 - smoothstep(crackLen * 0.7, crackLen, r));

    // Irregular dark charred scorch blotch
    float scorchEdge = 0.72 + 0.18 * sin(ang * 5.0 + uSeed) + 0.09 * cos(ang * 9.0 - uSeed * 2.0);
    float scorch = 1.0 - smoothstep(scorchEdge * 0.35, scorchEdge, r);
    float hotCenter = 1.0 - smoothstep(0.0, 0.36, r);

    float t = clamp(uAge / max(0.01, uMaxAge), 0.0, 1.0);
    float emberHeat = (1.0 - smoothstep(0.06, 0.68, t)) * (0.85 + 0.15 * sin(uAge * 9.0 + rnd * 10.0));
    float fadeOut = 1.0 - smoothstep(0.68, 1.0, t);

    vec3 charCol = vec3(0.06, 0.05, 0.06);
    vec3 emberCol = mix(vec3(1.35, 0.32, 0.04), vec3(1.88, 1.25, 0.34), clamp(hotCenter + crack * 0.6, 0.0, 1.0));
    float glowMask = clamp((crack * 0.95 + hotCenter * 0.72) * emberHeat, 0.0, 1.0);

    vec3 col = mix(charCol, emberCol, glowMask);
    float alpha = clamp(max(scorch * 0.84, glowMask * 0.96), 0.0, 0.96) * fadeOut;
    if (alpha < 0.015) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Generates a soft layered anime smoke/dust cloud texture (matching reference.mp4 f88-f108 & reference2.mp4!).
 */
function createAnimeDustTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  const puffs: [number, number, number, number][] = [
    [128, 126, 98, 0.42],
    [84, 118, 72, 0.36],
    [172, 122, 74, 0.36],
    [126, 86, 66, 0.32],
    [112, 164, 70, 0.30],
    [158, 158, 62, 0.28],
    [82, 154, 56, 0.26],
    [128, 128, 56, 0.34],
  ];

  for (const [cx, cy, r, alpha] of puffs) {
    const grad = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
    grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
    grad.addColorStop(0.55, `rgba(232, 230, 226, ${alpha * 0.65})`);
    grad.addColorStop(1, 'rgba(205, 202, 198, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// A cosmetic fragment touching the lens can cover the entire arena even when
// the camera is outside all solid terrain. Keep its world scale away from the eye.
export function rubbleViewScale(eye: THREE.Vector3, centre: THREE.Vector3, radius: number): number {
  const inner = radius + .75;
  const outer = radius * 2.6 + 3.0;
  return THREE.MathUtils.smoothstep(eye.distanceToSquared(centre), inner * inner, outer * outer);
}

const BLOCK_SIZE = [1.12, .96, 1.12] as const;
const CHUNK_SIZE = [.94, .90, .94] as const;
const EDGE_SIZE = [1.9, 1.48, 1.9] as const;
const blockRadius = Math.hypot(...BLOCK_SIZE) * .5;
const chunkRadius = Math.hypot(...CHUNK_SIZE) * .5;
const edgeRadius = Math.hypot(...EDGE_SIZE) * .5;
const largestAxis = (scale: THREE.Vector3) => Math.max(scale.x, scale.y, scale.z);

export class DestructionSystem {
  private readonly maxStaticSlabs = 960;
  private readonly maxFlyingChunks = 380;
  private readonly maxEdgeBlocks = 48;
  private readonly maxDustPuffs = 240;

  private scene: THREE.Scene;
  private staticMesh: THREE.InstancedMesh;
  private flyingMesh: THREE.InstancedMesh;
  private edgeBlockMesh: THREE.InstancedMesh;
  private dustSprites: THREE.Sprite[] = [];
  private dustTex: THREE.CanvasTexture;
  private ringGeo: THREE.PlaneGeometry;
  private decalGeo: THREE.PlaneGeometry;
  private groundRings: GroundDustRing[] = [];
  private scorchDecals: ScorchDecal[] = [];
  private qualityScale = 1.0;
  private timeFreezeZone: FreezeTimeZone | null = null;

  private staticSlabs: StaticSlab[] = [];
  private flyingChunks: FlyingChunk[] = [];
  private edgeBlocks: FlyingChunk[] = [];
  private dustPuffs: DustPuff[] = [];

  private dummy = new THREE.Object3D();
  private zeroScaleMatrix = new THREE.Matrix4().makeScale(0, 0, 0);

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    const isMobile =
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0);

    // Sharp angular dark-charcoal concrete block/cube rubble (exact match to reference2.mp4 f48-f68 & reference.mp4 f28-f42!)
    const blockGeo = new THREE.BoxGeometry(...BLOCK_SIZE);
    const blockMat = new THREE.MeshStandardMaterial({
      color: 0x1b1e25,
      roughness: 0.86,
      metalness: 0.08,
      flatShading: true,
    });

    this.staticMesh = new THREE.InstancedMesh(blockGeo, blockMat, this.maxStaticSlabs);
    this.staticMesh.castShadow = !isMobile;
    this.staticMesh.receiveShadow = true;
    this.staticMesh.frustumCulled = false;
    scene.add(this.staticMesh);

    const chunkGeo = new THREE.BoxGeometry(...CHUNK_SIZE);
    this.flyingMesh = new THREE.InstancedMesh(chunkGeo, blockMat, this.maxFlyingChunks);
    this.flyingMesh.castShadow = !isMobile;
    this.flyingMesh.receiveShadow = false;
    this.flyingMesh.frustumCulled = false;
    scene.add(this.flyingMesh);

    // Section 2.3B: Heavy architectural falling monolith edge slabs (matches arena concrete monolith color!)
    const edgeBlockGeo = new THREE.BoxGeometry(...EDGE_SIZE);
    const edgeBlockMat = new THREE.MeshStandardMaterial({
      color: 0x3b424f,
      roughness: 0.8,
      metalness: 0.08,
      flatShading: true,
    });
    this.edgeBlockMesh = new THREE.InstancedMesh(edgeBlockGeo, edgeBlockMat, this.maxEdgeBlocks);
    this.edgeBlockMesh.castShadow = !isMobile;
    this.edgeBlockMesh.receiveShadow = true;
    this.edgeBlockMesh.frustumCulled = false;
    scene.add(this.edgeBlockMesh);

    this.ringGeo = new THREE.PlaneGeometry(2, 2);
    this.ringGeo.rotateX(-Math.PI / 2);
    this.decalGeo = new THREE.PlaneGeometry(2, 2);

    this.dustTex = createAnimeDustTexture();
    for (let i = 0; i < this.maxDustPuffs; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.dustTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        color: 0xc9c4bc,
      });
      const sp = new THREE.Sprite(mat);
      sp.visible = false;
      sp.renderOrder = 6;
      scene.add(sp);
      this.dustSprites.push(sp);

      this.dustPuffs.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        startScale: 1,
        maxScale: 4,
        rot: 0,
        rotSpeed: 0,
        age: 0,
        maxAge: 1,
        baseAlpha: 0.5,
        flatGround: false,
        color: 0xc9c4bc,
      });
    }

    for (let i = 0; i < this.maxStaticSlabs; i++) {
      this.staticMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }
    this.staticMesh.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < this.maxFlyingChunks; i++) {
      this.flyingChunks.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        rot: new THREE.Euler(),
        angVel: new THREE.Vector3(),
        scale: new THREE.Vector3(1, 1, 1),
        age: 0,
        maxAge: 3.0,
      });
      this.flyingMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }
    this.flyingMesh.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < this.maxEdgeBlocks; i++) {
      this.edgeBlocks.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        rot: new THREE.Euler(),
        angVel: new THREE.Vector3(),
        scale: new THREE.Vector3(1, 1, 1),
        age: 0,
        maxAge: 6.0,
      });
      this.edgeBlockMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }
    this.edgeBlockMesh.instanceMatrix.needsUpdate = true;
  }

  /**
   * Video-faithful Wall & Ground Impact Crater:
   * - WALL IMPACTS (`abs(n.y) < 0.45`): Jagged embedded dark stone blast pocket + cascading outward/downward boulder burst + billowing wall dust!
   * - GROUND IMPACTS: Compact dark-charcoal crushed rock crater mound + high-launching rock chips + wide pale anime dust ring!
   */
  public spawnCrater(point: THREE.Vector3, normal: THREE.Vector3, radius = 7.5): void {
    const n = normal.clone().normalize();
    const isWall = Math.abs(n.y) < 0.45;
    const upRef = Math.abs(n.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const tangent = new THREE.Vector3().crossVectors(n, upRef).normalize();
    const bitangent = new THREE.Vector3().crossVectors(n, tangent).normalize();

    // 1. MASSIVE & WIDE stacked dark-charcoal concrete cube embankment ("bendungan bebatuan", v2 f306 & v1 f28-f42!)
    const wideR = isWall ? radius * 1.15 : radius * 1.48;
    const slabCount = Math.min(48, Math.max(18, Math.floor(wideR * (isWall ? 2.6 : 3.4))));
    for (let i = 0; i < slabCount; i++) {
      const tier = i / slabCount;
      const isInnerRubble = tier < 0.22;
      const isTallDamWall = tier >= 0.22 && tier < 0.72;
      const angle = (i / slabCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.42;
      const radialDir = tangent
        .clone()
        .multiplyScalar(Math.cos(angle))
        .addScaledVector(bitangent, Math.sin(angle));

      const dist = isInnerRubble
        ? wideR * (0.08 + Math.random() * 0.34)
        : isTallDamWall
          ? wideR * (0.46 + Math.random() * 0.42)
          : wideR * (0.85 + Math.random() * 0.48);
      const outOff = isWall
        ? 0.26 + Math.random() * 0.85
        : isTallDamWall
          ? 0.95 + Math.random() * 1.85
          : 0.42 + Math.random() * 0.95;
      const pos = point.clone().addScaledVector(radialDir, dist).addScaledVector(n, outOff);

      const tiltAxis = new THREE.Vector3().crossVectors(n, radialDir).normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
      const tiltQ = new THREE.Quaternion().setFromAxisAngle(tiltAxis, 0.28 + Math.random() * 0.82);
      const spinQ = new THREE.Quaternion().setFromAxisAngle(n, Math.random() * Math.PI * 2);
      quat.premultiply(tiltQ).multiply(spinQ);

      // Colossal concrete cubes (up to 3.8-4.6m on main dam wall — bigger than the 2.5m player, matching v2 f60-f68 & f306!)
      const baseSize = isInnerRubble
        ? 1.15 + Math.random() * 1.25
        : isTallDamWall
          ? 2.1 + Math.random() * 2.15
          : 1.55 + Math.random() * 1.65;
      const scale = new THREE.Vector3(
        baseSize * (0.85 + Math.random() * 0.58),
        baseSize * (isWall ? 0.6 + Math.random() * 0.48 : 0.85 + Math.random() * 0.56),
        baseSize * (0.85 + Math.random() * 0.58)
      );

      this.addStaticSlab({ pos, quat, scale, age: 0, maxAge: 30 + Math.random() * 14 });
    }

    // 2. Massive flying concrete cubes & cascading boulders
    const flyCount = Math.min(44, Math.max(18, Math.floor(radius * 4.0)));
    for (let i = 0; i < flyCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      if (isWall) {
        // Wall blast: giant concrete cubes erupt sharply OUTWARD from wall face and cascade downward!
        const spread = 0.35 + Math.random() * 0.65;
        const launchDir = n
          .clone()
          .multiplyScalar(0.85 + Math.random() * 0.5)
          .addScaledVector(tangent, Math.cos(angle) * spread)
          .addScaledVector(bitangent, Math.sin(angle) * spread)
          .add(new THREE.Vector3(0, 0.18 + Math.random() * 0.5, 0))
          .normalize();
        const speed = 16 + Math.random() * 30;
        const isShard = i < flyCount * 0.38;
        const s = isShard ? 0.55 + Math.random() * 0.65 : 1.35 + Math.random() * 1.85;
        this.spawnFlyingChunk(
          point.clone().addScaledVector(n, 0.8 + Math.random() * 1.2),
          launchDir.multiplyScalar(speed),
          new THREE.Vector3(
            s * (0.85 + Math.random() * 0.45),
            s * (0.78 + Math.random() * 0.45),
            s * (0.85 + Math.random() * 0.45)
          ),
          2.6 + Math.random() * 1.5
        );
      } else {
        // Ground blast: towering dark concrete cubes erupting wide + sky-high shards (v2 f306!)
        const isSkyChip = i < flyCount * 0.38;
        const spread = isSkyChip ? 0.16 + Math.random() * 0.28 : 0.45 + Math.random() * 0.65;
        const launchDir = n
          .clone()
          .multiplyScalar(isSkyChip ? 1.0 : 0.65 + Math.random() * 0.45)
          .addScaledVector(tangent, Math.cos(angle) * spread)
          .addScaledVector(bitangent, Math.sin(angle) * spread)
          .normalize();
        const speed = isSkyChip ? 26 + Math.random() * 28 : 16 + Math.random() * 26;
        const s = isSkyChip ? 0.65 + Math.random() * 0.8 : 1.45 + Math.random() * 1.95;
        this.spawnFlyingChunk(
          point.clone().addScaledVector(n, 0.7 + Math.random() * 1.2),
          launchDir.multiplyScalar(speed),
          new THREE.Vector3(
            s * (0.85 + Math.random() * 0.45),
            s * (0.8 + Math.random() * 0.45),
            s * (0.85 + Math.random() * 0.45)
          ),
          2.8 + Math.random() * 1.8
        );
      }
    }

    // 3. Billowing pale dusty-cream impact smoke ring
    const dustCount = Math.max(4, Math.round(Math.min(22, Math.max(12, Math.floor(radius * 2.1))) * this.qualityScale));
    for (let i = 0; i < dustCount; i++) {
      const a = (i / dustCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
      const radial = tangent.clone().multiplyScalar(Math.cos(a)).addScaledVector(bitangent, Math.sin(a));
      const p = point
        .clone()
        .addScaledVector(radial, radius * (0.28 + Math.random() * 0.42))
        .addScaledVector(n, isWall ? 0.9 + Math.random() * 1.4 : 0.75 + Math.random() * 1.0);
      const vel = radial
        .multiplyScalar((isWall ? 8 : 7.5) + Math.random() * 11)
        .addScaledVector(n, isWall ? 5.5 + Math.random() * 6.5 : 1.6 + Math.random() * 3.4);
      this.spawnDust(
        p,
        vel,
        radius * 0.48,
        radius * (1.42 + Math.random() * 0.85),
        1.15 + Math.random() * 0.75,
        isWall ? 0.52 : 0.56,
        !isWall,
        isWall ? 0xd9d5ce : 0xd6cfc5
      );
    }

    // 4. Wide flat floor-creeping dust shockwave ring on ground/rooftop impacts (Section B4: reference.mp4 f32-f42!)
    if (!isWall) {
      this.spawnGroundDustRing(point, Math.max(0, point.y), Math.max(16, radius * 3.1));
    }

    // 5. Section 2.3B: Heavy falling monolith edge concrete blocks when blasts shear monolith walls or elevated rooftops!
    if (radius >= 4.5 && (isWall || point.y >= 4.0)) {
      const blockCount = Math.max(2, Math.round(Math.min(7, Math.max(3, Math.floor(radius * 0.72))) * this.qualityScale));
      this.spawnMonolithEdgeCollapse(point, n, blockCount);
    }

    // 6. Section 1D: Glowing charred arcane scorch decal + molten cracks at crater center!
    if (radius >= 4.2) {
      this.spawnScorchDecal(point, n, radius * 1.15);
    }
  }

  /** Toss a crown of stone and rolling dust out from the buried tip. Keep
   * the centre clear of static crater rubble so the giant blade stays visible. */
  public spawnDelugeLanding(point: THREE.Vector3, normal: THREE.Vector3, radius: number): void {
    const align = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
    const outward = new THREE.Vector3();
    const start = new THREE.Vector3();
    const speed = new THREE.Vector3();
    const size = new THREE.Vector3();
    const pieces = Math.round(88 * this.qualityScale);
    const angleStart = Math.random() * Math.PI * 2;
    for (let i = 0; i < pieces; i++) {
      const a = angleStart + i / pieces * Math.PI * 2 + Math.random() * .28;
      const heavy = i % 4 === 0;
      outward.set(Math.cos(a), 0, Math.sin(a)).applyQuaternion(align);
      const s = radius * (heavy ? .040 + Math.random() * .057 : .012 + Math.random() * .031);
      start.copy(point).addScaledVector(outward, radius * (.065 + Math.random() * .18)).addScaledVector(normal, s * .56 + .6);
      const outwardSpeed = radius * (heavy ? .37 + Math.random() * .45 : .64 + Math.random() * .82);
      const lift = radius * (heavy ? .56 + Math.random() * .41 : .21 + Math.random() * .69);
      speed.copy(outward).multiplyScalar(outwardSpeed).addScaledVector(normal, lift);
      this.spawnFlyingChunk(start, speed, size.set(s * 1.38, s * .69, s), 2.0 + Math.random() * 1.26);
    }
    const puffs = Math.round(54 * this.qualityScale);
    for (let i = 0; i < puffs; i++) {
      const a = angleStart + i / puffs * Math.PI * 2 + .13 * Math.random();
      const low = i % 3 !== 0;
      outward.set(Math.cos(a), 0, Math.sin(a)).applyQuaternion(align);
      start.copy(point).addScaledVector(outward, radius * (low ? .16 + Math.random() * .19 : .10 + Math.random() * .13));
      start.addScaledVector(normal, low ? 2.1 : 5.8 + 9 * Math.random());
      speed.copy(outward).multiplyScalar(radius * (low ? 1.13 + Math.random() * .56 : .64 + Math.random() * .42));
      speed.addScaledVector(normal, low ? 7.5 : 44 + Math.random() * 28);
      this.spawnDust(start, speed, radius * (low ? .123 : .107), radius * (.38 + Math.random() * .15),
        1.76 + Math.random() * .76, low ? .65 : .54, low, low ? 0xc3aa92 : 0xb18d73);
    }
  }

  /**
   * Section 1D: Spawns a charred impact burn + glowing orange-amber fracture cracks on floor, rooftop, or wall!
   */
  public spawnScorchDecal(point: THREE.Vector3, normal: THREE.Vector3, radius = 6.5): void {
    const n = normal.clone().normalize();
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      side: THREE.DoubleSide,
      uniforms: {
        uAge: { value: 0 },
        uMaxAge: { value: 9.5 + Math.random() * 2.5 },
        uSeed: { value: Math.random() * 50 },
      },
      vertexShader: GROUND_RING_VERT,
      fragmentShader: SCORCH_DECAL_FRAG,
    });

    const mesh = new THREE.Mesh(this.decalGeo, mat);
    mesh.position.copy(point).addScaledVector(n, 0.16);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
    mesh.rotateZ(Math.random() * Math.PI * 2);
    mesh.scale.setScalar(radius);
    mesh.renderOrder = 4;
    this.scene.add(mesh);

    this.scorchDecals.push({
      mesh,
      mat,
      age: 0,
      maxAge: mat.uniforms.uMaxAge.value,
    });

    if (this.scorchDecals.length > 22) {
      const oldest = this.scorchDecals.shift()!;
      this.scene.remove(oldest.mesh);
      oldest.mat.dispose();
    }
  }

  /**
   * Section 4B: Explosively shatters an entire Breakable Cover Pillar into dozens of tumbling concrete cubes,
   * falling heavy slabs, and a towering concrete dust column!
   */
  public shatterPillar(center: THREE.Vector3, size: THREE.Vector3): void {
    const basePt = new THREE.Vector3(center.x, 0.2, center.z);
    this.spawnCrater(basePt, new THREE.Vector3(0, 1, 0), Math.max(7.5, size.x * 1.35));

    // 32 tumbling angular concrete cubes spanning the full pillar height
    for (let i = 0; i < 32; i++) {
      const fracY = Math.random();
      const px = center.x + (Math.random() - 0.5) * size.x;
      const py = Math.max(1.2, fracY * size.y);
      const pz = center.z + (Math.random() - 0.5) * size.z;
      const outDir = new THREE.Vector3(px - center.x, 0.25 + Math.random() * 0.65, pz - center.z);
      if (outDir.lengthSq() < 0.01) outDir.set(Math.random() - 0.5, 0.5, Math.random() - 0.5);
      outDir.normalize();

      const spd = 12 + Math.random() * 24;
      const s = 1.2 + Math.random() * 1.65;
      this.spawnFlyingChunk(
        new THREE.Vector3(px, py, pz),
        outDir.multiplyScalar(spd),
        new THREE.Vector3(s, s * (0.8 + Math.random() * 0.45), s),
        2.8 + Math.random() * 1.8
      );
    }

    // 14 heavy falling architectural slabs collapsing along pillar height
    for (let k = 0; k < 3; k++) {
      const slicePt = new THREE.Vector3(center.x, size.y * (0.28 + k * 0.28), center.z);
      const randNormal = new THREE.Vector3(Math.random() - 0.5, 0.25, Math.random() - 0.5).normalize();
      this.spawnMonolithEdgeCollapse(slicePt, randNormal, 5);
    }

    // Towering concrete dust plume along the demolished pillar silhouette
    for (let d = 0; d < 10; d++) {
      const py = 2.0 + (d / 9) * size.y * 0.92;
      this.spawnDust(
        new THREE.Vector3(
          center.x + (Math.random() - 0.5) * size.x * 0.8,
          py,
          center.z + (Math.random() - 0.5) * size.z * 0.8
        ),
        new THREE.Vector3((Math.random() - 0.5) * 14, 3 + Math.random() * 6, (Math.random() - 0.5) * 14),
        4.5,
        15.5,
        1.75 + Math.random() * 0.7,
        0.58,
        false,
        0xd6d1c8
      );
    }
  }

  /**
   * Section 2.3B: Shears chunky architectural monolith concrete blocks off impacted walls/rooftop edges,
   * sending them tumbling downward with heavy gravity & ground-impact dust bursts!
   */
  public spawnMonolithEdgeCollapse(point: THREE.Vector3, normal: THREE.Vector3, count = 5): void {
    const n = normal.clone().normalize();
    const isWall = Math.abs(n.y) < 0.45;
    const upRef = Math.abs(n.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const tangent = new THREE.Vector3().crossVectors(n, upRef).normalize();

    for (let k = 0; k < count; k++) {
      let slot: FlyingChunk | null = null;
      let oldest = this.edgeBlocks[0];
      for (const b of this.edgeBlocks) {
        if (!b.active) {
          slot = b;
          break;
        }
        if (b.age > oldest.age) oldest = b;
      }
      const target = slot ?? oldest;

      const sideSpread = (Math.random() - 0.5) * 6.5;
      const vertSpread = isWall ? (Math.random() - 0.35) * 5.0 : Math.random() * 1.4;
      target.active = true;
      target.pos
        .copy(point)
        .addScaledVector(n, 0.9 + Math.random() * 1.1)
        .addScaledVector(tangent, sideSpread)
        .add(new THREE.Vector3(0, vertSpread, 0));

      const outSpd = isWall ? 8 + Math.random() * 15 : 6 + Math.random() * 12;
      target.vel
        .copy(n)
        .multiplyScalar(outSpd)
        .addScaledVector(tangent, (Math.random() - 0.5) * 11)
        .add(new THREE.Vector3(0, isWall ? 2 + Math.random() * 8 : 8 + Math.random() * 10, 0));

      target.rot.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      target.angVel.set(
        (Math.random() - 0.5) * 4.8,
        (Math.random() - 0.5) * 4.8,
        (Math.random() - 0.5) * 4.8
      );
      target.scale.set(
        0.95 + Math.random() * 1.05,
        0.78 + Math.random() * 0.85,
        0.95 + Math.random() * 1.05
      );
      target.age = 0;
      target.maxAge = 5.4 + Math.random() * 2.2;
    }
  }

  /**
   * Wide low-hugging floor dust shockwave ring creeping smoothly outward from initial slam point (reference.mp4 f32-f42!).
   */
  public spawnGroundDustRing(point: THREE.Vector3, surfaceY = 0, maxRadius = 24): void {
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uProgress: { value: 0 },
        uSeed: { value: Math.random() * 50 },
      },
      vertexShader: GROUND_RING_VERT,
      fragmentShader: GROUND_RING_FRAG,
    });
    const mesh = new THREE.Mesh(this.ringGeo, mat);
    mesh.position.set(point.x, surfaceY + 0.22, point.z);
    mesh.rotation.y = Math.random() * Math.PI * 2;
    const startScale = Math.max(2.8, maxRadius * 0.22);
    mesh.scale.setScalar(startScale);
    mesh.renderOrder = 5;
    this.scene.add(mesh);

    this.groundRings.push({
      mesh,
      mat,
      age: 0,
      maxAge: 1.55,
      startScale,
      maxScale: maxRadius,
    });

    if (this.groundRings.length > 10) {
      const oldest = this.groundRings.shift()!;
      this.scene.remove(oldest.mesh);
      oldest.mat.dispose();
    }
  }

  /**
   * High-Speed Ground OR Monolith-Rooftop Skid Trench (matches reference.mp4 f28-f42 & reference2.mp4 f28-f68!):
   * - Supports ANY `surfaceY` (arena floor OR tall monolith rooftops!)
   * - Dense cohesive dark-charcoal crushed rock strip (center bed + twin ridges)
   * - High-velocity outward rock chunks (tumbling off rooftop ledges down to the floor below!)
   * - Wide low-hugging pale dusty clouds flanking the skid path!
   */
  public spawnSkimDebris(pos: THREE.Vector3, velocity: THREE.Vector3, intensity = 1, surfaceY = 0): void {
    const horiz = new THREE.Vector3(velocity.x, 0, velocity.z);
    if (horiz.lengthSq() < 1) return;
    const dir = horiz.normalize();
    const right = new THREE.Vector3(-dir.z, 0, dir.x);
    const clampedI = THREE.MathUtils.clamp(intensity, 0.5, 2.0);
    const onRoof = surfaceY > 0.5;

    // 1. Wide, chunky dark-charcoal crushed rock bed along the carved trench floor / rooftop (v1 f32-42 & v2 f48-68!)
    for (let c = 0; c < (clampedI > 0.9 ? 2 : 1); c++) {
      const centerPos = new THREE.Vector3(
        pos.x + right.x * (Math.random() - 0.5) * 4.4 - dir.x * (c * 1.8 + Math.random() * 1.3),
        surfaceY + 0.38 + Math.random() * 0.48,
        pos.z + right.z * (Math.random() - 0.5) * 4.4 - dir.z * (c * 1.8 + Math.random() * 1.3)
      );
      const centerQuat = new THREE.Quaternion().setFromEuler(
        new THREE.Euler((Math.random() - 0.5) * 1.0, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 1.0)
      );
      const cSize = (1.35 + Math.random() * 1.35) * (0.82 + clampedI * 0.24);
      this.addStaticSlab({
        pos: centerPos,
        quat: centerQuat,
        scale: new THREE.Vector3(cSize * 1.2, cSize * 0.62, cSize * 1.2),
        age: 0,
        maxAge: 28 + Math.random() * 12,
      });
    }

    // 2. COLOSSAL & WIDE twin stacked rock-dam embankments ("bendungan bebatuan", v2 f48, f60, f68 & v1 f32-f42!)
    //    Inner towering concrete cube wall (2.8m-5.4m out, stacked up to ~3m high) + outer wide bank (5.2m-9.0m out)!
    const ridgePairs = clampedI > 0.95 ? 2 : 1;
    for (let p = 0; p < ridgePairs; p++) {
      for (const side of [-1, 1]) {
        const isOuterBank = p === 1;
        const lateral = isOuterBank
          ? (4.8 + Math.random() * 3.8) * (0.82 + clampedI * 0.26)
          : (2.6 + Math.random() * 2.5) * (0.82 + clampedI * 0.26);
        const backOff = -p * 1.9 - Math.random() * 1.8;
        const stackHeight = isOuterBank
          ? 0.55 + Math.random() * 1.15
          : 0.95 + Math.random() * (1.85 * Math.min(1.4, clampedI));
        const slabPos = new THREE.Vector3(
          pos.x + right.x * side * lateral + dir.x * backOff,
          surfaceY + stackHeight,
          pos.z + right.z * side * lateral + dir.z * backOff
        );

        const quat = new THREE.Quaternion().setFromEuler(
          new THREE.Euler(
            (Math.random() - 0.5) * 1.4,
            Math.random() * Math.PI * 2,
            side * (0.35 + Math.random() * 0.65)
          )
        );

        // Giant angular concrete cubes (1.8m .. 4.1m — towering wider & taller than the 2.5m player like v2 f60-f68!)
        const baseSize = (isOuterBank ? 1.45 + Math.random() * 1.55 : 1.85 + Math.random() * 2.15) * (0.82 + clampedI * 0.26);
        const scale = new THREE.Vector3(
          baseSize * (0.88 + Math.random() * 0.5),
          baseSize * (0.82 + Math.random() * 0.52),
          baseSize * (0.88 + Math.random() * 0.5)
        );
        this.addStaticSlab({ pos: slabPos, quat, scale, age: 0, maxAge: 28 + Math.random() * 12 });
      }
    }

    // 3. Giant tumbling concrete cubes erupting outward & cascading over rooftop ledges (v2 f60-f68!)
    const chunkCount = Math.max(5, Math.floor((onRoof ? 7.5 : 5.8) * clampedI));
    for (let i = 0; i < chunkCount; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const isSmallerCube = i >= chunkCount * 0.58;
      const spawnP = new THREE.Vector3(
        pos.x + right.x * side * (1.8 + Math.random() * 3.0),
        surfaceY + 0.8 + Math.random() * 1.4,
        pos.z + right.z * side * (1.8 + Math.random() * 3.0)
      );
      const fwdPush = onRoof ? (6 + Math.random() * 16) : -(2 + Math.random() * 8);
      const launchVel = right
        .clone()
        .multiplyScalar(side * (11.5 + Math.random() * 18.5) * clampedI)
        .addScaledVector(dir, fwdPush)
        .add(new THREE.Vector3(0, (isSmallerCube ? 9.0 : 13.5) + Math.random() * 16 * clampedI, 0));

      const s = isSmallerCube ? 0.65 + Math.random() * 0.72 : 1.35 + Math.random() * 1.85;
      this.spawnFlyingChunk(
        spawnP,
        launchVel,
        new THREE.Vector3(s, s * (0.85 + Math.random() * 0.4), s * (0.88 + Math.random() * 0.4)),
        onRoof ? 2.8 + Math.random() * 1.4 : 1.9 + Math.random() * 1.2
      );
    }

    // 4. Wide billowing pale dusty smoke clouds sweeping off both embankment flanks
    this.spawnDust(
      new THREE.Vector3(pos.x, surfaceY + 1.45, pos.z),
      dir.clone().multiplyScalar(-4.5).add(new THREE.Vector3(0, 1.4, 0)),
      3.8 * clampedI,
      10.8 * clampedI,
      1.1 + Math.random() * 0.4,
      0.56,
      !onRoof,
      0xded8cf
    );

    for (const side of [-1, 1]) {
      const dustPos = new THREE.Vector3(
        pos.x + right.x * side * (4.2 + Math.random() * 2.6),
        surfaceY + 1.5 + Math.random() * 1.1,
        pos.z + right.z * side * (4.2 + Math.random() * 2.6)
      );
      const dustVel = right
        .clone()
        .multiplyScalar(side * (12.5 + Math.random() * 12.5) * clampedI)
        .addScaledVector(dir, -(2 + Math.random() * 5.5))
        .add(new THREE.Vector3(0, 1.8 + Math.random() * 2.6, 0));

      this.spawnDust(
        dustPos,
        dustVel,
        4.8 * clampedI,
        16.8 * clampedI,
        1.35 + Math.random() * 0.7,
        0.5,
        !onRoof,
        0xcbc8c2
      );
    }
  }

  /**
   * Vertical Monolith Wall Scrape & Drop Burst (matches reference.mp4 f172-f185!):
   * Ejects outward tumbling rubble chunks & billowing pale dust off the wall face!
   */
  public spawnWallScrape(
    pos: THREE.Vector3,
    normal: THREE.Vector3,
    velocity: THREE.Vector3,
    intensity = 1
  ): void {
    const n = normal.clone().normalize();
    const clampedI = THREE.MathUtils.clamp(intensity, 0.6, 2.0);
    const upRef = Math.abs(n.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const tangent = new THREE.Vector3().crossVectors(n, upRef).normalize();

    const chunkCount = Math.max(4, Math.floor(6 * clampedI));
    for (let i = 0; i < chunkCount; i++) {
      const side = (Math.random() - 0.5) * 2;
      const launchVel = n
        .clone()
        .multiplyScalar((9 + Math.random() * 15) * clampedI)
        .addScaledVector(tangent, side * (6 + Math.random() * 10))
        .add(new THREE.Vector3(0, (Math.random() - 0.35) * 14 + velocity.y * 0.25, 0));
      const s = 0.88 + Math.random() * 1.45;
      this.spawnFlyingChunk(
        pos.clone().addScaledVector(n, 0.55),
        launchVel,
        new THREE.Vector3(s, s * 0.88, s),
        2.3 + Math.random() * 1.3
      );
    }

    for (let d = 0; d < 3; d++) {
      const dustVel = n
        .clone()
        .multiplyScalar(4.5 + Math.random() * 6.5)
        .addScaledVector(tangent, (Math.random() - 0.5) * 8)
        .add(new THREE.Vector3(0, 1.5 + Math.random() * 3.0, 0));
      this.spawnDust(
        pos.clone().addScaledVector(n, 0.6),
        dustVel,
        2.4 * clampedI,
        8.2 * clampedI,
        0.95 + Math.random() * 0.45,
        0.52,
        false,
        0xd8d4cd
      );
    }
  }

  /** A floor strike kicks up an oblique curtain of stone and two layers of
   * dust. Only the glow and rubble settle; Ea's floor atlas keeps the scar. */
  public spawnEaFloorStrike(point: THREE.Vector3, bearing: THREE.Vector3, radius: number): void {
    const along = bearing.clone().setY(0);
    if (along.lengthSq() < .0001) along.set(1, 0, 0);
    else along.normalize();
    const p = new THREE.Vector3(), v = new THREE.Vector3(), size = new THREE.Vector3();
    const count = Math.round(THREE.MathUtils.clamp(18 + radius * 1.65, 25, 59) * this.qualityScale);
    const force = .84 + Math.min(radius, 22) * .026;
    for (let i = 0; i < count; i++) {
      const a = i * 2.399963 + Math.random() * .39, x = Math.cos(a), z = Math.sin(a);
      const f = Math.random(), rim = radius * (.23 + f * 1.13);
      p.set(point.x + rim * x, .19 + Math.random() * .54, point.z + rim * z);
      v.set(x * (23 + f * 31), (27 + Math.random() * 33) * (1.13 - f * .40), z * (23 + f * 31))
        .addScaledVector(along, 13 * (1 - Math.abs(bearing.y))).multiplyScalar(force);
      const s = Math.min(3.8, radius * .26) * (.24 + Math.random() ** 2 * .89);
      size.set(s * 1.41, s * (.50 + .78 * f), s * .87);
      this.spawnFlyingChunk(p, v, size, 1.5 + Math.random() * 1.6);
      if (i % 4 === 0) {
        this.spawnDust(p, v.multiplyScalar(.30), .9 + radius * .16, 3.0 + radius * 1.19, 1.25 + f * .64, .82, false,
          i % 8 === 0 ? 0x452d3a : 0x997462);
      }
    }
    this.spawnDust(point, v.set(along.x * 4, 17, along.z * 4), radius * .34, radius * 2.48, 1.27, .82, false, 0x6c3843);
  }

  /** Break the silhouette up into spinning rock and soot carried downstream.
   * The same capped debris pools are used even if a cast grazes several towers. */
  public spawnEaPulverization(
    obstacle: BoxObstacle,
    contact: THREE.Vector3,
    dir: THREE.Vector3,
    blastDustColor = 0x702036,
    accentDustColor = 0x513340,
  ): void {
    const { box, center, size, mesh } = obstacle;
    const extent = largestAxis(size);
    const count = Math.round(THREE.MathUtils.clamp(extent * .52, 14, 52) * this.qualityScale);
    const p = new THREE.Vector3(), radial = new THREE.Vector3(), v = new THREE.Vector3();
    const scale = new THREE.Vector3();
    const bounds = mesh.geometry.boundingBox;
    for (let i = 0; i < count; i++) {
      const b = bounds ?? box;
      p.set(THREE.MathUtils.lerp(b.min.x, b.max.x, Math.random()),
        THREE.MathUtils.lerp(b.min.y, b.max.y, Math.random()),
        THREE.MathUtils.lerp(b.min.z, b.max.z, Math.random()));
      if (bounds) p.applyMatrix4(mesh.matrixWorld);
      if (i < count * .28) p.lerp(contact, .76);
      radial.subVectors(p, center).addScaledVector(dir, -radial.dot(dir)).normalize();
      v.crossVectors(dir, radial).multiplyScalar(12 + Math.random() * 31)
        .addScaledVector(radial, 10 + Math.random() * 26).addScaledVector(dir, 22 + Math.random() * 45);
      v.y += 6 + Math.random() * 11;
      const chunk = Math.min(extent * .12, 12) * (.16 + .84 * Math.random() ** 2);
      this.spawnFlyingChunk(p, v, scale.set(chunk * 1.4, chunk * 1.8, chunk), 1.3 + Math.random() * 1.7);
      if (i % 2 === 0) {
        const cloud = THREE.MathUtils.clamp(extent * .17, 4, 26);
        this.spawnDust(p, v.multiplyScalar(.43), cloud * .30, cloud * 1.42, 1.15 + Math.random() * .8,
          .65, false, i % 4 === 0 ? accentDustColor : 0x736570);
      }
    }
    this.spawnDust(contact, v.copy(dir).multiplyScalar(27), 2.8, 14, 1.1, .8, false, blastDustColor);
  }

  public spawnDust(
    pos: THREE.Vector3,
    vel: THREE.Vector3,
    startScale: number,
    maxScale: number,
    maxAge: number,
    baseAlpha = 0.5,
    flatGround = false,
    color = 0xc9c4bc
  ): void {
    for (let i = 0; i < this.dustPuffs.length; i++) {
      const d = this.dustPuffs[i];
      if (!d.active) {
        d.active = true;
        d.pos.copy(pos);
        d.vel.copy(vel);
        d.startScale = startScale;
        d.maxScale = maxScale;
        d.rot = Math.random() * Math.PI * 2;
        d.rotSpeed = (Math.random() - 0.5) * 1.15;
        d.age = 0;
        d.maxAge = maxAge;
        d.baseAlpha = baseAlpha;
        d.flatGround = flatGround;
        d.color = color;
        return;
      }
    }
  }

  private addStaticSlab(slab: StaticSlab): void {
    if (this.staticSlabs.length >= this.maxStaticSlabs) {
      this.staticSlabs.shift();
    }
    this.staticSlabs.push(slab);
  }

  private spawnFlyingChunk(
    pos: THREE.Vector3,
    vel: THREE.Vector3,
    scale: THREE.Vector3,
    maxAge: number
  ): void {
    for (let i = 0; i < this.flyingChunks.length; i++) {
      const c = this.flyingChunks[i];
      if (!c.active) {
        c.active = true;
        c.pos.copy(pos);
        c.vel.copy(vel);
        c.rot.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
        c.angVel.set((Math.random() - 0.5) * 11, (Math.random() - 0.5) * 11, (Math.random() - 0.5) * 11);
        c.scale.copy(scale);
        c.age = 0;
        c.maxAge = maxAge;
        return;
      }
    }
  }

  public setTimeFreezeZone(zone: FreezeTimeZone | null): void {
    this.timeFreezeZone = zone;
  }

  /**
   * BLUE's inward field: flying concrete and edge slabs bend toward the core.
   * The pull is velocity-based so debris still tumbles and collides naturally.
   */
  public applyLimitlessPull(core: THREE.Vector3, radius: number, strength: number, dt: number): void {
    const pull = (pos: THREE.Vector3, vel: THREE.Vector3, mass: number): void => {
      const dx = core.x - pos.x;
      const dy = core.y - pos.y;
      const dz = core.z - pos.z;
      const distSq = dx * dx + dy * dy + dz * dz;
      if (distSq < 0.35 || distSq > radius * radius) return;
      const dist = Math.sqrt(distSq);
      const falloff = 1 - dist / radius;
      const accel = strength * falloff * falloff * mass * dt;
      vel.x += (dx / dist) * accel;
      vel.y += (dy / dist) * accel;
      vel.z += (dz / dist) * accel;
      // A little tangential swirl keeps the rubble orbit readable.
      vel.x += (-dz / dist) * accel * 0.24;
      vel.z += (dx / dist) * accel * 0.24;
    };
    for (const c of this.flyingChunks) {
      if (!c.active || isInsideFreezeZone(this.timeFreezeZone, c.pos)) continue;
      pull(c.pos, c.vel, 0.9 + 1.8 / (1 + c.scale.length()));
    }
    for (const b of this.edgeBlocks) {
      if (!b.active || isInsideFreezeZone(this.timeFreezeZone, b.pos)) continue;
      pull(b.pos, b.vel, 0.45);
    }
    for (const s of this.staticSlabs) {
      if (isInsideFreezeZone(this.timeFreezeZone, s.pos)) continue;
      const dx = core.x - s.pos.x;
      const dy = core.y - s.pos.y;
      const dz = core.z - s.pos.z;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > radius * radius || d2 < 1) continue;
      const d = Math.sqrt(d2);
      const pullStep = Math.min(d * 0.5, strength * 0.055 * (1 - d / radius) * dt);
      s.pos.x += (dx / d) * pullStep;
      s.pos.y += (dy / d) * pullStep * 0.72;
      s.pos.z += (dz / d) * pullStep;
    }
  }

  public update(dt: number, eye: THREE.Vector3): void {
    // 1. Static crater / trench boulders
    let staticDirty = false;
    for (let i = this.staticSlabs.length - 1; i >= 0; i--) {
      const s = this.staticSlabs[i];
      if (!isInsideFreezeZone(this.timeFreezeZone, s.pos)) s.age += dt;
      if (s.age >= s.maxAge) {
        this.staticSlabs.splice(i, 1);
        staticDirty = true;
      }
    }

    if (staticDirty || this.staticSlabs.length > 0) {
      for (let i = 0; i < this.staticSlabs.length; i++) {
        const s = this.staticSlabs[i];
        const fadeOut = s.age > s.maxAge - 1.5 ? Math.max(0, (s.maxAge - s.age) / 1.5) : 1;
        const popIn = Math.min(1, s.age / 0.06);
        const mult = fadeOut * popIn * rubbleViewScale(eye, s.pos, blockRadius * largestAxis(s.scale));
        this.dummy.position.copy(s.pos);
        this.dummy.quaternion.copy(s.quat);
        this.dummy.scale.copy(s.scale).multiplyScalar(mult);
        this.dummy.updateMatrix();
        this.staticMesh.setMatrixAt(i, this.dummy.matrix);
      }
      for (let i = this.staticSlabs.length; i < this.maxStaticSlabs; i++) {
        this.staticMesh.setMatrixAt(i, this.zeroScaleMatrix);
      }
      this.staticMesh.instanceMatrix.needsUpdate = true;
    }

    // 2. Flying boulders & tumbling pebbles
    let activeFlying = 0;
    for (let i = 0; i < this.flyingChunks.length; i++) {
      const c = this.flyingChunks[i];
      if (!c.active) continue;

      if (!isInsideFreezeZone(this.timeFreezeZone, c.pos)) {
        c.age += dt;
        if (c.age >= c.maxAge) {
          c.active = false;
          continue;
        }

        c.vel.y -= 34 * dt;
        c.pos.addScaledVector(c.vel, dt);
        if (c.pos.y < c.scale.y * 0.45) {
          c.pos.y = c.scale.y * 0.45;
          c.vel.y = Math.abs(c.vel.y) * 0.28;
          c.vel.x *= 0.68;
          c.vel.z *= 0.68;
          c.angVel.multiplyScalar(0.68);
        }

        c.rot.x += c.angVel.x * dt;
        c.rot.y += c.angVel.y * dt;
        c.rot.z += c.angVel.z * dt;
      }

      const fade = c.age > c.maxAge - 0.55 ? Math.max(0, (c.maxAge - c.age) / 0.55) : 1;
      this.dummy.position.copy(c.pos);
      this.dummy.rotation.copy(c.rot);
      this.dummy.scale.copy(c.scale).multiplyScalar(fade * rubbleViewScale(eye, c.pos, chunkRadius * largestAxis(c.scale)));
      this.dummy.updateMatrix();
      this.flyingMesh.setMatrixAt(activeFlying++, this.dummy.matrix);
    }
    for (let i = activeFlying; i < this.maxFlyingChunks; i++) {
      this.flyingMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }
    this.flyingMesh.instanceMatrix.needsUpdate = true;

    // 2B. Heavy falling monolith edge concrete blocks (Section 2.3B!)
    let activeEdge = 0;
    for (let i = 0; i < this.edgeBlocks.length; i++) {
      const b = this.edgeBlocks[i];
      if (!b.active) continue;

      if (!isInsideFreezeZone(this.timeFreezeZone, b.pos)) {
        b.age += dt;
        if (b.age >= b.maxAge) {
          b.active = false;
          continue;
        }

        const prevVy = b.vel.y;
        b.vel.y -= 42 * dt;
        b.pos.addScaledVector(b.vel, dt);

        const floorY = b.scale.y * 0.74;
        if (b.pos.y < floorY) {
          b.pos.y = floorY;
          if (prevVy < -14) {
            this.spawnDust(
              new THREE.Vector3(b.pos.x, 0.7, b.pos.z),
              new THREE.Vector3((Math.random() - 0.5) * 5, 2.2, (Math.random() - 0.5) * 5),
              1.8,
              5.8,
              0.95,
              0.46,
              true,
              0xc8c3bb
            );
          }
          b.vel.y = Math.abs(b.vel.y) * 0.22;
          if (b.vel.y < 1.8) b.vel.y = 0;
          b.vel.x *= 0.58;
          b.vel.z *= 0.58;
          b.angVel.multiplyScalar(0.55);
        }

        b.rot.x += b.angVel.x * dt;
        b.rot.y += b.angVel.y * dt;
        b.rot.z += b.angVel.z * dt;
      }

      const fade = b.age > b.maxAge - 0.8 ? Math.max(0, (b.maxAge - b.age) / 0.8) : 1;
      this.dummy.position.copy(b.pos);
      this.dummy.rotation.copy(b.rot);
      this.dummy.scale.copy(b.scale).multiplyScalar(fade * rubbleViewScale(eye, b.pos, edgeRadius * largestAxis(b.scale)));
      this.dummy.updateMatrix();
      this.edgeBlockMesh.setMatrixAt(activeEdge++, this.dummy.matrix);
    }
    for (let i = activeEdge; i < this.maxEdgeBlocks; i++) {
      this.edgeBlockMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }
    this.edgeBlockMesh.instanceMatrix.needsUpdate = true;

    // 3. Soft billowing anime dust & smoke sprites
    for (let i = 0; i < this.dustPuffs.length; i++) {
      const d = this.dustPuffs[i];
      const sp = this.dustSprites[i];
      if (!d.active) {
        sp.visible = false;
        continue;
      }

      d.age += dt;
      if (d.age >= d.maxAge) {
        d.active = false;
        sp.visible = false;
        continue;
      }

      d.vel.multiplyScalar(Math.exp(-2.6 * dt));
      d.pos.addScaledVector(d.vel, dt);
      if (d.flatGround && d.pos.y < 0.7) {
        d.pos.y = 0.7;
      }
      d.rot += d.rotSpeed * dt;

      const t = d.age / d.maxAge;
      const easeOut = 1 - Math.pow(1 - t, 2.5);
      const scale = THREE.MathUtils.lerp(d.startScale, d.maxScale, easeOut);
      const alpha =
        t < 0.14
          ? (t / 0.14) * d.baseAlpha
          : (1 - (t - 0.14) / 0.86) * d.baseAlpha;

      sp.visible = true;
      sp.position.copy(d.pos);
      sp.scale.set(scale * (d.flatGround ? 1.55 : 1.0), scale * (d.flatGround ? 0.72 : 1.0), 1);
      sp.material.rotation = d.rot;
      sp.material.color.setHex(d.color);
      sp.material.opacity = Math.max(0, alpha);
    }

    // 4. Wide flat ground shockwave dust rings (reference.mp4 f32-f42!)
    for (let i = this.groundRings.length - 1; i >= 0; i--) {
      const r = this.groundRings[i];
      r.age += dt;
      if (r.age >= r.maxAge) {
        this.scene.remove(r.mesh);
        r.mat.dispose();
        this.groundRings.splice(i, 1);
        continue;
      }
      const t = r.age / r.maxAge;
      const easeOut = 1 - Math.pow(1 - t, 2.6);
      r.mesh.scale.setScalar(THREE.MathUtils.lerp(r.startScale, r.maxScale, easeOut));
      r.mat.uniforms.uProgress.value = t;
    }

    // 5. Section 1D: Glowing scorch crater decals & molten cracks fading smoothly over time
    for (let i = this.scorchDecals.length - 1; i >= 0; i--) {
      const s = this.scorchDecals[i];
      s.age += dt;
      if (s.age >= s.maxAge) {
        this.scene.remove(s.mesh);
        s.mat.dispose();
        this.scorchDecals.splice(i, 1);
        continue;
      }
      s.mat.uniforms.uAge.value = s.age;
    }
  }

  public setQualityScale(scale: number): void {
    this.qualityScale = THREE.MathUtils.clamp(scale, 0.35, 1.0);
  }

  public reset(): void {
    this.timeFreezeZone = null;
    for (const r of this.groundRings) {
      this.scene.remove(r.mesh);
      r.mat.dispose();
    }
    this.groundRings.length = 0;

    for (const s of this.scorchDecals) {
      this.scene.remove(s.mesh);
      s.mat.dispose();
    }
    this.scorchDecals.length = 0;

    this.staticSlabs.length = 0;
    for (let i = 0; i < this.maxStaticSlabs; i++) {
      this.staticMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }
    this.staticMesh.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < this.maxFlyingChunks; i++) {
      this.flyingChunks[i].active = false;
      this.flyingMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }
    this.flyingMesh.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < this.maxEdgeBlocks; i++) {
      this.edgeBlocks[i].active = false;
      this.edgeBlockMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }
    this.edgeBlockMesh.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < this.maxDustPuffs; i++) {
      this.dustPuffs[i].active = false;
      this.dustSprites[i].visible = false;
    }
  }
}

import * as THREE from 'three';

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

export class DestructionSystem {
  private readonly maxStaticSlabs = 560;
  private readonly maxFlyingChunks = 260;
  private readonly maxEdgeBlocks = 48;
  private readonly maxDustPuffs = 240;

  private scene: THREE.Scene;
  private staticMesh: THREE.InstancedMesh;
  private flyingMesh: THREE.InstancedMesh;
  private edgeBlockMesh: THREE.InstancedMesh;
  private dustSprites: THREE.Sprite[] = [];
  private dustTex: THREE.CanvasTexture;
  private ringGeo: THREE.PlaneGeometry;
  private groundRings: GroundDustRing[] = [];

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
    const blockGeo = new THREE.BoxGeometry(1.12, 0.96, 1.12);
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

    const chunkGeo = new THREE.BoxGeometry(0.94, 0.9, 0.94);
    this.flyingMesh = new THREE.InstancedMesh(chunkGeo, blockMat, this.maxFlyingChunks);
    this.flyingMesh.castShadow = !isMobile;
    this.flyingMesh.receiveShadow = false;
    this.flyingMesh.frustumCulled = false;
    scene.add(this.flyingMesh);

    // Section 2.3B: Heavy architectural falling monolith edge slabs (matches arena concrete monolith color!)
    const edgeBlockGeo = new THREE.BoxGeometry(1.9, 1.48, 1.9);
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

    // 1. Dense jagged dark-charcoal crater rim & embedded center rubble slabs
    const slabCount = Math.min(30, Math.max(12, Math.floor(radius * (isWall ? 2.4 : 2.8))));
    for (let i = 0; i < slabCount; i++) {
      const isInnerRubble = i < slabCount * 0.25;
      const angle = (i / slabCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
      const radialDir = tangent
        .clone()
        .multiplyScalar(Math.cos(angle))
        .addScaledVector(bitangent, Math.sin(angle));

      const dist = isInnerRubble
        ? radius * (0.08 + Math.random() * 0.32)
        : radius * (0.42 + Math.random() * 0.54);
      const outOff = isWall ? 0.18 + Math.random() * 0.52 : 0.28 + Math.random() * 0.65;
      const pos = point.clone().addScaledVector(radialDir, dist).addScaledVector(n, outOff);

      const tiltAxis = new THREE.Vector3().crossVectors(n, radialDir).normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
      const tiltQ = new THREE.Quaternion().setFromAxisAngle(tiltAxis, 0.32 + Math.random() * 0.72);
      const spinQ = new THREE.Quaternion().setFromAxisAngle(n, Math.random() * Math.PI * 2);
      quat.premultiply(tiltQ).multiply(spinQ);

      const baseSize = isInnerRubble ? 0.75 + Math.random() * 0.9 : 1.05 + Math.random() * 1.65;
      const scale = new THREE.Vector3(
        baseSize * (0.85 + Math.random() * 0.6),
        baseSize * (isWall ? 0.48 + Math.random() * 0.42 : 0.65 + Math.random() * 0.52),
        baseSize * (0.85 + Math.random() * 0.6)
      );

      this.addStaticSlab({ pos, quat, scale, age: 0, maxAge: 28 + Math.random() * 12 });
    }

    // 2. Flying rock chunks & cascading pebbles
    const flyCount = Math.min(34, Math.max(14, Math.floor(radius * 3.2)));
    for (let i = 0; i < flyCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      if (isWall) {
        // Wall blast: boulders erupt sharply OUTWARD from wall face and cascade downward with gravity!
        const spread = 0.35 + Math.random() * 0.65;
        const launchDir = n
          .clone()
          .multiplyScalar(0.85 + Math.random() * 0.5)
          .addScaledVector(tangent, Math.cos(angle) * spread)
          .addScaledVector(bitangent, Math.sin(angle) * spread)
          .add(new THREE.Vector3(0, 0.15 + Math.random() * 0.45, 0))
          .normalize();
        const speed = 15 + Math.random() * 28;
        const isShard = i < flyCount * 0.5;
        const s = isShard ? 0.32 + Math.random() * 0.45 : 0.72 + Math.random() * 1.05;
        this.spawnFlyingChunk(
          point.clone().addScaledVector(n, 0.6 + Math.random() * 0.9),
          launchDir.multiplyScalar(speed),
          new THREE.Vector3(
            s * (0.8 + Math.random() * 0.5),
            s * (0.65 + Math.random() * 0.45),
            s * (0.8 + Math.random() * 0.5)
          ),
          2.2 + Math.random() * 1.4
        );
      } else {
        // Ground blast: sky-high dark chips + wide angled crater boulders (reference2.mp4 @ 10.90s!)
        const isSkyChip = i < flyCount * 0.48;
        const spread = isSkyChip ? 0.14 + Math.random() * 0.25 : 0.45 + Math.random() * 0.58;
        const launchDir = n
          .clone()
          .multiplyScalar(isSkyChip ? 1.0 : 0.6 + Math.random() * 0.45)
          .addScaledVector(tangent, Math.cos(angle) * spread)
          .addScaledVector(bitangent, Math.sin(angle) * spread)
          .normalize();
        const speed = isSkyChip ? 24 + Math.random() * 26 : 14 + Math.random() * 24;
        const s = isSkyChip ? 0.36 + Math.random() * 0.52 : 0.78 + Math.random() * 1.15;
        this.spawnFlyingChunk(
          point.clone().addScaledVector(n, 0.5 + Math.random() * 0.9),
          launchDir.multiplyScalar(speed),
          new THREE.Vector3(
            s * (0.8 + Math.random() * 0.45),
            s * (0.75 + Math.random() * 0.45),
            s * (0.8 + Math.random() * 0.45)
          ),
          2.5 + Math.random() * 1.7
        );
      }
    }

    // 3. Billowing pale dusty-cream impact smoke ring
    const dustCount = Math.min(22, Math.max(12, Math.floor(radius * 2.1)));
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
      const blockCount = Math.min(7, Math.max(3, Math.floor(radius * 0.72)));
      this.spawnMonolithEdgeCollapse(point, n, blockCount);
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

    // 1. Center crushed dark-charcoal rubble bed along the trench floor / rooftop
    for (let c = 0; c < (clampedI > 1.0 ? 2 : 1); c++) {
      const centerPos = new THREE.Vector3(
        pos.x + right.x * (Math.random() - 0.5) * 1.9 - dir.x * (c * 1.3 + Math.random() * 0.9),
        surfaceY + 0.18 + Math.random() * 0.24,
        pos.z + right.z * (Math.random() - 0.5) * 1.9 - dir.z * (c * 1.3 + Math.random() * 0.9)
      );
      const centerQuat = new THREE.Quaternion().setFromEuler(
        new THREE.Euler((Math.random() - 0.5) * 0.9, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.9)
      );
      const cSize = (0.75 + Math.random() * 0.95) * (0.78 + clampedI * 0.2);
      this.addStaticSlab({
        pos: centerPos,
        quat: centerQuat,
        scale: new THREE.Vector3(cSize * 1.15, cSize * 0.42, cSize * 1.15),
        age: 0,
        maxAge: 22 + Math.random() * 10,
      });
    }

    // 2. Dense jagged twin ridges of angular dark-charcoal rocks pushed up along both sides
    const ridgePairs = clampedI > 1.05 ? 2 : 1;
    for (let p = 0; p < ridgePairs; p++) {
      for (const side of [-1, 1]) {
        const lateral = (1.55 + Math.random() * 1.85) * (0.75 + clampedI * 0.28);
        const backOff = -p * 1.35 - Math.random() * 1.3;
        const slabPos = new THREE.Vector3(
          pos.x + right.x * side * lateral + dir.x * backOff,
          surfaceY + 0.36 + Math.random() * 0.48,
          pos.z + right.z * side * lateral + dir.z * backOff
        );

        const quat = new THREE.Quaternion().setFromEuler(
          new THREE.Euler(
            (Math.random() - 0.5) * 1.2,
            Math.random() * Math.PI * 2,
            side * (0.34 + Math.random() * 0.58)
          )
        );

        const baseSize = (0.72 + Math.random() * 1.2) * (0.78 + clampedI * 0.25);
        const scale = new THREE.Vector3(
          baseSize * (0.85 + Math.random() * 0.52),
          baseSize * (0.68 + Math.random() * 0.48),
          baseSize * (0.85 + Math.random() * 0.55)
        );
        this.addStaticSlab({ pos: slabPos, quat, scale, age: 0, maxAge: 22 + Math.random() * 10 });
      }
    }

    // 3. Flying boulders & crisp dark rock chips (extra forward spill on rooftops so rocks cascade over ledges!)
    const chunkCount = Math.max(4, Math.floor((onRoof ? 6.2 : 4.8) * clampedI));
    for (let i = 0; i < chunkCount; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const isTinyPebble = i >= chunkCount * 0.45;
      const spawnP = new THREE.Vector3(
        pos.x + right.x * side * (1.0 + Math.random() * 1.4),
        surfaceY + 0.45 + Math.random() * 0.65,
        pos.z + right.z * side * (1.0 + Math.random() * 1.4)
      );
      const fwdPush = onRoof ? (4 + Math.random() * 14) : -(3 + Math.random() * 8);
      const launchVel = right
        .clone()
        .multiplyScalar(side * (9.5 + Math.random() * 16.5) * clampedI)
        .addScaledVector(dir, fwdPush)
        .add(new THREE.Vector3(0, (isTinyPebble ? 7.5 : 11.5) + Math.random() * 14 * clampedI, 0));

      const s = isTinyPebble ? 0.28 + Math.random() * 0.36 : 0.78 + Math.random() * 0.95;
      this.spawnFlyingChunk(
        spawnP,
        launchVel,
        new THREE.Vector3(s, s * (0.78 + Math.random() * 0.4), s * (0.85 + Math.random() * 0.4)),
        onRoof ? 2.4 + Math.random() * 1.3 : 1.5 + Math.random() * 1.1
      );
    }

    // 4. Low-hugging translucent dusty smoke clouds billowing smoothly off both trench edges
    this.spawnDust(
      new THREE.Vector3(pos.x, surfaceY + 0.95, pos.z),
      dir.clone().multiplyScalar(-4.5).add(new THREE.Vector3(0, 1.1, 0)),
      2.6 * clampedI,
      7.4 * clampedI,
      0.95 + Math.random() * 0.35,
      0.54,
      !onRoof,
      0xded8cf
    );

    for (const side of [-1, 1]) {
      const dustPos = new THREE.Vector3(
        pos.x + right.x * side * (2.3 + Math.random() * 1.7),
        surfaceY + 1.05 + Math.random() * 0.85,
        pos.z + right.z * side * (2.3 + Math.random() * 1.7)
      );
      const dustVel = right
        .clone()
        .multiplyScalar(side * (10.5 + Math.random() * 10.5) * clampedI)
        .addScaledVector(dir, -(2 + Math.random() * 5.5))
        .add(new THREE.Vector3(0, 1.3 + Math.random() * 2.0, 0));

      this.spawnDust(
        dustPos,
        dustVel,
        3.5 * clampedI,
        12.4 * clampedI,
        1.2 + Math.random() * 0.65,
        0.48,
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
      const s = 0.42 + Math.random() * 0.72;
      this.spawnFlyingChunk(
        pos.clone().addScaledVector(n, 0.35),
        launchVel,
        new THREE.Vector3(s, s * 0.85, s),
        1.9 + Math.random() * 1.1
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

  public update(dt: number): void {
    // 1. Static crater / trench boulders
    let staticDirty = false;
    for (let i = this.staticSlabs.length - 1; i >= 0; i--) {
      const s = this.staticSlabs[i];
      s.age += dt;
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
        const mult = fadeOut * popIn;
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

      const fade = c.age > c.maxAge - 0.55 ? Math.max(0, (c.maxAge - c.age) / 0.55) : 1;
      this.dummy.position.copy(c.pos);
      this.dummy.rotation.copy(c.rot);
      this.dummy.scale.copy(c.scale).multiplyScalar(fade);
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

      const fade = b.age > b.maxAge - 0.8 ? Math.max(0, (b.maxAge - b.age) / 0.8) : 1;
      this.dummy.position.copy(b.pos);
      this.dummy.rotation.copy(b.rot);
      this.dummy.scale.copy(b.scale).multiplyScalar(fade);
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
  }

  public reset(): void {
    for (const r of this.groundRings) {
      this.scene.remove(r.mesh);
      r.mat.dispose();
    }
    this.groundRings.length = 0;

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

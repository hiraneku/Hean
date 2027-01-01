import * as THREE from 'three';
import { STAR_COLORS, type BoxHalfExtents } from '../spells/StarMagicConfig';
import type { GraphicsQuality } from '../types/game';

export interface StarView {
  pos: THREE.Vector3;
  atrum: boolean;
  alive: boolean;
  /** 0..1 grow-in / charge scale driver. */
  scale: number;
  charge: number;
}

export interface LashView {
  points: readonly THREE.Vector3[];
  atrum: boolean;
  /** 0..1 revealed length (extend phase drives it up, retract drives it down). */
  reveal: number;
  /** 0..1 snap flash intensity right after the coils tighten. */
  snap: number;
}

export interface ScutumView {
  center: THREE.Vector3;
  right: THREE.Vector3;
  up: THREE.Vector3;
  forward: THREE.Vector3;
  half: BoxHalfExtents;
  atrum: boolean;
  ratio: number;
  /** 0..1 phase-in while corner stars rush into place. */
  deploy: number;
  /** Live corner-star positions (front corners + optional atrum crown). */
  corners?: readonly THREE.Vector3[];
  broken: boolean;
  pulse: number;
}

const PARTICLE_COUNT = 900;
const UP = new THREE.Vector3(0, 1, 0);
const MAX_WHIP_POINTS = 44;

function makeGlowTexture(): THREE.Texture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.18, 'rgba(255,255,255,0.8)');
  grad.addColorStop(0.45, 'rgba(255,255,255,0.22)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Anime four-point sparkle: hot core + long horizontal/vertical diffraction spikes. */
function makeStarFlareTexture(): THREE.Texture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const c = size / 2;
  ctx.globalCompositeOperation = 'lighter';
  const core = ctx.createRadialGradient(c, c, 0, c, c, c * 0.42);
  core.addColorStop(0, 'rgba(255,255,255,1)');
  core.addColorStop(0.35, 'rgba(255,255,255,0.45)');
  core.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = core;
  ctx.fillRect(0, 0, size, size);

  const spike = (angle: number, len: number, width: number, alpha: number): void => {
    ctx.save();
    ctx.translate(c, c);
    ctx.rotate(angle);
    const g = ctx.createLinearGradient(0, 0, len, 0);
    g.addColorStop(0, `rgba(255,255,255,${alpha})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -width);
    ctx.lineTo(len, 0);
    ctx.lineTo(0, width);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  spike(0, c, 6, 0.95);
  spike(Math.PI, c, 6, 0.95);
  spike(Math.PI / 2, c, 6, 0.95);
  spike(-Math.PI / 2, c, 6, 0.95);
  spike(Math.PI / 4, c * 0.55, 3.5, 0.5);
  spike((5 * Math.PI) / 4, c * 0.55, 3.5, 0.5);
  spike((-3 * Math.PI) / 4, c * 0.55, 3.5, 0.5);
  spike((3 * Math.PI) / 4, c * 0.55, 3.5, 0.5);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Constellation star-field pattern tiled over the Scutum faces (alpha = star mask). */
function makeConstellationTexture(): THREE.Texture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);
  const stars: Array<{ x: number; y: number; r: number }> = [];
  for (let i = 0; i < 110; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 2.5 + Math.random() * 6;
    stars.push({ x, y, r });
    ctx.fillStyle = `rgba(255,255,255,${0.35 + Math.random() * 0.6})`;
    // Tiny 4-point sparkle.
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 1;
  for (let i = 0; i < stars.length; i++) {
    for (let j = i + 1; j < stars.length; j++) {
      const a = stars[i];
      const b = stars[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > 0 && d < 95 && Math.random() < 0.4) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Flat five-point star solid — the silhouette Yuno's stars are read by. */
function makeStarGeometry(): THREE.ExtrudeGeometry {
  const outer = 1.55;
  const inner = 0.66;
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = Math.PI / 2 + (i / 10) * Math.PI * 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.42,
    bevelEnabled: true,
    bevelThickness: 0.16,
    bevelSize: 0.16,
    bevelSegments: 2,
    curveSegments: 4,
  });
  geo.translate(0, 0, -0.21);
  return geo;
}

interface BurstRing {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  age: number;
  life: number;
  maxRadius: number;
  active: boolean;
}

interface BurstFlash {
  sprite: THREE.Sprite;
  mat: THREE.SpriteMaterial;
  age: number;
  life: number;
  maxScale: number;
  active: boolean;
}

interface BurstPillar {
  outer: THREE.Mesh;
  outerMat: THREE.MeshBasicMaterial;
  inner: THREE.Mesh;
  innerMat: THREE.MeshBasicMaterial;
  age: number;
  life: number;
  /** Column length (star-to-destination light pillar). */
  len: number;
  active: boolean;
}

interface Spear {
  group: THREE.Group;
  glowMat: THREE.MeshBasicMaterial;
  spriteMat: THREE.SpriteMaterial;
  from: THREE.Vector3;
  to: THREE.Vector3;
  t: number;
  dur: number;
  atrum: boolean;
  active: boolean;
}

interface StarRig {
  group: THREE.Group;
  gem: THREE.Mesh;
  spikes: THREE.Group;
  ring: THREE.Mesh;
  shardOrbit: THREE.Group;
  flare: THREE.Sprite;
  flareMat: THREE.SpriteMaterial;
  halo: THREE.Sprite;
  haloMat: THREE.SpriteMaterial;
}

const SCUTUM_FILL_VERT = /* glsl */`
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vLocal;
  varying vec2 vUv;
  void main() {
    vLocal = position;
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SCUTUM_FILL_FRAG = /* glsl */`
  uniform vec3 uColor;
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uPulse;
  uniform float uBroken;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vLocal;
  varying vec2 vUv;
  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - abs(dot(normalize(vNormal), viewDir)), 1.5);
    vec4 pat = texture2D(uMap, vUv);
    float scanA = 0.5 + 0.5 * sin(vLocal.y * 30.0 - uTime * 2.8);
    float scanB = 0.5 + 0.5 * sin(vLocal.x * 24.0 + vLocal.z * 19.0 + uTime * 1.9);
    float a = uOpacity * (0.55 + fresnel * 1.6 + pat.a * 1.35 + scanA * scanB * 0.3 + uPulse * 0.85);
    vec3 col = uColor * (0.8 + pat.a * 0.8 + fresnel * 0.55 + uPulse * 0.5);
    if (uBroken > 0.5) {
      float flick = 0.55 + 0.45 * sin(uTime * 42.0 + vLocal.x * 34.0 + vLocal.y * 27.0);
      a *= flick * 0.5;
      col *= 0.7;
    }
    gl_FragColor = vec4(col, a);
  }
`;

const WHIP_RIBBON_VERT = /* glsl */`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const WHIP_RIBBON_FRAG = /* glsl */`
  uniform vec3 uDeep;
  uniform vec3 uGlow;
  uniform vec3 uCore;
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float across = 1.0 - abs(vUv.y - 0.5) * 2.0;
    float body = pow(across, 1.5);
    float flow = 0.55 + 0.45 * sin(vUv.x * 54.0 - uTime * 36.0);
    vec3 col = mix(uDeep, uGlow, smoothstep(0.02, 0.6, vUv.x));
    col = mix(col, uCore, pow(across, 3.0) * 0.9);
    float a = body * flow * uOpacity;
    gl_FragColor = vec4(col * (0.85 + flow * 0.55), a);
  }
`;

/**
 * Yuno Star Magic visuals v3 — built to the same standard as LimitlessVFX:
 * billboarded extruded star solids with layered gem/spikes/ring/flare/halo,
 * a constellation sky dome that follows the caster, shader-ribbon Flagellum
 * whip, a travelling Hasta spearhead, fresnel + constellation-texture Scutum
 * shader with corner nodes, twin-pillar Conjunction columns, drifting
 * crystal-dust particles, and pooled dynamic PointLights.
 */
export class StarMagicVFX {
  private readonly scene: THREE.Scene;
  private readonly glowTex: THREE.Texture;
  private readonly flareTex: THREE.Texture;
  private readonly constellationTex: THREE.Texture;
  private readonly stars: StarRig[] = [];
  private burstScale = 1;

  // Dynamic lights (the difference between flat basic materials and a scene).
  private readonly starLight = new THREE.PointLight(0x6ecbff, 0, 75, 1.7);
  private readonly impactLight = new THREE.PointLight(0x9fdcff, 0, 120, 1.6);

  // Constellation sky dome following the caster.
  private readonly skyGroup = new THREE.Group();
  private readonly skyMats: THREE.PointsMaterial[] = [];

  // Particle pool (single Points draw).
  private readonly particleGeo = new THREE.BufferGeometry();
  private readonly particlePos = new Float32Array(PARTICLE_COUNT * 3);
  private readonly particleCol = new Float32Array(PARTICLE_COUNT * 3);
  private readonly particleVel = new Float32Array(PARTICLE_COUNT * 3);
  private readonly particleLife = new Float32Array(PARTICLE_COUNT);
  private readonly particleMaxLife = new Float32Array(PARTICLE_COUNT);
  private readonly particleBaseCol = new Float32Array(PARTICLE_COUNT * 3);
  private particleCursor = 0;
  private readonly particleMat: THREE.PointsMaterial;

  private readonly rings: BurstRing[] = [];
  private readonly flashes: BurstFlash[] = [];
  private readonly pillars: BurstPillar[] = [];
  private readonly spears: Spear[] = [];

  // Whip core cylinders + shader ribbon.
  private readonly whipCore: THREE.Mesh[] = [];
  private readonly previewSegs: THREE.Mesh[] = [];
  private readonly azureCoreMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.98, blending: THREE.AdditiveBlending, depthWrite: false });
  private readonly atrumCoreMat = new THREE.MeshBasicMaterial({ color: 0xd9ccff, transparent: true, opacity: 0.98, blending: THREE.AdditiveBlending, depthWrite: false });
  private readonly previewMatAzure = new THREE.MeshBasicMaterial({ color: STAR_COLORS.azureGlow, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false });
  private readonly previewMatAtrum = new THREE.MeshBasicMaterial({ color: STAR_COLORS.atrumGlow, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false });
  private readonly whipRibbonMatAzure: THREE.ShaderMaterial;
  private readonly whipRibbonMatAtrum: THREE.ShaderMaterial;
  /** One ribbon per simultaneous Flagellum lash (up to five stars whip). */
  private readonly lashRibbons: Array<{ mesh: THREE.Mesh; geo: THREE.BufferGeometry; pos: Float32Array }> = [];
  private readonly lashTipFlares: Array<{ sprite: THREE.Sprite; mat: THREE.SpriteMaterial }> = [];
  private readonly lashPreviewSegs: THREE.Mesh[] = [];
  /** Glowing coils locked around a Flagellum-pinned boss. */
  private readonly pinBands: THREE.Mesh[] = [];
  private readonly pinBandMats: THREE.MeshBasicMaterial[] = [];

  // Whip root/tip + Hasta convergence flares.
  private readonly convergenceFlare: THREE.Sprite;
  private readonly convergenceFlareMat: THREE.SpriteMaterial;

  // Scutum barrier.
  private readonly scutumGroup = new THREE.Group();
  private readonly scutumFillMat: THREE.ShaderMaterial;
  private readonly scutumEdgeMat: THREE.MeshBasicMaterial;
  private readonly scutumCorners: THREE.Mesh[] = [];

  // Conjunction channel rig: light thread + drawn-circle rings at the star.
  private readonly conjThread: THREE.Mesh;
  private readonly conjThreadMat = new THREE.MeshBasicMaterial({
    color: STAR_COLORS.azureGlow, transparent: true, opacity: 0.5,
    blending: THREE.AdditiveBlending, depthWrite: false,
  });
  private readonly conjRingGroup = new THREE.Group();
  private readonly conjRingA: THREE.Mesh;
  private readonly conjRingB: THREE.Mesh;
  private readonly conjRingMatA = new THREE.MeshBasicMaterial({
    color: STAR_COLORS.azureGlow, transparent: true, opacity: 0.8,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  });
  private readonly conjRingMatB = new THREE.MeshBasicMaterial({
    color: STAR_COLORS.azureGlow, transparent: true, opacity: 0.8,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  });
  private readonly conjShards = new THREE.Group();
  private readonly conjDestThread: THREE.Mesh;
  private readonly conjDestThreadMat = new THREE.MeshBasicMaterial({
    color: STAR_COLORS.azureGlow, transparent: true, opacity: 0.3,
    blending: THREE.AdditiveBlending, depthWrite: false,
  });
  private readonly conjDestFlare: THREE.Sprite;
  private readonly conjDestFlareMat: THREE.SpriteMaterial;
  private readonly conjDestRing: THREE.Mesh;
  private readonly conjDestRingMat = new THREE.MeshBasicMaterial({
    color: STAR_COLORS.azureGlow, transparent: true, opacity: 0.8,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  });
  private readonly conjPlayerRing: THREE.Mesh;
  private readonly conjPlayerRingMat = new THREE.MeshBasicMaterial({
    color: STAR_COLORS.azureGlow, transparent: true, opacity: 0.8,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  });
  private scutumAtrum: boolean | null = null;
  private scutumTime = 0;

  private readonly tmpA = new THREE.Vector3();
  private readonly tmpB = new THREE.Vector3();
  private readonly tmpC = new THREE.Vector3();
  private readonly tmpDir = new THREE.Vector3();
  private readonly tmpMat = new THREE.Matrix4();
  private readonly tmpColor = new THREE.Color();

  constructor(scene: THREE.Scene, isMobile = false) {
    this.scene = scene;
    this.glowTex = makeGlowTexture();
    this.flareTex = makeStarFlareTexture();
    this.constellationTex = makeConstellationTexture();
    scene.add(this.starLight, this.impactLight);

    // ---- Star solids (extruded 5-point stars, billboarded in setStars) ----
    const starGeo = makeStarGeometry();
    const gemGeo = new THREE.OctahedronGeometry(0.52, 0);
    const pointSpikeGeo = new THREE.ConeGeometry(0.17, 1.35, 4);
    const shardGeo = new THREE.TetrahedronGeometry(0.36, 0);
    const ringGeo = new THREE.TorusGeometry(2.1, 0.05, 6, 48);

    const azureBody = new THREE.MeshBasicMaterial({ color: STAR_COLORS.azureCore });
    const azureSpike = new THREE.MeshBasicMaterial({ color: STAR_COLORS.azureGlow });
    const azureDeep = new THREE.MeshBasicMaterial({ color: STAR_COLORS.azureDeep });
    const atrumBody = new THREE.MeshBasicMaterial({ color: 0x150a2e });
    const atrumSpike = new THREE.MeshBasicMaterial({ color: STAR_COLORS.atrumGlow });
    const atrumDeep = new THREE.MeshBasicMaterial({ color: STAR_COLORS.atrumDeep });
    const gemWhite = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const gemAtrum = new THREE.MeshBasicMaterial({ color: 0xe9deff });

    // Rig count tracks STAR_MAGIC.stars.totalCount (9 azure + 1 atrum).
    for (let i = 0; i < 10; i++) {
      const atrum = i === 9;
      const group = new THREE.Group();

      const body = new THREE.Mesh(starGeo, atrum ? atrumBody : azureBody);
      group.add(body);

      // Five crystal spikes extending the star points.
      const spikes = new THREE.Group();
      for (let p = 0; p < 5; p++) {
        const a = Math.PI / 2 + (p / 5) * Math.PI * 2;
        const dir = new THREE.Vector3(Math.cos(a), Math.sin(a), 0);
        const spike = new THREE.Mesh(pointSpikeGeo, atrum ? atrumSpike : azureSpike);
        spike.position.copy(dir).multiplyScalar(1.62);
        spike.quaternion.setFromUnitVectors(UP, dir);
        spikes.add(spike);
      }
      group.add(spikes);

      const gem = new THREE.Mesh(gemGeo, atrum ? gemAtrum : gemWhite);
      gem.position.z = 0.42;
      gem.scale.set(1, 1.5, 0.7);
      group.add(gem);

      const ring = new THREE.Mesh(
        ringGeo,
        new THREE.MeshBasicMaterial({
          color: atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureDeep,
          transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
        }),
      );
      group.add(ring);

      const shardOrbit = new THREE.Group();
      for (let s = 0; s < 3; s++) {
        const shard = new THREE.Mesh(shardGeo, atrum ? atrumDeep : azureDeep);
        const ang = (s / 3) * Math.PI * 2 + i;
        shard.position.set(Math.cos(ang) * 2.1, Math.sin(ang) * 2.1, (s - 1) * 0.7);
        shard.rotation.set(s * 1.3, i + s, s * 0.7);
        shardOrbit.add(shard);
      }
      group.add(shardOrbit);

      const flareMat = new THREE.SpriteMaterial({
        map: this.flareTex,
        color: atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow,
        transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false,
      });
      const flare = new THREE.Sprite(flareMat);
      flare.scale.setScalar(11);
      group.add(flare);

      const haloMat = new THREE.SpriteMaterial({
        map: this.glowTex,
        color: atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow,
        transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.setScalar(17);
      group.add(halo);

      group.visible = false;
      group.renderOrder = 18;
      scene.add(group);
      this.stars.push({ group, gem, spikes, ring, shardOrbit, flare, flareMat, halo, haloMat });
    }

    // ---- Constellation sky dome (two twinkling layers around the caster) ----
    const buildSkyLayer = (count: number, size: number, opacity: number): THREE.Points => {
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      const azure = new THREE.Color(STAR_COLORS.azureGlow);
      const white = new THREE.Color(0xffffff);
      for (let i = 0; i < count; i++) {
        const theta = Math.random() * Math.PI * 2;
        const y = Math.random() * 0.95 - 0.06;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const dist = 360 + Math.random() * 60;
        pos[i * 3] = Math.cos(theta) * r * dist;
        pos[i * 3 + 1] = y * dist;
        pos[i * 3 + 2] = Math.sin(theta) * r * dist;
        const c = Math.random() < 0.45 ? azure : white;
        const dim = 0.35 + Math.random() * 0.65;
        col[i * 3] = c.r * dim;
        col[i * 3 + 1] = c.g * dim;
        col[i * 3 + 2] = c.b * dim;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const mat = new THREE.PointsMaterial({
        size, sizeAttenuation: false, map: this.glowTex, vertexColors: true,
        transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
      });
      this.skyMats.push(mat);
      const pts = new THREE.Points(geo, mat);
      pts.renderOrder = 2;
      pts.frustumCulled = false;
      return pts;
    };
    this.skyGroup.add(buildSkyLayer(isMobile ? 260 : 420, 2.1, 0.85));
    this.skyGroup.add(buildSkyLayer(isMobile ? 40 : 70, 4.6, 0.9));
    this.skyGroup.visible = false;
    scene.add(this.skyGroup);

    // ---- Particles ----
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      this.particlePos[i * 3 + 1] = -999;
    }
    this.particleGeo.setAttribute('position', new THREE.BufferAttribute(this.particlePos, 3));
    this.particleGeo.setAttribute('color', new THREE.BufferAttribute(this.particleCol, 3));
    this.particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.5 : 0.62,
      map: this.glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(this.particleGeo, this.particleMat);
    points.renderOrder = 24;
    points.frustumCulled = false;
    scene.add(points);

    // ---- Rings / flashes / pillars ----
    const ringGeo2 = new THREE.RingGeometry(0.85, 1, 48);
    for (let i = 0; i < 12; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(ringGeo2, mat);
      mesh.visible = false;
      mesh.renderOrder = 23;
      scene.add(mesh);
      this.rings.push({ mesh, mat, age: 0, life: 1, maxRadius: 10, active: false });
    }
    for (let i = 0; i < 10; i++) {
      const mat = new THREE.SpriteMaterial({ map: this.glowTex, color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
      const sprite = new THREE.Sprite(mat);
      sprite.visible = false;
      sprite.renderOrder = 24;
      scene.add(sprite);
      this.flashes.push({ sprite, mat, age: 0, life: 1, maxScale: 10, active: false });
    }
    const pillarGeo = new THREE.CylinderGeometry(1, 1, 1, 18, 1, true);
    pillarGeo.translate(0, 0.5, 0);
    for (let i = 0; i < 5; i++) {
      const outerMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      const innerMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      const outer = new THREE.Mesh(pillarGeo, outerMat);
      const inner = new THREE.Mesh(pillarGeo, innerMat);
      outer.visible = false;
      inner.visible = false;
      outer.renderOrder = 22;
      inner.renderOrder = 23;
      scene.add(outer, inner);
      this.pillars.push({ outer, outerMat, inner, innerMat, age: 0, life: 1, len: 19, active: false });
    }

    // ---- Hasta spearheads (travelling light spears) ----
    const spearCoreGeo = new THREE.OctahedronGeometry(1, 0);
    for (let i = 0; i < 3; i++) {
      const group = new THREE.Group();
      const glowMat = new THREE.MeshBasicMaterial({
        color: STAR_COLORS.azureGlow, transparent: true, opacity: 0.5,
        blending: THREE.AdditiveBlending, depthWrite: false,
      });
      const glow = new THREE.Mesh(spearCoreGeo, glowMat);
      glow.scale.set(1.0, 1.0, 6.4);
      glow.renderOrder = 21;
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0xffffff, transparent: true, opacity: 0.95,
        blending: THREE.AdditiveBlending, depthWrite: false,
      });
      const core = new THREE.Mesh(spearCoreGeo, coreMat);
      core.scale.set(0.5, 0.5, 5.2);
      core.renderOrder = 22;
      const spriteMat = new THREE.SpriteMaterial({
        map: this.flareTex, color: STAR_COLORS.azureGlow, transparent: true, opacity: 0.9,
        blending: THREE.AdditiveBlending, depthWrite: false,
      });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.scale.setScalar(10);
      sprite.renderOrder = 23;
      group.add(glow, core, sprite);
      group.visible = false;
      scene.add(group);
      this.spears.push({
        group, glowMat, spriteMat,
        from: new THREE.Vector3(), to: new THREE.Vector3(),
        t: 0, dur: 1, atrum: false, active: false,
      });
    }

    // ---- Flagellum whip: hot core cylinders + camera-facing shader ribbon ----
    const segGeo = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true);
    for (let i = 0; i < 190; i++) {
      const core = new THREE.Mesh(segGeo, this.azureCoreMat);
      core.visible = false;
      core.renderOrder = 22;
      scene.add(core);
      this.whipCore.push(core);
    }
    for (let i = 0; i < 14; i++) {
      const seg = new THREE.Mesh(segGeo, this.previewMatAzure);
      seg.visible = false;
      seg.renderOrder = 20;
      scene.add(seg);
      this.previewSegs.push(seg);
    }
    for (let i = 0; i < 26; i++) {
      const seg = new THREE.Mesh(segGeo, this.previewMatAzure);
      seg.visible = false;
      seg.renderOrder = 20;
      scene.add(seg);
      this.lashPreviewSegs.push(seg);
    }
    const makeRibbonMat = (deep: number, glow: number): THREE.ShaderMaterial => new THREE.ShaderMaterial({
      uniforms: {
        uDeep: { value: new THREE.Color(deep) },
        uGlow: { value: new THREE.Color(glow) },
        uCore: { value: new THREE.Color(0xffffff) },
        uTime: { value: 0 },
        uOpacity: { value: 0.85 },
      },
      vertexShader: WHIP_RIBBON_VERT,
      fragmentShader: WHIP_RIBBON_FRAG,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.whipRibbonMatAzure = makeRibbonMat(STAR_COLORS.azureDeep, STAR_COLORS.azureGlow);
    this.whipRibbonMatAtrum = makeRibbonMat(STAR_COLORS.atrumDeep, STAR_COLORS.atrumGlow);
    for (let l = 0; l < 7; l++) {
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(MAX_WHIP_POINTS * 2 * 3);
      const uv = new Float32Array(MAX_WHIP_POINTS * 2 * 2);
      const idx: number[] = [];
      for (let i = 0; i < MAX_WHIP_POINTS; i++) {
        uv[i * 4] = i / (MAX_WHIP_POINTS - 1);
        uv[i * 4 + 1] = 0;
        uv[i * 4 + 2] = i / (MAX_WHIP_POINTS - 1);
        uv[i * 4 + 3] = 1;
      }
      for (let i = 0; i < MAX_WHIP_POINTS - 1; i++) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        idx.push(a, b, c, b, d, c);
      }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      geo.setIndex(idx);
      geo.setDrawRange(0, 0);
      const mesh = new THREE.Mesh(geo, this.whipRibbonMatAzure);
      mesh.renderOrder = 21;
      mesh.frustumCulled = false;
      mesh.visible = false;
      scene.add(mesh);
      this.lashRibbons.push({ mesh, geo, pos });
    }

    // Whip root/tip + convergence flares.
    const makeFlare = (color: number, scale: number): [THREE.Sprite, THREE.SpriteMaterial] => {
      const mat = new THREE.SpriteMaterial({
        map: this.flareTex, color, transparent: true, opacity: 0,
        blending: THREE.AdditiveBlending, depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.scale.setScalar(scale);
      sprite.visible = false;
      sprite.renderOrder = 25;
      scene.add(sprite);
      return [sprite, mat];
    };
    [this.convergenceFlare, this.convergenceFlareMat] = makeFlare(STAR_COLORS.azureGlow, 6);
    for (let l = 0; l < 7; l++) {
      const [sprite, mat] = makeFlare(STAR_COLORS.azureGlow, 7);
      this.lashTipFlares.push({ sprite, mat });
    }
    // Flagellum pin bands: glowing coils locked around a pinned boss.
    const bandGeo = new THREE.TorusGeometry(1, 0.045, 8, 56);
    for (let b = 0; b < 3; b++) {
      const mat = new THREE.MeshBasicMaterial({
        color: STAR_COLORS.azureGlow, transparent: true, opacity: 0,
        blending: THREE.AdditiveBlending, depthWrite: false,
      });
      const band = new THREE.Mesh(bandGeo, mat);
      band.visible = false;
      band.renderOrder = 22;
      scene.add(band);
      this.pinBands.push(band);
      this.pinBandMats.push(mat);
    }

    // ---- Conjunction channel rig ----
    const threadGeo = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true);
    this.conjThread = new THREE.Mesh(threadGeo, this.conjThreadMat);
    this.conjThread.visible = false;
    this.conjThread.renderOrder = 21;
    scene.add(this.conjThread);
    this.conjRingA = new THREE.Mesh(new THREE.RingGeometry(2.7, 3.05, 48), this.conjRingMatA);
    this.conjRingB = new THREE.Mesh(new THREE.RingGeometry(1.95, 2.2, 40), this.conjRingMatB);
    this.conjRingA.renderOrder = 21;
    this.conjRingB.renderOrder = 21;
    const conjShardGeo = new THREE.TetrahedronGeometry(0.3, 0);
    for (let s = 0; s < 6; s++) {
      const shard = new THREE.Mesh(conjShardGeo, this.conjRingMatB);
      const ang = (s / 6) * Math.PI * 2;
      shard.position.set(Math.cos(ang) * 2.38, Math.sin(ang) * 2.38, 0);
      shard.rotation.set(s, s * 1.7, 0);
      this.conjShards.add(shard);
    }
    this.conjRingGroup.add(this.conjRingA, this.conjRingB, this.conjShards);
    this.conjRingGroup.visible = false;
    scene.add(this.conjRingGroup);
    this.conjDestThread = new THREE.Mesh(threadGeo, this.conjDestThreadMat);
    this.conjDestThread.visible = false;
    this.conjDestThread.renderOrder = 20;
    scene.add(this.conjDestThread);
    this.conjDestFlareMat = new THREE.SpriteMaterial({
      map: this.flareTex, color: STAR_COLORS.azureGlow, transparent: true, opacity: 0.7,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    this.conjDestFlare = new THREE.Sprite(this.conjDestFlareMat);
    this.conjDestFlare.scale.setScalar(5.5);
    this.conjDestFlare.visible = false;
    this.conjDestFlare.renderOrder = 24;
    scene.add(this.conjDestFlare);
    this.conjDestRing = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.38, 40), this.conjDestRingMat);
    this.conjDestRing.visible = false;
    this.conjDestRing.renderOrder = 21;
    scene.add(this.conjDestRing);
    this.conjPlayerRing = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.12, 40), this.conjPlayerRingMat);
    this.conjPlayerRing.visible = false;
    this.conjPlayerRing.renderOrder = 21;
    scene.add(this.conjPlayerRing);

    // ---- Scutum flat panel (fresnel + constellation shader sheet in a corner frame) ----
    this.scutumFillMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(STAR_COLORS.scutumFill) },
        uMap: { value: this.constellationTex },
        uOpacity: { value: 0.2 },
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uBroken: { value: 0 },
      },
      vertexShader: SCUTUM_FILL_VERT,
      fragmentShader: SCUTUM_FILL_FRAG,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.scutumEdgeMat = new THREE.MeshBasicMaterial({
      color: STAR_COLORS.azureGlow, transparent: true, opacity: 0.9,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    // Thin sheet inside the corner frame: a flat panel, not a slab box.
    const fill = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 0.6), this.scutumFillMat);
    fill.renderOrder = 19;
    this.scutumGroup.add(fill);
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(2.004, 2.004, 0.604)),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }),
    );
    edges.renderOrder = 20;
    this.scutumGroup.add(edges);
    const edgeGeo = new THREE.CylinderGeometry(1, 1, 1, 5, 1, true);
    const corners: Array<[number, number, number]> = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
    ];
    const pairs: Array<[number, number]> = [
      [0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];
    for (const [a, b] of pairs) {
      const mesh = new THREE.Mesh(edgeGeo, this.scutumEdgeMat);
      const pa = new THREE.Vector3(...corners[a]);
      const pb = new THREE.Vector3(...corners[b]);
      const dir = pb.clone().sub(pa);
      const len = dir.length();
      mesh.position.copy(pa).lerp(pb, 0.5);
      mesh.quaternion.setFromUnitVectors(UP, dir.normalize());
      mesh.scale.set(0.026, len, 0.026);
      mesh.renderOrder = 20;
      this.scutumGroup.add(mesh);
    }
    const nodeGeo = new THREE.OctahedronGeometry(0.13, 0);
    for (const c of corners) {
      const node = new THREE.Mesh(nodeGeo, this.scutumEdgeMat);
      node.position.set(c[0], c[1], c[2]);
      node.renderOrder = 21;
      this.scutumGroup.add(node);
      this.scutumCorners.push(node);
    }
    this.scutumGroup.visible = false;
    scene.add(this.scutumGroup);
  }

  public setQuality(quality: GraphicsQuality): void {
    this.burstScale = quality === 'high' ? 1 : quality === 'balanced' ? 0.72 : 0.45;
  }

  private setSegment(
    mesh: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3, radius: number,
  ): void {
    const dir = this.tmpDir.copy(b).sub(a);
    const len = Math.max(0.001, dir.length());
    mesh.position.copy(a).lerp(b, 0.5);
    mesh.quaternion.setFromUnitVectors(UP, dir.divideScalar(len));
    mesh.scale.set(radius, len, radius);
  }

  private emitParticle(
    pos: THREE.Vector3, vel: THREE.Vector3, color: THREE.Color, life: number,
  ): void {
    const i = this.particleCursor;
    this.particleCursor = (this.particleCursor + 1) % PARTICLE_COUNT;
    this.particlePos[i * 3] = pos.x;
    this.particlePos[i * 3 + 1] = pos.y;
    this.particlePos[i * 3 + 2] = pos.z;
    this.particleVel[i * 3] = vel.x;
    this.particleVel[i * 3 + 1] = vel.y;
    this.particleVel[i * 3 + 2] = vel.z;
    this.particleBaseCol[i * 3] = color.r;
    this.particleBaseCol[i * 3 + 1] = color.g;
    this.particleBaseCol[i * 3 + 2] = color.b;
    this.particleLife[i] = 0;
    this.particleMaxLife[i] = Math.max(0.05, life);
  }

  public setStars(views: readonly StarView[], dt: number, cameraPos?: THREE.Vector3): void {
    const t = this.scutumTime;
    let aliveCount = 0;
    let maxCharge = 0;
    let atrumCharge = 0;
    this.tmpC.set(0, 0, 0);
    for (let i = 0; i < this.stars.length; i++) {
      const rig = this.stars[i];
      const view = views[i];
      if (!view || !view.alive) {
        rig.group.visible = false;
        continue;
      }
      aliveCount++;
      maxCharge = Math.max(maxCharge, view.charge);
      if (view.atrum) atrumCharge = Math.max(atrumCharge, view.charge);
      this.tmpC.add(view.pos);
      rig.group.visible = true;
      rig.group.position.set(
        view.pos.x + Math.sin(t * 1.25 + i * 2.1) * 0.3,
        view.pos.y + Math.sin(t * 1.65 + i * 1.35) * 0.28,
        view.pos.z + Math.cos(t * 1.05 + i * 1.7) * 0.3,
      );
      // Billboard the star solid toward the camera, then slow-roll it.
      if (cameraPos) {
        rig.group.lookAt(cameraPos);
        rig.group.rotateZ(t * (view.atrum ? -0.4 : 0.5) + i * 0.7);
      }
      const pulse = 1 + Math.sin(t * 4.6 + i * 1.7) * 0.06;
      const s = Math.max(0.001, view.scale) * pulse * (1 + view.charge * 0.35);
      rig.group.scale.setScalar(s);
      rig.spikes.scale.setScalar(1 + view.charge * 0.5);
      rig.ring.rotation.z += dt * (view.atrum ? -2.4 : 2.8) * (1 + view.charge * 0.7);
      rig.shardOrbit.rotation.y += dt * (view.atrum ? -1.8 : 2.1) * (1 + view.charge);
      rig.gem.scale.set(1 + view.charge * 0.4, 1.5 + view.charge * 0.5, 0.7);
      const flarePulse = 0.88 + Math.sin(t * 3.6 + i * 2.3) * 0.12;
      rig.flare.scale.setScalar(11 * flarePulse * (1 + view.charge * 1.15));
      rig.flareMat.opacity = (0.7 + view.charge * 0.3) * flarePulse;
      rig.flareMat.rotation = t * (view.atrum ? -0.55 : 0.7) + i;
      rig.halo.scale.setScalar(17 * (1 + view.charge * 0.55));
      rig.haloMat.opacity = 0.45 + view.charge * 0.3;
      if (Math.random() < dt * (15 + view.charge * 34) * this.burstScale) {
        this.tmpA.set(
          view.pos.x + (Math.random() - 0.5) * 1.8,
          view.pos.y + (Math.random() - 0.5) * 1.8,
          view.pos.z + (Math.random() - 0.5) * 1.8,
        );
        this.tmpB.set(
          (Math.random() - 0.5) * 1.6,
          0.6 + Math.random() * 1.4,
          (Math.random() - 0.5) * 1.6,
        );
        this.tmpColor.setHex(view.atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow);
        this.emitParticle(this.tmpA, this.tmpB, this.tmpColor, 0.5 + Math.random() * 0.55);
      }
    }
    // Constellation sky follows the caster while any star lives.
    if (aliveCount > 0) {
      this.tmpC.divideScalar(aliveCount);
      this.skyGroup.visible = true;
      this.skyGroup.position.set(this.tmpC.x, this.tmpC.y - 8, this.tmpC.z);
      this.starLight.position.copy(this.tmpC);
      this.starLight.color.setHex(atrumCharge > 0.05 ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow);
      this.starLight.intensity = (16 + maxCharge * 34) * this.burstScale;
    } else {
      this.skyGroup.visible = false;
      this.starLight.intensity = 0;
    }
  }

  public setScutum(view: ScutumView | null): void {
    if (!view) {
      this.scutumGroup.visible = false;
      this.scutumAtrum = null;
      return;
    }
    this.scutumGroup.visible = true;
    this.scutumGroup.position.copy(view.center);
    this.tmpMat.makeBasis(view.right, view.up, view.forward);
    this.scutumGroup.quaternion.setFromRotationMatrix(this.tmpMat);
    const deployK = THREE.MathUtils.clamp(view.deploy, 0, 1);
    const growK = 0.82 + 0.18 * deployK;
    this.scutumGroup.scale.set(view.half.x * growK, view.half.y * growK, view.half.z * growK);
    if (this.scutumAtrum !== view.atrum) {
      this.scutumAtrum = view.atrum;
      const fill = view.atrum ? STAR_COLORS.scutumAtrumFill : STAR_COLORS.scutumFill;
      const edge = view.atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow;
      (this.scutumFillMat.uniforms.uColor.value as THREE.Color).setHex(fill);
      this.scutumEdgeMat.color.setHex(edge);
    }
    const flicker = view.broken ? 0.5 + Math.sin(this.scutumTime * 31) * 0.3 : 0;
    const u = this.scutumFillMat.uniforms;
    (u.uOpacity.value as number) = (0.3 + view.pulse * 0.16 + (1 - view.ratio) * 0.1) * (view.broken ? 0.55 : 1) * (1 - flicker * 0.4) * (0.45 + 0.55 * deployK);
    (u.uPulse.value as number) = view.pulse;
    (u.uBroken.value as number) = view.broken ? 1 : 0;
    this.scutumEdgeMat.opacity = Math.min(1, (0.92 + view.pulse * 0.35) * (view.broken ? 0.45 : 1) * (1 - flicker * 0.4) * (0.55 + 0.45 * deployK));
    const nodeScale = (1 + view.pulse * 1.6 + Math.sin(this.scutumTime * 3.2) * 0.15) * (view.broken ? 0.5 : 1);
    // Front nodes ride their living corner stars; the crown node rides the atrum star.
    const frontNodeIdx = [3, 2, 1, 0]; // system TL,TR,BR,BL -> construction front nodes
    this.scutumCorners.forEach((node, ni) => {
      node.scale.setScalar(nodeScale);
      node.rotation.y = this.scutumTime * 2.4;
      node.rotation.x = this.scutumTime * 1.3;
      if (view.corners) {
        const ci = frontNodeIdx.indexOf(ni);
        const world = ci >= 0 ? view.corners[ci] : ni === 6 ? view.corners[4] : undefined;
        if (world) {
          this.tmpA.copy(world).sub(view.center);
          node.position.set(
            this.tmpA.dot(view.right) / Math.max(0.001, view.half.x * growK),
            this.tmpA.dot(view.up) / Math.max(0.001, view.half.y * growK),
            this.tmpA.dot(view.forward) / Math.max(0.001, view.half.z * growK),
          );
        }
      }
    });
  }

  /** Draw every living Flagellum lash: shader ribbon + hot core + tip flare. */
  public setLashes(lashes: readonly LashView[], cameraPos?: THREE.Vector3): void {
    let coreCursor = 0;
    for (let l = 0; l < this.lashRibbons.length; l++) {
      const rib = this.lashRibbons[l];
      const tip = this.lashTipFlares[l];
      const view = lashes[l];
      if (!view || view.points.length < 2) {
        rib.mesh.visible = false;
        tip.sprite.visible = false;
        continue;
      }
      const points = view.points;
      const segCount = points.length - 1;
      const revealed = Math.max(0, Math.min(segCount,
        Math.floor(segCount * THREE.MathUtils.clamp(view.reveal, 0, 1))));
      const coreMat = view.atrum ? this.atrumCoreMat : this.azureCoreMat;
      // Hot core cylinders, strided along the revealed path.
      const stride = Math.max(1, Math.floor(segCount / 26));
      for (let sg = 0; sg < revealed && coreCursor < this.whipCore.length; sg += stride) {
        const core = this.whipCore[coreCursor++];
        core.material = coreMat;
        core.visible = true;
        this.setSegment(core, points[sg], points[sg + 1], 0.12 + view.snap * 0.1);
      }
      // Camera-facing shader ribbon.
      if (revealed > 0 && cameraPos) {
        const n = Math.min(points.length, MAX_WHIP_POINTS);
        const t = this.scutumTime;
        for (let i = 0; i < n; i++) {
          const pt = points[i];
          const prev = points[Math.max(0, i - 1)];
          const next = points[Math.min(n - 1, i + 1)];
          this.tmpDir.copy(next).sub(prev);
          this.tmpA.copy(cameraPos).sub(pt);
          this.tmpB.crossVectors(this.tmpDir, this.tmpA);
          if (this.tmpB.lengthSq() < 1e-6) this.tmpB.set(0, 1, 0);
          this.tmpB.normalize();
          const taper = THREE.MathUtils.lerp(0.8, 0.16, i / Math.max(1, n - 1));
          const ripple = taper * (0.85 + 0.15 * Math.sin(t * 18 - i * 0.7));
          const o = i * 6;
          rib.pos[o] = pt.x - this.tmpB.x * ripple;
          rib.pos[o + 1] = pt.y - this.tmpB.y * ripple;
          rib.pos[o + 2] = pt.z - this.tmpB.z * ripple;
          rib.pos[o + 3] = pt.x + this.tmpB.x * ripple;
          rib.pos[o + 4] = pt.y + this.tmpB.y * ripple;
          rib.pos[o + 5] = pt.z + this.tmpB.z * ripple;
        }
        (rib.geo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
        rib.geo.setDrawRange(0, Math.min(revealed, n - 1) * 6);
        rib.mesh.material = view.atrum ? this.whipRibbonMatAtrum : this.whipRibbonMatAzure;
        rib.mesh.visible = true;
      } else {
        rib.mesh.visible = false;
      }
      // Tip flare (flares wide on snap).
      if (revealed > 0) {
        tip.sprite.visible = true;
        tip.sprite.position.copy(points[Math.min(revealed, segCount)]);
        const pulse = 1 + Math.sin(this.scutumTime * 22 + l * 1.7) * 0.15;
        tip.sprite.scale.setScalar(6.5 * pulse * (1 + view.snap * 1.6));
        tip.mat.color.setHex(view.atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow);
        tip.mat.opacity = 0.85;
        tip.mat.rotation = -this.scutumTime * 2.6 + l;
      } else {
        tip.sprite.visible = false;
      }
    }
    for (let c = coreCursor; c < this.whipCore.length; c++) this.whipCore[c].visible = false;
  }

  /** Flagellum charge ritual: ready stars reaching for the wrap target. */
  public setLashPreview(
    starPositions: readonly THREE.Vector3[],
    target: THREE.Vector3 | null,
    playerPos: THREE.Vector3 | null,
    ratio: number,
    atrum: boolean,
  ): void {
    const mat = atrum ? this.previewMatAtrum : this.previewMatAzure;
    const glowColor = atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow;
    this.tmpColor.setHex(glowColor);
    for (const seg of this.lashPreviewSegs) seg.visible = false;
    if (!target) return;
    const t = this.scutumTime;
    const maxStars = Math.min(starPositions.length, Math.floor((this.lashPreviewSegs.length - 1) / 2));
    for (let i = 0; i < maxStars; i++) {
      const from = starPositions[i];
      const dist = from.distanceTo(target);
      // Bowed reach: the midpoint bulges sideways by a per-star amount that
      // breathes with charge, so the preview reads as hungry threads
      // straining toward the prey rather than straight spokes.
      const bulge = (0.8 + ratio * 2.4) * (0.5 + Math.min(1.6, dist / 45));
      this.tmpA.copy(from).lerp(target, 0.5);
      this.tmpA.x += Math.sin(i * 2.39 + t * 2.2) * bulge;
      this.tmpA.y += Math.cos(i * 1.71 + t * 1.7) * bulge * 0.8;
      this.tmpA.z += Math.sin(i * 3.13 - t * 1.9) * bulge;
      const segA = this.lashPreviewSegs[i * 2];
      const segB = this.lashPreviewSegs[i * 2 + 1];
      segA.material = mat;
      segB.material = mat;
      segA.visible = true;
      segB.visible = true;
      const thick = 0.07 + ratio * 0.17;
      this.setSegment(segA, from, this.tmpA, thick);
      this.setSegment(segB, this.tmpA, target, thick * 0.62);
      if (Math.random() < 0.25 + ratio * 0.65) {
        const speed = 14 + ratio * 20;
        this.tmpB.copy(from).add(this.tmpDir.set(
          (Math.random() - 0.5) * 2.2,
          (Math.random() - 0.5) * 2.2,
          (Math.random() - 0.5) * 2.2,
        ));
        this.tmpDir.copy(target).sub(from).normalize().multiplyScalar(speed);
        this.emitParticle(
          this.tmpB, this.tmpDir, this.tmpColor,
          THREE.MathUtils.clamp(dist / speed, 0.25, 0.9),
        );
      }
    }
    // The caster's own thread to the nearest ready star rides the last slot.
    const handSeg = this.lashPreviewSegs[this.lashPreviewSegs.length - 1];
    if (handSeg && playerPos && starPositions.length > 0) {
      handSeg.material = mat;
      handSeg.visible = true;
      this.setSegment(handSeg, playerPos, starPositions[0], 0.09 + ratio * 0.14);
    }
  }

  /** Glowing coils locked around a Flagellum-pinned boss (null hides). */
  public setPinBands(
    center: THREE.Vector3 | null,
    radius: number,
    intensity: number,
    atrum: boolean,
  ): void {
    const color = atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow;
    for (let i = 0; i < this.pinBands.length; i++) {
      const band = this.pinBands[i];
      const mat = this.pinBandMats[i];
      if (!center || intensity <= 0) {
        band.visible = false;
        mat.opacity = 0;
        continue;
      }
      band.visible = true;
      const spread = (i - 1) * radius * 0.42;
      band.position.set(center.x, center.y + spread * 0.6, center.z);
      band.rotation.set(
        Math.PI / 2 + (i - 1) * 0.22 + Math.sin(this.scutumTime * 1.7 + i * 2.1) * 0.07,
        this.scutumTime * (0.5 + i * 0.23),
        0,
      );
      band.scale.setScalar(radius * (1 + Math.sin(this.scutumTime * 3 + i * 1.9) * 0.02));
      mat.color.setHex(color);
      mat.opacity = (0.55 + 0.3 * Math.sin(this.scutumTime * 5 + i * 2.4)) * intensity;
    }
  }

  public setHastaPreview(
    starPositions: readonly THREE.Vector3[],
    convergence: THREE.Vector3 | null,
    atrum: boolean,
    ratio: number,
  ): void {
    const mat = atrum ? this.previewMatAtrum : this.previewMatAzure;
    mat.opacity = 0.35 + ratio * 0.6;
    const glowColor = atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow;
    this.tmpColor.setHex(glowColor);
    for (let i = 0; i < this.previewSegs.length; i++) {
      const seg = this.previewSegs[i];
      if (!convergence || i >= starPositions.length) {
        seg.visible = false;
        continue;
      }
      seg.material = mat;
      seg.visible = true;
      const from = starPositions[i];
      this.setSegment(seg, from, convergence, 0.08 + ratio * 0.18);
      if (Math.random() < 0.3 + ratio * 0.7) {
        const dist = from.distanceTo(convergence);
        const speed = 12 + ratio * 18;
        this.tmpA.copy(from).add(this.tmpB.set(
          (Math.random() - 0.5) * 2.4,
          (Math.random() - 0.5) * 2.4,
          (Math.random() - 0.5) * 2.4,
        ));
        this.tmpB.copy(convergence).sub(from).normalize().multiplyScalar(speed);
        this.emitParticle(
          this.tmpA, this.tmpB, this.tmpColor,
          THREE.MathUtils.clamp(dist / speed, 0.25, 0.9),
        );
      }
    }
    if (convergence) {
      this.convergenceFlare.visible = true;
      this.convergenceFlare.position.copy(convergence);
      this.convergenceFlare.scale.setScalar(
        (5 + ratio * 6) * (1 + Math.sin(this.scutumTime * 16) * 0.12),
      );
      this.convergenceFlareMat.color.setHex(glowColor);
      this.convergenceFlareMat.opacity = 0.5 + ratio * 0.5;
      this.convergenceFlareMat.rotation = this.scutumTime * 2.2;
    } else {
      this.convergenceFlare.visible = false;
    }
  }

  /** Drawn-circle channel: thread player→star plus counter-rotating rings. */
  public setConjunctionChannel(
    playerPos: THREE.Vector3 | null, starPos: THREE.Vector3 | null, ratio: number, atrum: boolean,
    destPoint?: THREE.Vector3 | null,
  ): void {
    if (!playerPos || !starPos) {
      this.conjThread.visible = false;
      this.conjRingGroup.visible = false;
      this.conjPlayerRing.visible = false;
      this.conjDestThread.visible = false;
      this.conjDestFlare.visible = false;
      this.conjDestRing.visible = false;
      return;
    }
    const color = atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow;
    const t = this.scutumTime;
    this.conjThreadMat.color.setHex(color);
    this.conjThreadMat.opacity = 0.16 + ratio * 0.34;
    this.conjThread.visible = true;
    this.tmpC.copy(playerPos);
    this.tmpC.y += 1.3;
    this.setSegment(this.conjThread, this.tmpC, starPos, 0.03 + ratio * 0.05);

    this.conjRingGroup.visible = true;
    this.conjRingGroup.position.copy(starPos);
    this.conjRingGroup.lookAt(playerPos);
    this.conjRingGroup.scale.setScalar(0.75 + ratio * 0.5);
    this.conjRingA.rotation.z = t * 2.2;
    this.conjRingB.rotation.z = -t * 3.1;
    this.conjShards.rotation.z = t * 1.6;
    this.conjRingMatA.color.setHex(color);
    this.conjRingMatA.opacity = 0.45 + ratio * 0.5;
    this.conjRingMatB.color.setHex(color);
    this.conjRingMatB.opacity = 0.45 + ratio * 0.5;

    this.conjPlayerRing.visible = true;
    this.conjPlayerRing.position.copy(playerPos);
    this.conjPlayerRing.position.y += 1.3;
    this.conjPlayerRing.lookAt(starPos);
    this.conjPlayerRing.rotateZ(-t * 2.6);
    this.conjPlayerRing.scale.setScalar(0.8 + ratio * 0.5);
    this.conjPlayerRingMat.color.setHex(color);
    this.conjPlayerRingMat.opacity = 0.5 + ratio * 0.5;

    // Destination marker: where the beacon star will fly and anchor.
    if (destPoint) {
      this.conjDestThreadMat.color.setHex(color);
      this.conjDestThreadMat.opacity = 0.14 + ratio * 0.3;
      this.conjDestThread.visible = true;
      this.setSegment(this.conjDestThread, starPos, destPoint, 0.035 + ratio * 0.05);
      this.conjDestFlare.visible = true;
      this.conjDestFlare.position.copy(destPoint);
      this.conjDestFlare.scale.setScalar(5.5 * (0.85 + Math.sin(t * 9) * 0.18) * (0.7 + ratio * 0.5));
      this.conjDestFlareMat.color.setHex(color);
      this.conjDestFlareMat.opacity = 0.45 + ratio * 0.45;
      this.conjDestFlareMat.rotation = -t * 1.4;
      this.conjDestRing.visible = true;
      this.conjDestRing.position.copy(destPoint);
      this.conjDestRing.lookAt(playerPos);
      this.conjDestRing.rotateZ(t * 2.4);
      this.conjDestRing.scale.setScalar(0.9 + ratio * 0.5);
      this.conjDestRingMat.color.setHex(color);
      this.conjDestRingMat.opacity = 0.5 + ratio * 0.45;
    } else {
      this.conjDestThread.visible = false;
      this.conjDestFlare.visible = false;
      this.conjDestRing.visible = false;
    }
  }

  /** Travelling Hasta light-spear visual (damage still comes from the beams). */
  public spawnSpear(from: THREE.Vector3, to: THREE.Vector3, atrum: boolean): void {
    const spear = this.spears.find(s => !s.active) ?? this.spears[0];
    spear.active = true;
    spear.atrum = atrum;
    spear.t = 0;
    spear.from.copy(from);
    spear.to.copy(to);
    const dist = from.distanceTo(to);
    spear.dur = THREE.MathUtils.clamp(dist / 320, 0.22, 0.85);
    spear.group.visible = true;
    spear.group.position.copy(from);
    spear.group.lookAt(to);
    const color = atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow;
    spear.glowMat.color.setHex(color);
    spear.spriteMat.color.setHex(color);
    spear.spriteMat.rotation = Math.random() * Math.PI * 2;
  }

  public spawnBurst(pos: THREE.Vector3, atrum: boolean, scale = 1, count = 26): void {
    const colA = this.tmpColor.clone().setHex(atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow);
    const colB = new THREE.Color(atrum ? 0xe9deff : 0xffffff);
    const n = Math.max(4, Math.round(count * this.burstScale));
    for (let k = 0; k < n; k++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const fast = Math.random() < 0.4;
      const speed = (fast ? 8 + Math.random() * 10 : 2 + Math.random() * 4.5) * scale;
      this.tmpB.set(
        Math.sin(phi) * Math.cos(theta) * speed,
        Math.cos(phi) * speed + (fast ? 1.5 : 3.2) * scale,
        Math.sin(phi) * Math.sin(theta) * speed,
      );
      const c = Math.random() < 0.6 ? colA : colB;
      this.emitParticle(
        pos, this.tmpB, c,
        (0.4 + Math.random() * 0.55) * (0.7 + scale * 0.3) * (fast ? 0.55 : 1.25),
      );
    }
    this.spawnFlash(pos, atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow, 7 * scale, 0.3);
    this.spawnRing(pos, UP, 8 * scale, 0.44, atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow);
    // Flash of light at the burst point.
    this.impactLight.position.copy(pos);
    this.impactLight.color.setHex(atrum ? STAR_COLORS.atrumGlow : 0x9fdcff);
    this.impactLight.intensity = Math.max(this.impactLight.intensity, 60 * scale * this.burstScale);
  }

  public spawnRing(pos: THREE.Vector3, normal: THREE.Vector3, maxRadius: number, life: number, color: number): void {
    const ring = this.rings.find(r => !r.active) ?? this.rings[0];
    ring.active = true;
    ring.age = 0;
    ring.life = life;
    ring.maxRadius = maxRadius;
    ring.mesh.visible = true;
    ring.mesh.position.copy(pos);
    ring.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal.clone().normalize());
    ring.mesh.scale.setScalar(0.4);
    ring.mat.color.setHex(color);
    ring.mat.opacity = 0.9;
  }

  public spawnFlash(pos: THREE.Vector3, color: number, maxScale: number, life: number): void {
    const flash = this.flashes.find(f => !f.active) ?? this.flashes[0];
    flash.active = true;
    flash.age = 0;
    flash.life = life;
    flash.maxScale = maxScale;
    flash.sprite.visible = true;
    flash.sprite.position.copy(pos);
    flash.sprite.scale.setScalar(maxScale * 0.35);
    flash.mat.color.setHex(color);
    flash.mat.opacity = 0.95;
  }

  /**
   * Conjunction arrival — anime-true: Yuno simply IS beneath his star. The
   * star flares overhead, a ring of light blooms flat at his feet, and a few
   * star-sparks settle around him as he materializes. No beam, no pillar,
   * no column of light dropping from the sky.
   */
  public spawnTeleport(origin: THREE.Vector3, dest: THREE.Vector3, starPos: THREE.Vector3, atrum: boolean): void {
    const color = atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow;
    // Departure point: the caster dissolves into stray sparks where he was.
    this.spawnBurst(origin, atrum, 0.9, 20);
    // Arrival: the destination star blazes once, overhead.
    this.spawnFlash(starPos, color, 15, 0.45);
    this.spawnBurst(starPos, atrum, 0.8, 14);
    // Materializing caster: a soft burst + a flat ring blooming at his feet.
    this.spawnBurst(dest, atrum, 1.15, 28);
    this.spawnRing(dest, UP, 6.5, 0.45, color);
    this.spawnRing(starPos, UP, 7, 0.5, color);
    // A handful of settling sparks drift down around the arrival point —
    // local glitter, deliberately NOT a beam connecting star to caster.
    this.tmpColor.setHex(color);
    for (let k = 0; k < 18; k++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = Math.random() * 2.3;
      this.tmpA.set(
        dest.x + Math.cos(ang) * rad,
        dest.y + 0.4 + Math.random() * 3.6,
        dest.z + Math.sin(ang) * rad,
      );
      this.tmpB.set(
        Math.cos(ang) * (0.6 + Math.random()),
        -(1.6 + Math.random() * 2.2),
        Math.sin(ang) * (0.6 + Math.random()),
      );
      this.emitParticle(this.tmpA, this.tmpB, this.tmpColor, 0.45 + Math.random() * 0.45);
    }
  }

  public spawnScutumHit(point: THREE.Vector3, atrum: boolean): void {
    this.spawnRing(point, this.tmpA.copy(point).sub(this.scutumGroup.position), 4.6, 0.32, atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.scutumFill);
    this.spawnFlash(point, atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow, 5.5, 0.22);
    this.spawnBurst(point, atrum, 0.55, 8);
  }

  public update(dt: number): void {
    this.scutumTime += dt;
    const t = this.scutumTime;
    (this.scutumFillMat.uniforms.uTime.value as number) = t;
    (this.whipRibbonMatAzure.uniforms.uTime.value as number) = t;
    (this.whipRibbonMatAtrum.uniforms.uTime.value as number) = t;
    this.skyGroup.rotation.y += dt * 0.004;
    const skyDim = 0.8 + Math.sin(t * 0.9) * 0.12;
    for (let i = 0; i < this.skyMats.length; i++) {
      this.skyMats[i].opacity = (i === 0 ? 0.85 : 0.9) * skyDim;
    }
    // Impact light decays fast; star light is set per-frame in setStars.
    this.impactLight.intensity *= Math.exp(-5.5 * dt);
    if (this.impactLight.intensity < 0.05) this.impactLight.intensity = 0;
    // Hasta spearheads.
    for (const spear of this.spears) {
      if (!spear.active) continue;
      spear.t += dt;
      const k = spear.t / spear.dur;
      if (k >= 1) {
        spear.active = false;
        spear.group.visible = false;
        this.spawnBurst(spear.to, spear.atrum, 1.5, 30);
        continue;
      }
      spear.group.position.lerpVectors(spear.from, spear.to, k);
      const pulse = 1 + Math.sin(t * 28) * 0.12;
      spear.group.scale.setScalar(pulse);
      spear.spriteMat.rotation += dt * 3;
    }
    // Particles: gentle star-dust drift (light gravity + drag + twinkle).
    let any = false;
    const drag = Math.max(0, 1 - 1.7 * dt);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      if (this.particleLife[i] >= this.particleMaxLife[i]) continue;
      any = true;
      this.particleLife[i] += dt;
      const lifeRatio = Math.max(0, 1 - this.particleLife[i] / Math.max(0.01, this.particleMaxLife[i]));
      this.particleVel[i * 3] *= drag;
      this.particleVel[i * 3 + 2] *= drag;
      this.particleVel[i * 3 + 1] = this.particleVel[i * 3 + 1] * drag - 2.3 * dt;
      this.particlePos[i * 3] += this.particleVel[i * 3] * dt;
      this.particlePos[i * 3 + 1] += this.particleVel[i * 3 + 1] * dt;
      this.particlePos[i * 3 + 2] += this.particleVel[i * 3 + 2] * dt;
      const twinkle = 0.78 + 0.22 * Math.sin(t * 23 + i * 1.71);
      const fade = lifeRatio * twinkle;
      this.particleCol[i * 3] = this.particleBaseCol[i * 3] * fade;
      this.particleCol[i * 3 + 1] = this.particleBaseCol[i * 3 + 1] * fade;
      this.particleCol[i * 3 + 2] = this.particleBaseCol[i * 3 + 2] * fade;
      if (lifeRatio <= 0) this.particlePos[i * 3 + 1] = -999;
    }
    if (any) {
      (this.particleGeo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
      (this.particleGeo.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
    }
    // Rings.
    for (const ring of this.rings) {
      if (!ring.active) continue;
      ring.age += dt;
      const k = ring.age / ring.life;
      if (k >= 1) {
        ring.active = false;
        ring.mesh.visible = false;
        continue;
      }
      ring.mesh.scale.setScalar(0.4 + (ring.maxRadius - 0.4) * (1 - (1 - k) * (1 - k)));
      ring.mat.opacity = 0.9 * (1 - k);
    }
    // Flashes.
    for (const flash of this.flashes) {
      if (!flash.active) continue;
      flash.age += dt;
      const k = flash.age / flash.life;
      if (k >= 1) {
        flash.active = false;
        flash.sprite.visible = false;
        continue;
      }
      flash.sprite.scale.setScalar(flash.maxScale * (0.35 + 0.65 * k));
      flash.mat.opacity = 0.95 * (1 - k);
    }
    // Pillars (twin columns).
    for (const pillar of this.pillars) {
      if (!pillar.active) continue;
      pillar.age += dt;
      const k = pillar.age / pillar.life;
      if (k >= 1) {
        pillar.active = false;
        pillar.outer.visible = false;
        pillar.inner.visible = false;
        continue;
      }
      pillar.outerMat.opacity = 0.45 * (1 - k);
      pillar.innerMat.opacity = 0.85 * (1 - k);
      const ro = 2.6 * (1 + k * 0.7);
      const ri = 0.95 * (1 + k * 0.35);
      pillar.outer.scale.set(ro, pillar.len, ro);
      pillar.inner.scale.set(ri, pillar.len * 1.12, ri);
    }
  }

  public reset(): void {
    for (const rig of this.stars) rig.group.visible = false;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      this.particleLife[i] = 1;
      this.particleMaxLife[i] = 0;
      this.particlePos[i * 3 + 1] = -999;
      this.particleCol[i * 3] = this.particleCol[i * 3 + 1] = this.particleCol[i * 3 + 2] = 0;
    }
    (this.particleGeo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (this.particleGeo.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
    for (const ring of this.rings) { ring.active = false; ring.mesh.visible = false; }
    for (const flash of this.flashes) { flash.active = false; flash.sprite.visible = false; }
    for (const pillar of this.pillars) {
      pillar.active = false;
      pillar.outer.visible = false;
      pillar.inner.visible = false;
    }
    for (const spear of this.spears) { spear.active = false; spear.group.visible = false; }
    for (const m of this.whipCore) m.visible = false;
    for (const m of this.previewSegs) m.visible = false;
    for (const r of this.lashRibbons) r.mesh.visible = false;
    for (const f of this.lashTipFlares) f.sprite.visible = false;
    for (const sg of this.lashPreviewSegs) sg.visible = false;
    for (const b of this.pinBands) b.visible = false;
    this.convergenceFlare.visible = false;
    this.conjThread.visible = false;
    this.conjRingGroup.visible = false;
    this.conjPlayerRing.visible = false;
    this.conjDestThread.visible = false;
    this.conjDestFlare.visible = false;
    this.conjDestRing.visible = false;
    this.skyGroup.visible = false;
    this.starLight.intensity = 0;
    this.impactLight.intensity = 0;
    this.scutumGroup.visible = false;
    this.scutumAtrum = null;
    (this.scutumFillMat.uniforms.uBroken.value as number) = 0;
  }

  public dispose(): void {
    this.reset();
    this.scene.remove(this.starLight, this.impactLight);
    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.LineSegments) {
        obj.geometry?.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) m?.dispose();
      } else if (obj instanceof THREE.Sprite) {
        obj.material?.dispose();
      }
    });
    this.glowTex.dispose();
    this.flareTex.dispose();
    this.constellationTex.dispose();
  }
}

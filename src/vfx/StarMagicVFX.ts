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

export interface ScutumView {
  center: THREE.Vector3;
  right: THREE.Vector3;
  up: THREE.Vector3;
  forward: THREE.Vector3;
  half: BoxHalfExtents;
  atrum: boolean;
  ratio: number;
  broken: boolean;
  pulse: number;
}

const PARTICLE_COUNT = 900;
const UP = new THREE.Vector3(0, 1, 0);

function makeGlowTexture(): THREE.Texture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.18, 'rgba(255,255,255,0.75)');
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
  spike(0, c, 7, 0.95);
  spike(Math.PI, c, 7, 0.95);
  spike(Math.PI / 2, c, 7, 0.95);
  spike(-Math.PI / 2, c, 7, 0.95);
  spike(Math.PI / 4, c * 0.55, 4, 0.5);
  spike((5 * Math.PI) / 4, c * 0.55, 4, 0.5);
  spike((-3 * Math.PI) / 4, c * 0.55, 4, 0.5);
  spike((3 * Math.PI) / 4, c * 0.55, 4, 0.5);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Twelve icosahedron vertex directions — the spike axes of a star cluster. */
const SPIKE_DIRS: THREE.Vector3[] = (() => {
  const t = (1 + Math.sqrt(5)) / 2;
  const raw: Array<[number, number, number]> = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ];
  return raw.map(([x, y, z]) => new THREE.Vector3(x, y, z).normalize());
})();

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
  active: boolean;
}

interface StarRig {
  group: THREE.Group;
  spin: THREE.Group;
  spikesLong: THREE.Group;
  spikesShort: THREE.Group;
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
  void main() {
    vLocal = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SCUTUM_FILL_FRAG = /* glsl */`
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uPulse;
  uniform float uBroken;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vLocal;
  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - abs(dot(normalize(vNormal), viewDir)), 2.1);
    float scanA = 0.5 + 0.5 * sin(vLocal.y * 30.0 - uTime * 2.8);
    float scanB = 0.5 + 0.5 * sin(vLocal.x * 24.0 + vLocal.z * 19.0 + uTime * 1.9);
    float shimmer = scanA * scanB;
    float a = uOpacity * (0.32 + fresnel * 1.25 + shimmer * 0.38 + uPulse * 0.7);
    if (uBroken > 0.5) {
      a *= 0.55 + 0.45 * sin(uTime * 42.0 + vLocal.x * 34.0 + vLocal.y * 27.0);
      a *= 0.45;
    }
    gl_FragColor = vec4(uColor, a);
  }
`;

/**
 * Yuno Star Magic visuals (revamped): five layered crystal-star anchors
 * (four azure-blue, one black Anti-Magic) with sparkle flares, orbital rings
 * and charge-reactive spikes; a three-layer Flagellum whip with tip flare and
 * spark shedding; Hasta convergence preview with energy streams; a fresnel
 * shader Scutum barrier with glowing corner nodes; twin-pillar Conjunction
 * teleport columns and drifting crystal-dust particles.
 */
export class StarMagicVFX {
  private readonly scene: THREE.Scene;
  private readonly glowTex: THREE.Texture;
  private readonly flareTex: THREE.Texture;
  private readonly stars: StarRig[] = [];
  private burstScale = 1;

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

  // Whip / preview segment pools.
  private readonly whipCore: THREE.Mesh[] = [];
  private readonly whipGlow: THREE.Mesh[] = [];
  private readonly previewSegs: THREE.Mesh[] = [];
  private readonly azureCoreMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.98, blending: THREE.AdditiveBlending, depthWrite: false });
  private readonly azureGlowMat = new THREE.MeshBasicMaterial({ color: STAR_COLORS.azureGlow, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false });
  private readonly atrumCoreMat = new THREE.MeshBasicMaterial({ color: 0xd9ccff, transparent: true, opacity: 0.98, blending: THREE.AdditiveBlending, depthWrite: false });
  private readonly atrumGlowMat = new THREE.MeshBasicMaterial({ color: STAR_COLORS.atrumGlow, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false });
  private readonly previewMatAzure = new THREE.MeshBasicMaterial({ color: STAR_COLORS.azureGlow, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false });
  private readonly previewMatAtrum = new THREE.MeshBasicMaterial({ color: STAR_COLORS.atrumGlow, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false });

  // Whip root/tip flares + Hasta convergence flare.
  private readonly whipRootFlare: THREE.Sprite;
  private readonly whipRootFlareMat: THREE.SpriteMaterial;
  private readonly whipTipFlare: THREE.Sprite;
  private readonly whipTipFlareMat: THREE.SpriteMaterial;
  private readonly convergenceFlare: THREE.Sprite;
  private readonly convergenceFlareMat: THREE.SpriteMaterial;

  // Scutum barrier.
  private readonly scutumGroup = new THREE.Group();
  private readonly scutumFillMat: THREE.ShaderMaterial;
  private readonly scutumEdgeMat: THREE.MeshBasicMaterial;
  private readonly scutumCorners: THREE.Mesh[] = [];
  private scutumAtrum: boolean | null = null;
  private scutumTime = 0;

  private readonly tmpA = new THREE.Vector3();
  private readonly tmpB = new THREE.Vector3();
  private readonly tmpDir = new THREE.Vector3();
  private readonly tmpMat = new THREE.Matrix4();
  private readonly tmpColor = new THREE.Color();

  constructor(scene: THREE.Scene, isMobile = false) {
    this.scene = scene;
    this.glowTex = makeGlowTexture();
    this.flareTex = makeStarFlareTexture();

    // ---- Star clusters (layered crystal stars) ----
    const crystalGeo = new THREE.OctahedronGeometry(0.8, 0);
    const hotCoreGeo = new THREE.SphereGeometry(0.36, 12, 10);
    const longSpikeGeo = new THREE.ConeGeometry(0.17, 1.75, 4);
    const shortSpikeGeo = new THREE.ConeGeometry(0.22, 0.75, 4);
    const shardGeo = new THREE.TetrahedronGeometry(0.34, 0);
    const ringGeo = new THREE.TorusGeometry(1.6, 0.045, 6, 44);

    const azureCrystal = new THREE.MeshBasicMaterial({ color: STAR_COLORS.azureCore });
    const azureSpike = new THREE.MeshBasicMaterial({ color: STAR_COLORS.azureGlow });
    const azureDeep = new THREE.MeshBasicMaterial({ color: STAR_COLORS.azureDeep });
    const atrumCrystal = new THREE.MeshBasicMaterial({ color: STAR_COLORS.atrumCore });
    const atrumSpike = new THREE.MeshBasicMaterial({ color: STAR_COLORS.atrumGlow });
    const atrumDeep = new THREE.MeshBasicMaterial({ color: STAR_COLORS.atrumDeep });
    const hotWhite = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const hotAtrum = new THREE.MeshBasicMaterial({ color: 0xe9deff });

    for (let i = 0; i < 5; i++) {
      const atrum = i === 4;
      const group = new THREE.Group();
      const spin = new THREE.Group();
      group.add(spin);

      // White-hot heart so the star reads as a light source, not a rock.
      const hot = new THREE.Mesh(hotCoreGeo, atrum ? hotAtrum : hotWhite);
      spin.add(hot);

      const crystal = new THREE.Mesh(crystalGeo, atrum ? atrumCrystal : azureCrystal);
      crystal.scale.set(1, 1.45, 1);
      spin.add(crystal);

      const spikesLong = new THREE.Group();
      const spikesShort = new THREE.Group();
      SPIKE_DIRS.forEach((dir, idx) => {
        const long = new THREE.Mesh(longSpikeGeo, atrum ? atrumSpike : azureSpike);
        const len = 0.85 + ((idx * 37 + i * 11) % 5) * 0.17;
        long.position.copy(dir).multiplyScalar(0.78);
        long.quaternion.setFromUnitVectors(UP, dir);
        long.scale.set(1, len, 1);
        spikesLong.add(long);

        const short = new THREE.Mesh(shortSpikeGeo, atrum ? atrumDeep : azureDeep);
        short.position.copy(dir).multiplyScalar(0.5);
        short.quaternion.setFromUnitVectors(UP, dir);
        spikesShort.add(short);
      });
      spin.add(spikesLong, spikesShort);

      // Equatorial orbit ring — counter-rotates against the star spin.
      const ring = new THREE.Mesh(
        ringGeo,
        new THREE.MeshBasicMaterial({
          color: atrum ? STAR_COLORS.atrumDeep : STAR_COLORS.azureDeep,
          transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false,
        }),
      );
      ring.rotation.x = 1.1;
      spin.add(ring);

      // Orbiting crystal shards.
      const shardOrbit = new THREE.Group();
      for (let s = 0; s < 3; s++) {
        const shard = new THREE.Mesh(shardGeo, atrum ? atrumDeep : azureDeep);
        const ang = (s / 3) * Math.PI * 2 + i;
        shard.position.set(Math.cos(ang) * 1.65, (s - 1) * 0.55, Math.sin(ang) * 1.65);
        shard.rotation.set(s * 1.3, i + s, s * 0.7);
        shardOrbit.add(shard);
      }
      spin.add(shardOrbit);

      // Diffraction flare + soft halo sprites.
      const flareMat = new THREE.SpriteMaterial({
        map: this.flareTex,
        color: atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow,
        transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false,
      });
      const flare = new THREE.Sprite(flareMat);
      flare.scale.setScalar(5.2);
      group.add(flare);

      const haloMat = new THREE.SpriteMaterial({
        map: this.glowTex,
        color: atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow,
        transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.setScalar(8.5);
      group.add(halo);

      group.visible = false;
      group.renderOrder = 18;
      scene.add(group);
      this.stars.push({ group, spin, spikesLong, spikesShort, ring, shardOrbit, flare, flareMat, halo, haloMat });
    }

    // ---- Particles ----
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      this.particlePos[i * 3 + 1] = -999;
    }
    this.particleGeo.setAttribute('position', new THREE.BufferAttribute(this.particlePos, 3));
    this.particleGeo.setAttribute('color', new THREE.BufferAttribute(this.particleCol, 3));
    this.particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.42 : 0.5,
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
      this.pillars.push({ outer, outerMat, inner, innerMat, age: 0, life: 1, active: false });
    }

    // ---- Whip + preview segments ----
    const segGeo = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true);
    for (let i = 0; i < 30; i++) {
      const glow = new THREE.Mesh(segGeo, this.azureGlowMat);
      const core = new THREE.Mesh(segGeo, this.azureCoreMat);
      glow.visible = false;
      core.visible = false;
      glow.renderOrder = 21;
      core.renderOrder = 22;
      scene.add(glow, core);
      this.whipGlow.push(glow);
      this.whipCore.push(core);
    }
    for (let i = 0; i < 6; i++) {
      const seg = new THREE.Mesh(segGeo, this.previewMatAzure);
      seg.visible = false;
      seg.renderOrder = 20;
      scene.add(seg);
      this.previewSegs.push(seg);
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
    [this.whipRootFlare, this.whipRootFlareMat] = makeFlare(STAR_COLORS.azureGlow, 3.4);
    [this.whipTipFlare, this.whipTipFlareMat] = makeFlare(STAR_COLORS.azureGlow, 4.6);
    [this.convergenceFlare, this.convergenceFlareMat] = makeFlare(STAR_COLORS.azureGlow, 4);

    // ---- Scutum barrier (unit box scaled by half extents, fresnel shader) ----
    this.scutumFillMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(STAR_COLORS.scutumFill) },
        uOpacity: { value: 0.12 },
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
      color: STAR_COLORS.azureGlow, transparent: true, opacity: 0.85,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const fill = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), this.scutumFillMat);
    fill.renderOrder = 19;
    this.scutumGroup.add(fill);
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(2.004, 2.004, 2.004)),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false }),
    );
    edges.renderOrder = 20;
    this.scutumGroup.add(edges);
    // Twelve glowing edge beams (rectangle outlines + longitudinal beams
    // that pass through the four star corners).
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
      mesh.scale.set(0.022, len, 0.022);
      mesh.renderOrder = 20;
      this.scutumGroup.add(mesh);
    }
    // Glowing corner nodes where the stars anchor the rectangle.
    const nodeGeo = new THREE.OctahedronGeometry(0.075, 0);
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

  public setStars(views: readonly StarView[], dt: number): void {
    const t = this.scutumTime;
    for (let i = 0; i < this.stars.length; i++) {
      const rig = this.stars[i];
      const view = views[i];
      if (!view || !view.alive) {
        rig.group.visible = false;
        continue;
      }
      rig.group.visible = true;
      // Gentle living drift so the constellation breathes around its anchor.
      rig.group.position.set(
        view.pos.x + Math.sin(t * 1.25 + i * 2.1) * 0.32,
        view.pos.y + Math.sin(t * 1.65 + i * 1.35) * 0.3,
        view.pos.z + Math.cos(t * 1.05 + i * 1.7) * 0.32,
      );
      const pulse = 1 + Math.sin(t * 4.6 + i * 1.7) * 0.06;
      const s = Math.max(0.001, view.scale) * pulse * (1 + view.charge * 0.3);
      rig.group.scale.setScalar(s);
      rig.spin.rotation.y += dt * (view.atrum ? -1.15 : 1.4) * (1 + view.charge * 1.7);
      rig.spin.rotation.x = Math.sin(t * 0.7 + i * 1.3) * 0.38;
      // Charge stretches the crystal spikes toward the converged spear.
      rig.spikesLong.scale.setScalar(1 + view.charge * 0.55);
      rig.spikesShort.scale.setScalar(1 + view.charge * 0.3);
      rig.ring.rotation.z -= dt * (view.atrum ? -2.1 : 2.5) * (1 + view.charge * 0.8);
      rig.ring.rotation.x = 1.1 + Math.sin(t * 0.9 + i) * 0.3;
      rig.shardOrbit.rotation.y += dt * (view.atrum ? -1.7 : 2.0) * (1 + view.charge);
      const flarePulse = 0.85 + Math.sin(t * 3.6 + i * 2.3) * 0.15;
      rig.flare.scale.setScalar(5.2 * flarePulse * (1 + view.charge * 0.9));
      rig.flareMat.opacity = (0.62 + view.charge * 0.38) * flarePulse;
      rig.flareMat.rotation = t * (view.atrum ? -0.5 : 0.65) + i;
      rig.halo.scale.setScalar(8.5 * (1 + view.charge * 0.55));
      rig.haloMat.opacity = 0.4 + view.charge * 0.35;
      // Idle sparkle trail: living stars shed drifting crystal dust.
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
    this.scutumGroup.scale.set(view.half.x, view.half.y, view.half.z);
    if (this.scutumAtrum !== view.atrum) {
      this.scutumAtrum = view.atrum;
      const fill = view.atrum ? STAR_COLORS.scutumAtrumFill : STAR_COLORS.scutumFill;
      const edge = view.atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow;
      (this.scutumFillMat.uniforms.uColor.value as THREE.Color).setHex(fill);
      this.scutumEdgeMat.color.setHex(edge);
    }
    const flicker = view.broken ? 0.5 + Math.sin(this.scutumTime * 31) * 0.3 : 0;
    const u = this.scutumFillMat.uniforms;
    (u.uOpacity.value as number) = (0.1 + view.pulse * 0.09 + (1 - view.ratio) * 0.05) * (view.broken ? 0.5 : 1) * (1 - flicker * 0.4);
    (u.uPulse.value as number) = view.pulse;
    (u.uBroken.value as number) = view.broken ? 1 : 0;
    this.scutumEdgeMat.opacity = (0.6 + view.pulse * 0.4) * (view.broken ? 0.45 : 1) * (1 - flicker * 0.4);
    // Corner nodes swell with each absorbed hit and counter-scale the box squash.
    const nodeScale = (1 + view.pulse * 1.3 + Math.sin(this.scutumTime * 3.2) * 0.12) * (view.broken ? 0.5 : 1);
    for (const node of this.scutumCorners) {
      node.scale.set(
        nodeScale / Math.max(0.001, view.half.x),
        nodeScale / Math.max(0.001, view.half.y),
        nodeScale / Math.max(0.001, view.half.z),
      );
      node.rotation.y = this.scutumTime * 2.2;
    }
  }

  /** Draw the Flagellum whip polyline; `progress` reveals it from hand to tip. */
  public setWhip(points: readonly THREE.Vector3[] | null, atrum: boolean, progress: number): void {
    const glowMat = atrum ? this.atrumGlowMat : this.azureGlowMat;
    const coreMat = atrum ? this.atrumCoreMat : this.azureCoreMat;
    const segCount = points ? points.length - 1 : 0;
    const revealed = Math.floor(segCount * THREE.MathUtils.clamp(progress, 0, 1));
    const glowColor = atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow;
    for (let i = 0; i < this.whipCore.length; i++) {
      const glow = this.whipGlow[i];
      const core = this.whipCore[i];
      if (!points || i >= revealed || i >= segCount) {
        glow.visible = false;
        core.visible = false;
        continue;
      }
      const a = points[i];
      const b = points[i + 1];
      const taper = Math.max(0.35, 1 - (i / Math.max(1, segCount)) * 0.55);
      glow.material = glowMat;
      core.material = coreMat;
      glow.visible = true;
      core.visible = true;
      this.setSegment(glow, a, b, 0.44 * taper);
      this.setSegment(core, a, b, 0.19 * taper);
    }
    // Root + tip sparkle flares, and crystal dust shed along the revealed whip.
    if (points && revealed > 0) {
      const tipIdx = Math.min(revealed, segCount);
      const tipPoint = points[tipIdx];
      this.whipRootFlare.visible = true;
      this.whipRootFlare.position.copy(points[0]);
      this.whipRootFlareMat.color.setHex(glowColor);
      this.whipRootFlareMat.opacity = 0.85;
      this.whipRootFlareMat.rotation = this.scutumTime * 1.8;
      this.whipTipFlare.visible = true;
      this.whipTipFlare.position.copy(tipPoint);
      this.whipTipFlare.scale.setScalar(4.6 * (0.9 + Math.sin(this.scutumTime * 22) * 0.18));
      this.whipTipFlareMat.color.setHex(glowColor);
      this.whipTipFlareMat.opacity = 0.95;
      this.whipTipFlareMat.rotation = -this.scutumTime * 2.6;
      for (let k = 0; k < 2; k++) {
        const si = 1 + Math.floor(Math.random() * Math.max(1, tipIdx));
        const p0 = points[Math.min(si, segCount)];
        const p1 = points[Math.min(si + 1, segCount)];
        this.tmpA.copy(p0).lerp(p1, Math.random());
        this.tmpB.set(
          (Math.random() - 0.5) * 3.2,
          (Math.random() - 0.5) * 3.2 + 0.8,
          (Math.random() - 0.5) * 3.2,
        );
        this.tmpColor.setHex(glowColor);
        this.emitParticle(this.tmpA, this.tmpB, this.tmpColor, 0.3 + Math.random() * 0.35);
      }
    } else {
      this.whipRootFlare.visible = false;
      this.whipTipFlare.visible = false;
    }
  }

  public setHastaPreview(
    starPositions: readonly THREE.Vector3[],
    convergence: THREE.Vector3 | null,
    atrum: boolean,
    ratio: number,
  ): void {
    const mat = atrum ? this.previewMatAtrum : this.previewMatAzure;
    mat.opacity = 0.3 + ratio * 0.65;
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
      this.setSegment(seg, from, convergence, 0.06 + ratio * 0.15);
      // Energy streams from each star into the convergence point.
      if (Math.random() < 0.25 + ratio * 0.75) {
        const dist = from.distanceTo(convergence);
        const speed = 11 + ratio * 16;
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
        (3 + ratio * 4.5) * (1 + Math.sin(this.scutumTime * 16) * 0.12),
      );
      this.convergenceFlareMat.color.setHex(glowColor);
      this.convergenceFlareMat.opacity = 0.45 + ratio * 0.5;
      this.convergenceFlareMat.rotation = this.scutumTime * 2.2;
    } else {
      this.convergenceFlare.visible = false;
    }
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
    this.spawnFlash(pos, atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow, 6.5 * scale, 0.28);
    this.spawnRing(pos, UP, 7.5 * scale, 0.42, atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow);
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
    ring.mat.opacity = 0.85;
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

  public spawnTeleport(origin: THREE.Vector3, dest: THREE.Vector3, starPos: THREE.Vector3, atrum: boolean): void {
    const color = atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow;
    this.spawnBurst(origin, atrum, 0.9, 22);
    this.spawnBurst(dest, atrum, 1.15, 30);
    this.spawnFlash(starPos, color, 13, 0.45);
    this.spawnRing(dest, UP, 11, 0.55, color);
    this.spawnRing(starPos, UP, 6.5, 0.5, color);
    // Twin pillar: wide faint outer column + narrow brilliant inner core.
    const pillar = this.pillars.find(p => !p.active) ?? this.pillars[0];
    pillar.active = true;
    pillar.age = 0;
    pillar.life = 0.55;
    pillar.outer.visible = true;
    pillar.inner.visible = true;
    pillar.outer.position.copy(dest).add(new THREE.Vector3(0, -2, 0));
    pillar.inner.position.copy(dest).add(new THREE.Vector3(0, -2, 0));
    pillar.outer.scale.set(2.3, 19, 2.3);
    pillar.inner.scale.set(0.85, 22, 0.85);
    pillar.outerMat.color.setHex(color);
    pillar.innerMat.color.setHex(0xffffff);
    pillar.outerMat.opacity = 0.42;
    pillar.innerMat.opacity = 0.8;
    // Rising crystal dust inside the column.
    this.tmpColor.setHex(color);
    for (let k = 0; k < 16; k++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = Math.random() * 1.6;
      this.tmpA.set(dest.x + Math.cos(ang) * rad, dest.y - 1 + Math.random() * 3, dest.z + Math.sin(ang) * rad);
      this.tmpB.set((Math.random() - 0.5) * 1.2, 6 + Math.random() * 7, (Math.random() - 0.5) * 1.2);
      this.emitParticle(this.tmpA, this.tmpB, this.tmpColor, 0.5 + Math.random() * 0.4);
    }
  }

  public spawnScutumHit(point: THREE.Vector3, atrum: boolean): void {
    this.spawnRing(point, this.tmpA.copy(point).sub(this.scutumGroup.position), 4.4, 0.32, atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.scutumFill);
    this.spawnFlash(point, atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.azureGlow, 5, 0.22);
    this.spawnBurst(point, atrum, 0.5, 7);
  }

  public update(dt: number): void {
    this.scutumTime += dt;
    (this.scutumFillMat.uniforms.uTime.value as number) = this.scutumTime;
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
      const twinkle = 0.78 + 0.22 * Math.sin(this.scutumTime * 23 + i * 1.71);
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
      const t = ring.age / ring.life;
      if (t >= 1) {
        ring.active = false;
        ring.mesh.visible = false;
        continue;
      }
      ring.mesh.scale.setScalar(0.4 + (ring.maxRadius - 0.4) * (1 - (1 - t) * (1 - t)));
      ring.mat.opacity = 0.85 * (1 - t);
    }
    // Flashes.
    for (const flash of this.flashes) {
      if (!flash.active) continue;
      flash.age += dt;
      const t = flash.age / flash.life;
      if (t >= 1) {
        flash.active = false;
        flash.sprite.visible = false;
        continue;
      }
      flash.sprite.scale.setScalar(flash.maxScale * (0.35 + 0.65 * t));
      flash.mat.opacity = 0.95 * (1 - t);
    }
    // Pillars (twin columns).
    for (const pillar of this.pillars) {
      if (!pillar.active) continue;
      pillar.age += dt;
      const t = pillar.age / pillar.life;
      if (t >= 1) {
        pillar.active = false;
        pillar.outer.visible = false;
        pillar.inner.visible = false;
        continue;
      }
      pillar.outerMat.opacity = 0.42 * (1 - t);
      pillar.innerMat.opacity = 0.8 * (1 - t);
      const ro = 2.3 * (1 + t * 0.7);
      const ri = 0.85 * (1 + t * 0.35);
      pillar.outer.scale.set(ro, 19, ro);
      pillar.inner.scale.set(ri, 22, ri);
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
    for (const m of this.whipCore) m.visible = false;
    for (const m of this.whipGlow) m.visible = false;
    for (const m of this.previewSegs) m.visible = false;
    this.whipRootFlare.visible = false;
    this.whipTipFlare.visible = false;
    this.convergenceFlare.visible = false;
    this.scutumGroup.visible = false;
    this.scutumAtrum = null;
    (this.scutumFillMat.uniforms.uBroken.value as number) = 0;
  }

  public dispose(): void {
    this.reset();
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
  }
}

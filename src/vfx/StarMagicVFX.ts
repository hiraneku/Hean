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

const PARTICLE_COUNT = 720;
const UP = new THREE.Vector3(0, 1, 0);

function makeGlowTexture(): THREE.Texture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.25, 'rgba(255,255,255,0.55)');
  grad.addColorStop(0.6, 'rgba(255,255,255,0.16)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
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
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  age: number;
  life: number;
  active: boolean;
}

/**
 * Yuno Star Magic visuals: five spiky crystal-star anchors (four gold, one
 * black Anti-Magic), rectangular Scutum barrier, Flagellum whip tube, Hasta
 * convergence preview lines, teleport pillars and crystal burst particles.
 */
export class StarMagicVFX {
  private readonly scene: THREE.Scene;
  private readonly glowTex: THREE.Texture;
  private readonly starGroups: THREE.Group[] = [];
  private readonly starGlows: THREE.Sprite[] = [];
  private readonly starSpin: THREE.Group[] = [];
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
  private readonly goldCoreMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
  private readonly goldGlowMat = new THREE.MeshBasicMaterial({ color: STAR_COLORS.goldGlow, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
  private readonly atrumCoreMat = new THREE.MeshBasicMaterial({ color: 0xd9ccff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
  private readonly atrumGlowMat = new THREE.MeshBasicMaterial({ color: STAR_COLORS.atrumGlow, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });

  // Scutum barrier.
  private readonly scutumGroup = new THREE.Group();
  private readonly scutumFillMat: THREE.MeshBasicMaterial;
  private readonly scutumEdgeMat: THREE.MeshBasicMaterial;
  private scutumAtrum: boolean | null = null;
  private scutumTime = 0;

  private readonly tmpA = new THREE.Vector3();
  private readonly tmpDir = new THREE.Vector3();
  private readonly tmpMat = new THREE.Matrix4();

  constructor(scene: THREE.Scene, isMobile = false) {
    this.scene = scene;
    this.glowTex = makeGlowTexture();

    // ---- Star clusters ----
    const coreGeo = new THREE.OctahedronGeometry(0.62, 0);
    const spikeGeo = new THREE.ConeGeometry(0.17, 1.55, 4);
    const shardGeo = new THREE.TetrahedronGeometry(0.34, 0);
    const goldCore = new THREE.MeshBasicMaterial({ color: STAR_COLORS.goldCore });
    const goldSpike = new THREE.MeshBasicMaterial({ color: STAR_COLORS.goldGlow });
    const atrumCore = new THREE.MeshBasicMaterial({ color: STAR_COLORS.atrumCore });
    const atrumSpike = new THREE.MeshBasicMaterial({ color: STAR_COLORS.atrumGlow });

    for (let i = 0; i < 5; i++) {
      const atrum = i === 4;
      const group = new THREE.Group();
      const spin = new THREE.Group();
      group.add(spin);
      const core = new THREE.Mesh(coreGeo, atrum ? atrumCore : goldCore);
      core.scale.set(1, 1.5, 1);
      spin.add(core);
      SPIKE_DIRS.forEach((dir, idx) => {
        const spike = new THREE.Mesh(spikeGeo, atrum ? atrumSpike : goldSpike);
        const len = 0.85 + ((idx * 37 + i * 11) % 5) * 0.16;
        spike.position.copy(dir).multiplyScalar(0.72);
        spike.quaternion.setFromUnitVectors(UP, dir);
        spike.scale.set(1, len, 1);
        spin.add(spike);
      });
      // Orbiting crystal shards give the cluster its tumbling anime sparkle.
      for (let s = 0; s < 3; s++) {
        const shard = new THREE.Mesh(shardGeo, atrum ? atrumSpike : goldCore);
        const ang = (s / 3) * Math.PI * 2 + i;
        shard.position.set(Math.cos(ang) * 1.5, (s - 1) * 0.55, Math.sin(ang) * 1.5);
        shard.rotation.set(s * 1.3, i + s, s * 0.7);
        spin.add(shard);
      }
      const glowMat = new THREE.SpriteMaterial({
        map: this.glowTex,
        color: atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.goldGlow,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const glow = new THREE.Sprite(glowMat);
      glow.scale.setScalar(7);
      group.add(glow);
      group.visible = false;
      group.renderOrder = 18;
      scene.add(group);
      this.starGroups.push(group);
      this.starGlows.push(glow);
      this.starSpin.push(spin);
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
    const ringGeo = new THREE.RingGeometry(0.85, 1, 48);
    for (let i = 0; i < 12; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(ringGeo, mat);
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
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(pillarGeo, mat);
      mesh.visible = false;
      mesh.renderOrder = 22;
      scene.add(mesh);
      this.pillars.push({ mesh, mat, age: 0, life: 1, active: false });
    }

    // ---- Whip + preview segments ----
    const segGeo = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true);
    for (let i = 0; i < 30; i++) {
      const glow = new THREE.Mesh(segGeo, this.goldGlowMat);
      const core = new THREE.Mesh(segGeo, this.goldCoreMat);
      glow.visible = false;
      core.visible = false;
      glow.renderOrder = 21;
      core.renderOrder = 22;
      scene.add(glow, core);
      this.whipGlow.push(glow);
      this.whipCore.push(core);
    }
    for (let i = 0; i < 6; i++) {
      const seg = new THREE.Mesh(segGeo, this.goldGlowMat);
      seg.visible = false;
      seg.renderOrder = 20;
      scene.add(seg);
      this.previewSegs.push(seg);
    }

    // ---- Scutum barrier (unit box scaled by half extents) ----
    this.scutumFillMat = new THREE.MeshBasicMaterial({
      color: STAR_COLORS.scutumFill, transparent: true, opacity: 0.09,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    this.scutumEdgeMat = new THREE.MeshBasicMaterial({
      color: STAR_COLORS.goldGlow, transparent: true, opacity: 0.8,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const fill = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), this.scutumFillMat);
    fill.renderOrder = 19;
    this.scutumGroup.add(fill);
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(2.004, 2.004, 2.004)),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }),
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
      mesh.scale.set(0.02, len, 0.02);
      mesh.renderOrder = 20;
      this.scutumGroup.add(mesh);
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

  public setStars(views: readonly StarView[], dt: number): void {
    for (let i = 0; i < this.starGroups.length; i++) {
      const group = this.starGroups[i];
      const view = views[i];
      if (!view || !view.alive) {
        group.visible = false;
        continue;
      }
      group.visible = true;
      group.position.copy(view.pos);
      const pulse = 1 + Math.sin(this.scutumTime * 5 + i * 1.7) * 0.07;
      const s = Math.max(0.001, view.scale) * pulse * (1 + view.charge * 0.35);
      group.scale.setScalar(s);
      const spin = this.starSpin[i];
      spin.rotation.y += dt * (view.atrum ? -1.1 : 1.35) * (1 + view.charge * 1.6);
      spin.rotation.x += dt * 0.45;
      const glow = this.starGlows[i];
      glow.scale.setScalar(7 * (1 + view.charge * 0.8));
      (glow.material as THREE.SpriteMaterial).opacity = 0.65 + view.charge * 0.35;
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
      const edge = view.atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.goldGlow;
      this.scutumFillMat.color.setHex(fill);
      this.scutumEdgeMat.color.setHex(edge);
    }
    const flicker = view.broken ? 0.5 + Math.sin(this.scutumTime * 31) * 0.3 : 0;
    this.scutumFillMat.opacity = (0.055 + view.pulse * 0.13 + (1 - view.ratio) * 0.05) * (view.broken ? 0.4 : 1) * (1 - flicker * 0.5);
    this.scutumEdgeMat.opacity = (0.55 + view.pulse * 0.4) * (view.broken ? 0.45 : 1) * (1 - flicker * 0.45);
  }

  /** Draw the Flagellum whip polyline; `progress` reveals it from hand to tip. */
  public setWhip(points: readonly THREE.Vector3[] | null, atrum: boolean, progress: number): void {
    const glowMat = atrum ? this.atrumGlowMat : this.goldGlowMat;
    const coreMat = atrum ? this.atrumCoreMat : this.goldCoreMat;
    const segCount = points ? points.length - 1 : 0;
    const revealed = Math.floor(segCount * THREE.MathUtils.clamp(progress, 0, 1));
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
      const taper = 1 - (i / Math.max(1, segCount)) * 0.55;
      glow.material = glowMat;
      core.material = coreMat;
      glow.visible = true;
      core.visible = true;
      this.setSegment(glow, a, b, 0.34 * taper);
      this.setSegment(core, a, b, 0.15 * taper);
    }
  }

  public setHastaPreview(
    starPositions: readonly THREE.Vector3[],
    convergence: THREE.Vector3 | null,
    atrum: boolean,
    ratio: number,
  ): void {
    const mat = atrum ? this.atrumGlowMat : this.goldGlowMat;
    for (let i = 0; i < this.previewSegs.length; i++) {
      const seg = this.previewSegs[i];
      if (!convergence || i >= starPositions.length) {
        seg.visible = false;
        continue;
      }
      seg.material = mat;
      seg.visible = true;
      this.setSegment(seg, starPositions[i], convergence, 0.05 + ratio * 0.12);
    }
  }

  public spawnBurst(pos: THREE.Vector3, atrum: boolean, scale = 1, count = 26): void {
    const colA = new THREE.Color(atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.goldGlow);
    const colB = new THREE.Color(atrum ? 0xd9ccff : 0xffffff);
    const n = Math.max(4, Math.round(count * this.burstScale));
    for (let k = 0; k < n; k++) {
      const i = this.particleCursor;
      this.particleCursor = (this.particleCursor + 1) % PARTICLE_COUNT;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = (4 + Math.random() * 13) * scale;
      this.particlePos[i * 3] = pos.x;
      this.particlePos[i * 3 + 1] = pos.y;
      this.particlePos[i * 3 + 2] = pos.z;
      this.particleVel[i * 3] = Math.sin(phi) * Math.cos(theta) * speed;
      this.particleVel[i * 3 + 1] = Math.cos(phi) * speed + 2.5 * scale;
      this.particleVel[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * speed;
      const c = Math.random() < 0.55 ? colA : colB;
      this.particleBaseCol[i * 3] = c.r;
      this.particleBaseCol[i * 3 + 1] = c.g;
      this.particleBaseCol[i * 3 + 2] = c.b;
      this.particleLife[i] = 0;
      this.particleMaxLife[i] = (0.35 + Math.random() * 0.5) * (0.7 + scale * 0.3);
    }
    this.spawnFlash(pos, atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.goldGlow, 6.5 * scale, 0.28);
    this.spawnRing(pos, UP, 7.5 * scale, 0.42, atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.goldGlow);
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
    const color = atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.goldGlow;
    this.spawnBurst(origin, atrum, 0.9, 22);
    this.spawnBurst(dest, atrum, 1.15, 30);
    this.spawnFlash(starPos, color, 11, 0.4);
    this.spawnRing(dest, UP, 11, 0.55, color);
    const pillar = this.pillars.find(p => !p.active) ?? this.pillars[0];
    pillar.active = true;
    pillar.age = 0;
    pillar.life = 0.55;
    pillar.mesh.visible = true;
    pillar.mesh.position.copy(dest).add(new THREE.Vector3(0, -2, 0));
    pillar.mesh.scale.set(1.7, 20, 1.7);
    pillar.mat.color.setHex(color);
    pillar.mat.opacity = 0.5;
  }

  public spawnScutumHit(point: THREE.Vector3, atrum: boolean): void {
    this.spawnRing(point, this.tmpA.copy(point).sub(this.scutumGroup.position), 4.2, 0.3, atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.scutumFill);
    this.spawnFlash(point, atrum ? STAR_COLORS.atrumGlow : STAR_COLORS.goldGlow, 4.5, 0.2);
  }

  public update(dt: number): void {
    this.scutumTime += dt;
    // Particles.
    let any = false;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      if (this.particleLife[i] >= this.particleMaxLife[i]) continue;
      any = true;
      this.particleLife[i] += dt;
      const lifeRatio = Math.max(0, 1 - this.particleLife[i] / Math.max(0.01, this.particleMaxLife[i]));
      this.particleVel[i * 3 + 1] -= 7.5 * dt;
      this.particlePos[i * 3] += this.particleVel[i * 3] * dt;
      this.particlePos[i * 3 + 1] += this.particleVel[i * 3 + 1] * dt;
      this.particlePos[i * 3 + 2] += this.particleVel[i * 3 + 2] * dt;
      this.particleCol[i * 3] = this.particleBaseCol[i * 3] * lifeRatio;
      this.particleCol[i * 3 + 1] = this.particleBaseCol[i * 3 + 1] * lifeRatio;
      this.particleCol[i * 3 + 2] = this.particleBaseCol[i * 3 + 2] * lifeRatio;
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
    // Pillars.
    for (const pillar of this.pillars) {
      if (!pillar.active) continue;
      pillar.age += dt;
      const t = pillar.age / pillar.life;
      if (t >= 1) {
        pillar.active = false;
        pillar.mesh.visible = false;
        continue;
      }
      pillar.mat.opacity = 0.5 * (1 - t);
      const r = 1.7 * (1 + t * 0.5);
      pillar.mesh.scale.set(r, 20, r);
    }
  }

  public reset(): void {
    for (const group of this.starGroups) group.visible = false;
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
    for (const pillar of this.pillars) { pillar.active = false; pillar.mesh.visible = false; }
    for (const m of this.whipCore) m.visible = false;
    for (const m of this.whipGlow) m.visible = false;
    for (const m of this.previewSegs) m.visible = false;
    this.scutumGroup.visible = false;
    this.scutumAtrum = null;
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
  }
}

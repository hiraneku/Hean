import * as THREE from 'three';

/**
 * 「黄金の波紋」 GOLDEN RIPPLE FIELD — the mass of the King's armory.
 *
 * Hundreds of portals cannot be real meshes: one hero gate already costs nine
 * meshes and ten materials. This field renders the whole background armory as a
 * SINGLE instanced draw call of billboarded golden ripples, each with weapon
 * hilts poking through it — exactly how the treasury reads in the source
 * material while it is merely *ready*, not yet firing.
 *
 * Responsibilities are deliberately narrow: place, fade, sway. The field never
 * fires projectiles; real firing is done by a small number of hero gates.
 */

interface EchoSlot {
  /** Offset from the field origin, in the caster's frame. */
  position: THREE.Vector3;
  /** Billboard scale. */
  scale: number;
  /** Per-slot phase so the ripple field never pulses in lockstep. */
  seed: number;
  /** Hilt count peeking through this gate (0..3). */
  hilts: number;
  /** 0..1 opening animation progress. */
  open: number;
  /** Order in which this slot unfolds (0..1). */
  delay: number;
}

const MAX_ECHOES = 160;
const MAX_HILTS = 3;

/** Canvas is optional so the field degrades gracefully outside a browser. */
function makeCanvas(width: number, height: number): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

/** Soft radial glow used for the ripple disc; generated once, no image assets. */
function createRippleTexture(): THREE.Texture {
  const size = 128;
  const canvas = makeCanvas(size, size);
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) {
    return new THREE.Texture();
  }
  ctx.clearRect(0, 0, size, size);
  const cx = size / 2;
  const cy = size / 2;

  // Warm disc with a hard outer rim, mirroring the anime's "water standing up".
  const gradient = ctx.createRadialGradient(cx, cy, size * 0.06, cx, cy, size * 0.5);
  gradient.addColorStop(0, 'rgba(255, 240, 190, 0.28)');
  gradient.addColorStop(0.55, 'rgba(246, 196, 82, 0.42)');
  gradient.addColorStop(0.83, 'rgba(255, 226, 140, 0.95)');
  gradient.addColorStop(0.95, 'rgba(255, 236, 178, 0.30)');
  gradient.addColorStop(1, 'rgba(255, 236, 178, 0)');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.5, 0, Math.PI * 2);
  ctx.fill();

  // A couple of concentric rings for the layered-ripple read.
  ctx.strokeStyle = 'rgba(255, 238, 190, 0.55)';
  ctx.lineWidth = 2;
  for (const r of [0.3, 0.4]) {
    ctx.beginPath();
    ctx.arc(cx, cy, size * r, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Slim vertical blade-hilt used as the "ready weapon" inside an echo gate. */
function createHiltTexture(): THREE.Texture {
  const w = 16;
  const h = 64;
  const canvas = makeCanvas(w, h);
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) {
    return new THREE.Texture();
  }
  ctx.clearRect(0, 0, w, h);

  // Dark grip.
  ctx.fillStyle = 'rgba(38, 24, 8, 0.95)';
  ctx.fillRect(w * 0.38, h * 0.28, w * 0.24, h * 0.5);
  // Gold guard.
  ctx.fillStyle = 'rgba(255, 214, 120, 0.98)';
  ctx.fillRect(w * 0.18, h * 0.24, w * 0.64, h * 0.07);
  // Bright pommel.
  ctx.fillStyle = 'rgba(255, 246, 214, 1)';
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.2, w * 0.13, 0, Math.PI * 2);
  ctx.fill();
  // Faint blade hint fading upward so the hilt reads as a weapon, not a stick.
  const blade = ctx.createLinearGradient(0, h * 0.78, 0, h);
  blade.addColorStop(0, 'rgba(255, 232, 170, 0.5)');
  blade.addColorStop(1, 'rgba(255, 232, 170, 0)');
  ctx.fillStyle = blade;
  ctx.fillRect(w * 0.42, h * 0.78, w * 0.16, h * 0.22);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Instanced background armory.
 *
 * `place()` is called when the treasury unseals; `update()` drives the opening
 * reveal and fade-out. Everything is pooled: no allocation per frame.
 */
export class GoldenRippleField {
  private readonly scene: THREE.Scene;
  private readonly rippleMesh: THREE.InstancedMesh;
  private readonly hiltMesh: THREE.InstancedMesh;
  private readonly rippleMat: THREE.MeshBasicMaterial;
  private readonly hiltMat: THREE.MeshBasicMaterial;
  private readonly rippleTex: THREE.Texture;
  private readonly hiltTex: THREE.Texture;
  private readonly dummy = new THREE.Object3D();
  private readonly slots: EchoSlot[] = [];
  private active = false;
  private age = 0;
  private fade = 0;
  /** Caster frame, refreshed each frame so the armory travels with the king. */
  private readonly origin = new THREE.Vector3();
  private readonly right = new THREE.Vector3(1, 0, 0);
  private readonly forward = new THREE.Vector3(0, 0, 1);

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.rippleTex = createRippleTexture();
    this.hiltTex = createHiltTexture();

    this.rippleMat = new THREE.MeshBasicMaterial({
      map: this.rippleTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    this.hiltMat = new THREE.MeshBasicMaterial({
      map: this.hiltTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });

    const rippleGeo = new THREE.PlaneGeometry(1, 1);
    const hiltGeo = new THREE.PlaneGeometry(1, 1);
    this.rippleMesh = new THREE.InstancedMesh(rippleGeo, this.rippleMat, MAX_ECHOES);
    this.hiltMesh = new THREE.InstancedMesh(hiltGeo, this.hiltMat, MAX_ECHOES * MAX_HILTS);
    this.rippleMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.hiltMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.rippleMesh.frustumCulled = false;
    this.hiltMesh.frustumCulled = false;
    this.rippleMesh.renderOrder = 9;
    this.hiltMesh.renderOrder = 9;
    this.rippleMesh.visible = false;
    this.hiltMesh.visible = false;
    this.hiltMesh.count = 0;
    this.rippleMesh.count = 0;
    this.scene.add(this.rippleMesh, this.hiltMesh);
  }

  /** True while the field is contributing to the frame. */
  public get isActive(): boolean {
    return this.active;
  }

  /**
   * Unfurl `count` echoes around the caster.
   *
   * Positions are authored in the caster's frame once, then re-projected every
   * frame so the surrounding armory follows the player without re-randomising.
   */
  public place(
    count: number,
    origin: THREE.Vector3,
    right: THREE.Vector3,
    forward: THREE.Vector3,
    opts: {
      radiusMin: number;
      radiusVariance: number;
      heightMin: number;
      heightVariance: number;
      hilts: number;
      arcDeg: number;
      rng: () => number;
    }
  ): void {
    const n = Math.min(MAX_ECHOES, Math.max(0, Math.floor(count)));
    this.slots.length = 0;
    this.active = n > 0;
    this.age = 0;
    this.fade = 0;
    this.origin.copy(origin);
    this.right.copy(right).setY(0).normalize();
    this.forward.copy(forward).setY(0).normalize();

    const arc = (Math.min(340, Math.max(60, opts.arcDeg)) * Math.PI) / 180;
    const behind = Math.PI * 1.5;

    for (let i = 0; i < n; i++) {
      // Spread across the surrounding arc, with a little jitter so the wall of
      // gates never looks like a perfect machine layout.
      const t = n === 1 ? 0.5 : i / (n - 1);
      const angle = behind - arc * 0.5 + arc * t + (opts.rng() - 0.5) * 0.22;
      const radius = opts.radiusMin + opts.rng() * opts.radiusVariance;
      const height = opts.heightMin + opts.rng() * opts.heightVariance;
      this.slots.push({
        position: new THREE.Vector3(
          Math.cos(angle) * radius,
          height,
          Math.sin(angle) * radius
        ),
        scale: 0.62 + opts.rng() * 0.55,
        seed: opts.rng() * Math.PI * 2,
        hilts: Math.max(0, Math.min(MAX_HILTS, Math.round(opts.hilts * (0.5 + opts.rng())))),
        open: 0,
        delay: opts.rng(),
      });
    }

    this.rippleMesh.visible = true;
    this.hiltMesh.visible = true;
  }

  /** Fade the whole field out (called when the treasury closes). */
  public dismiss(): void {
    this.active = false;
  }

  /**
   * Advance the field. `dt` is real frame time; the field opens in a staggered
   * cascade (near gates first) and closes with a single inward sweep.
   */
  public update(
    dt: number,
    origin: THREE.Vector3,
    right: THREE.Vector3,
    forward: THREE.Vector3,
    closing: boolean
  ): void {
    if (!this.active && this.fade <= 0.001) {
      if (this.rippleMesh.visible) {
        this.rippleMesh.visible = false;
        this.hiltMesh.visible = false;
      }
      return;
    }

    this.origin.copy(origin);
    this.right.copy(right).setY(0).normalize();
    this.forward.copy(forward).setY(0).normalize();

    this.age += dt;
    const target = this.active ? 1 : 0;
    this.fade += (target - this.fade) * Math.min(1, dt * (this.active ? 7.5 : 3.2));

    if (!this.active && this.fade <= 0.004) {
      this.rippleMesh.visible = false;
      this.hiltMesh.visible = false;
      this.fade = 0;
      return;
    }

    const camera = this.cameraRef;
    let rippleCount = 0;
    let hiltCount = 0;
    const hiltDummy = this.dummy;

    for (const slot of this.slots) {
      // Staggered open: each gate unfolds on its own beat within the first 0.9 s.
      const openTarget = this.active ? 1 : 0;
      const rate = this.active ? 1 / (0.35 + slot.delay * 0.55) : 4;
      slot.open += (openTarget - slot.open) * Math.min(1, dt * rate);
      if (slot.open < 0.02) continue;

      const sway = Math.sin(this.age * 1.9 + slot.seed) * 0.16;
      const breathe = 1 + Math.sin(this.age * 2.4 + slot.seed * 1.7) * 0.05;
      const x = slot.position.x + this.right.x * sway;
      const z = slot.position.z + this.right.z * sway;
      const px = this.origin.x + this.right.x * x + this.forward.x * z;
      const pz = this.origin.z + this.right.z * x + this.forward.z * z;
      const py = this.origin.y + slot.position.y;

      if (camera) {
        this.dummy.quaternion.copy(camera.quaternion);
      } else {
        this.dummy.rotation.set(0, 0, 0);
      }
      this.dummy.position.set(px, py, pz);
      const s = slot.scale * slot.open * breathe * this.fade;
      this.dummy.scale.set(s, s, s);
      this.dummy.updateMatrix();
      this.rippleMesh.setMatrixAt(rippleCount++, this.dummy.matrix);

      // Hilts poke through the upper half of the gate, floating ready.
      for (let h = 0; h < slot.hilts; h++) {
        const offset = (h - (slot.hilts - 1) * 0.5) * 0.22 * slot.scale;
        const hx = px + this.right.x * offset;
        const hz = pz + this.right.z * offset;
        const bob = Math.sin(this.age * 2.6 + slot.seed + h * 1.4) * 0.06;
        hiltDummy.position.set(hx, py + 0.12 + bob, hz);
        if (camera) hiltDummy.quaternion.copy(camera.quaternion);
        else hiltDummy.rotation.set(0, 0, 0);
        const hs = slot.scale * slot.open * this.fade * 0.5;
        hiltDummy.scale.set(hs * 0.34, hs, hs);
        hiltDummy.updateMatrix();
        this.hiltMesh.setMatrixAt(hiltCount++, hiltDummy.matrix);
      }
    }

    this.rippleMesh.count = rippleCount;
    this.hiltMesh.count = hiltCount;
    this.rippleMesh.instanceMatrix.needsUpdate = true;
    this.hiltMesh.instanceMatrix.needsUpdate = true;

    // Global fade plus a gentle climax bloom as the treasury reaches full volume.
    const bloom = closing ? 1.25 : 1;
    this.rippleMat.opacity = 0.82 * this.fade * bloom;
    this.hiltMat.opacity = 0.9 * this.fade * bloom;
  }

  /** Camera used for billboarding; set by the owner each frame. */
  private cameraRef: THREE.Camera | null = null;

  public setCamera(camera: THREE.Camera): void {
    this.cameraRef = camera;
  }

  public dispose(): void {
    this.scene.remove(this.rippleMesh, this.hiltMesh);
    this.rippleMesh.geometry.dispose();
    this.hiltMesh.geometry.dispose();
    this.rippleMat.dispose();
    this.hiltMat.dispose();
    this.rippleTex.dispose();
    this.hiltTex.dispose();
    this.rippleMesh.dispose();
    this.hiltMesh.dispose();
  }
}

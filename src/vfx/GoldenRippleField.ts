import * as THREE from 'three';

/**
 * 「黄金の波紋」 GOLDEN RIPPLE WALL — the King's armory, as it reads on screen.
 *
 * The reference scenes never look like floating lights: they are a WALL of flat,
 * standing golden apertures, each one a disc of concentric water-like rings with
 * a bright rim and a dark throat, with weapon hilts poking through and waiting.
 *
 * Earlier this field drew soft additive blobs, which read as out-of-focus bokeh
 * and buried the screen in dots. This version draws each echo as a real portal
 * disc in one instanced draw call, arranged in three depth layers behind the
 * caster so it has the volume of a treasury instead of a particle haze.
 */

interface EchoSlot {
  /** Offset from the field origin, in the caster's frame. */
  position: THREE.Vector3;
  scale: number;
  seed: number;
  hilts: number;
  open: number;
  delay: number;
  /** Closer depth layers must paint over further ones. */
  renderOrder: number;
}

const MAX_ECHOES = 96;
const MAX_HILTS = 3;

function makeCanvas(width: number, height: number): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

/** Steel hilt poking out of an aperture: dark blade, gold guard, ready. */
function createHiltTexture(): THREE.Texture {
  const w = 64;
  const h = 256;
  const canvas = makeCanvas(w, h);
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return new THREE.Texture();

  ctx.clearRect(0, 0, w, h);

  // Blade: a tapered steel wedge, brightest along its centre edge.
  const bladeGrad = ctx.createLinearGradient(w * 0.38, 0, w * 0.62, 0);
  bladeGrad.addColorStop(0, 'rgba(96, 104, 118, 0.0)');
  bladeGrad.addColorStop(0.45, 'rgba(176, 188, 206, 0.95)');
  bladeGrad.addColorStop(0.55, 'rgba(232, 240, 255, 1.0)');
  bladeGrad.addColorStop(0.72, 'rgba(120, 130, 148, 0.9)');
  bladeGrad.addColorStop(1, 'rgba(70, 78, 92, 0.0)');
  ctx.fillStyle = bladeGrad;
  ctx.beginPath();
  ctx.moveTo(w * 0.5, 0);
  ctx.lineTo(w * 0.66, h * 0.16);
  ctx.lineTo(w * 0.6, h * 0.78);
  ctx.lineTo(w * 0.4, h * 0.78);
  ctx.lineTo(w * 0.34, h * 0.16);
  ctx.closePath();
  ctx.fill();

  // Gold guard.
  const guard = ctx.createLinearGradient(0, h * 0.78, 0, h * 0.86);
  guard.addColorStop(0, 'rgba(255, 236, 178, 1)');
  guard.addColorStop(1, 'rgba(186, 132, 30, 1)');
  ctx.fillStyle = guard;
  ctx.fillRect(w * 0.16, h * 0.76, w * 0.68, h * 0.10);

  // Grip + pommel.
  ctx.fillStyle = 'rgba(44, 28, 10, 1)';
  ctx.fillRect(w * 0.43, h * 0.86, w * 0.14, h * 0.11);
  ctx.fillStyle = 'rgba(255, 236, 178, 1)';
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.985, w * 0.11, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const PORTAL_VERT = /* glsl */ `
  uniform float uTime;
  attribute float aSeed;
  attribute float aOpen;
  varying vec2 vUv;
  varying float vSeed;
  varying float vOpen;

  void main() {
    vUv = uv;
    vSeed = aSeed;
    vOpen = aOpen;
    // A slow, individually-phased swell so the wall breathes.
    float swell = 1.0 + sin(uTime * 1.7 + aSeed * 6.2831) * 0.045;
    vec3 scaled = position * swell * aOpen;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(scaled, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`;

const PORTAL_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uGold;
  uniform vec3 uGoldLight;
  uniform vec3 uBright;
  uniform vec3 uThroat;
  uniform float uDetail;
  varying vec2 vUv;
  varying float vSeed;
  varying float vOpen;

  void main() {
    if (vOpen < 0.01) discard;

    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    // Deep throat: near-black amber in the middle, warming toward the rim.
    float body = smoothstep(1.0, 0.30, r);
    vec3 col = mix(uThroat, uGold * 0.30, 1.0 - body);

    // Travelling ripple bands, thin and bright, like water standing on end.
    float rip = 0.0;
    // Cheap path for mobile: fewer, wider bands instead of five thin ones.
    int bands = uDetail > 0.5 ? 5 : 3;
    for (int i = 0; i < 5; i++) {
      if (i >= bands) break;
      float t = fract(uTime * 0.30 + vSeed + float(i) * (uDetail > 0.5 ? 0.2 : 0.33));
      float rad = 0.18 + t * 0.72;
      float band = smoothstep(uDetail > 0.5 ? 0.028 : 0.045, 0.0, abs(r - rad));
      rip += band * (1.0 - t * 0.75);
    }
    col += uGoldLight * rip * 0.9;

    // Crisp rim: this is the single detail that makes it read as a gate.
    float rim = smoothstep(0.855, 0.945, r) * (1.0 - smoothstep(0.975, 1.0, r));
    float halo = smoothstep(0.70, 0.90, r) * (1.0 - smoothstep(0.975, 1.0, r)) * 0.35;
    col = mix(col, uBright, rim * 0.92);
    col += uGoldLight * halo;

    float alpha = (0.55 + rip * 0.35) * (1.0 - smoothstep(0.97, 1.0, r));
    alpha = clamp(alpha + rim * 0.95 + halo * 0.4, 0.0, 1.0) * uOpacity * vOpen;
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Instanced wall of golden apertures.
 *
 * Placement is deliberately structured: three depth layers behind the caster,
 * each a shallow arc, so the field reads as a treasury behind the king rather
 * than a sphere of particles around the camera.
 */
export class GoldenRippleField {
  private readonly scene: THREE.Scene;
  private readonly mesh: THREE.InstancedMesh;
  private readonly hiltMesh: THREE.InstancedMesh;
  private readonly material: THREE.ShaderMaterial;
  private readonly hiltMat: THREE.MeshBasicMaterial;
  private readonly hiltTex: THREE.Texture;
  private readonly dummy = new THREE.Object3D();
  private readonly slots: EchoSlot[] = [];
  private readonly seedAttr: THREE.InstancedBufferAttribute;
  private readonly openAttr: THREE.InstancedBufferAttribute;
  private active = false;
  private age = 0;
  private fade = 0;
  private readonly origin = new THREE.Vector3();
  private readonly right = new THREE.Vector3(1, 0, 0);
  private readonly forward = new THREE.Vector3(0, 0, 1);
  private cameraRef: THREE.Camera | null = null;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.hiltTex = createHiltTexture();

    const geo = new THREE.PlaneGeometry(1, 1);
    this.seedAttr = new THREE.InstancedBufferAttribute(new Float32Array(MAX_ECHOES), 1);
    this.openAttr = new THREE.InstancedBufferAttribute(new Float32Array(MAX_ECHOES), 1);
    this.seedAttr.setUsage(THREE.DynamicDrawUsage);
    this.openAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aSeed', this.seedAttr);
    geo.setAttribute('aOpen', this.openAttr);

    this.material = new THREE.ShaderMaterial({
      vertexShader: PORTAL_VERT,
      fragmentShader: PORTAL_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uGold: { value: new THREE.Color(1.0, 0.72, 0.22) },
        uGoldLight: { value: new THREE.Color(1.0, 0.86, 0.48) },
        uBright: { value: new THREE.Color(1.0, 0.96, 0.80) },
        uThroat: { value: new THREE.Color(0.06, 0.025, 0.004) },
        uDetail: { value: 1 },
      },
    });

    this.hiltMat = new THREE.MeshBasicMaterial({
      map: this.hiltTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    this.mesh = new THREE.InstancedMesh(geo, this.material, MAX_ECHOES);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 9;

    const hiltGeo = new THREE.PlaneGeometry(1, 1);
    this.hiltMesh = new THREE.InstancedMesh(hiltGeo, this.hiltMat, MAX_ECHOES * MAX_HILTS);
    this.hiltMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.hiltMesh.frustumCulled = false;
    this.hiltMesh.renderOrder = 10;

    this.mesh.visible = false;
    this.hiltMesh.visible = false;
    this.mesh.count = 0;
    this.hiltMesh.count = 0;
    this.scene.add(this.mesh, this.hiltMesh);
  }

  public get isActive(): boolean {
    return this.active;
  }

  /**
   * Unfurl `count` echoes in three depth layers behind the caster.
   *
   * Layer 0 is the tight, close wall (reads as the primary armory), layers 1–2
   * sit further back and higher for depth. Sizes shrink slightly with distance.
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

    if (n === 0) {
      this.mesh.count = 0;
      this.hiltMesh.count = 0;
      return;
    }

    const arc = (Math.min(300, Math.max(80, opts.arcDeg)) * Math.PI) / 180;
    const behind = Math.PI * 1.5;
    // Three depth layers, weighted so the front wall is the densest.
    // Emitted far-to-near so the nearest wall of gates occludes the rest.
    // Counts are chosen so adjacent apertures do NOT overlap: in the reference
    // scenes the armory is a row of distinct gates, not a blurred mass.
    const layerPlan = [
      { count: 0.26, radiusAdd: 0.95, scaleAdd: 0.0, heightAdd: 2.4 },
      { count: 0.36, radiusAdd: 0.45, scaleAdd: 0.34, heightAdd: 1.3 },
      { count: 0.38, radiusAdd: 0.0, scaleAdd: 0.70, heightAdd: 0.35 },
    ];
    const layerRenderOrder = 12;

    let placed = 0;
    for (let layer = 0; layer < layerPlan.length && placed < n; layer++) {
      const plan = layerPlan[layer];
      const layerCount = Math.min(n - placed, Math.round(n * plan.count));
      if (layerCount <= 0) continue;

      // Keep the angular step comfortably above the aperture's own angular size:
      // the reference wall reads as distinct gates with sky between them.
      const gapFactor = 1.9;
      const perLayerArc = Math.min(arc, Math.max(0.4, layerCount * 0.20 * gapFactor));

      for (let i = 0; i < layerCount; i++) {
        const t = layerCount === 1 ? 0.5 : i / (layerCount - 1);
        const angle = behind - perLayerArc * 0.5 + perLayerArc * t;
        const radius =
          opts.radiusMin + opts.radiusVariance * plan.radiusAdd + (opts.rng() - 0.5) * 1.2;
        const height =
          opts.heightMin +
          plan.heightAdd +
          (opts.rng() - 0.5) * 0.9;
        this.slots.push({
          position: new THREE.Vector3(Math.cos(angle) * radius, height, Math.sin(angle) * radius),
          // Front rank is meaningfully larger: depth must read at a glance.
          scale: 1.85 + plan.scaleAdd + opts.rng() * 0.5,
          seed: opts.rng(),
          hilts: Math.max(1, Math.round(opts.hilts * (0.5 + opts.rng() * 0.7))),
          open: 0,
          delay: (layer * 0.3 + t * 0.5 + opts.rng() * 0.2) / 1.6,
          renderOrder: layerRenderOrder - layer,
        });
        placed++;
      }
    }

    // Pad any shortfall by repeating the last layer rule so `count` is honoured.
    while (placed < n) {
      const base = this.slots[placed % Math.max(1, this.slots.length)];
      this.slots.push({
        position: base.position.clone().add(new THREE.Vector3((opts.rng() - 0.5) * 2.4, (opts.rng() - 0.5) * 1.6, (opts.rng() - 0.5) * 2.4)),
        scale: base.scale * (0.85 + opts.rng() * 0.3),
        seed: opts.rng(),
        hilts: Math.max(1, base.hilts - 1),
        open: 0,
        delay: 0.4 + opts.rng() * 0.5,
        renderOrder: base.renderOrder,
      });
      placed++;
    }

    const seeds = new Float32Array(MAX_ECHOES);
    for (let i = 0; i < this.slots.length; i++) seeds[i] = this.slots[i].seed;
    this.seedAttr.array.set(seeds);
    this.seedAttr.needsUpdate = true;

    this.mesh.visible = true;
    this.hiltMesh.visible = true;
    this.mesh.count = this.slots.length;
  }

  public dismiss(): void {
    this.active = false;
  }

  public setCamera(camera: THREE.Camera): void {
    this.cameraRef = camera;
  }

  /** Low detail keeps the silhouette and rim but halves the ripple work. */
  public setDetail(high: boolean): void {
    this.material.uniforms.uDetail.value = high ? 1 : 0;
  }

  public update(
    dt: number,
    origin: THREE.Vector3,
    right: THREE.Vector3,
    forward: THREE.Vector3,
    closing: boolean
  ): void {
    if (!this.active && this.fade <= 0.001) {
      if (this.mesh.visible) {
        this.mesh.visible = false;
        this.hiltMesh.visible = false;
      }
      return;
    }

    this.origin.copy(origin);
    this.right.copy(right).setY(0).normalize();
    this.forward.copy(forward).setY(0).normalize();

    this.age += dt;
    const target = this.active ? 1 : 0;
    this.fade += (target - this.fade) * Math.min(1, dt * (this.active ? 7.0 : 3.0));

    if (!this.active && this.fade <= 0.004) {
      this.mesh.visible = false;
      this.hiltMesh.visible = false;
      this.fade = 0;
      this.mesh.count = 0;
      this.hiltMesh.count = 0;
      return;
    }

    const camera = this.cameraRef;
    const openArr = this.openAttr.array as Float32Array;
    let hiltCount = 0;

    for (let i = 0; i < this.slots.length; i++) {
      const slot = this.slots[i];
      const openTarget = this.active ? 1 : 0;
      const rate = this.active ? 1 / (0.28 + slot.delay * 0.5) : 4.5;
      slot.open += (openTarget - slot.open) * Math.min(1, dt * rate);
      openArr[i] = slot.open;

      if (slot.open < 0.02) continue;

      // Positions are authored once in the caster's frame and re-projected, so the
      // armory travels with the king without ever being re-randomised.
      const sway = Math.sin(this.age * 1.5 + slot.seed * 6.28) * 0.10;
      const px =
        this.origin.x +
        this.right.x * (slot.position.x + sway) +
        this.forward.x * slot.position.z;
      const pz =
        this.origin.z +
        this.right.z * (slot.position.x + sway) +
        this.forward.z * slot.position.z;
      const py = this.origin.y + slot.position.y;

      // Standing discs: face the camera but keep a slight outward tilt so the
      // wall reads as depth instead of a flat billboard sheet.
      if (camera) this.dummy.quaternion.copy(camera.quaternion);
      else this.dummy.quaternion.identity();
      this.dummy.position.set(px, py, pz);
      const s = slot.scale * slot.open * this.fade;
      this.dummy.scale.set(s, s, s);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);

      // Hilts poke through the upper half, angled outward from the aperture.
      for (let h = 0; h < Math.min(MAX_HILTS, slot.hilts); h++) {
        const spread = (h - (slot.hilts - 1) * 0.5) * 0.26 * slot.scale;
        const bob = Math.sin(this.age * 2.3 + slot.seed * 6.28 + h) * 0.08;
        this.dummy.position.set(
          px + this.right.x * spread,
          py + slot.scale * 0.16 + bob,
          pz + this.right.z * spread
        );
        if (camera) this.dummy.quaternion.copy(camera.quaternion);
        else this.dummy.quaternion.identity();
        // Hilts must read at mobile resolution: wide enough to see the gold
        // guard and long enough to break the disc's silhouette.
        const hs = slot.scale * slot.open * this.fade;
        this.dummy.scale.set(hs * 0.30, hs * 1.05, hs);
        this.dummy.position.y += hs * 0.10;
        this.dummy.updateMatrix();
        this.hiltMesh.setMatrixAt(hiltCount++, this.dummy.matrix);
      }
    }

    // Per-instance open animation is baked into the shader attribute.
    this.openAttr.needsUpdate = true;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.hiltMesh.count = hiltCount;
    this.hiltMesh.instanceMatrix.needsUpdate = true;

    this.material.uniforms.uTime.value = this.age;
    this.material.uniforms.uOpacity.value = (closing ? 1.0 : 0.9) * this.fade;
    this.hiltMat.opacity = 1.0 * this.fade;
  }

  public dispose(): void {
    this.scene.remove(this.mesh, this.hiltMesh);
    this.mesh.geometry.dispose();
    this.hiltMesh.geometry.dispose();
    this.material.dispose();
    this.hiltMat.dispose();
    this.hiltTex.dispose();
    this.mesh.dispose();
    this.hiltMesh.dispose();
  }
}

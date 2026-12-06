import * as THREE from 'three';
import type { RoyalWeaponVariant } from '../spells/gateOfBabylon/GateOfBabylonConfig';
import type { GraphicsQuality } from '../types/game';

const CAPACITY = 52;
const PALETTE: Record<RoyalWeaponVariant, [r: number, g: number, b: number, weave: number]> = {
  sword: [2.62, 1.20, 0.22, 1.0],
  spear: [2.17, 1.58, 0.55, 1.25],
  axe: [2.85, 0.82, 0.12, 0.78],
  royal: [2.90, 1.59, 0.46, 0.88],
};

const DELUGE_PROFILE = { spear: 1, sword: 2, axe: 3, royal: 4 } as const;

const VERTEX = /* glsl */ `
  attribute float aTravel;
  varying vec2 vUv;
  varying float vTravel;
  void main() {
    vUv = uv;
    vTravel = aTravel;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// A hot spine, two braided rays and drifting, diamond-shaped gold foil.
// Everything is painted into one tapered strip; there are no per-mote meshes.
const FRAGMENT = /* glsl */ `
  uniform vec3 uGold;
  uniform float uTime;
  uniform float uFade;
  uniform float uDetail;
  uniform float uSeed;
  uniform float uWeave;
  uniform float uDelugeProfile;
  varying vec2 vUv;
  varying float vTravel;

  float stroke(float x, float width) {
    return 1.0 - smoothstep(width * 0.31, width, abs(x));
  }

  float hash(float x) {
    return fract(sin(x * 127.37 + 10.13) * 4227.19);
  }

  // Deluge puts shape into each release: needles, sheets, red-hot hammer
  // streaks and a split royal comet. All are painted on the swept path.
  vec4 delugeWake(float across, float left, float phase, float aa) {
    float kind = uDelugeProfile;
    float needle = 1.0 - step(1.5, kind);
    float axe = step(2.5, kind) * (1.0 - step(3.5, kind));
    float crown = step(3.5, kind);
    float tongue = sin(phase * .61) * (.16 + .14 * axe);
    float strand = across + tongue * (1.0 - smoothstep(.02, .91, left)) * (1.0 - needle);
    float keel = stroke(strand, .17 + .16 * axe + .18 * crown + aa * .79);
    float sheet = stroke(across - tongue * .48, .56 + axe * .20 + crown * .25);
    float edge = stroke(abs(across - tongue * .19) - (.52 + .12 * crown), .078 + aa * .22) * (1.0 - needle * .67);
    float fluting = sin(phase * (crown > .5 ? .66 : 1.12));
    float braid = stroke(across - fluting * .52, .077 + aa * .38) * (.67 + .33 * uDetail);
    braid += crown * stroke(across + fluting * .57, .093 + aa * .58);
    float slices = (1.0 - smoothstep(.10, .92, abs(across))) * smoothstep(.52, .94, sin(phase * .36 + across * 3.6)) * sheet;
    float near = exp(-vTravel * .037) * (1.0 - smoothstep(.035, .24, uTime));
    float flare = stroke(across, .66 + .32 * crown) * near * (.65 + .35 * cos(phase));
    float life = smoothstep(0.0, .19, left) * (.25 + .75 * left) * uFade;
    vec3 ember = mix(uGold * .79, vec3(2.92, .64, .064), axe * .78);
    vec3 white = mix(vec3(3.23, 2.34, .91), vec3(3.4, 3.12, 1.98), needle * .78 + crown * .78);
    float heat = min(1.0, keel * .99 + braid * .27 + flare * .65);
    vec3 color = mix(ember, white, heat);
    float alpha = (keel * (.76 + .30 * crown) + sheet * .26 + edge * .30 + braid * .34 + flare * .38 + slices * .12) * life;
    return vec4(color, min(.99, alpha));
  }

  void main() {
    float across = vUv.y * 2.0 - 1.0;
    float remaining = 1.0 - vUv.x;
    float phase = vTravel * 0.51 * uWeave - uTime * 8.4 + uSeed;
    float aa = min(0.14, fwidth(across) * 0.37);
    if (uDelugeProfile > 0.0) {
      vec4 wake = delugeWake(across, remaining, phase, aa);
      if (wake.a < .009) discard;
      gl_FragColor = wake;
      return;
    }
    float twist = sin(phase);
    float neck = 0.24 + 0.76 * smoothstep(0.0, 0.35, remaining);
    float spine = stroke(across, 0.114 + aa) * (0.80 + 0.20 * cos(phase * 1.56));
    float mantle = stroke(across, 0.48 + aa * 0.60);
    float halo = stroke(across, 0.98);
    float goldThread = stroke(across - 0.52 * twist, 0.064 + aa) * (0.47 + 0.53 * neck);
    float detail = 0.0;
    if (uDetail > 0.0) {
      float pairedThread = stroke(across + 0.55 * sin(phase + 0.47), 0.058 + aa * 0.73);
      goldThread += pairedThread * uDetail * 0.84;
      float segment = vTravel * 0.26 + uSeed;
      float seed = hash(floor(segment));
      float acrossMote = sign(seed - 0.5) * (0.48 + 0.35 * fract(seed * 7.1));
      acrossMote += 0.097 * sin(uTime * 7.0 + seed * 14.0);
      float diamond = abs(across - acrossMote) * 1.30 + abs(fract(segment) - seed * 0.49 - 0.25) * 1.75;
      detail = stroke(diamond, 0.124 + aa * 0.30) * seed * uDetail;
    }
    float life = smoothstep(0.0, 0.26, remaining) * (0.20 + 0.80 * remaining) * uFade;
    // The first metres light up as a broad muzzle streak before resolving into threads.
    float ignition = (1.0 - smoothstep(0.035, 0.20, uTime)) * (1.0 - smoothstep(0.0, 12.0, vTravel));
    float muzzle = mantle * ignition;
    float alpha = (halo * 0.12 + mantle * 0.24 + goldThread * 0.31 + spine * 0.70 + detail * 0.65 + muzzle * 0.56) * life;
    if (alpha < 0.009) discard;
    vec3 alloy = mix(uGold * 0.70, uGold, mantle + halo * 0.07);
    vec3 hot = mix(alloy, vec3(3.45, 2.92, 1.78), clamp(spine * 0.84 + detail * 0.68 + goldThread * 0.18 + muzzle * 0.48, 0.0, 1.0));
    gl_FragColor = vec4(hot, min(0.94, alpha));
  }
`;

export class RoyalArtifactTrail {
  private readonly positions = new Float32Array(CAPACITY * 2 * 3);
  private readonly uvs = new Float32Array(CAPACITY * 2 * 2);
  private readonly distances = new Float32Array(CAPACITY * 2);
  private readonly history = Array.from({ length: CAPACITY }, () => new THREE.Vector3());
  private readonly stamps = new Float32Array(CAPACITY);
  private readonly travels = new Float32Array(CAPACITY);
  private readonly geometry = new THREE.BufferGeometry();
  private readonly material: THREE.ShaderMaterial;
  private readonly tangent = new THREE.Vector3();
  private readonly toCamera = new THREE.Vector3();
  private readonly side = new THREE.Vector3();
  private readonly previousSide = new THREE.Vector3();
  private head = -1;
  private count = 0;
  private time = 0;
  private width = 0.6;
  private life = 0.5;
  private budget = CAPACITY;
  public readonly mesh: THREE.Mesh;

  constructor(scene: THREE.Scene) {
    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3).setUsage(THREE.DynamicDrawUsage));
    this.geometry.setAttribute('uv', new THREE.BufferAttribute(this.uvs, 2).setUsage(THREE.DynamicDrawUsage));
    this.geometry.setAttribute('aTravel', new THREE.BufferAttribute(this.distances, 1).setUsage(THREE.DynamicDrawUsage));
    const indices: number[] = [];
    for (let i = 0; i < CAPACITY - 1; i++) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    this.geometry.setIndex(indices);
    this.geometry.setDrawRange(0, 0);
    this.material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      forceSinglePass: true,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uGold: { value: new THREE.Color() }, uTime: { value: 0 }, uFade: { value: 1 },
        uDetail: { value: 1 }, uSeed: { value: 0 }, uWeave: { value: 1 }, uDelugeProfile: { value: 0 },
      },
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
    });
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.name = 'royal-artifact-wake';
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    this.mesh.renderOrder = 5;
    scene.add(this.mesh);
  }

  public reset(width: number, life: number, variant: RoyalWeaponVariant, seed: number, quality: GraphicsQuality, deluge = false): void {
    this.clear();
    this.width = width;
    this.life = life;
    const [r, g, b, weave] = PALETTE[variant];
    const u = this.material.uniforms;
    u.uGold.value.setRGB(r, g, b);
    u.uSeed.value = (seed % 191) * 0.512;
    u.uWeave.value = weave;
    u.uDelugeProfile.value = deluge ? DELUGE_PROFILE[variant] : 0;
    this.setFade(1);
    this.setQuality(quality);
  }

  public setQuality(quality: GraphicsQuality): void {
    this.budget = quality === 'high' ? CAPACITY : quality === 'balanced' ? 44 : 29;
    this.material.uniforms.uDetail.value = quality === 'high' ? 1.0 : quality === 'balanced' ? 0.63 : 0;
  }

  public addPoint(pos: THREE.Vector3): void {
    if (this.head < 0) {
      this.head = 0;
      this.count = 1;
      this.history[0].copy(pos);
      this.stamps[0] = this.time;
      this.travels[0] = 0;
      return;
    }
    const distance = this.history[this.head].distanceTo(pos);
    if (distance < 1e-5) return;
    const travel = this.travels[this.head] + distance;
    if (distance > 0.39) {
      this.head = (this.head + 1) % CAPACITY;
      this.count = Math.min(CAPACITY, this.count + 1);
    }
    this.history[this.head].copy(pos);
    this.stamps[this.head] = this.time;
    this.travels[this.head] = travel;
  }

  private index(stepsBack: number): number {
    return (this.head - stepsBack + CAPACITY) % CAPACITY;
  }

  public update(dt: number, cameraPos: THREE.Vector3): void {
    this.time += dt;
    const countMax = Math.min(this.budget, this.count);
    let count = 0;
    // Keep the first expired sample at alpha zero to feather the end of the ribbon.
    while (count < countMax) {
      const age = this.time - this.stamps[this.index(count++)];
      if (age >= this.life) break;
    }
    this.mesh.visible = count >= 2;
    if (count < 2) {
      this.geometry.setDrawRange(0, 0);
      return;
    }
    for (let i = 0; i < count; i++) {
      const k = this.index(i);
      const p = this.history[k];
      this.tangent.subVectors(this.history[this.index(Math.max(0, i - 1))], this.history[this.index(Math.min(count - 1, i + 1))]).normalize();
      this.toCamera.subVectors(cameraPos, p).normalize();
      this.side.crossVectors(this.tangent, this.toCamera);
      if (this.side.lengthSq() < 1e-6) {
        this.toCamera.set(0, 0, 0).setComponent(Math.abs(this.tangent.y) > 0.90 ? 0 : 1, 1);
        this.side.crossVectors(this.tangent, this.toCamera);
      }
      this.side.normalize();
      if (i > 0 && this.side.dot(this.previousSide) < 0) this.side.negate();
      this.previousSide.copy(this.side);
      const t = Math.max(i / (count - 1) * 0.98, Math.min(1, (this.time - this.stamps[k]) / this.life));
      // Use actual age for the newborn head; the envelope tapers both across and along.
      const halfWidth = this.width * (0.10 + 0.90 * Math.pow(1 - t, 0.62));
      const v = i * 2;
      for (let edge = 0; edge < 2; edge++) {
        const w = (edge === 0 ? 1 : -1) * halfWidth;
        const vi = v + edge;
        this.positions[vi * 3] = p.x + this.side.x * w;
        this.positions[vi * 3 + 1] = p.y + this.side.y * w;
        this.positions[vi * 3 + 2] = p.z + this.side.z * w;
        this.uvs[vi * 2] = t;
        this.uvs[vi * 2 + 1] = edge;
        this.distances[vi] = this.travels[k];
      }
    }
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.uv.needsUpdate = true;
    this.geometry.attributes.aTravel.needsUpdate = true;
    this.geometry.setDrawRange(0, (count - 1) * 6);
    this.material.uniforms.uTime.value = this.time;
  }

  public get isDrawn(): boolean {
    return this.mesh.visible;
  }

  public get emissionWidth(): number {
    return this.width;
  }

  public setFade(amount: number): void {
    this.material.uniforms.uFade.value = THREE.MathUtils.clamp(amount, 0, 1);
  }

  public clear(): void {
    this.count = 0;
    this.head = -1;
    this.time = 0;
    this.mesh.visible = false;
    this.geometry.setDrawRange(0, 0);
  }

  public dispose(scene: THREE.Scene): void {
    scene.remove(this.mesh);
    this.geometry.dispose();
    this.material.dispose();
  }
}

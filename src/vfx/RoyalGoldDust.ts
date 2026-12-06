import * as THREE from 'three';
import type { GraphicsQuality } from '../types/game';

const DUST_BUDGET = {
  high: { capacity: 640, burst: 19, spacing: 2.15 },
  balanced: { capacity: 400, burst: 13, spacing: 3.2 },
  lite: { capacity: 208, burst: 8, spacing: 5.1 },
} as const;
const CAPACITY = DUST_BUDGET.high.capacity;

const VERTEX = /* glsl */ `
  attribute vec4 aDust;
  uniform float uViewportHeight;
  varying vec3 vDust;
  void main() {
    vec4 eye = modelViewMatrix * vec4(position, 1.0);
    float pixels = aDust.x * (uViewportHeight * 0.5) * projectionMatrix[1][1] / max(0.1, -eye.z);
    gl_PointSize = clamp(pixels, 3.4, 22.0);
    gl_Position = projectionMatrix * eye;
    vDust = vec3(aDust.y * smoothstep(0.16, 2.2, pixels), aDust.zw);
  }
`;

const FRAGMENT = /* glsl */ `
  varying vec3 vDust;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float s = sin(vDust.y);
    float c = cos(vDust.y);
    p = abs(mat2(c, -s, s, c) * p);
    float core = 1.0 - smoothstep(0.06, 0.42, p.x + p.y);
    float glow = pow(max(0.0, 1.0 - length(p)), 2.8);
    float horizontal = (1.0 - smoothstep(0.026, 0.14, p.y)) * (1.0 - smoothstep(0.10, 0.91, p.x));
    float vertical = (1.0 - smoothstep(0.021, 0.11, p.x)) * (1.0 - smoothstep(0.10, 0.83, p.y));
    float rays = (horizontal * 0.86 + vertical) * vDust.z;
    float alpha = (0.22 * glow + 0.77 * core + 0.49 * rays) * vDust.x;
    if (alpha < 0.008) discard;
    vec3 gold = mix(vec3(2.46, 1.15, 0.21), vec3(3.55, 2.95, 1.91), clamp(core * 1.2 + 0.27 * rays, 0.0, 1.0));
    gl_FragColor = vec4(gold, min(alpha, 0.87));
  }
`;

/** World-space foil and star glints. All royal wakes share one pooled draw call. */
export class RoyalGoldDust {
  private readonly motes = Array.from({ length: CAPACITY }, () => ({
    pos: new THREE.Vector3(), vel: new THREE.Vector3(), age: 0, life: 0, size: 0, turn: 0, flare: 0,
  }));
  private readonly centers = new THREE.BufferAttribute(new Float32Array(CAPACITY * 3), 3).setUsage(THREE.DynamicDrawUsage);
  private readonly looks = new THREE.BufferAttribute(new Float32Array(CAPACITY * 4), 4).setUsage(THREE.DynamicDrawUsage);
  private readonly axis = new THREE.Vector3();
  private readonly across = new THREE.Vector3();
  private readonly up = new THREE.Vector3();
  private readonly radial = new THREE.Vector3();
  private readonly pathPoint = new THREE.Vector3();
  private readonly viewport = new THREE.Vector4();
  private budget: (typeof DUST_BUDGET)[GraphicsQuality] = DUST_BUDGET.balanced;
  private next = 0;
  private seed = 0x9c947f61;
  public readonly points: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;

  constructor(scene: THREE.Scene) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', this.centers);
    geometry.setAttribute('aDust', this.looks);
    geometry.setDrawRange(0, 0);
    const material = new THREE.ShaderMaterial({
      uniforms: { uViewportHeight: { value: 1 } },
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.points = new THREE.Points(geometry, material);
    this.points.name = 'royal-celestial-gold';
    this.points.frustumCulled = false;
    this.points.visible = false;
    this.points.renderOrder = 6;
    this.points.onBeforeRender = (renderer) => {
      material.uniforms.uViewportHeight.value = renderer.getCurrentViewport(this.viewport).w;
    };
    scene.add(this.points);
  }

  public setQuality(quality: GraphicsQuality): void {
    const budget = DUST_BUDGET[quality];
    for (let i = budget.capacity; i < this.budget.capacity; i++) this.motes[i].life = 0;
    this.budget = budget;
    this.next %= budget.capacity;
  }

  public burst(origin: THREE.Vector3, direction: THREE.Vector3, width: number): void {
    this.axis.copy(direction).normalize();
    this.makeBasis();
    for (let i = 0; i < this.budget.burst; i++) this.emit(origin, width, true);
  }

  /** Emit along the actual trace so 25 Hz and 60 Hz leave the same density. */
  public emitAlong(from: THREE.Vector3, to: THREE.Vector3, width: number, nextDistance: number): number {
    this.axis.subVectors(to, from);
    const length = this.axis.length();
    let distance = THREE.MathUtils.clamp(nextDistance, 0, this.budget.spacing);
    if (length < 1e-6) return distance;
    if (distance > length) return distance - length;
    this.axis.divideScalar(length);
    this.makeBasis();
    for (; distance <= length; distance += this.budget.spacing) {
      this.pathPoint.copy(from).addScaledVector(this.axis, distance);
      this.emit(this.pathPoint, width, false);
    }
    return distance - length;
  }

  private makeBasis(): void {
    this.up.set(0, 1, 0);
    if (Math.abs(this.axis.y) > 0.94) this.up.set(1, 0, 0);
    this.across.crossVectors(this.axis, this.up).normalize();
    this.up.crossVectors(this.across, this.axis);
  }

  private random(): number {
    this.seed = (Math.imul(1664525, this.seed) + 1013904223) >>> 0;
    return this.seed / 0x100000000;
  }

  private emit(origin: THREE.Vector3, width: number, burst: boolean): void {
    const mote = this.motes[this.next];
    this.next = (this.next + 1) % this.budget.capacity;
    const angle = this.random() * Math.PI * 2;
    this.radial.copy(this.across).multiplyScalar(Math.cos(angle)).addScaledVector(this.up, Math.sin(angle));
    const spread = width * (0.32 + this.random() * (burst ? 2.0 : 1.44));
    mote.pos.copy(origin).addScaledVector(this.radial, spread);
    if (burst) mote.pos.addScaledVector(this.axis, this.random() * width * 1.05);
    mote.vel.copy(this.radial).multiplyScalar(width * (burst ? 2.4 + this.random() * 5.2 : 0.75 + this.random() * 2.9));
    mote.vel.addScaledVector(this.axis, burst ? -3.7 + this.random() * 5.4 : this.random() * 3.8);
    mote.vel.y += 0.45 + this.random() * 1.5;
    mote.age = 0;
    mote.life = 0.29 + this.random() * 0.36;
    mote.flare = this.random() < (burst ? 0.40 : 0.26) ? 1 : 0;
    mote.size = Math.sqrt(width) * (mote.flare ? 0.54 + this.random() * 0.34 : 0.20 + this.random() * 0.27);
    mote.turn = this.random() * Math.PI * 2;
  }

  public update(dt: number): void {
    let count = 0;
    const drag = Math.exp(-2.8 * dt);
    for (let i = 0; i < this.budget.capacity; i++) {
      const mote = this.motes[i];
      if (mote.age >= mote.life) continue;
      mote.age += dt;
      if (mote.age >= mote.life) continue;
      mote.vel.multiplyScalar(drag);
      mote.pos.addScaledVector(mote.vel, dt);
      const t = mote.age / mote.life;
      const fade = (1 - t) * (0.62 + 0.38 * (1 - t));
      const twinkle = 0.75 + 0.25 * Math.cos(mote.age * 18 + mote.turn * 2);
      this.centers.setXYZ(count, mote.pos.x, mote.pos.y, mote.pos.z);
      this.looks.setXYZW(count, mote.size * (1 - 0.36 * t), fade * twinkle, mote.turn + t * 0.9, mote.flare);
      count++;
    }
    this.points.visible = count > 0;
    this.points.geometry.setDrawRange(0, count);
    if (count > 0) {
      this.centers.needsUpdate = true;
      this.looks.needsUpdate = true;
    }
  }

  public clear(): void {
    for (const mote of this.motes) mote.life = 0;
    this.next = 0;
    this.points.visible = false;
    this.points.geometry.setDrawRange(0, 0);
  }
}

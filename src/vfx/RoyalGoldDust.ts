import * as THREE from 'three';
import type { GraphicsQuality } from '../types/game';
import type { DelugeRelic } from '../spells/gateOfBabylon/RoyalDelugePlan';

type GoldDustBank = 'armory' | 'deluge';
interface DustBudget { capacity: number; burst: number; spacing: number }

// Independent rings of slots: a long Deluge must never evict the gold from a
// concurrent Primary shot. Each bank still renders all of its motes in one draw.
const DUST_BUDGETS: Record<GoldDustBank, Record<GraphicsQuality, DustBudget>> = {
  armory: {
    high: { capacity: 640, burst: 19, spacing: 2.15 },
    balanced: { capacity: 400, burst: 13, spacing: 3.2 },
    lite: { capacity: 208, burst: 8, spacing: 5.1 },
  },
  deluge: {
    high: { capacity: 1120, burst: 22, spacing: 1.9 },
    balanced: { capacity: 704, burst: 15, spacing: 2.85 },
    lite: { capacity: 352, burst: 9, spacing: 4.4 },
  },
};

type ContactKind = DelugeRelic | 'break';
const CONTACT_DUST = {
  sword: { count: .46, thrust: 6.5, fan: 17, size: .65, life: .32, gravity: 9 },
  spear: { count: .40, thrust: 18, fan: 4.3, size: .51, life: .28, gravity: 4 },
  axe: { count: .66, thrust: 10, fan: 22, size: .87, life: .41, gravity: 23 },
  break: { count: 1.18, thrust: 15, fan: 30, size: 1.2, life: .47, gravity: 26 },
} as const;

type GoldMote = { pos: THREE.Vector3; vel: THREE.Vector3; age: number; life: number; size: number; turn: number; flare: number; gravity: number };

const VERTEX = /* glsl */ `
  attribute vec4 aDust;
  uniform float uViewportHeight;
  uniform float uLift;
  varying vec3 vDust;
  void main() {
    vec4 eye = modelViewMatrix * vec4(position, 1.0);
    float pixels = aDust.x * (uViewportHeight * 0.5) * projectionMatrix[1][1] / max(0.1, -eye.z);
    gl_PointSize = clamp(pixels, 3.4, 22.0);
    gl_Position = projectionMatrix * eye;
    vDust = vec3(aDust.y * smoothstep(0.16, 2.2 - uLift, pixels), aDust.zw);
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

/** World-space foil and star glints, with fixed visual budgets for both spells. */
export class RoyalGoldDust {
  private readonly motes: GoldMote[];
  private readonly centers: THREE.BufferAttribute;
  private readonly looks: THREE.BufferAttribute;
  private readonly budgets: Record<GraphicsQuality, DustBudget>;
  private readonly deluge: boolean;
  private readonly axis = new THREE.Vector3();
  private readonly across = new THREE.Vector3();
  private readonly up = new THREE.Vector3();
  private readonly radial = new THREE.Vector3();
  private readonly pathPoint = new THREE.Vector3();
  private readonly viewport = new THREE.Vector4();
  private budget: DustBudget;
  private next = 0;
  private hasMotes = false;
  private seed = 0x9c947f61;
  public readonly points: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;

  constructor(scene: THREE.Scene, bank: GoldDustBank = 'armory') {
    this.budgets = DUST_BUDGETS[bank];
    this.budget = this.budgets.balanced;
    this.deluge = bank === 'deluge';
    if (this.deluge) this.seed = 0x6d352afd;
    const capacity = this.budgets.high.capacity;
    this.motes = Array.from({ length: capacity }, () => ({
      pos: new THREE.Vector3(), vel: new THREE.Vector3(), age: 0, life: 0, size: 0, turn: 0, flare: 0, gravity: 0,
    }));
    this.centers = new THREE.BufferAttribute(new Float32Array(capacity * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.looks = new THREE.BufferAttribute(new Float32Array(capacity * 4), 4).setUsage(THREE.DynamicDrawUsage);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', this.centers);
    geometry.setAttribute('aDust', this.looks);
    geometry.setDrawRange(0, 0);
    const material = new THREE.ShaderMaterial({
      uniforms: { uViewportHeight: { value: 1 }, uLift: { value: this.deluge ? 0.64 : 0 } },
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.points = new THREE.Points(geometry, material);
    this.points.name = this.deluge ? 'royal-deluge-gold' : 'royal-celestial-gold';
    this.points.frustumCulled = false;
    this.points.visible = false;
    this.points.renderOrder = 6;
    this.points.onBeforeRender = (renderer) => {
      material.uniforms.uViewportHeight.value = renderer.getCurrentViewport(this.viewport).w;
    };
    scene.add(this.points);
  }

  public setQuality(quality: GraphicsQuality): void {
    const budget = this.budgets[quality];
    for (let i = budget.capacity; i < this.budget.capacity; i++) this.motes[i].life = 0;
    this.budget = budget;
    this.next %= budget.capacity;
  }

  public burst(origin: THREE.Vector3, direction: THREE.Vector3, width: number, amount = 1): void {
    this.axis.copy(direction).normalize();
    this.makeBasis();
    for (let i = 0; i < Math.round(this.budget.burst * amount); i++) this.emit(origin, width, true);
  }

  /** Contact flecks all start at the sweep. Spear spray hugs the reversed
   * shaft; heavier chips travel wider and fall instead of floating like wake. */
  public impact(origin: THREE.Vector3, normal: THREE.Vector3, incoming: THREE.Vector3, kind: ContactKind): void {
    const dust = CONTACT_DUST[kind];
    this.axis.copy(kind === 'spear' ? incoming : normal);
    if (kind === 'spear') this.axis.negate();
    this.makeBasis();
    const count = Math.max(1, Math.round(this.budget.burst * dust.count));
    for (let i = 0; i < count; i++) {
      const mote = this.takeMote();
      const a = this.random() * Math.PI * 2;
      mote.pos.copy(origin).addScaledVector(normal, .04);
      mote.vel.copy(this.axis).multiplyScalar(dust.thrust * (.54 + this.random() * .87));
      const spread = dust.fan * (.32 + this.random() * .65);
      mote.vel.addScaledVector(this.across, Math.cos(a) * spread).addScaledVector(this.up, Math.sin(a) * spread);
      // Glancing hits can be almost tangent. Never eject flecks into a wall.
      const inward = mote.vel.dot(normal);
      if (inward < 0) mote.vel.addScaledVector(normal, -2 * inward);
      mote.size = dust.size * (.43 + this.random() * .67);
      mote.age = 0;
      mote.life = dust.life * (.65 + this.random() * .61);
      mote.gravity = dust.gravity;
      mote.turn = a;
      mote.flare = kind === 'spear' || this.random() < .39 ? 1 : 0;
    }
  }

  /** Kick a few flecks off the actual rim as liquid gold turns over in the mouth. */
  public shedRim(origin: THREE.Vector3, normal: THREE.Vector3, radius: number, amount: number): void {
    this.axis.copy(normal).normalize();
    this.makeBasis();
    const width = THREE.MathUtils.clamp(radius * .36, .13, 1.6);
    const count = Math.round(this.budget.burst * amount);
    for (let i = 0; i < count; i++) this.emit(origin, width, true, radius);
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

  private takeMote(): GoldMote {
    this.hasMotes = true;
    const mote = this.motes[this.next];
    this.next = (this.next + 1) % this.budget.capacity;
    return mote;
  }

  private emit(origin: THREE.Vector3, width: number, burst: boolean, rim = 0): void {
    const mote = this.takeMote();
    const angle = this.random() * Math.PI * 2;
    this.radial.copy(this.across).multiplyScalar(Math.cos(angle)).addScaledVector(this.up, Math.sin(angle));
    const spread = rim > 0 ? rim * (.68 + this.random() * .25) : width * (0.32 + this.random() * (burst ? 2.0 : 1.44));
    mote.pos.copy(origin).addScaledVector(this.radial, spread);
    if (burst) mote.pos.addScaledVector(this.axis, this.random() * width * 1.05);
    mote.vel.copy(this.radial).multiplyScalar(width * (burst ? 2.4 + this.random() * 5.2 : 0.75 + this.random() * 2.9));
    mote.vel.addScaledVector(this.axis, burst ? -3.7 + this.random() * 5.4 : this.random() * 3.8);
    mote.vel.y += 0.45 + this.random() * 1.5;
    mote.age = 0;
    mote.gravity = 0;
    mote.life = 0.29 + this.random() * 0.36 + (this.deluge ? (burst ? .12 : .16) : 0);
    mote.flare = this.random() < (burst ? 0.40 : 0.26) + (this.deluge ? .10 : 0) ? 1 : 0;
    mote.size = Math.sqrt(width) * (mote.flare ? 0.54 + this.random() * 0.34 : 0.20 + this.random() * 0.27);
    if (this.deluge) mote.size *= 1.37;
    mote.turn = this.random() * Math.PI * 2;
  }

  public update(dt: number): void {
    if (!this.hasMotes) return;
    let count = 0;
    const drag = Math.exp(-2.8 * dt);
    for (let i = 0; i < this.budget.capacity; i++) {
      const mote = this.motes[i];
      if (mote.age >= mote.life) continue;
      mote.age += dt;
      if (mote.age >= mote.life) continue;
      mote.vel.multiplyScalar(drag);
      mote.vel.y -= mote.gravity * dt;
      mote.pos.addScaledVector(mote.vel, dt);
      const t = mote.age / mote.life;
      const fade = (1 - t) * (0.62 + 0.38 * (1 - t));
      const twinkle = 0.75 + 0.25 * Math.cos(mote.age * 18 + mote.turn * 2);
      this.centers.setXYZ(count, mote.pos.x, mote.pos.y, mote.pos.z);
      this.looks.setXYZW(count, mote.size * (1 - 0.36 * t), fade * twinkle, mote.turn + t * 0.9, mote.flare);
      count++;
    }
    this.hasMotes = this.points.visible = count > 0;
    this.points.geometry.setDrawRange(0, count);
    if (count > 0) {
      this.centers.needsUpdate = true;
      this.looks.needsUpdate = true;
    }
  }

  public clear(): void {
    for (const mote of this.motes) mote.life = 0;
    this.next = 0;
    this.hasMotes = this.points.visible = false;
    this.points.geometry.setDrawRange(0, 0);
  }

  public dispose(): void {
    this.points.removeFromParent();
    this.points.geometry.dispose();
    this.points.material.dispose();
  }
}

import * as THREE from 'three';
import type { DelugeRelic } from '../spells/gateOfBabylon/RoyalDelugePlan';
type Pose = 'rest' | 'tap' | 'break';
const TAP = {
  spear: { step: .13, turn: .072 },
  sword: { step: .17, turn: .094 },
  axe: { step: .27, turn: .146 },
} as const;
const FACE_COUNT = 6;
const VERTICES_PER_FACE = 3 * (4 + 2) * 6;

const VEIN_VERT = /* glsl */ `
  attribute vec2 aVein;
  varying vec2 vVein;
  void main() {
    vVein = aVein;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const VEIN_FRAG = /* glsl */ `
  uniform float uPressure;
  uniform float uBreak;
  varying vec2 vVein;
  void main() {
    float growth = min(1.13, 1.11 * uPressure + 1.13 * uBreak);
    float inked = 1.0 - smoothstep(growth - .12, growth + .03, vVein.y);
    float x = abs(vVein.x);
    float cut = 1.0 - smoothstep(.53, 1.0, x);
    float core = 1.0 - smoothstep(.13, .49, x);
    float heat = clamp(.06 + uPressure * .88 + uBreak * 1.17, 0.0, 1.3);
    vec3 ember = mix(vec3(.37, .044, .014), vec3(2.61, 1.12, .27), min(heat, 1.0));
    ember = mix(ember, vec3(3.20, 2.38, 1.31), uBreak * .7);
    vec3 color = mix(vec3(.043, .011, .007), ember, core);
    float alpha = cut * inked * min(1.0, .26 + heat * 1.4) * smoothstep(.007, .075, uPressure + uBreak);
    if (alpha < .016) discard;
    gl_FragColor = vec4(color, alpha);
  }
`;

/** Presentation only: a pivot under BossAI's movement/orientation and one
 * surface mesh under the spinning body. The collision sphere never deforms. */
export class DelugeBossReaction {
  public readonly pivot = new THREE.Group();
  private readonly position = new THREE.BufferAttribute(new Float32Array(FACE_COUNT * VERTICES_PER_FACE * 3), 3).setUsage(THREE.DynamicDrawUsage);
  private readonly vein = new THREE.BufferAttribute(new Float32Array(FACE_COUNT * VERTICES_PER_FACE * 2), 2).setUsage(THREE.DynamicDrawUsage);
  public readonly cracks: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly axis = new THREE.Vector3();
  private readonly lean = new THREE.Vector3();
  private readonly inverse = new THREE.Quaternion();
  private readonly root = new THREE.Vector3();
  private readonly faceVertex = new THREE.Vector3();
  private pose: Pose = 'rest';
  private age = 0;
  private tap: (typeof TAP)[DelugeRelic] = TAP.sword;
  private breakAge = Infinity;
  private sightAge = Infinity;
  private pressure = 0;
  private vertex = 0;

  constructor(private readonly body: THREE.Mesh, private readonly half: number) {
    this.pivot.name = 'royal-deluge-body-recoil';
    this.pivot.add(body);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', this.position);
    geo.setAttribute('aVein', this.vein);
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), (half + .024) * Math.sqrt(3));
    this.cracks = new THREE.Mesh(geo, new THREE.ShaderMaterial({
      vertexShader: VEIN_VERT, fragmentShader: VEIN_FRAG,
      uniforms: { uPressure: { value: 0 }, uBreak: { value: 0 } },
      side: THREE.DoubleSide, forceSinglePass: true, transparent: true, depthWrite: false,
    }));
    this.cracks.name = 'royal-deluge-pressure-cracks';
    this.cracks.visible = false;
    body.add(this.cracks);
  }

  public hit(kind: DelugeRelic, skinPoint: THREE.Vector3, incoming: THREE.Vector3, pressure: number, broken: boolean): void {
    this.sightAge = 0;
    if (this.pressure <= 0 && (pressure > 0 || broken)) this.etchAt(skinPoint);
    this.pressure = pressure;
    if (broken) {
      this.breakAge = 0;
      this.begin('break', incoming);
    } else if (this.pose === 'rest' || (this.pose === 'tap' && this.age >= (kind === 'axe' && this.tap !== TAP.axe ? .058 : .112))) {
      this.tap = TAP[kind];
      this.begin('tap', incoming);
    }
    this.sampleCracks();
  }

  public get coreVisibility(): number {
    return Math.max(THREE.MathUtils.smoothstep(this.pressure, 0, .065), 1 - THREE.MathUtils.smoothstep(this.sightAge, .095, .36));
  }

  public update(dt: number, pressure: number): void {
    this.age += dt;
    this.breakAge += dt;
    this.sightAge += dt;
    this.pressure = pressure;
    this.sampleCracks();
    if (this.pose === 'rest') return;
    this.samplePose();
  }

  private begin(pose: Pose, incoming: THREE.Vector3): void {
    this.axis.copy(incoming);
    if (this.pivot.parent) this.axis.applyQuaternion(this.pivot.parent.getWorldQuaternion(this.inverse).invert());
    this.lean.set(0, 1, 0).cross(this.axis);
    if (this.lean.lengthSq() < .01) this.lean.set(1, 0, 0);
    this.lean.normalize();
    this.pose = pose;
    this.age = 0;
    this.samplePose();
  }

  private samplePose(): void {
    const tap = this.pose === 'tap';
    const broken = this.pose === 'break';
    const t = THREE.MathUtils.clamp(this.age / (tap ? .122 : .46), 0, 1);
    const f = tap ? (1 - t) ** 2 * Math.cos(t * 4.4) : 1 - THREE.MathUtils.smoothstep(t, .035, 1);
    this.pivot.position.copy(this.axis).multiplyScalar(f * (broken ? .82 : this.tap.step));
    this.pivot.quaternion.setFromAxisAngle(this.lean, f * (broken ? .36 : this.tap.turn));
    if (t >= 1) this.pose = 'rest';
  }

  private sampleCracks(): void {
    const glow = 1 - THREE.MathUtils.smoothstep(this.breakAge, .08, .43);
    this.cracks.visible = this.pressure + glow > .008;
    this.cracks.material.uniforms.uPressure.value = this.pressure;
    this.cracks.material.uniforms.uBreak.value = glow;
  }

  /** Project the initial strike to the box skin, not the inflated game sweep.
   * Grow a seeded, jagged three-way split with small offshoots on each face.
   * One buffer rebuild per pressure run; subsequent hits only advance heat. */
  private etchAt(point: THREE.Vector3): void {
    this.body.worldToLocal(this.root.copy(point));
    const max = Math.max(Math.abs(this.root.x), Math.abs(this.root.y), Math.abs(this.root.z), .001);
    this.root.multiplyScalar(this.half / max);
    this.vertex = 0;
    const inset = this.half - .11;
    let seed = 800 + Math.abs(Math.round(this.root.x * 919 + this.root.y * 231 + this.root.z * 1847));
    const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 0x100000000);
    const clamp = (x: number, limit: number) => THREE.MathUtils.clamp(x, -limit, limit);
    for (let face = 0; face < FACE_COUNT; face++) {
      const n = face >> 1, u = (n + 1) % 3, v = (n + 2) % 3, sign = face % 2 === 0 ? 1 : -1;
      const primary = this.root.getComponent(n) * sign > this.half - .001;
      const limit = primary ? inset * .74 : inset * .44;
      const rx = clamp(this.root.getComponent(u) * (primary ? .89 : .39) + (rand() - .5) * .32, limit);
      const ry = clamp(this.root.getComponent(v) * (primary ? .89 : .39) + (rand() - .5) * .32, limit);
      const spin = rand() * 6.28;
      const strip = (ax: number, ay: number, bx: number, by: number, w: number, start: number, end: number) => {
        const dx = bx - ax, dy = by - ay;
        const r = w / Math.max(.001, Math.hypot(dx, dy));
        const vertex = (x: number, y: number, side: number, reach: number, taper: number) => {
          this.faceVertex.setComponent(n, sign * (this.half + .024));
          this.faceVertex.setComponent(u, x - side * dy * r * taper);
          this.faceVertex.setComponent(v, y + side * dx * r * taper);
          this.position.setXYZ(this.vertex, this.faceVertex.x, this.faceVertex.y, this.faceVertex.z);
          this.vein.setXY(this.vertex++, side, reach);
        };
        vertex(ax, ay, -1, start, 1); vertex(bx, by, -1, end, .77); vertex(ax, ay, 1, start, 1);
        vertex(ax, ay, 1, start, 1); vertex(bx, by, -1, end, .77); vertex(bx, by, 1, end, .77);
      };
      for (let ray = 0; ray < 3; ray++) {
        const angle = spin + ray * 2.094 + (rand() - .5) * .62;
        const x = Math.cos(angle), y = Math.sin(angle);
        const reach = Math.min((inset - Math.sign(x) * rx) / Math.max(.001, Math.abs(x)), (inset - Math.sign(y) * ry) / Math.max(.001, Math.abs(y)));
        const extent = reach * (.72 + rand() * .24);
        let ax = rx, ay = ry;
        for (let i = 1; i <= 4; i++) {
          const jog = (i % 2 === 1 ? 1 : -1) * rand() * .43;
          const bx = clamp(rx + x * extent * i / 4 - y * jog, inset);
          const by = clamp(ry + y * extent * i / 4 + x * jog, inset);
          const delay = ray * .061;
          strip(ax, ay, bx, by, .193 - i * .018, delay + (i - 1) * .214, delay + i * .214);
          ax = bx;
          ay = by;
          if (i === 2) {
            const theta = angle + (ray % 2 ? -1 : 1) * (.86 + rand() * .55);
            const cx = clamp(bx + Math.cos(theta) * .58, inset);
            const cy = clamp(by + Math.sin(theta) * .58, inset);
            strip(bx, by, cx, cy, .124, .46 + delay, .68 + delay);
            strip(cx, cy, clamp(cx + Math.cos(theta - .51) * .66, inset), clamp(cy + Math.sin(theta - .51) * .66, inset), .102, .68 + delay, .92 + delay);
          }
        }
      }
    }
    this.position.needsUpdate = this.vein.needsUpdate = true;
  }

  public reset(): void {
    this.pose = 'rest';
    this.pivot.position.set(0, 0, 0);
    this.pivot.quaternion.identity();
    this.pivot.scale.setScalar(1);
    this.pressure = 0;
    this.breakAge = this.sightAge = Infinity;
    this.sampleCracks();
  }

  public dispose(): void {
    this.cracks.removeFromParent();
    this.cracks.geometry.dispose();
    this.cracks.material.dispose();
  }
}

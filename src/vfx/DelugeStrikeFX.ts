import * as THREE from 'three';
import type { GraphicsQuality } from '../types/game';
import type { DelugeRelic, DelugeSurface } from '../spells/gateOfBabylon/RoyalDelugePlan';

type StrikeKind = DelugeRelic | 'break';
const SURFACE = { body: 0, stone: 1, hex: 2 } as const;
const SHAPE = {
  sword: { mode: 0, life: .104, length: 4.1, width: 1.65 },
  spear: { mode: 1, life: .094, length: 5.5, width: .84 },
  axe: { mode: 2, life: .214, length: 5.0, width: 4.4 },
  break: { mode: 3, life: .286, length: 7.6, width: 6.8 },
} as const;
const BUDGET = { high: 24, balanced: 15, lite: 9 } as const;
const SPACING = { high: .020, balanced: .034, lite: .062 } as const;

const VERTEX = /* glsl */ `
  attribute vec4 aStrike;
  varying vec4 vStrike;
  varying vec2 vP;
  void main() {
    vStrike = aStrike;
    vP = position.xy;
    mat4 eye = modelViewMatrix * instanceMatrix;
    vec3 center = eye[3].xyz;
    vec3 side = eye[1].xyz;
    if (aStrike.y == 1.0) {
      // Keep the needle in its actual flight direction, but turn its small
      // cross-section toward the eye so a side-on hit doesn't vanish.
      vec3 across = cross(normalize(eye[0].xyz), normalize(-center));
      if (dot(across, across) > .0004) side = normalize(across) * length(side);
    }
    float grow = 1.0 - pow(1.0 - aStrike.x, 2.4);
    float span = aStrike.y > 1.5 ? .32 + .68 * grow : .74 + .26 * grow;
    gl_Position = projectionMatrix * vec4(center + (eye[0].xyz * vP.x + side * vP.y) * span, 1.0);
  }
`;

const FRAGMENT = /* glsl */ `
  varying vec4 vStrike;
  varying vec2 vP;
  float edge(float n, float width) {
    float aa = clamp(fwidth(n) * .66, .009, .105);
    return 1.0 - smoothstep(max(0.0, width - aa), width + aa, abs(n));
  }
  void main() {
    float t = vStrike.x;
    float kind = vStrike.y;
    float stone = 1.0 - min(1.0, abs(vStrike.z - 1.0));
    float hex = step(1.5, vStrike.z);
    vec2 p = vP;
    float r = length(p);
    float a = atan(p.y, p.x + .00001);
    float fade = 1.0 - smoothstep(.08, 1.0, t);
    float heat = 0.0, rim = 0.0;
    vec3 metal = vec3(1.85, .58, .12);
    if (kind == 0.0) {
      // A hooked foil slash, not a circular hit marker. The bright edge
      // contracts to one end as the narrow secondary cut peels away.
      float cut = p.y + .42 * p.x * p.x + .17 * p.x - .10 * t;
      float tip = max(0.0, 1.0 - abs(p.x + t * .14));
      heat = edge(cut, .126 * tip) * pow(tip, .53);
      rim = edge(cut, .24 * tip) * tip * .52;
      rim += edge(cut - .25, .032) * smoothstep(-.24, .17, p.x) * (1.0 - smoothstep(.58, .93, p.x)) * .53;
    } else if (kind == 1.0) {
      // Back-spray along the stopped shaft. It begins at the contact, never
      // traces through the intercepted surface.
      float stem = smoothstep(-.08, .07, p.x) * (1.0 - smoothstep(.21, .99, p.x));
      float split = .22 + .69 * p.x;
      heat = edge(p.y, .20) * stem;
      rim = (edge(p.y - split, .076) + edge(p.y + split * .64, .079)) * stem * .79;
      heat += .77 * pow(max(0.0, 1.0 - length(p * vec2(2.8, .86))), 2.1);
      metal = vec3(1.33, .89, .36);
    } else {
      // Axes displace a low, thick front. The break has torn sectors and
      // multiple short fracture jets instead of a larger copy of the ring.
      float shatter = step(2.5, kind);
      float wobble = sin(a * 5.0 + vStrike.w * 6.28) * (.026 + .051 * shatter);
      float polygon = r * (.91 + .09 * cos(6.0 * a));
      float radius = mix(r, polygon, hex);
      float band = radius - (.56 + .22 * t) + wobble;
      float lobe = .56 + .44 * sin(a * (3.0 + shatter * 4.0) + vStrike.w * 6.28);
      heat = edge(band, .065 - .025 * t) * mix(.62 + .38 * lobe, smoothstep(.42, .94, lobe) * .75, shatter);
      float spike = pow(.5 + .5 * cos(a * (7.0 + shatter * 4.0) + 2.1 * sin(a * 5.0)), 9.0);
      float tails = smoothstep(.04, .44, r) * (1.0 - smoothstep(.65 + lobe * .15, 1.0, r));
      rim = edge(band, .147) * lobe * .68 + spike * tails * (.56 + .66 * shatter);
      heat += .66 * pow(max(0.0, 1.0 - r * 1.8), 2.0) * (1.0 - t);
      metal = mix(vec3(1.97, .44, .055), vec3(2.37, .62, .16), shatter);
    }
    metal = mix(metal, vec3(1.98, .43, .13), stone * .54);
    metal = mix(metal, vec3(.14, 1.39, 2.30), hex * .88);
    vec3 core = mix(vec3(2.72, 1.93, 1.10), vec3(1.74, 2.81, 3.14), hex);
    float alpha = fade * (.85 * heat + .66 * rim);
    if (alpha < .015) discard;
    gl_FragColor = vec4(mix(metal, core, clamp(heat * 1.17, 0.0, 1.0)), min(.92, alpha));
  }
`;

/** One bounded draw for Deluge strikes. No shared ring pool with Primary. */
export class DelugeStrikeFX {
  private readonly slots = Array.from({ length: BUDGET.high }, () => ({
    transform: new THREE.Matrix4(), start: 0, end: -Infinity, mode: 0, surface: 0, seed: 0,
  }));
  private readonly data = new THREE.InstancedBufferAttribute(new Float32Array(BUDGET.high * 4), 4).setUsage(THREE.DynamicDrawUsage);
  private readonly lastLight = { body: -Infinity, stone: -Infinity, hex: -Infinity };
  private readonly lastHeavy = { body: -Infinity, stone: -Infinity, hex: -Infinity };
  private readonly x = new THREE.Vector3();
  private readonly y = new THREE.Vector3();
  private readonly z = new THREE.Vector3();
  private readonly origin = new THREE.Vector3();
  private readonly size = new THREE.Vector3();
  private quality: GraphicsQuality = 'balanced';
  public readonly mesh: THREE.InstancedMesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;

  constructor(scene: THREE.Scene) {
    const geo = new THREE.PlaneGeometry(2, 2);
    geo.setAttribute('aStrike', this.data);
    this.mesh = new THREE.InstancedMesh(geo, new THREE.ShaderMaterial({
      vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true,
      side: THREE.DoubleSide, forceSinglePass: true, blending: THREE.AdditiveBlending, depthWrite: false,
    }), BUDGET.high);
    this.mesh.name = 'royal-deluge-relic-contacts';
    this.mesh.renderOrder = 7;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    this.mesh.visible = false;
    scene.add(this.mesh);
  }

  public emit(point: THREE.Vector3, normal: THREE.Vector3, incoming: THREE.Vector3, kind: StrikeKind, surface: DelugeSurface, time: number, id: number): void {
    const group = kind === 'axe' ? this.lastHeavy : this.lastLight;
    if (kind !== 'break' && time - group[surface] < SPACING[this.quality]) return;
    let slot: (typeof this.slots)[number] | undefined;
    for (let i = 0; i < BUDGET[this.quality]; i++) {
      const candidate = this.slots[i];
      if (candidate.end <= time) { slot = candidate; break; }
      // Do not evict a readable break to make room for another sword.
      if (candidate.mode === SHAPE.break.mode && kind !== 'break') continue;
      if (!slot || candidate.end < slot.end) slot = candidate;
    }
    if (!slot) return;
    group[surface] = time;
    const shape = SHAPE[kind];
    const seed = (id * .61803398875) % 1;
    this.z.copy(normal);
    if (kind === 'spear') {
      this.x.copy(incoming).negate();
    } else {
      this.x.copy(incoming).addScaledVector(normal, -incoming.dot(normal));
      if (this.x.lengthSq() < .025 || kind !== 'sword') {
        this.x.set(0, 1, 0);
        if (Math.abs(this.z.y) > .92) this.x.set(1, 0, 0);
        this.x.cross(this.z);
      }
      // Roll the slice clear of the bright stopped ribbon so its edge
      // reads as a second gesture, rather than just a longer trail.
      const slashRoll = (seed < .5 ? -1 : 1) * (.49 + (seed * 2 % 1) * .57);
      this.x.normalize().applyAxisAngle(this.z, kind === 'sword' ? slashRoll : seed * 6.28);
    }
    this.y.crossVectors(this.z, this.x);
    if (this.y.lengthSq() < .001) {
      this.y.set(0, 1, 0);
      if (Math.abs(this.x.y) > .92) this.y.set(0, 0, 1);
      this.y.cross(this.x);
    }
    this.y.normalize();
    this.z.crossVectors(this.x, this.y);
    this.origin.copy(point).addScaledVector(normal, .09);
    slot.transform.makeBasis(this.x, this.y, this.z).scale(this.size.set(shape.length, shape.width, 1)).setPosition(this.origin);
    slot.start = time;
    slot.end = time + shape.life;
    slot.mode = shape.mode;
    slot.surface = SURFACE[surface];
    slot.seed = seed;
  }

  public update(time: number): void {
    let count = 0;
    for (let i = 0; i < BUDGET[this.quality]; i++) {
      const slot = this.slots[i];
      if (slot.end <= time) continue;
      this.mesh.setMatrixAt(count, slot.transform);
      this.data.setXYZW(count, (time - slot.start) / (slot.end - slot.start), slot.mode, slot.surface, slot.seed);
      count++;
    }
    this.mesh.count = count;
    this.mesh.visible = count > 0;
    if (count > 0) {
      this.mesh.instanceMatrix.needsUpdate = true;
      this.data.needsUpdate = true;
    }
  }

  public setQuality(quality: GraphicsQuality): void {
    this.quality = quality;
    for (let i = BUDGET[quality]; i < BUDGET.high; i++) this.slots[i].end = -Infinity;
    this.mesh.count = Math.min(this.mesh.count, BUDGET[quality]);
  }

  public clear(): void {
    for (const slot of this.slots) slot.end = -Infinity;
    this.lastLight.body = this.lastLight.stone = this.lastLight.hex = -Infinity;
    this.lastHeavy.body = this.lastHeavy.stone = this.lastHeavy.hex = -Infinity;
    this.mesh.count = 0;
    this.mesh.visible = false;
  }

  public dispose(): void {
    this.mesh.removeFromParent();
    this.mesh.dispose();
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}

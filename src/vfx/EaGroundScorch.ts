import * as THREE from 'three';
import type { EaVolume } from '../combat/EaSweep.ts';
import { EA, eaRadius } from '../spells/EaConfig.ts';
import { EA_NOISE, eaShader } from './EaShaders.ts';

const RESOLUTION = 512;
const EPS = 1e-6;
const UNIT_X = new THREE.Vector3(1, 0, 0);

const SCORCH_FRAG = /* glsl */ `
  uniform sampler2D tScorch;
  uniform float uArenaSize;
  varying vec2 vUv;
  ${EA_NOISE}

  float cells(vec2 p) {
    vec2 origin=floor(p), at=fract(p);
    float nearest=12.0, second=12.0;
    for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) {
      vec2 d=vec2(float(x),float(y));
      vec2 id=origin+d;
      vec2 seed=vec2(hash(id),hash(id+vec2(7.31,53.0)));
      vec2 offset=d+.19+.63*seed-at;
      float r=dot(offset,offset);
      second=min(second,max(r,nearest));
      nearest=min(nearest,r);
    }
    return sqrt(second)-sqrt(nearest);
  }

  void main() {
    vec3 burn=texture2D(tScorch,vUv).rgb;
    if (burn.r < .017 && burn.g < .014) discard;
    vec2 p=(vUv-.5)*uArenaSize;
    float grit=noise(p*.61+vec2(3.2,1.03)), broken=noise(p*.24-vec2(.75,2.97));
    float warp=noise(p*.087+vec2(1.8,4.1));
    float soot=max(burn.r,burn.g);
    float flecks=noise(p*.92+vec2(-8.21,13.9));
    float edgeBreak=.44+.63*broken+.22*grit+.17*flecks;
    float charred=smoothstep(.019,.66,soot*edgeBreak);
    float trough=smoothstep(.16,.88,burn.b)*(.38+.62*warp);
    float nearBlast=smoothstep(.02,.85,burn.g);
    float edge=cells(p*mix(.27,.19,nearBlast)+vec2(broken,grit)*.28);
    float seam=1.0-smoothstep(.007,.059,edge);
    float shear=seam*smoothstep(.30,.84,broken+.32*nearBlast+.18*trough);
    float ledge=smoothstep(.047,.072,edge)*(1.0-smoothstep(.076,.130,edge))*charred;
    float floorLip=exp(-abs(burn.g-.46)*11.0)*smoothstep(.035,.28,burn.g)*(.28+.72*grit);
    vec3 slag=mix(vec3(.009,.007,.011),vec3(.065,.030,.027),broken*.6+grit*.4);
    slag*=1.0-.54*trough;
    slag+=vec3(.17,.052,.026)*floorLip;
    slag+=vec3(.064,.049,.041)*smoothstep(.18,.57,soot)*(1.0-smoothstep(.61,.88,soot))*smoothstep(.63,.87,grit);
    vec3 cooled=mix(vec3(.073,.019,.016),vec3(.62,.117,.024),pow(warp,2.0)*nearBlast+.31*trough);
    vec3 rock=slag + cooled*shear*(.47+.53*max(burn.b,nearBlast)) + ledge*vec3(.15,.087,.061);
    gl_FragColor=vec4(rock,min(.96,charred*.94+.26*shear*burn.r));
  }
`;

/** Project slices of the actual beam onto the floor. Each slice contributes
 * only if its tilted disc intersects y=0 within the arena and live front. */
function floorBounds(volume: EaVolume, half: number): [number, number, number, number] | null {
  const { origin: o, dir: d } = volume.path;
  const flat = Math.hypot(d.x, d.z);
  if (flat < .035) return null; // a vertical dive uses the impact stamp
  const centerDepth = -o.dot(d);
  const reach = (Math.abs(d.x) + Math.abs(d.z)) * half;
  let a = Math.max(0, centerDepth - reach), b = Math.min(volume.front, centerDepth + reach);
  // |o.y + d.y*z| <= flat * radius(z), two linear half-spaces.
  for (const sign of [-1, 1]) {
    const q = sign * d.y - flat * EA.spread * volume.radiusScale;
    const c = flat * EA.startRadius * volume.radiusScale - sign * o.y;
    if (q > EPS) b = Math.min(b, c / q);
    else if (q < -EPS) a = Math.max(a, c / q);
    else if (c < 0) return null;
  }
  if (b <= a) return null;
  // The center of each floor chord shifts with the beam's pitch.
  const at = (depth: number): number => depth + (o.y + d.y * depth) * d.y / (flat * flat);
  const from = at(a), to = at(b);
  const r = eaRadius(b) * volume.radiusScale;
  const dx = r * Math.abs(d.z) / flat, dz = r * Math.abs(d.x) / flat;
  return [o.x + Math.min(d.x * from, d.x * to) - dx, o.x + Math.max(d.x * from, d.x * to) + dx,
    o.z + Math.min(d.z * from, d.z * to) - dz, o.z + Math.max(d.z * from, d.z * to) + dz];
}

/** A persistent, fixed-size floor atlas, not an ever-growing list of decals.
 * R = soot, G = impact crater, B = gouged core. Max-blending retains every
 * path until the arena is reset. It does not add any collision geometry. */
export class EaGroundScorch {
  private readonly data = new Uint8Array(RESOLUTION * RESOLUTION * 4);
  private readonly texture = new THREE.DataTexture(this.data, RESOLUTION, RESOLUTION, THREE.RGBAFormat);
  private readonly mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private readonly half: number;
  private readonly cell: number;
  private readonly axis = new THREE.Vector3();
  private readonly lastOrigin = new THREE.Vector3();
  private readonly lastBearing = new THREE.Vector3();
  private lastFront = -Infinity;
  private lastScale = 0;
  private nextSample = 0;

  constructor(scene: THREE.Scene, arenaHalfSize: number) {
    this.half = arenaHalfSize;
    const diameter = arenaHalfSize * 2;
    this.cell = diameter / RESOLUTION;
    this.texture.minFilter = this.texture.magFilter = THREE.LinearFilter;
    this.texture.needsUpdate = true;
    const material = eaShader(SCORCH_FRAG, { uArenaSize: diameter });
    material.uniforms.tScorch = { value: this.texture };
    material.polygonOffset = true;
    material.polygonOffsetFactor = -1;
    const floor = new THREE.PlaneGeometry(diameter, diameter).rotateX(-Math.PI / 2);
    this.mesh = new THREE.Mesh(floor, material);
    this.mesh.name = 'Enuma Elish · persistent ground scorch';
    this.mesh.position.y = .029;
    this.mesh.visible = false;
    this.mesh.renderOrder = -4;
    scene.add(this.mesh);
  }

  public beginCast(): void {
    this.nextSample = 0;
    this.lastFront = -Infinity;
    this.lastScale = 0;
  }

  public trace(volume: EaVolume, age: number): void {
    const { front, path, radiusScale } = volume;
    if (front < .1 || radiusScale < .25) return;
    const drift = path.origin.distanceToSquared(this.lastOrigin);
    // A sweep can reach fresh floor even if the caster never translates.
    const turn = path.dir.distanceToSquared(this.lastBearing);
    if (age < this.nextSample && drift < 36 && turn < EA.spread ** 2) return;
    if (front <= this.lastFront + 3 && radiusScale <= this.lastScale + .025 &&
        drift + turn * Math.min(front, this.half) ** 2 < 4) return;
    this.lastFront = front;
    this.lastScale = radiusScale;
    this.lastOrigin.copy(path.origin);
    this.lastBearing.copy(path.dir);
    this.nextSample = age + .105;
    const bounds = floorBounds(volume, this.half);
    if (!bounds) return;
    const o = path.origin, d = path.dir, flat = Math.hypot(d.x, d.z), heightSq = o.y * o.y;
    const forwardDepth = -o.y * d.y;
    this.paint(bounds, (x, z, i) => {
      const dx = x - o.x, dz = z - o.z;
      const depth = dx * d.x + dz * d.z + forwardDepth;
      if (depth < 0 || depth > front) return false;
      const r = eaRadius(depth) * radiusScale;
      const sideSq = dx * dx + heightSq + dz * dz - depth * depth;
      if (sideSq >= r * r) return false;
      const soot = Math.min(1, (1 - sideSq / (r * r)) * 1.58) * (.84 + .16 * radiusScale);
      const cross = Math.abs(dx * d.z - dz * d.x) / (flat * r);
      return this.write(i, 231 * soot, 0, 239 * soot * Math.max(0, 1 - 1.7 * cross));
    });
  }

  public strike(point: THREE.Vector3, dir: THREE.Vector3, radius: number): void {
    this.axis.copy(dir).setY(0);
    if (this.axis.lengthSq() < EPS) this.axis.copy(UNIT_X);
    else this.axis.normalize();
    const { x, z } = point;
    const w = Math.max(3.3, radius * 1.39), l = w * (1 + (1 - Math.abs(dir.y)) * .72);
    this.paint([x - l, x + l, z - l, z + l], (px, pz, i) => {
      const dx = px - x, dz = pz - z;
      const along = (dx * this.axis.x + dz * this.axis.z) / l;
      const across = (dx * this.axis.z - dz * this.axis.x) / w;
      const q = along * along + across * across;
      if (q >= 1) return false;
      const pit = Math.pow(1 - q, 1.25);
      return this.write(i, 247 * pit, 255 * pit, 223 * pit ** 2);
    });
  }

  private write(i: number, char: number, crater: number, trench: number): boolean {
    const a = Math.round(char), b = Math.round(crater), c = Math.round(trench);
    if (this.data[i] >= a && this.data[i + 1] >= b && this.data[i + 2] >= c) return false;
    this.data[i] = Math.max(this.data[i], a);
    this.data[i + 1] = Math.max(this.data[i + 1], b);
    this.data[i + 2] = Math.max(this.data[i + 2], c);
    return true;
  }

  private paint(bounds: [number, number, number, number], sample: (x: number, z: number, i: number) => boolean): void {
    const [left, right, near, far] = bounds;
    if (right < -this.half || left > this.half || far < -this.half || near > this.half) return;
    const index = (p: number): number => Math.max(0, Math.min(RESOLUTION - 1, Math.floor((p + this.half) / this.cell)));
    const fromX = index(left), toX = index(right), fromZ = index(-far), toZ = index(-near);
    let painted = false;
    for (let row = fromZ; row <= toZ; row++) {
      const z = this.half - (row + .5) * this.cell;
      for (let col = fromX; col <= toX; col++) {
        const x = (col + .5) * this.cell - this.half;
        if (sample(x, z, (row * RESOLUTION + col) * 4)) painted = true;
      }
    }
    if (painted) {
      this.mesh.visible = true;
      this.texture.needsUpdate = true;
    }
  }

  public reset(): void {
    this.beginCast();
    if (!this.mesh.visible) return;
    this.mesh.visible = false;
    this.data.fill(0);
    this.texture.needsUpdate = true;
  }

  public dispose(): void {
    this.mesh.removeFromParent();
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
    this.texture.dispose();
  }
}

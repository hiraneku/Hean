import * as THREE from 'three';
import type { GraphicsQuality } from '../types/game';
import { EA_NOISE, eaShader } from './EaShaders';

const EA_FILAMENT_VERT = /* glsl */ `
  attribute vec3 other;
  attribute vec3 aStyle;
  attribute vec2 aEdge;
  uniform float uSpread, uLift, uWidth;
  varying float vSide, vHeight, vWeight, vSeed;
  void main() {
    vec3 s = vec3(uSpread,uLift,uSpread);
    vec4 p = modelViewMatrix * vec4(position*s,1.0);
    vec4 q = modelViewMatrix * vec4(other*s,1.0);
    vec3 d = cross(q.xyz-p.xyz, normalize(-p.xyz));
    float width = (uWidth*aStyle.x + .00165 * max(0.0,-p.z)) / max(.001,length(d));
    p.xyz += d * width * aEdge.x;
    vSide = aEdge.y; vHeight = position.y; vWeight = aStyle.y; vSeed=aStyle.z;
    gl_Position = projectionMatrix * p;
  }
`;

const EA_FILAMENT_FRAG = /* glsl */ `
  uniform float uTime, uLife, uReveal, uMode, uGold;
  varying float vSide, vHeight, vWeight, vSeed;
  ${EA_NOISE}
  void main() {
    float edge = abs(vSide);
    float vein = exp(-edge*edge*(uMode>.5 ? 7.9 : 10.5));
    float corona = exp(-edge*edge*3.1)*(1.0-smoothstep(.70,1.0,edge));
    float mask = 1.0-smoothstep(uReveal-.95,uReveal,vHeight);
    float scan = exp(-abs(vHeight-mod(uTime*12.0 + vSeed*.84,27.0))*.85);
    float rim = exp(-abs(vHeight-uReveal+.70)*.92);
    float root = exp(-vHeight*vHeight*.064);
    float level = uMode>.5 ? vWeight : vWeight * (.78 + .24*scan + .41*rim + .11*root);
    float alpha = (.89*vein+.40*corona)*mask*level*uLife;
    if(alpha<.014) discard;
    vec3 red = mix(vec3(1.26,.008,.061),vec3(2.47,.092,.178),vein);
    vec3 gold = mix(vec3(1.62,.145,.025),vec3(2.77,1.32,.42),vein);
    vec3 color=mix(red,gold, clamp(uGold+root*.43+rim*.17,0.0,1.0));
    if (uMode>.5) color=mix(color,vec3(3.9,1.54,1.43),vein*.82);
    gl_FragColor=vec4(color,min(alpha,1.0));
  }
`;

/** Camera-facing thickness on true 3D segments, not GL 1-pixel lines. Both
 * edges sit at the segment's own depth, so the key, blade and rocks occlude it. */
class Filaments {
  public readonly mesh: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  public count = 0;
  private readonly positions: THREE.BufferAttribute;
  private readonly others: THREE.BufferAttribute;
  private readonly style: THREE.BufferAttribute;
  constructor(private readonly capacity: number, transient: boolean) {
    const g = new THREE.BufferGeometry(), idx: number[] = [], sides: number[] = [];
    const make = (): THREE.BufferAttribute => new THREE.BufferAttribute(new Float32Array(capacity * 12), 3)
      .setUsage(transient ? THREE.DynamicDrawUsage : THREE.StaticDrawUsage);
    this.positions = make(); this.others = make(); this.style = make();
    for (let i = 0; i < capacity; i++) {
      const j = i * 4;
      idx.push(j, j + 1, j + 2, j + 1, j + 3, j + 2); sides.push(-1,-1, 1,1, 1,-1, -1,1);
    }
    g.setAttribute('position', this.positions);
    g.setAttribute('other', this.others);
    g.setAttribute('aStyle', this.style);
    g.setAttribute('aEdge', new THREE.Float32BufferAttribute(sides, 2));
    g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, eaShader(EA_FILAMENT_FRAG, {
      uSpread: 1, uLift: 1, uWidth: .021, uTime: 0, uLife: 1, uReveal: 60, uMode: Number(transient), uGold: 0,
    }, EA_FILAMENT_VERT, transient ? THREE.AdditiveBlending : THREE.NormalBlending));
    this.mesh.frustumCulled = false;
  }

  public add(a: THREE.Vector3, b: THREE.Vector3, width: number, intensity: number, seed: number): void {
    if (this.count >= this.capacity) return;
    for (let j = 0; j < 4; j++) {
      const i = this.count * 4 + j;
      const p = j < 2 ? a : b, q = j < 2 ? b : a;
      this.positions.setXYZ(i, p.x, p.y, p.z);
      this.others.setXYZ(i, q.x, q.y, q.z);
      this.style.setXYZ(i, width, intensity, seed);
    }
    this.count++;
  }

  public upload(): void {
    this.positions.needsUpdate = this.others.needsUpdate = this.style.needsUpdate = true;
    this.mesh.geometry.setDrawRange(0, this.count * 6);
  }

  public dispose(): void { this.mesh.geometry.dispose(); this.mesh.material.dispose(); this.mesh.removeFromParent(); }
}

/** Upright, inset plates of luminous circuitry. Narrow bridges run from the
 * key into rectangular frames, repeated at staggered heights and depths. */
export class EaLattice {
  public readonly root = new THREE.Group();
  private readonly filaments = new Filaments(1280, false);
  private readonly counts: number[] = [];
  private quality: GraphicsQuality = 'high';

  constructor() {
    this.root.name = 'Babylon · Mystic Geometric Pattern';
    this.root.add(this.filaments.mesh);
    const planes = [0, .99, -1.05, .35, -.43, 1.43, -1.40];
    for (let layer = 0; layer < planes.length; layer++) {
      const yaw = planes[layer], c = Math.cos(yaw), s = Math.sin(yaw);
      const far = (layer - 2.9) * .95;
      const height = 23.4 - (layer % 3) * 1.65;
      const map = (x: number, y: number): THREE.Vector3 => {
        const depth = -(far + 1.9) * Math.min(1, y / 8) - y * .097;
        return new THREE.Vector3(x * c + depth * s, y, depth * c - x * s);
      };
      const line = (points: number[][], width = .8, strength = .64): void => {
        for (let k = 1; k < points.length; k++) {
          const [a, b] = points.slice(k - 1, k + 1);
          this.filaments.add(map(a[0], a[1]), map(b[0], b[1]), width, strength, layer * 4.91 + k);
        }
      };
      // Main spine, two tall mantle plates and stepped corners towards the key.
      line([[0, 0], [0, height + .55]], 1.28, .95);
      for (const side of [-1, 1]) {
        for (let col = 0; col < 4; col++) {
          const x = side * (.76 + col * .88 + .06 * layer), shoulder = 1.9 + col * .74 + .23 * layer;
          const top = height - (col % 3) * .89, notch = side * (.32 + col * .06);
          line([[0, .29 + col * .44], [x * .48, shoulder], [x * .48, shoulder + 1.36], [x, shoulder + 2.16],
            [x, top - 1.15], [x + notch, top - .80], [x + notch, top]], col % 2 ? .68 : 1.08, .68 + .055 * col);
          line([[x + notch, top], [x - .57 * side, top], [x - .57 * side, shoulder + 4.17],
            [x, shoulder + 3.28]], .64, .64);
          if (col % 2 === 0) {
            line([[x, shoulder + 6.67], [x + .38 * side, shoulder + 7.01], [x + .38 * side, top - 2.1],
              [x, top - 1.69]], .48, .63);
          }
          const cell = 4.54 + .59 * col + (layer % 3) * .55;
          for (let band = 0; band < 3; band++) {
            const y = cell + band * 3.87;
            line([[x * .48, y], [x, y + .48], [x, y + 1.1], [x - .26 * side, y + 1.1]], .52, .62);
          }
        }
        line([[0, 1.12], [side * 2.88, 4.35], [side * 4.24, 5.1], [side * 4.24, height - 3.1],
          [side * 3.78, height - 2.6], [side * 3.78, height - 1.77], [side * 2.77, height - 1.77]], 1.50, .95);
        if (layer < 4) {
          // Broad architectural frames give the smaller circuit traces a
          // readable silhouette even from the distant third-person shot.
          line([[side * 1.32, 5.82], [side * 2.97, 7.42], [side * 2.97, height - 3.76],
            [side * 1.32, height - 3.76], [side * 1.32, 5.82]], 1.37, .93);
          line([[side * 3.93, 12.82], [side * 2.31, 11.46], [side * .62, 11.46]], 1.02, .82);
        }
      }
      this.counts.push(this.filaments.count);
    }
    this.filaments.upload();
  }

  public setQuality(q: GraphicsQuality): void { this.quality = q; }

  public update(reveal: number, recall: number, clock: number, life: number, portrait: boolean): void {
    const m = this.filaments.mesh, u = m.material.uniforms;
    m.geometry.setDrawRange(0, 6 * this.counts[this.quality === 'high' ? 6 : this.quality === 'balanced' ? 4 : 2]);
    u.uReveal.value = reveal * 25.1;
    u.uTime.value = clock;
    u.uLift.value = (1 - .965 * recall) * (portrait ? .93 : 1);
    u.uSpread.value = (portrait ? 1.04 : 1.30) * (1 - .98 * recall);
    u.uWidth.value = .028;
    u.uLife.value = life;
    u.uGold.value = recall ** 3 * .65;
    this.root.visible = life > .02 && reveal > .001;
  }

  public dispose(): void { this.filaments.dispose(); this.root.removeFromParent(); }
}

const hash = (n: number): number => { const x = Math.sin(n * 92.314 + 1.9) * 43758.5453; return x - Math.floor(x); };

/** Jagged branches pull in towards the shaft/tip, with quick, soft pulses.
 * Each packet keeps its geometry during its short lifetime; no full-screen strobe. */
export class EaLightning {
  public readonly mesh: Filaments['mesh'];
  private readonly f = new Filaments(208, true);
  private readonly start = new THREE.Vector3();
  private readonly end = new THREE.Vector3();
  private readonly a = new THREE.Vector3();
  private readonly b = new THREE.Vector3();
  private readonly branch = new THREE.Vector3();

  constructor() { this.mesh = this.f.mesh; this.mesh.name = 'Ea · forked red lightning'; }

  public update(time: number, storm: number, orb: number, flashes: number, quality: GraphicsQuality): void {
    this.mesh.visible = storm > .04;
    if (!this.mesh.visible) return;
    const u = this.mesh.material.uniforms;
    u.uLife.value = storm * (.71 + .19 * flashes);
    u.uTime.value = time;
    u.uWidth.value = .069 + .069 * orb;
    this.f.count = 0;
    const arcs = quality === 'high' ? 10 : quality === 'balanced' ? 7 : 5;
    for (let j = 0; j < arcs; j++) {
      const tick = time * (5.1 + j * .31) + j * .64;
      const cycle = Math.floor(tick), age = tick - cycle, seed = j * 9.3 + cycle * .71;
      const a = hash(seed) * Math.PI * 2, tilt = hash(seed + 1.1);
      const reach = (.87 + hash(seed + .47) * 3.44) * (.67 + .59 * storm);
      const atTip = j % 3 !== 1 && orb > .16;
      const height = atTip ? 4.03 + orb * .47 : .22 + tilt * 3.60;
      const baseAngle = a + .41 * hash(seed + 7.2);
      this.start.set(Math.cos(baseAngle) * .31, height, Math.sin(baseAngle) * .31);
      this.end.set(Math.cos(a) * reach, Math.max(-1, height + (tilt - .42) * 5.2), Math.sin(a) * reach);
      const pulse = Math.pow(Math.sin(Math.PI * age), .74) * (.47 + .51 * hash(seed + 1.7));
      const links = j % 3 === 0 ? 9 : 7;
      this.a.copy(this.start);
      for (let k = 1; k <= links; k++) {
        const n = k / links, sway = Math.sin(n * Math.PI) * (.19 + orb * .20);
        this.b.copy(this.start).lerp(this.end, n);
        this.b.x += (hash(seed + k * 4.3) - .5) * sway * 2;
        this.b.z += (hash(seed + k * 9.3) - .5) * sway * 2;
        this.b.y += (hash(seed + k * 7.4) - .5) * sway * 2.4;
        this.f.add(this.a, this.b, (.66 + .70 * hash(seed) + (j % 3 === 0 ? .57 : 0)) * (1 - n * .45), pulse * (1 - .32 * n), seed);
        if (k === 3 || (k === 5 && j % 2 === 0)) {
          this.branch.copy(this.b).addScaledVector(this.end, .13).add(new THREE.Vector3(-.17 * Math.sin(a), (tilt - .32) * .79, .29 * Math.cos(a)));
          this.f.add(this.b, this.branch, .42, pulse * .64, seed + 2);
          this.a.copy(this.branch).add(new THREE.Vector3(-.19 * Math.sin(a), -.22 + tilt * .49, .33 * Math.cos(a)));
          this.f.add(this.branch, this.a, .31, pulse * .39, seed + 3);
        }
        this.a.copy(this.b);
      }
    }
    this.f.upload();
  }

  public dispose(): void { this.f.dispose(); }
}

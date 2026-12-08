import * as THREE from 'three';
import type { GraphicsQuality } from '../types/game';
import { EA_PATTERN, eaEase, eaPatternFront } from '../spells/EaConfig.ts';
import { EA_NOISE, eaShader } from './EaShaders.ts';

const MASK = /* glsl */ `
  uniform float uReveal, uDrop, uDecay;
  float gate(float y, float seed) {
    float streak = (noise(vec2(seed*.53,y*.071))-.5)*7.4*uDecay;
    float grow = 1.0-smoothstep(uReveal-${(EA_PATTERN.band * .89).toFixed(2)},uReveal+2.1,y);
    float fall = 1.0-smoothstep(uDrop-${EA_PATTERN.band.toFixed(2)},uDrop+2.9,y+streak);
    return grow*fall;
  }
`;
const EA_FILAMENT_VERT = /* glsl */ `
  attribute vec3 other;
  attribute vec3 aStyle;
  attribute vec2 aEdge;
  uniform float uWidth;
  varying float vSide, vHeight, vWeight, vSeed;
  void main() {
    vec4 p = modelViewMatrix * vec4(position,1.0);
    vec4 q = modelViewMatrix * vec4(other,1.0);
    vec3 d = cross(q.xyz-p.xyz, normalize(-p.xyz));
    float width = (uWidth*aStyle.x + .0016 * max(0.0,-p.z)) / max(.001,length(d));
    p.xyz += d * width * aEdge.x;
    vSide = aEdge.y; vHeight = position.y; vWeight = aStyle.y; vSeed=aStyle.z;
    gl_Position = projectionMatrix * p;
  }
`;

const EA_FILAMENT_FRAG = /* glsl */ `
  uniform float uTime, uLife, uMode;
  varying float vSide, vHeight, vWeight, vSeed;
  ${EA_NOISE}
  ${MASK}
  void main() {
    float edge = abs(vSide);
    float vein = exp(-edge*edge*(uMode>.5 ? 8.2 : 6.1));
    float prism = exp(-abs(vSide + .44)*12.0)*.35;
    float corona = exp(-edge*edge*2.7)*(1.0-smoothstep(.70,1.0,edge));
    float mask = uMode>.5 ? 1.0 : gate(vHeight,vSeed);
    if(mask<.01) discard;
    float packet = mod(vHeight-uTime*51.0+vSeed*2.08,68.0);
    float scan = exp(-abs(packet-31.0)*.22);
    float rim = exp(-abs(vHeight-min(uReveal,uDrop)+4.7)*.29);
    float root = exp(-vHeight*.057);
    float flicker = .82+.18*noise(vec2(vSeed*.91+vHeight*.64, uTime*3.0));
    float level = uMode>.5 ? vWeight : vWeight * (.65 + .36*scan + .49*rim + .19*root)*flicker;
    float alpha = (.93*vein+.35*corona+.31*prism)*mask*level*uLife;
    if(alpha<.014) discard;
    vec3 red = mix(vec3(.81,.006,.062),vec3(2.54,.091,.173),pow(vein,.85));
    vec3 gold = mix(vec3(1.77,.23,.041),vec3(3.84,1.54,.46),vein);
    vec3 color=mix(red,gold, clamp(root*.73+rim*.46+scan*.14,0.0,1.0));
    color += vec3(1.43,.37,.22)*prism*(.26+.74*scan);
    if (uMode>.5) color=mix(vec3(1.69,.04,.10),vec3(4.3,2.28,1.99),vein*.88);
    gl_FragColor=vec4(color,min(alpha,1.0));
  }
`;

const GLASS_VERT = /* glsl */ `
  attribute float aSeed;
  varying vec2 vUv;
  varying float vHeight, vSeed;
  void main() {
    vUv = uv; vHeight = position.y; vSeed = aSeed;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
  }
`;
const GLASS_FRAG = /* glsl */ `
  varying vec2 vUv;
  varying float vHeight, vSeed;
  uniform float uTime, uLife;
  ${EA_NOISE}
  ${MASK}
  void main() {
    float mask = gate(vHeight,vSeed)*uLife;
    if(mask<.013) discard;
    float u = vUv.x;
    float seam = exp(-16.0*abs(u-.15))+exp(-21.0*abs(u-.89));
    float prismatic = exp(-abs(u-.37+vUv.y*.28)*8.7);
    float light = noise(vec2(u*4.5+vSeed,vHeight*.2-uTime*1.35));
    float sheet = smoothstep(.015,.21,u)*(1.0-smoothstep(.76,.99,u));
    float packet = exp(-abs(mod(vHeight-uTime*37.0+vSeed*1.79,81.0)-39.0)*.15);
    float stipple = noise(vec2(floor(u*12.0)+vSeed,floor(vHeight*2.5)));
    float trace = pow(.5+.5*sin(u*35.0),14.0)*smoothstep(.67,.91,stipple);
    float vanish = exp(-abs(vHeight-uDrop+4.2)*.27)*uDecay;
    vec3 coal = mix(vec3(.23,.007,.049),vec3(1.22,.061,.103),light);
    vec3 gold = vec3(1.99,.54,.080);
    vec3 col = mix(coal,gold, min(1.0,.32*packet+.25*prismatic+.48*vanish+exp(-vHeight*.065)*.7));
    col += trace*vec3(.37,.11,.023);
    float alpha = (.052 + .14*seam + (.027+.14*light)*sheet + .15*packet*prismatic)*mask;
    gl_FragColor = vec4(col,alpha);
  }
`;

// Backlighting has the same world-height mask as the architecture, with
// light lingering just below the dissolving rim.
const VAULT_AIR_FRAG = /* glsl */ `
  varying vec2 vUv;
  varying float vHeight, vSeed;
  uniform float uTime, uLife;
  ${EA_NOISE}
  ${MASK}
  void main() {
    vec2 p=vUv*2.0-1.0;
    float edge=1.0-smoothstep(.12,1.0,length(p*vec2(1.05,.89)));
    float w=noise(vec2(p.x*3.9+p.y*.69,p.y*1.9-uTime*.21));
    float scroll=.39+.61*noise(vec2(p.x*1.8+.57+w*1.7,p.y*5.1-uTime*.45));
    float r=exp(-abs(p.y+.03+.23*cos(p.x*4.6))*4.5);
    float veil=gate(vHeight,vSeed)*edge*scroll;
    float band=exp(-abs(vHeight-uDrop+6.7)*.19)*uDecay;
    vec3 light=mix(vec3(.78,.040,.11),vec3(2.26,.43,.096),r*.63+band*.33);
    float alpha=(.28+.26*r+.51*band)*veil*uLife;
    if(alpha<.012) discard;
    gl_FragColor=vec4(light,alpha);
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
  private readonly capacity: number;
  constructor(capacity: number, transient: boolean) {
    this.capacity = capacity;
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
      uWidth: .237, uTime: 0, uLife: 1, uReveal: 0, uDrop: eaPatternFront(0), uDecay: 0, uMode: Number(transient),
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

/** A sky-spanning fan of suspended architecture: spires, inset rectangles and
 * diagonals with ruby glass, mounted in seven intersecting spatial planes. */
export class EaLattice {
  public readonly root = new THREE.Group();
  private readonly filaments = new Filaments(2160, false);
  private readonly glass: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly air: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly counts: { lines: number; glass: number }[] = [];
  private quality: GraphicsQuality = 'high';

  constructor() {
    this.root.name = 'Babylon · Mystic Geometric Vault';
    const position: number[] = [], seeds: number[] = [], uv: number[] = [], indices: number[] = [];
    const planes = [
      [0, 1.0, 0, 1, 0], [.67, .91, 12, .94, .22], [-.64, .94, 8, .96, -.24],
      [.39, 1.04, 19, .89, .20], [-.38, .98, 22, .88, -.21], [1.04, .86, 28, .95, .055], [-1.08, .88, 36, .94, -.062],
    ];
    for (let layer = 0; layer < planes.length; layer++) {
      const [yaw, span, back, tall, offset] = planes[layer], c = Math.cos(yaw), s = Math.sin(yaw);
      const emphasis = [1, .88, .84, .67, .64, .51, .47][layer];
      const map = (x: number, y: number): THREE.Vector3 => {
        const width = x * EA_PATTERN.halfWidth * span * (1 - .31 * eaEase(y, .66, 1));
        const release = eaEase(y, 0, .36), height = y * EA_PATTERN.height * tall;
        return new THREE.Vector3(width * c + offset * release * EA_PATTERN.halfWidth,
          height, -y * EA_PATTERN.depth - back * release + width * s);
      };
      let stroke = 0;
      const line = (points: number[][], width = .78, strength = .73): void => {
        const seed = layer * 5.83 + stroke++ * .764;
        for (let k = 1; k < points.length; k++) {
          const a = points[k - 1], b = points[k];
          this.filaments.add(map(a[0], a[1]), map(b[0], b[1]), width * (.66 + .34 * emphasis), strength * emphasis, seed);
        }
      };
      const pane = (side: number, low: number, high: number, y0: number, y1: number, skew: number): void => {
        const base = seeds.length, stamp = layer * 7.44 + base * .36;
        for (const [x, y] of [[low, y0], [high, y0 + skew], [high, y1], [low, y1 - skew]]) {
          const p = map(side * x, y);
          position.push(p.x, p.y, p.z); seeds.push(stamp);
        }
        uv.push(0, 0, 1, 0, 1, 1, 0, 1);
        indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
      };
      // A central needle and two banks of stepped, rectilinear bays. Leave
      // gaps between the bays so the seven planes don't turn into solid haze.
      line([[0,.002],[0,.28],[.046,.48],[.046,.83],[.028,.89],[.028,.96],[0,1]], 1.78, 1);
      for (const side of [-1, 1]) {
        const trace = (points: number[][], w: number, strength: number): void => line(points.map(([x,y]) => [x * side,y]),w,strength);
        trace([[.016,.009],[.157,.21],[.157,.68],[.235,.745],[.235,.91],[.164,.96],[.096,.96]], 1.34, .93);
        trace([[.012,.02],[.344,.143],[.508,.24],[.95,.31],[1,.392],[1,.714],[.91,.742],[.91,.825],[.774,.825]], 1.89, 1);
        trace([[.143,.08],[.655,.248],[.867,.352],[.867,.654],[.787,.721],[.787,.821]], 1.16, .91);
        trace([[.15,.19],[.41,.29],[.55,.29],[.68,.39],[.68,.789],[.591,.836],[.591,.89],[.445,.89]], 1.49, .98);
        for (let col = 0; col < 4; col++) {
          const left = .218 + col * .169, right = left + .121;
          const low = .265 + col * .04, high = .93 - col * .045 - ((col + layer) % 3) * .026;
          trace([[left,low],[right,low+.039],[right,high-.055],[right-.026,high-.021],
            [right-.026,high],[left,high],[left,low]], 1.14, .92);
          trace([[left+.025,low+.064],[left+.025,high-.087],[right-.028,high-.087]], .66, .69);
          for (let row = 0; row < 3; row++) {
            const y = low + .09 + row * .124 + col % 2 * .031;
            trace([[left-.025,y],[right-.024,y],[right+.088,y+.042],[right+.088,y+.089],[right+.046,y+.089]],
              row === 1 ? .96 : .70, row === 1 ? .86 : .73);
            if ((row + col + layer) % 2 === 0) {
              const x = left + .028, r = .024;
              trace([[x-r,y],[x-r,y+.052],[x+r,y+.052],[x+r,y+.009],[x-r,y]], .66, .81);
            }
          }
          if (col < 3) pane(side, left+.012, right-.019, low+.018, high-.068, .028);
        }
        for (const tier of [.367,.516,.674,.805]) {
          trace([[.094,tier],[.37,tier+.021],[.55,tier+.021],[.728,tier+.068],[.878,tier+.068]], 1.06, .82);
        }
        if (layer < 3) pane(side,.864,.972,.405,.703,.044);
      }
      this.counts.push({ lines: this.filaments.count * 6, glass: indices.length });
    }
    this.filaments.upload();
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(position,3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv,2));
    g.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds,1));
    g.setIndex(indices);
    this.glass = new THREE.Mesh(g, eaShader(GLASS_FRAG, { uTime: 0, uReveal: 0, uDrop: eaPatternFront(0), uDecay: 0, uLife: 0 }, GLASS_VERT));
    this.glass.name = 'Babylon · crimson glass spans';
    this.glass.frustumCulled = false; this.glass.renderOrder = -1;
    const inclination = -Math.atan2(EA_PATTERN.depth, EA_PATTERN.height);
    const backdrop = new THREE.PlaneGeometry(EA_PATTERN.halfWidth * 3.48, EA_PATTERN.height * 1.21)
      .rotateX(inclination).translate(0, EA_PATTERN.height * .49, -EA_PATTERN.depth * .63);
    backdrop.setAttribute('aSeed', new THREE.Float32BufferAttribute([4, 4, 4, 4], 1));
    this.air = new THREE.Mesh(backdrop, eaShader(VAULT_AIR_FRAG, {
      uTime: 0, uReveal: 0, uDrop: eaPatternFront(0), uDecay: 0, uLife: 0,
    }, GLASS_VERT, THREE.AdditiveBlending));
    this.air.name = 'Babylon · light through the vault';
    this.air.renderOrder = -3;
    this.root.add(this.air, this.glass, this.filaments.mesh);
  }

  public setQuality(q: GraphicsQuality): void { this.quality = q; }

  public update(reveal: number, recall: number, clock: number, active: boolean): void {
    const m = this.filaments.mesh;
    const count = this.counts[this.quality === 'high' ? 6 : this.quality === 'balanced' ? 4 : 2];
    m.geometry.setDrawRange(0, count.lines);
    this.glass.geometry.setDrawRange(0, count.glass);
    for (const { material: { uniforms: u } } of [m, this.glass, this.air]) {
      u.uReveal.value = eaPatternFront(1 - reveal);
      u.uDrop.value = eaPatternFront(recall);
      u.uTime.value = clock;
      u.uDecay.value = eaEase(recall, 0, .13);
      u.uLife.value = eaEase(reveal, 0, .095);
    }
    this.root.visible = active && reveal > .007 && recall < .997;
  }

  public dispose(): void {
    this.filaments.dispose();
    for (const mesh of [this.glass, this.air]) { mesh.geometry.dispose(); mesh.material.dispose(); }
    this.root.removeFromParent();
  }
}

const hash = (n: number): number => { const x = Math.sin(n * 92.314 + 1.9) * 43758.5453; return x - Math.floor(x); };

/** Jagged branches pull in towards the shaft/tip, with quick, soft pulses.
 * Each packet keeps its geometry during its short lifetime; no full-screen strobe. */
export class EaLightning {
  public readonly mesh: Filaments['mesh'];
  private readonly f = new Filaments(276, true);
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
    u.uLife.value = storm * (.83 + .14 * flashes);
    u.uTime.value = time;
    u.uWidth.value = .055 + .082 * orb;
    this.f.count = 0;
    const arcs = quality === 'high' ? 13 : quality === 'balanced' ? 9 : 6;
    for (let j = 0; j < arcs; j++) {
      const tick = time * (3.9 + j * .31) + j * .64;
      const cycle = Math.floor(tick), age = tick - cycle, seed = j * 9.3 + cycle * .71;
      const a = hash(seed) * Math.PI * 2 + .28 * age, tilt = hash(seed + 1.1);
      const reach = (1.22 + hash(seed + .47) * 4.30) * (.58 + .68 * storm);
      const atTip = j % 3 !== 1 && orb > .16;
      const height = atTip ? 4.03 + orb * .47 : .22 + tilt * 3.60;
      const baseAngle = a + .41 * hash(seed + 7.2);
      this.start.set(Math.cos(baseAngle) * .31, height, Math.sin(baseAngle) * .31);
      this.end.set(Math.cos(a) * reach, Math.max(-1, height + (tilt - .42) * 5.2), Math.sin(a) * reach);
      const pulse = Math.sin(Math.PI * age) ** 2 * (.47 + .51 * hash(seed + 1.7));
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

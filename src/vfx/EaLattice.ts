import * as THREE from 'three';
import type { GraphicsQuality } from '../types/game';
import { EA_PATTERN, eaEase, eaPatternDepth, eaPatternFront, eaPatternRise } from '../spells/EaConfig.ts';
import { EA_NOISE, eaShader } from './EaShaders.ts';

const MASK = /* glsl */ `
  uniform float uReveal, uDrop, uDecay;
  float gate(float y, float seed) {
    float streak = (noise(vec2(seed*.53,y*.18))-.5)*2.3*uDecay;
    float grow = 1.0-smoothstep(uReveal-6.5,uReveal+.7,y);
    float fall = 1.0-smoothstep(uDrop-${EA_PATTERN.band},uDrop+.95,y+streak);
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
    float vein = exp(-edge*edge*(uMode>.5 ? 12.5 : 7.9));
    float corona = exp(-edge*edge*(uMode>.5 ? 2.5 : 3.3))*(1.0-smoothstep(.72,1.0,edge));
    if (uMode>.5) {
      float bolt = (.78*vein+.42*corona)*vWeight*uLife;
      if (bolt<.013) discard;
      vec3 current = mix(vec3(3.4,.018,.065),vec3(5.55,3.38,2.35),pow(vein,1.35));
      gl_FragColor=vec4(current,min(bolt,1.0));
      return;
    }
    float mask = gate(vHeight,vSeed);
    if(mask<.01) discard;
    float packet = mod(vHeight-uTime*29.0+vSeed*2.43,53.0);
    float scan = exp(-abs(packet-26.0)*.47);
    float rim = exp(-abs(vHeight-min(uReveal,uDrop)+1.9)*.56);
    float root = exp(-vHeight*.079);
    float facet = noise(vec2(vSeed*2.61+vHeight*.35,uTime*2.4));
    float jewel = smoothstep(.69,.97,facet) * (.38 + .62*scan);
    float prism = exp(-abs(vSide + .39 - .13*facet)*21.0);
    float level = vWeight * (.69 + .39*scan + .53*rim + .14*root) * (.83 + .17*facet);
    float alpha = (.94*vein+.42*corona+.22*prism)*mask*level*uLife;
    if(alpha<.014) discard;
    vec3 red = mix(vec3(1.38,.008,.046),vec3(3.15,.062,.157),vein);
    vec3 gold = mix(vec3(2.03,.13,.023),vec3(4.36,1.32,.44),vein);
    vec3 color=mix(red,gold, clamp(root*.83+rim*.49,0.0,1.0));
    color += vec3(1.32,.64,.42)*prism*(.20+.54*scan) + vec3(1.25,.87,.83)*jewel*vein;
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
    float packet = exp(-abs(mod(vHeight-uTime*14.0+vSeed*1.79,41.0)-20.0)*.23);
    float stipple = noise(vec2(floor(u*12.0)+vSeed,floor(vHeight*2.5)));
    float trace = pow(.5+.5*sin(u*35.0),14.0)*smoothstep(.67,.91,stipple);
    float vanish = exp(-abs(vHeight-uDrop+1.2)*.69)*uDecay;
    vec3 coal = mix(vec3(.31,.005,.025),vec3(1.52,.029,.095),light);
    vec3 gold = vec3(2.2,.47,.085);
    vec3 col = mix(coal,gold, min(1.0,.14*packet+.21*prismatic+.47*vanish+exp(-vHeight*.17)*.7));
    col += trace*vec3(.49,.11,.052) + packet*prismatic*vec3(1.20,.48,.33);
    float alpha = (.097 + .14*seam + (.05+.15*light)*sheet + .15*packet*prismatic)*mask;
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
    float band=exp(-abs(vHeight-uDrop+2.7)*.43)*uDecay;
    vec3 light=mix(vec3(.89,.016,.098),vec3(2.05,.235,.061),r*.63+band*.33);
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
      uWidth: .129, uTime: 0, uLife: 1, uReveal: 0, uDrop: eaPatternFront(0), uDecay: 0, uMode: Number(transient),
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

type Point = readonly [number, number];
type Trace = (points: readonly Point[], width: number, strength: number) => void;
type Pane = (corners: readonly Point[]) => void;
type Segment = Parameters<Filaments['add']>;

/** Extend the old circuit ends in metres. Each terrace adds more stepped
 * channels and inset boxes; none of the lower fan's primitives are scaled. */
function drawTerraces(layer: number, trace: Trace, pane: Pane): void {
  const { base, tiers } = EA_PATTERN;
  const depthWeight = [1, .82, .79, .58, .55, .44, .40][layer];
  const rootY = base.height * .999;
  const offset = layer ? (layer % 3) * 1.1 + layer * .48 : 0;
  for (const side of [-1, 1]) {
    const rail: Trace = (points, w, s) => trace(points.map(([x,y]) => [side * x,y]), w, s * depthWeight);
    // Exact points on the original 57m fan's outline and five upright traces.
    let end: Point = [.884 * base.halfWidth, rootY];
    let tails: Point[] = Array.from({ length: 5 }, (_, col) => [
      (.122 + col * .152 + .044 + (col % 2) * .024) * base.halfWidth,
      (.973 - ((col + layer * 2) % 4) * .043) * base.height,
    ]);
    for (let i = 0; i < tiers.length; i++) {
      const [crest, halfSpan] = tiers[i];
      const start = end;
      const [lastX,lastY] = start;
      const edge = halfSpan - (layer % 3) * 1.35;
      const y = crest - offset;
      const jog = edge + (edge >= lastX ? -3.5 : 3.5);
      end = [edge-2.6,y];
      rail([start,[lastX,lastY+2.9],[jog,lastY+6.4],[jog,lastY+8.7],
        [edge,lastY+11.2],[edge,y-7.1],[edge-2.6,y-4.7],end], 2.15, .99);
      if (i === tiers.length - 1) rail([end,[edge-8.3,y],[edge-11.0,y-2.8]], 1.73, .94);
      const next: Point[] = [];
      // New outside columns branch from the previous terrace's shoulder.
      // Each uses the same small elbows and inset windows as the original.
      const spacing = layer === 0 ? 6.42 : layer < 3 ? 7.6 : 9.4;
      for (let col = 0, x = 3.2; x + 5.8 < edge; col++, x += spacing) {
        const foot = tails[col] ?? start;
        const top = y - (2.4 + (col+i*3+layer)%4 * 1.71);
        const railX = x + ((col+i)%3-1) * .80;
        const knee = foot[1] + 3.5 + (col+i)%3 * .88;
        const w = col % 2 === 0 ? 4.25 : 5.10;
        const bend = Math.min(top-3.2, knee + 7.7 + (col%3) * 1.85);
        rail([foot,[foot[0],knee-1.7],[railX,knee],[railX,bend],[railX+w,bend+1.78],
          [railX+w,top],[railX-.69,top],[railX-.69,bend+3.3]], col % 2 ? .99 : 1.32, .83 + .07 * (col%3));
        next.push([railX+w,top]);
        if ((col+layer+i) % (layer < 3 ? 2 : 3) === 0) {
          const bottom = Math.min(top-4.15,bend+3.8);
          const a = railX + .71, b = railX + w - .46;
          const bounds: Point[] = [[a,bottom],[b,bottom+.94],[b,top-1.6],[a,top-1.6]];
          rail([...bounds,bounds[0]], .67, .75);
          if (layer < 5) pane(bounds.map(([px,py]) => [px * side,py]));
          rail([[railX-.71,knee+1.09],[railX+1.31,knee+1.09],[railX+1.31,knee+3.4],[railX+3.28,knee+3.4]], .70, .81);
        }
      }
      tails = next;
      const lintel = lastY + (y - lastY) * .46;
      rail([[2.9,lintel-5.1],[edge*.33,lintel-1.95],[edge*.54,lintel-1.95],
        [edge*.72,lintel+2.7],[edge-5.1,lintel+2.7]], 1.08, .91);
      rail([[edge*.44,lintel+1.58],[edge*.58,lintel+1.58],[edge*.67,lintel+4.34]], .63, .79);
    }
  }
  trace([[.094 * base.halfWidth,.98 * base.height],[.094 * base.halfWidth,67],[-1.34,72.2],[-1.34,99],
    [2.22,104.3],[2.22,136],[-1.72,140.6],[-1.72,169],[1.55,173.4],[1.55,207.6-offset],[0,211-offset]], 1.30, .88 * depthWeight);
}

/** The original seven-plane fan, with additional architecture lofted from
 * its circuit ends. The same height mask erases both without moving them. */
export class EaLattice {
  public readonly root = new THREE.Group();
  private readonly filaments = new Filaments(3200, false);
  private readonly terraces: Filaments;
  private readonly glass: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly air: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly highAir: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly counts: { lines: number; upper: number; glass: number }[] = [];
  private quality: GraphicsQuality = 'high';

  constructor() {
    this.root.name = 'Babylon · Mystic Geometric Vault';
    const position: number[] = [], seeds: number[] = [], uv: number[] = [], indices: number[] = [];
    const upper: Segment[] = [];
    const { base } = EA_PATTERN;
    let baseGlassVertices = 0;
    const addPane = (points: readonly Point[], map: (x: number, y: number) => THREE.Vector3, seed: number): void => {
      const start = seeds.length;
      for (const [x,y] of points) {
        const p = map(x,y);
        position.push(p.x,p.y,p.z); seeds.push(seed);
      }
      uv.push(0, 0, 1, 0, 1, 1, 0, 1);
      indices.push(start, start + 1, start + 2, start, start + 2, start + 3);
    };
    const planes = [
      [0, 1.0, 0, 1, 0], [.67, .91, 5, .94, .22], [-.64, .94, 3, .96, -.24],
      [.39, 1.04, 9, .89, .20], [-.38, .98, 10, .88, -.21], [1.04, .86, 13, .95, .055], [-1.08, .88, 14, .94, -.062],
    ];
    for (let layer = 0; layer < planes.length; layer++) {
      const [yaw, span, back, tall, offset] = planes[layer], c = Math.cos(yaw), s = Math.sin(yaw);
      const map = (x: number, y: number): THREE.Vector3 => {
        const width = x * base.halfWidth * span;
        const release = eaEase(y, 0, .27), height = y * base.height * tall;
        return new THREE.Vector3(width * c + offset * release * base.halfWidth,
          height, -y * base.depth - back * release + width * s);
      };
      let stroke = 0;
      const line = (points: number[][], width = .78, strength = .73): void => {
        const seed = layer * 5.83 + stroke++ * .764;
        for (let k = 1; k < points.length; k++) {
          const a = points[k - 1], b = points[k];
          this.filaments.add(map(a[0], a[1]), map(b[0], b[1]), width, strength, seed);
        }
      };
      const pane = (side: number, low: number, high: number, y0: number, y1: number, skew: number): void => {
        const stamp = layer * 7.44 + baseGlassVertices * .36;
        addPane([[side*low,y0],[side*high,y0+skew],[side*high,y1],[side*low,y1-skew]], map, stamp);
        baseGlassVertices += 4;
      };
      line([[0,.002], [0,.94], [.062,.98], [.094,.98]], 1.38, .96);
      for (const side of [-1, 1]) {
        const trace = (points: number[][], w: number, strength: number): void => line(points.map(([x,y]) => [x * side,y]),w,strength);
        // Long columns and terraced walls are the main silhouettes.
        trace([[0,.012],[.534,.213],[.972,.321],[1,.455],[1,.919],[.884,.963],[.884,.999],[.722,.999]], 1.86, .99);
        trace([[0,.029],[.326,.156],[.326,.21],[.856,.356],[.856,.819],[.767,.861],[.767,.962]], 1.24, .93);
        trace([[.866,.558],[.956,.619],[.956,.791],[.881,.796]], .93, .78);
        trace([[.541,.375],[.677,.433],[.677,.739],[.604,.796],[.604,.963],[.467,.963]], 1.29, .83);
        for (let col = 0; col < 5; col++) {
          const x = .122 + col * .152, shoulder = .10 + .032 * col;
          const top = .973 - ((col + layer * 2) % 4) * .043, tooth = .044 + (col % 2) * .024;
          trace([[0,.014 + col*.012],[x*.61,shoulder],[x*.61,shoulder+.053],[x,shoulder+.109],
            [x,top-.077],[x+tooth,top-.035],[x+tooth,top],[x-.066,top],[x-.066,shoulder+.141]], col%2 ? .83 : 1.18, .78 + col*.027);
          for (let band = 0; band < 3; band++) {
            const y = .306 + band * .17 + col % 3 * .026;
            trace([[x-.051,y],[x+.116,y+.039],[x+.116,y+.109],[x+.053,y+.109],[x+.053,y+.063]], .56, .71);
            if ((band + col) % 2 === 0) {
              trace([[x+.116,y+.108],[x+.138,y+.130],[x+.161,y+.129],[x+.161,y+.152]], .71, .81);
              trace([[x-.048,y],[x-.073,y+.014],[x-.08,y-.009],[x-.054,y-.018],[x-.048,y]], .80, .85);
            }
          }
          if (col < 4) {
            const start = .30 + .040 * col;
            trace([[x+.019,start],[x+.129,start+.046],[x+.129,top-.109],[x+.019,top-.109],[x+.019,start]], 1.03, .77);
            pane(side,x+.019,x+.125,start,top-.109,.046);
          }
        }
        for (const tier of [.34,.507,.681,.824]) {
          trace([[.097,tier],[.276,tier+.025],[.531,tier+.025],[.722,tier+.093],[.903,tier+.093]], 1.16, .86);
          trace([[.247,tier-.012],[.419,tier-.012],[.472,tier+.013]], .49, .68);
        }
        if (layer < 3) pane(side,.858,.973,.354,.887,.061);
      }
      const mapUpper = (x: number, y: number): THREE.Vector3 => {
        if (y <= base.height) return map(x / base.halfWidth, y / base.height);
        const width = x * span;
        return new THREE.Vector3(width * c + offset * base.halfWidth,
          y - base.height * (1 - tall), -eaPatternDepth(y) - back + width * s);
      };
      drawTerraces(layer, (points,w,strength) => {
        const seed = 269 + layer * 7.82 + stroke++ * .764;
        for (let i = 1; i < points.length; i++) {
          upper.push([mapUpper(...points[i-1]), mapUpper(...points[i]), w, strength, seed]);
        }
      }, points => addPane(points, mapUpper, 91 + layer * 6.24 + seeds.length * .22));
      this.counts.push({ lines: this.filaments.count * 6, upper: upper.length * 6, glass: indices.length });
    }
    this.filaments.mesh.name = 'Babylon · original geometric fan';
    this.filaments.upload();
    this.terraces = new Filaments(upper.length, false);
    this.terraces.mesh.name = 'Babylon · skyward terraces';
    for (const segment of upper) this.terraces.add(...segment);
    this.terraces.upload();
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(position,3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv,2));
    g.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds,1));
    g.setIndex(indices);
    this.glass = new THREE.Mesh(g, eaShader(GLASS_FRAG, { uTime: 0, uReveal: 0, uDrop: eaPatternFront(0), uDecay: 0, uLife: 0 }, GLASS_VERT));
    this.glass.name = 'Babylon · crimson glass spans';
    this.glass.frustumCulled = false; this.glass.renderOrder = -1;
    const backdrop = new THREE.PlaneGeometry(98, 74).rotateX(-.34).translate(0, 28, -38);
    backdrop.setAttribute('aSeed', new THREE.Float32BufferAttribute([4, 4, 4, 4], 1));
    this.air = new THREE.Mesh(backdrop, eaShader(VAULT_AIR_FRAG, {
      uTime: 0, uReveal: 0, uDrop: eaPatternFront(0), uDecay: 0, uLife: 0,
    }, GLASS_VERT, THREE.AdditiveBlending));
    this.air.name = 'Babylon · light through the vault';
    this.air.renderOrder = -3;
    // Backlight the new reaches separately so the old warm fan keeps its hue.
    const upperSpan = new THREE.PlaneGeometry(149, 172).rotateX(-.44).translate(0, 132, -88);
    upperSpan.setAttribute('aSeed', new THREE.Float32BufferAttribute([12, 12, 12, 12], 1));
    this.highAir = new THREE.Mesh(upperSpan, this.air.material.clone());
    this.highAir.name = 'Babylon · light through the upper terraces';
    this.highAir.renderOrder = -3;
    this.root.add(this.air, this.highAir, this.glass, this.filaments.mesh, this.terraces.mesh);
  }

  public setQuality(q: GraphicsQuality): void { this.quality = q; }

  public update(reveal: number, recall: number, clock: number, active: boolean): void {
    const m = this.filaments.mesh;
    const count = this.counts[this.quality === 'high' ? 6 : this.quality === 'balanced' ? 4 : 2];
    m.geometry.setDrawRange(0, count.lines);
    this.terraces.mesh.geometry.setDrawRange(0, count.upper);
    this.glass.geometry.setDrawRange(0, count.glass);
    const revealY = eaPatternRise(reveal), dropY = eaPatternFront(recall);
    const decay = eaEase(recall, 0, .13), life = eaEase(reveal, 0, .095);
    for (const mesh of [m, this.terraces.mesh, this.glass, this.air, this.highAir]) {
      const u = mesh.material.uniforms;
      u.uReveal.value = revealY;
      u.uDrop.value = dropY;
      u.uTime.value = clock;
      u.uDecay.value = decay;
      u.uLife.value = life * (mesh === this.highAir ? .38 : 1);
    }
    this.root.visible = active && reveal > .007 && recall < .997;
  }

  public dispose(): void {
    this.filaments.dispose(); this.terraces.dispose();
    for (const mesh of [this.glass, this.air, this.highAir]) { mesh.geometry.dispose(); mesh.material.dispose(); }
    this.root.removeFromParent();
  }
}

const hash = (n: number): number => { const x = Math.sin(n * 92.314 + 1.9) * 43758.5453; return x - Math.floor(x); };

/** Jagged branches pull in towards the shaft/tip, with quick, soft pulses.
 * Each packet keeps its geometry during its short lifetime; no full-screen strobe. */
export class EaLightning {
  public readonly mesh: Filaments['mesh'];
  private readonly f = new Filaments(240, true);
  private readonly start = new THREE.Vector3();
  private readonly end = new THREE.Vector3();
  private readonly a = new THREE.Vector3();
  private readonly b = new THREE.Vector3();
  private readonly branch = new THREE.Vector3();

  constructor() { this.mesh = this.f.mesh; this.mesh.name = 'Ea · forked red lightning'; }

  public update(time: number, storm: number, orb: number, angle: number, flashes: number, quality: GraphicsQuality): void {
    this.mesh.visible = storm > .04;
    if (!this.mesh.visible) return;
    const u = this.mesh.material.uniforms;
    u.uLife.value = storm * (.91 + .19 * flashes);
    u.uTime.value = time;
    u.uWidth.value = .073 + .101 * orb;
    this.f.count = 0;
    const arcs = quality === 'high' ? 17 : quality === 'balanced' ? 12 : 8;
    for (let j = 0; j < arcs; j++) {
      const tick = time * (2.8 + j * .21) + j * .616;
      const cycle = Math.floor(tick), age = tick - cycle, seed = j * 9.3 + cycle * .71;
      const major = j % 4 === 0;
      const a = hash(seed) * Math.PI * 2 + Math.sin(angle * .13 + j) * .23 + .41 * age;
      const tilt = hash(seed + 1.1), spin = j % 2 === 0 ? -1 : 1;
      const reach = (1.65 + hash(seed + .47) * 4.72 + (major ? 1.05 : 0)) * (.58 + .61 * storm);
      const atTip = j % 3 === 0 && orb > .11;
      const height = atTip ? 4.10 + orb * .20 : .52 + tilt * 3.26;
      const baseAngle = a + spin * (.55 + .36 * hash(seed + 7.2));
      this.start.set(Math.cos(baseAngle) * .32, height, Math.sin(baseAngle) * .32);
      this.end.set(Math.cos(a) * reach, Math.max(-.75, height + (tilt - .37) * 5.7), Math.sin(a) * reach);
      // In/out envelopes overlap across lanes. The longer main arcs read as
      // moving forks, not a new full-screen flash on every tick.
      const pulse = eaEase(age, 0, .17) * (1 - eaEase(age, .49, 1)) * (.53 + .46 * hash(seed + 1.7));
      const links = major ? 13 : 9;
      this.a.copy(this.start);
      for (let k = 1; k <= links; k++) {
        const n = k / links;
        const bend = Math.sin(n * Math.PI), sway = bend * (.38 + orb * .24 + (major ? .22 : 0));
        const side = spin * (bend * .76 + sway * (hash(seed + k * 4.3) * 2 - 1));
        const radial = (hash(seed + k * 9.3) - .5) * sway * 1.37;
        this.b.copy(this.start).lerp(this.end, n);
        this.b.x += -Math.sin(a) * side + Math.cos(a) * radial;
        this.b.z += Math.cos(a) * side + Math.sin(a) * radial;
        this.b.y += (hash(seed + k * 7.4) - .5) * sway * 2.65;
        const taper = 1 - n * .52;
        this.f.add(this.a, this.b, (major ? 1.72 : .94 + .28 * tilt) * taper, pulse * (.98 - .31 * n), seed);
        if (k === 3 || (major && k === 7)) {
          let from = this.b, to = this.branch;
          for (let fork = 0; fork < 3; fork++) {
            const forkBend = a + spin * (.62 + .52 * hash(seed + k + fork * 2.94));
            const l = reach * (.115 + .082 * hash(seed + k + fork * 1.76));
            to.copy(from);
            to.x += Math.cos(forkBend) * l; to.z += Math.sin(forkBend) * l;
            to.y += (hash(seed + fork * 3.87 + k) - .46) * l * 2.3;
            this.f.add(from, to, (.63 - .13 * fork) * taper, pulse * (.68 - .17 * fork), seed + k);
            from = to; to = to === this.a ? this.branch : this.a;
          }
        }
        this.a.copy(this.b);
      }
    }
    this.f.upload();
  }

  public dispose(): void { this.f.dispose(); }
}

import * as THREE from 'three';
import type { GraphicsQuality } from '../types/game';
import { RibbonTrail } from './RibbonTrail';

/** Caller-owned snapshots. The VFX layer never mutates gameplay state. */
export interface BlueView {
  pos: THREE.Vector3;
  steering: boolean;
  age: number;
  absorbed: number;
  intensity: number;
}

export interface RedChargeView {
  pos: THREE.Vector3;
  direction: THREE.Vector3;
  ratio: number;
  aim?: THREE.Vector3;
}

export interface RedFlightView {
  id: number;
  pos: THREE.Vector3;
  direction: THREE.Vector3;
  charged: boolean;
  age: number;
  life: number;
}

export interface FusionView {
  pos: THREE.Vector3;
  charge: number;
  ready: boolean;
  age: number;
  aim: THREE.Vector3;
}

export interface BeamView {
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  length: number;
  radius: number;
  age: number;
  life: number;
}

export interface CavitySpec {
  point: THREE.Vector3;
  normal: THREE.Vector3;
  direction: THREE.Vector3;
  radius: number;
  crescent: boolean;
  life: number;
}

type ShaderMesh = THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;

const Z = new THREE.Vector3(0, 0, 1);
const Y = new THREE.Vector3(0, 1, 0);

const NOISE = /* glsl */ `
  float hash21(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
  float vnoise(vec2 p){
    vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
    return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x), mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x), f.y);
  }
  float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*vnoise(p); p*=2.03; a*=.5; } return v; }
`;

const PANEL_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vV;
  void main(){
    vUv=uv;
    vec4 mv=modelViewMatrix*vec4(position,1.0);
    vN=normalize(normalMatrix*normal);
    vV=normalize(-mv.xyz);
    gl_Position=projectionMatrix*mv;
  }
`;

const CORE_VERT = /* glsl */ `
  varying vec3 vN;
  varying vec3 vV;
  varying vec3 vP;
  void main(){
    vec4 mv=modelViewMatrix*vec4(position,1.0);
    vN=normalize(normalMatrix*normal);
    vV=normalize(-mv.xyz);
    vP=position;
    gl_Position=projectionMatrix*mv;
  }
`;

function additiveMaterial(
  uniforms: Record<string, THREE.IUniform>,
  frag: string,
  vert = CORE_VERT,
  side: THREE.Side = THREE.FrontSide,
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: vert,
    fragmentShader: frag,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    side,
  });
}

function makeGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.18, 'rgba(255,255,255,0.92)');
  grad.addColorStop(0.46, 'rgba(255,255,255,0.24)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

/* ------------------------------------------------------------------ */
/* BLUE — a cold sink in space                                         */
/* ------------------------------------------------------------------ */
const BLUE_SHELL = /* glsl */ `
  uniform float uTime, uLife, uSteer, uPulse;
  varying vec3 vN, vV, vP;
  ${NOISE}
  void main(){
    float rim = 1.0 - abs(dot(normalize(vN), normalize(vV)));
    float n = fbm(vP.xz*4.2 + vec2(uTime*.8, -uTime*.55));
    float ang = atan(vP.z, vP.x);
    float edge = smoothstep(.52, .93, rim);
    float hotEdge = pow(smoothstep(.8, 1.0, rim), 1.7);
    float filament = pow(.5 + .5*sin(ang*11.0 + n*7.0 - uTime*6.5), 6.0) * smoothstep(.28, .95, rim);
    float halo = pow(rim, 5.0);
    vec3 cold = vec3(.002,.018,.12);
    vec3 ice = vec3(.03,.36,1.0);
    vec3 white = vec3(.55,.88,1.0);
    vec3 col = mix(cold, ice, edge);
    col = mix(col, white, hotEdge*.55 + filament*.22 + uPulse*.06);
    float alpha = (edge*.55 + halo*.34 + filament*.16 + .012) * uLife;
    alpha *= .84 + .16*sin(uTime*7.0 + vP.y*5.0);
    gl_FragColor = vec4(col*(1.05 + uSteer*.18), alpha*.9);
  }
`;

const PARTICLE_VERT = /* glsl */ `
  attribute vec3 aDir;
  attribute float aSeed;
  uniform float uAge, uLife, uSize, uPixel, uInward, uSpread;
  varying float vFade;
  void main(){
    float t = clamp(uAge/uLife, 0.0, 1.0);
    float travel = uInward > .5 ? (1.0 - pow(1.0-t, 2.1)) : pow(t, .72);
    vec3 local = aDir * (uSpread * travel);
    local.x += sin(aSeed*18.0 + uAge*3.1) * .16 * (1.0-t);
    local.y += cos(aSeed*11.0 + uAge*2.4) * .16 * (1.0-t);
    vec4 mv = modelViewMatrix * vec4(local, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixel * (0.55 + aSeed*.9) * (1.0 - t*.72) * (250.0 / max(1.0, -mv.z));
    vFade = (1.0 - t) * (0.45 + aSeed*.55);
  }
`;

const PARTICLE_FRAG = /* glsl */ `
  uniform vec3 uColorA, uColorB;
  uniform float uLife;
  varying float vFade;
  void main(){
    vec2 p = gl_PointCoord*2.0-1.0;
    float d = length(p);
    if(d>1.0) discard;
    float core = smoothstep(1.0, .0, d);
    float streak = pow(max(0.0, 1.0-abs(p.x)*2.3), 2.0);
    vec3 col = mix(uColorA, uColorB, core*.85);
    float a = core*core*vFade*uLife*(.55+streak*.6);
    gl_FragColor = vec4(col*(1.4+core), a);
  }
`;

const RING_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uLife, uTime, uThickness;
  varying vec2 vUv;
  ${NOISE}
  void main(){
    vec2 p = vUv*2.0-1.0;
    float d = length(p);
    float n = fbm(p*5.0 + uTime*.8);
    float inner = .56 + n*.035;
    float ring = smoothstep(inner, inner+uThickness, d) * (1.0-smoothstep(.93,1.0,d));
    float sparks = smoothstep(.9,1.0,n) * smoothstep(.45,.9,d);
    float a = ring*uLife + sparks*.18*uLife;
    if(a<.012) discard;
    gl_FragColor = vec4(uColor*(1.1+ring*.9), a);
  }
`;

const CAVITY_FRAG = /* glsl */ `
  uniform vec3 uRim, uHot;
  uniform float uLife, uTime, uCrescent, uSeed;
  varying vec2 vUv;
  ${NOISE}
  void main(){
    vec2 p = vUv*2.0-1.0;
    float d = length(p);
    if(d>1.0) discard;
    float n = fbm(p*6.0 + uSeed + vec2(uTime*.22, -uTime*.17));
    float hole = 1.0 - smoothstep(.60, .69, d + (n-.5)*.055);
    if(uCrescent > .5){
      vec2 c = p - vec2(.40, .08);
      float bite = 1.0 - smoothstep(.49, .57, length(c) + (n-.5)*.05);
      hole *= 1.0 - bite;
    }
    float rim = smoothstep(.58,.70,d) * (1.0-smoothstep(.91,1.0,d));
    float hot = smoothstep(.64,.71,d) * (1.0-smoothstep(.73,.82,d));
    float cracks = pow(fbm(p*9.0 + uSeed*3.0 - uTime*.12), 2.4) * smoothstep(.45,1.0,d);
    vec3 col = vec3(.002,.0,.006);
    col = mix(col, uRim, rim*.92);
    col += uHot * (hot*.9 + cracks*.62);
    float a = max(hole*.985, rim*.58) * uLife;
    a += cracks*.24*uLife;
    if(a<.012) discard;
    gl_FragColor = vec4(col, min(1.0,a));
  }
`;

/* ------------------------------------------------------------------ */
/* RED — compressed repulsion                                          */
/* ------------------------------------------------------------------ */
const RED_SHELL = /* glsl */ `
  uniform float uTime, uCharge, uLife;
  varying vec3 vN, vV, vP;
  ${NOISE}
  void main(){
    float rim = 1.0 - abs(dot(normalize(vN), normalize(vV)));
    float n = fbm(vP.xz*6.0 + vec2(uTime*2.1, uTime*1.1));
    float veins = smoothstep(.48,.9,n) * (.5+.5*sin(vP.y*15.0 + uTime*10.0 + n*5.0));
    float spots = pow(smoothstep(.62,.92,n), 2.2);
    vec3 dark = vec3(.28,.0,.006);
    vec3 red = vec3(.92,.015,.008);
    vec3 hot = vec3(1.0,.52,.16);
    vec3 col = mix(dark, red, smoothstep(.08,.68,rim));
    col = mix(col, hot, pow(smoothstep(.62,1.0,rim),1.6)*.8 + veins*.45 + spots*.35);
    float a = min(1.0, (.88 + smoothstep(.2,.85,rim)*.28 + veins*.18) * uLife);
    gl_FragColor = vec4(col*(1.05+uCharge*.3), a);
  }
`;

const RED_VOID = /* glsl */ `
  uniform float uTime, uLife;
  varying vec3 vN, vV, vP;
  ${NOISE}
  void main(){
    float rim = 1.0 - abs(dot(normalize(vN), normalize(vV)));
    float n = fbm(vP.xy*6.0 + uTime*.8);
    vec3 col = mix(vec3(0.0), vec3(.09,.002,.008), rim*.55 + n*.1);
    gl_FragColor = vec4(col, uLife);
  }
`;

/* ------------------------------------------------------------------ */
/* PURPLE — imaginary mass                                             */
/* ------------------------------------------------------------------ */
const PURPLE_SHELL = /* glsl */ `
  uniform float uTime, uCharge, uLife;
  varying vec3 vN, vV, vP;
  ${NOISE}
  void main(){
    float rim = 1.0 - abs(dot(normalize(vN), normalize(vV)));
    float n = fbm(vP.xz*3.6 + vec2(uTime*.6, -uTime*.9));
    float spiral = .5+.5*sin(atan(vP.z,vP.x)*6.0 + length(vP)*10.0 - uTime*4.6 + n*5.0);
    float edge = smoothstep(.4,.9,rim);
    float hotEdge = pow(smoothstep(.82,1.0,rim),1.8);
    vec3 deep = vec3(.025,.0,.09);
    vec3 violet = vec3(.34,.02,.92);
    vec3 pink = vec3(.92,.55,1.0);
    vec3 col = mix(deep, violet, edge);
    col = mix(col, pink, hotEdge*.55 + spiral*.18 + uCharge*.08);
    float a = (pow(rim,1.85)*.66 + spiral*.16 + .02) * uLife;
    gl_FragColor = vec4(col*(1.08+uCharge*.42), a*.92);
  }
`;

const RAYS_FRAG = /* glsl */ `
  uniform float uTime, uLife;
  uniform vec3 uColorA, uColorB;
  varying vec2 vUv;
  ${NOISE}
  void main(){
    vec2 p = vUv * 2.0 - 1.0;
    float d = length(p);
    if (d > 1.0) discard;
    float ang = atan(p.y, p.x);
    float n = fbm(p * 4.0 + vec2(uTime * .4, -uTime * .3));
    float rays = pow(.5 + .5 * sin(ang * 23.0 + n * 7.0 - uTime * 3.4), 9.0);
    float rays2 = pow(.5 + .5 * sin(ang * 11.0 - n * 5.0 + uTime * 2.1), 12.0);
    float band = smoothstep(.16, .5, d) * (1.0 - smoothstep(.72, 1.0, d));
    vec3 col = mix(uColorA, uColorB, rays);
    float a = (rays * .38 + rays2 * .22) * band * uLife;
    gl_FragColor = vec4(col * 1.3, a);
  }
`;

const SPIRAL_DISK_FRAG = /* glsl */ `
  uniform float uTime, uLife, uSpin;
  uniform vec3 uColorA, uColorB;
  varying vec2 vUv;
  ${NOISE}
  void main(){
    vec2 p = vUv * 2.0 - 1.0;
    float d = length(p);
    if (d > 1.0) discard;
    float ang = atan(p.y, p.x);
    float n = fbm(p * 3.4 + vec2(uTime * .13, -uTime * .1));
    float arms = .5 + .5 * sin(ang * 3.0 + log(d + .02) * 8.0 - uTime * 2.7 + n * 4.2 + uSpin);
    float arms2 = .5 + .5 * sin(ang * 3.0 - log(d + .02) * 5.4 + uTime * 1.7 - n * 3.1);
    float glow = pow(max(0.0, 1.0 - d), 2.2);
    float edge = smoothstep(1.0, .7, d);
    vec3 col = mix(uColorA, uColorB, clamp(arms * .7 + glow * .5, 0.0, 1.0));
    float base = smoothstep(1.0, .35, d) * .34;
    float a = (base + arms * .30 + arms2 * .16 + glow * .30) * smoothstep(.1, .0, d) * edge * uLife;
    gl_FragColor = vec4(col * (1.1 + glow * 1.6), a);
  }
`;

const SHOCK_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime, uLife, uSeed;
  varying vec3 vN, vV, vP;
  ${NOISE}
  void main(){
    float rim = 1.0 - abs(dot(normalize(vN), normalize(vV)));
    float n = fbm(vP.xz * 4.2 + vec2(uTime * 1.6, uSeed));
    float a = pow(rim, 2.3) * uLife * (.48 + n * .34);
    gl_FragColor = vec4(uColor * (1.25 + rim * 1.5), a);
  }
`;

const BEAM_HALO_FRAG = /* glsl */ `
  uniform float uTime, uLife, uAge;
  uniform vec3 uCore, uEdge;
  varying vec2 vUv;
  varying vec3 vN, vV;
  ${NOISE}
  void main(){
    float y = vUv.y;
    float radial = 1.0 - abs(dot(normalize(vN), normalize(vV)));
    float n = fbm(vec2(vUv.x * 5.0 - uTime * .7, y * 13.0 - uTime * 4.2));
    float body = smoothstep(.98, .2, radial);
    float bands = pow(.5 + .5 * sin(y * 26.0 - uTime * 11.0 + n * 6.0), 4.0);
    float head = smoothstep(0.0, .07, y) * (1.0 - smoothstep(.88, 1.0, y));
    vec3 col = mix(uEdge, uCore, bands * .55 + n * .2);
    float a = (body * (.12 + n * .1) + bands * .11) * uLife * head;
    gl_FragColor = vec4(col, a);
  }
`;

const BEAM_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vN, vV;
  void main(){
    vUv=uv;
    vec4 mv=modelViewMatrix*vec4(position,1.0);
    vN=normalize(normalMatrix*normal);
    vV=normalize(-mv.xyz);
    gl_Position=projectionMatrix*mv;
  }
`;

const BEAM_FRAG = /* glsl */ `
  uniform float uTime, uLife, uAge;
  uniform vec3 uCore, uEdge;
  varying vec2 vUv;
  varying vec3 vN, vV;
  ${NOISE}
  void main(){
    float y = vUv.y;
    float radial = 1.0 - abs(dot(normalize(vN), normalize(vV)));
    float n = fbm(vec2(vUv.x*7.0 - uTime*1.1, y*17.0 - uTime*7.0));
    float head = smoothstep(0.0,.05,y) * (1.0-smoothstep(.94,1.0,y));
    float core = exp(-radial*radial*23.0);
    float shell = exp(-radial*radial*4.4);
    float ribbons = pow(.5+.5*sin(y*40.0 - uTime*18.0 + radial*10.0 + n*8.0), 6.0);
    float travel = smoothstep(.0,.8,y);
    vec3 col = mix(uEdge, uCore, clamp(core*1.25 + ribbons*.24, 0.0, 1.0));
    col += uCore * core * .55;
    float a = (core*1.05 + shell*.58 + ribbons*.18) * uLife * head;
    a *= .58+.42*travel;
    if(a<.012) discard;
    gl_FragColor = vec4(col*(1.08+core*.9), a);
  }
`;

const BEAM_DARK_FRAG = /* glsl */ `
  uniform float uTime, uLife;
  varying vec2 vUv;
  varying vec3 vN, vV;
  ${NOISE}
  void main(){
    float y = vUv.y;
    float radial = 1.0 - abs(dot(normalize(vN), normalize(vV)));
    float n = fbm(vec2(vUv.x*9.0 + uTime*.6, y*21.0 - uTime*2.0));
    float shell = smoothstep(.45,.98,radial);
    float a = shell*uLife*(.72 + n*.25) * smoothstep(0.0,.035,y) * (1.0-smoothstep(.96,1.0,y));
    if(a<.01) discard;
    gl_FragColor = vec4(vec3(.002,.0,.008), a);
  }
`;

interface RingBurst {
  mesh: ShaderMesh;
  age: number;
  life: number;
  maxRadius: number;
}

interface SparkBurst {
  points: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  age: number;
  life: number;
  active: boolean;
}

interface ShockBurst {
  mesh: ShaderMesh;
  age: number;
  life: number;
  maxRadius: number;
}

interface FlashBurst {
  sprite: THREE.Sprite;
  age: number;
  life: number;
  maxSize: number;
}

interface Cavity {
  group: THREE.Group;
  plane: ShaderMesh;
  sleeve: ShaderMesh;
  age: number;
  life: number;
}

interface RedFlightVfx {
  group: THREE.Group;
  core: ShaderMesh;
  shell: ShaderMesh;
  voidMesh: ShaderMesh;
  hot: THREE.Mesh;
  glow: THREE.Sprite;
  trail: RibbonTrail;
  arcs: THREE.LineSegments;
  cone: THREE.Mesh;
  active: boolean;
  seed: number;
}

export class LimitlessVFX {
  public readonly root = new THREE.Group();
  public readonly bluePos = new THREE.Vector3();
  public readonly redPos = new THREE.Vector3();
  public readonly fusionPos = new THREE.Vector3();
  public readonly beamOrigin = new THREE.Vector3();
  public readonly beamDirection = new THREE.Vector3(0, 0, -1);
  public beamLength = 0;

  private quality: GraphicsQuality = 'high';
  private readonly blue = new THREE.Group();
  private readonly blueShell: ShaderMesh;
  private readonly blueCorona: ShaderMesh;
  private readonly blueVoid: THREE.Mesh;
  private readonly blueRing: ShaderMesh;
  private readonly blueRing2: ShaderMesh;
  private readonly blueParticles: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly blueDebris: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly blueLight: THREE.PointLight;
  private readonly blueGlow: THREE.Sprite;
  private readonly blueDiskA: THREE.Mesh;
  private readonly blueDiskB: THREE.Mesh;
  private readonly blueSpiral: ShaderMesh;
  private readonly blueHalo: THREE.Sprite;
  private readonly blueArcsA: THREE.LineSegments;
  private readonly blueArcsB: THREE.LineSegments;
  private readonly blueRim: THREE.Mesh;
  private readonly blueInfall: THREE.LineSegments;
  private readonly blueInfallSeeds: number[] = [];
  private readonly blueVortex: THREE.LineSegments;
  private readonly blueRays: ShaderMesh;
  private readonly blueShards: THREE.InstancedMesh;
  private readonly blueSweepTrail: RibbonTrail;
  private readonly bluePreview = new THREE.Group();
  private readonly bluePreviewCore: THREE.Mesh;
  private readonly bluePreviewRing: ShaderMesh;
  private readonly bluePreviewDrop: THREE.Mesh;
  private readonly blueShardSeeds: number[] = [];

  private readonly redCharge = new THREE.Group();
  private readonly redChargeShell: ShaderMesh;
  private readonly redChargeVoid: ShaderMesh;
  private readonly redChargeRing: ShaderMesh;
  private readonly redChargeRingB: ShaderMesh;
  private readonly redChargeArcs: THREE.LineSegments;
  private readonly redChargeArcsB: THREE.LineSegments;
  private readonly redChargeHot: THREE.Mesh;
  private readonly redChargeGlow: THREE.Sprite;
  private readonly redChargeLight: THREE.PointLight;
  private readonly redSpikes: THREE.Mesh[] = [];
  private readonly redFlightLight: THREE.PointLight;

  private readonly fusion = new THREE.Group();
  private readonly fusionShell: ShaderMesh;
  private readonly fusionVoid: THREE.Mesh;
  private readonly fusionRingA: ShaderMesh;
  private readonly fusionRingB: ShaderMesh;
  private readonly fusionParticles: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly fusionLight: THREE.PointLight;
  private readonly fusionGlow: THREE.Sprite;
  private readonly fusionTorusA: THREE.Mesh;
  private readonly fusionTorusB: THREE.Mesh;
  private readonly fusionTorusC: THREE.Mesh;
  private readonly fusionSpiral: ShaderMesh;
  private readonly fusionHalo: THREE.Sprite;
  private readonly fusionArcsA: THREE.LineSegments;
  private readonly fusionArcsB: THREE.LineSegments;
  private readonly fusionRim: THREE.Mesh;
  private readonly fusionInfall: THREE.LineSegments;
  private readonly fusionInfallSeeds: number[] = [];
  private readonly fusionVortex: THREE.LineSegments;
  private readonly fusionRays: ShaderMesh;
  private readonly fusionShards: THREE.InstancedMesh;
  private readonly fusionShardSeeds: number[] = [];

  private readonly beam = new THREE.Group();
  private readonly beamOuter: ShaderMesh;
  private readonly beamCore: ShaderMesh;
  private readonly beamDark: ShaderMesh;
  private readonly beamHalo: ShaderMesh;
  private readonly beamHead: THREE.Mesh;
  private readonly beamRings: THREE.Mesh[] = [];
  private readonly beamOriginFlare: THREE.Sprite;
  private readonly beamEndFlare: THREE.Sprite;
  private readonly beamLight: THREE.PointLight;
  private readonly beamRibbon: THREE.LineSegments;

  private readonly redAim = new THREE.Group();
  private readonly redAimLine: THREE.Line;
  private readonly redAimReticle: ShaderMesh;
  private readonly fusionAim = new THREE.Group();
  private readonly fusionAimLine: THREE.Line;
  private readonly fusionAimReticle: ShaderMesh;

  private readonly flights: RedFlightVfx[] = [];
  private readonly rings: RingBurst[] = [];
  private readonly sparks: SparkBurst[] = [];
  private readonly shocks: ShockBurst[] = [];
  private readonly flashes: FlashBurst[] = [];
  private readonly cavities: Cavity[] = [];
  private readonly glowTex: THREE.CanvasTexture;
  private readonly cameraQuat = new THREE.Quaternion();
  private readonly tmp = new THREE.Vector3();
  private readonly tmpObj = new THREE.Object3D();
  private readonly tmpQ = new THREE.Quaternion();
  private blueLife = 0;
  private redChargeLife = 0;
  private fusionLife = 0;
  private beamLife = 0;
  private elapsed = 0;
  private mobile = false;
  private readonly scene: THREE.Scene;

  constructor(scene: THREE.Scene, isMobile = false) {
    this.scene = scene;
    this.mobile = isMobile;
    this.root.name = 'Limitless · Blue / Red / Purple';
    scene.add(this.root);
    this.glowTex = makeGlowTexture();

    /* --- BLUE --- */
    this.blue.visible = false;
    this.blue.renderOrder = 4;
    const shellGeo = new THREE.SphereGeometry(1, this.mobile ? 28 : 44, this.mobile ? 20 : 30);
    this.blueShell = new THREE.Mesh(shellGeo, additiveMaterial(
      { uTime: { value: 0 }, uLife: { value: 0 }, uSteer: { value: 0 }, uPulse: { value: 0 } },
      BLUE_SHELL,
    ));
    this.blueShell.renderOrder = 6;
    this.blueShell.material.blending = THREE.NormalBlending;
    this.blueCorona = new THREE.Mesh(new THREE.SphereGeometry(1.55, 28, 20), additiveMaterial(
      { uTime: { value: 0 }, uLife: { value: 0 } },
      /* glsl */ `
        uniform float uTime, uLife;
        varying vec3 vN, vV, vP;
        void main(){
          float rim=1.0-abs(dot(normalize(vN),normalize(vV)));
          float ang=atan(vP.z,vP.x);
          float rays=pow(.5+.5*sin(ang*19.0+uTime*2.4),7.0)*rim;
          float a=(pow(rim,4.0)*.42 + rays*.24)*uLife;
          vec3 col=mix(vec3(.02,.24,1.0), vec3(.62,.9,1.0), pow(rim,3.0));
          gl_FragColor=vec4(col*1.15,a);
        }
      `,
    ));
    this.blueCorona.renderOrder = 5;
    this.blueVoid = new THREE.Mesh(new THREE.SphereGeometry(.66, 24, 18), new THREE.MeshBasicMaterial({
      color: 0x00030a, transparent: true, opacity: 1, depthWrite: false,
    }));
    this.blueVoid.renderOrder = 7;
    this.blueRing = this.makeBillboardRing('blue');
    this.blueRing2 = this.makeBillboardRing('blue');
    this.blueRing2.scale.setScalar(1.42);
    this.blueParticles = this.makeParticleCloud(190, 16.5, true, [0.10, 0.46, 1.0], [0.72, 0.95, 1.0]);
    this.blueDebris = this.makeParticleCloud(70, 14.2, true, [0.22, 0.52, 1.0], [0.82, 0.96, 1.0]);
    this.blueParticles.renderOrder = 6;
    this.blueDebris.renderOrder = 6;
    this.blueLight = new THREE.PointLight(0x1f7dff, 0, 96, 1.8);
    this.blueLight.position.set(0, 0, 0);
    this.blueGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.glowTex, color: 0x0f6cff, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    this.blueGlow.scale.setScalar(6.2);
    this.blueDiskA = this.makeTorus(6.4, .1, 0x67d6ff);
    this.blueDiskB = this.makeTorus(8.0, .07, 0x2f9dff);
    this.blueDiskA.rotation.set(Math.PI / 2 + .24, 0, .18);
    this.blueDiskB.rotation.set(Math.PI / 2 - .3, 0, -.36);
    this.blueShards = this.makeShards(16, .16, 0x7bdcff, this.blueShardSeeds);
    this.blueSpiral = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), additiveMaterial(
      { uTime: { value: 0 }, uLife: { value: 0 }, uSpin: { value: 0 },
        uColorA: { value: new THREE.Color(0x0a58ff) }, uColorB: { value: new THREE.Color(0xa8f4ff) } },
      SPIRAL_DISK_FRAG, PANEL_VERT, THREE.DoubleSide,
    ));
    this.blueSpiral.renderOrder = 4;
    this.blueSpiral.material.blending = THREE.NormalBlending;
    this.blueHalo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.glowTex, color: 0x000308, transparent: true, opacity: 0,
      depthWrite: false, blending: THREE.NormalBlending,
    }));
    this.blueHalo.scale.setScalar(34);
    this.blueHalo.renderOrder = 3;
    this.blueArcsA = this.makeArcs(0x9fe9ff);
    this.blueArcsB = this.makeArcs(0x2f8dff);
    this.blueRim = new THREE.Mesh(
      new THREE.TorusGeometry(1, .03, 6, 64),
      new THREE.MeshBasicMaterial({ color: 0x7fe4ff, transparent: true, opacity: .95, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    this.blueRim.renderOrder = 10;
    this.blueRim.scale.setScalar(5.15);
    this.blueArcsA.scale.setScalar(7.4);
    this.blueArcsB.scale.setScalar(10.6);
    (this.blueArcsA.material as THREE.LineBasicMaterial).opacity = .55;
    (this.blueArcsB.material as THREE.LineBasicMaterial).opacity = .4;
    this.blueInfall = this.makeInfall(this.mobile ? 34 : 78, 0x8fe8ff, this.blueInfallSeeds);
    this.blueVortex = this.makeVortex(6, this.mobile ? 18 : 32, 0x001a5a, 0xd8f8ff);
    this.blueRays = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), additiveMaterial(
      { uTime: { value: 0 }, uLife: { value: 0 },
        uColorA: { value: new THREE.Color(0x0a48ff) }, uColorB: { value: new THREE.Color(0xd4f6ff) } },
      RAYS_FRAG, PANEL_VERT, THREE.DoubleSide,
    ));
    this.blueRays.renderOrder = 12;
    this.blueSweepTrail = new RibbonTrail(this.root as unknown as THREE.Scene, {
      maxPoints: 72, width: .82, maxAge: .62, color: 0x47c8ff, minSpacing: .55,
    });
    this.blueSweepTrail.clear();
    this.bluePreview.visible = false;
    this.bluePreviewCore = new THREE.Mesh(
      new THREE.SphereGeometry(1, 24, 16),
      new THREE.MeshBasicMaterial({
        color: 0x57cbff, transparent: true, opacity: .16, depthWrite: false,
        blending: THREE.AdditiveBlending, wireframe: true,
      }),
    );
    this.bluePreviewCore.renderOrder = 7;
    this.bluePreviewRing = this.makeBillboardRing('blue');
    this.bluePreviewRing.scale.setScalar(7.2);
    this.bluePreviewDrop = new THREE.Mesh(
      new THREE.CylinderGeometry(.16, .42, 1, 8, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x49c4ff, transparent: true, opacity: .2, depthWrite: false,
        blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      }),
    );
    this.bluePreviewDrop.geometry.translate(0, .5, 0);
    this.bluePreviewDrop.renderOrder = 6;
    this.bluePreview.add(this.bluePreviewCore, this.bluePreviewRing, this.bluePreviewDrop);
    this.bluePreview.traverse((o) => { o.frustumCulled = false; });
    this.root.add(this.bluePreview);
    this.blue.add(this.blueHalo, this.blueCorona, this.blueShell, this.blueVoid,
      this.blueRing, this.blueRing2, this.blueDiskA, this.blueDiskB, this.blueShards,
      this.blueArcsA, this.blueArcsB, this.blueRim, this.blueInfall, this.blueVortex, this.blueRays,
      this.blueParticles, this.blueDebris, this.blueLight, this.blueGlow);
    this.blue.traverse((o) => { o.frustumCulled = false; });
    this.root.add(this.blue);

    /* --- RED CHARGE --- */
    this.redCharge.visible = false;
    this.redCharge.renderOrder = 4;
    this.redChargeShell = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 22), additiveMaterial(
      { uTime: { value: 0 }, uCharge: { value: 0 }, uLife: { value: 0 } },
      RED_SHELL,
    ));
    this.redChargeShell.renderOrder = 6;
    this.redChargeShell.material.blending = THREE.NormalBlending;
    this.redChargeVoid = new THREE.Mesh(new THREE.SphereGeometry(.58, 22, 16), additiveMaterial(
      { uTime: { value: 0 }, uLife: { value: 0 } },
      RED_VOID,
    ));
    this.redChargeVoid.renderOrder = 7;
    this.redChargeRing = this.makeBillboardRing('red');
    this.redChargeRingB = this.makeBillboardRing('red');
    this.redChargeRingB.scale.setScalar(2.2);
    this.redChargeArcs = this.makeArcs(0xff2c4c);
    this.redChargeArcsB = this.makeArcs(0xff6a3a);
    this.redChargeArcsB.scale.setScalar(1.45);
    this.redChargeHot = new THREE.Mesh(
      new THREE.SphereGeometry(.5, 20, 14),
      new THREE.MeshBasicMaterial({
        color: 0xffb070, transparent: true, opacity: 0, depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    this.redChargeHot.renderOrder = 9;
    this.redChargeGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.glowTex, color: 0xff2a12, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    this.redChargeGlow.scale.setScalar(13);
    this.redChargeGlow.renderOrder = 5;
    this.redChargeLight = new THREE.PointLight(0xff2038, 0, 58, 1.8);
    const spikeGeo = new THREE.ConeGeometry(.075, 1, 4);
    for (let i = 0; i < 10; i++) {
      const spike = new THREE.Mesh(spikeGeo, new THREE.MeshBasicMaterial({
        color: 0xff2233, transparent: true, opacity: .65, depthWrite: false,
        blending: THREE.AdditiveBlending,
      }));
      spike.renderOrder = 6;
      this.redSpikes.push(spike);
      this.redCharge.add(spike);
    }
    this.redCharge.add(this.redChargeShell, this.redChargeVoid, this.redChargeRing,
      this.redChargeRingB, this.redChargeArcs, this.redChargeArcsB, this.redChargeHot,
      this.redChargeGlow, this.redChargeLight);
    this.redCharge.traverse((o) => { o.frustumCulled = false; });
    this.root.add(this.redCharge);
    this.redFlightLight = new THREE.PointLight(0xff3344, 0, 48, 2);
    this.root.add(this.redFlightLight);

    /* --- FUSION ORB --- */
    this.fusion.visible = false;
    this.fusion.renderOrder = 5;
    this.fusionShell = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 26), additiveMaterial(
      { uTime: { value: 0 }, uCharge: { value: 0 }, uLife: { value: 0 } },
      PURPLE_SHELL,
    ));
    this.fusionShell.renderOrder = 7;
    this.fusionVoid = new THREE.Mesh(new THREE.SphereGeometry(.5, 24, 18), new THREE.MeshBasicMaterial({
      color: 0x020006, transparent: true, depthWrite: false,
    }));
    this.fusionVoid.renderOrder = 8;
    this.fusionRingA = this.makeBillboardRing('purple');
    this.fusionRingB = this.makeBillboardRing('purple');
    this.fusionRingB.scale.setScalar(1.55);
    this.fusionParticles = this.makeParticleCloud(240, 10.5, true, [0.55, 0.16, 1.0], [1.0, 0.9, 1.0]);
    this.fusionParticles.renderOrder = 7;
    this.fusionLight = new THREE.PointLight(0xb45cff, 0, 66, 1.6);
    this.fusionGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.glowTex, color: 0xc07cff, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    this.fusionGlow.scale.setScalar(8.6);
    this.fusionTorusA = this.makeTorus(6.2, .09, 0xca8bff);
    this.fusionTorusB = this.makeTorus(8.2, .06, 0x7a3cff);
    this.fusionTorusC = this.makeTorus(7.1, .045, 0xe0b6ff);
    this.fusionTorusA.rotation.set(Math.PI / 2 + .35, 0, .22);
    this.fusionTorusB.rotation.set(Math.PI / 2 - .4, 0, -.3);
    this.fusionTorusC.rotation.set(.3, .8, Math.PI / 2);
    this.fusionShards = this.makeShards(18, .2, 0xd9a0ff, this.fusionShardSeeds);
    this.fusionSpiral = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), additiveMaterial(
      { uTime: { value: 0 }, uLife: { value: 0 }, uSpin: { value: 0 },
        uColorA: { value: new THREE.Color(0x5a0fbf) }, uColorB: { value: new THREE.Color(0xf0d8ff) } },
      SPIRAL_DISK_FRAG, PANEL_VERT, THREE.DoubleSide,
    ));
    this.fusionSpiral.renderOrder = 6;
    this.fusionSpiral.material.blending = THREE.NormalBlending;
    this.fusionHalo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.glowTex, color: 0x030008, transparent: true, opacity: 0,
      depthWrite: false, blending: THREE.NormalBlending,
    }));
    this.fusionHalo.scale.setScalar(38);
    this.fusionHalo.renderOrder = 4;
    this.fusionArcsA = this.makeArcs(0xe3c4ff);
    this.fusionArcsB = this.makeArcs(0x8a3cff);
    this.fusionRim = new THREE.Mesh(
      new THREE.TorusGeometry(1, .024, 6, 64),
      new THREE.MeshBasicMaterial({ color: 0xf0dcff, transparent: true, opacity: .9, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    this.fusionRim.renderOrder = 10;
    this.fusionRim.scale.setScalar(4.3);
    this.fusionArcsA.scale.setScalar(8.2);
    this.fusionArcsB.scale.setScalar(11.4);
    (this.fusionArcsA.material as THREE.LineBasicMaterial).opacity = .55;
    (this.fusionArcsB.material as THREE.LineBasicMaterial).opacity = .4;
    this.fusionInfall = this.makeInfall(this.mobile ? 38 : 86, 0xe6c8ff, this.fusionInfallSeeds);
    this.fusionVortex = this.makeVortex(6, this.mobile ? 18 : 32, 0x1a0038, 0xffe8ff);
    this.fusionRays = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), additiveMaterial(
      { uTime: { value: 0 }, uLife: { value: 0 },
        uColorA: { value: new THREE.Color(0x4a0aa0) }, uColorB: { value: new THREE.Color(0xffe8ff) } },
      RAYS_FRAG, PANEL_VERT, THREE.DoubleSide,
    ));
    this.fusionRays.renderOrder = 12;
    this.fusion.add(this.fusionHalo, this.fusionShell, this.fusionVoid,
      this.fusionRingA, this.fusionRingB, this.fusionTorusA, this.fusionTorusB, this.fusionTorusC,
      this.fusionShards, this.fusionArcsA, this.fusionArcsB, this.fusionRim, this.fusionInfall, this.fusionVortex, this.fusionRays,
      this.fusionParticles, this.fusionLight, this.fusionGlow);
    this.fusion.traverse((o) => { o.frustumCulled = false; });
    this.root.add(this.fusion);

    /* --- BEAM --- */
    this.beam.visible = false;
    this.beam.renderOrder = 5;
    const tubeGeo = new THREE.CylinderGeometry(1, 1, 1, this.mobile ? 20 : 32, 1, true);
    this.beamOuter = new THREE.Mesh(tubeGeo, additiveMaterial(
      { uTime: { value: 0 }, uLife: { value: 0 }, uAge: { value: 0 }, uCore: { value: new THREE.Color(0xe8c8ff) }, uEdge: { value: new THREE.Color(0x3a00b8) } },
      BEAM_FRAG, BEAM_VERT,
    ));
    this.beamOuter.renderOrder = 7;
    this.beamOuter.material.blending = THREE.NormalBlending;
    // Hollow Purple pierces cover: the corridor is drawn through geometry;
    // ArenaWorld shader-discards a real tunnel through every wall it crosses.
    this.beamOuter.material.depthTest = false;
    this.beamCore = new THREE.Mesh(tubeGeo, additiveMaterial(
      { uTime: { value: 0 }, uLife: { value: 0 }, uAge: { value: 0 }, uCore: { value: new THREE.Color(0xffffff) }, uEdge: { value: new THREE.Color(0xbb7bff) } },
      BEAM_FRAG, BEAM_VERT,
    ));
    this.beamCore.renderOrder = 9;
    this.beamCore.material.depthTest = false;
    this.beamDark = new THREE.Mesh(tubeGeo, new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uLife: { value: 0 } },
      vertexShader: BEAM_VERT,
      fragmentShader: BEAM_DARK_FRAG,
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
    }));
    this.beamDark.renderOrder = 8;
    this.beamDark.material.depthTest = false;
    this.beamHalo = new THREE.Mesh(tubeGeo, additiveMaterial(
      { uTime: { value: 0 }, uLife: { value: 0 }, uAge: { value: 0 }, uCore: { value: new THREE.Color(0xf0c8ff) }, uEdge: { value: new THREE.Color(0x4a00c8) } },
      BEAM_HALO_FRAG, BEAM_VERT, THREE.DoubleSide,
    ));
    this.beamHalo.renderOrder = 6;
    this.beamHalo.material.depthTest = false;
    this.beamHead = new THREE.Mesh(
      new THREE.SphereGeometry(1, 24, 18),
      new THREE.MeshBasicMaterial({
        color: 0xffffff, transparent: true, opacity: 0, depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    this.beamHead.renderOrder = 12;
    for (let i = 0; i < 9; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1, .028, 6, 36),
        new THREE.MeshBasicMaterial({
          color: i % 2 ? 0xffdcff : 0xb05cff, transparent: true, opacity: 0,
          depthWrite: false, blending: THREE.AdditiveBlending,
        }),
      );
      ring.rotation.x = Math.PI / 2;
      ring.renderOrder = 10;
      this.beamRings.push(ring);
      this.beam.add(ring);
    }
    this.beamOriginFlare = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.glowTex, color: 0x7a22ff, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    this.beamOriginFlare.scale.setScalar(16);
    this.beamEndFlare = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.glowTex, color: 0xffffff, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    this.beamEndFlare.scale.setScalar(12);
    this.beamLight = new THREE.PointLight(0xd08cff, 0, 90, 1.6);
    const ribbonGeo = new THREE.BufferGeometry();
    const ribbonPos: number[] = [];
    for (let i = 0; i < 24; i++) {
      const t = i / 23;
      for (let lane = 0; lane < 3; lane++) {
        const a = lane * Math.PI * 2 / 3;
        ribbonPos.push(Math.cos(a) * (3.1 + t * 1.6), t, Math.sin(a) * (3.1 + t * 1.6));
      }
    }
    const ribIdx: number[] = [];
    for (let i = 0; i < 23; i++) {
      for (let lane = 0; lane < 3; lane++) {
        const a = i * 3 + lane;
        ribIdx.push(a, a + 3);
      }
    }
    ribbonGeo.setAttribute('position', new THREE.Float32BufferAttribute(ribbonPos, 3));
    ribbonGeo.setIndex(ribIdx);
    this.beamRibbon = new THREE.LineSegments(ribbonGeo, new THREE.LineBasicMaterial({
      color: 0xffd9ff, transparent: true, opacity: 0, depthWrite: false,
      blending: THREE.AdditiveBlending,
    }));
    this.beamRibbon.renderOrder = 10;
    this.beam.add(this.beamHalo, this.beamDark, this.beamOuter, this.beamCore, this.beamRibbon,
      this.beamOriginFlare, this.beamEndFlare, this.beamHead, this.beamLight);
    this.beam.traverse((o) => { o.frustumCulled = false; });
    this.root.add(this.beam);

    /* --- AIM GUIDES --- */
    const redGuide = this.makeAimGuide('red');
    this.redAimLine = redGuide.line;
    this.redAimReticle = redGuide.reticle;
    this.redAim.add(this.redAimLine, this.redAimReticle);
    this.redAim.visible = false;
    this.redAim.traverse((o) => { o.frustumCulled = false; });
    this.root.add(this.redAim);
    const purpleGuide = this.makeAimGuide('purple');
    this.fusionAimLine = purpleGuide.line;
    this.fusionAimReticle = purpleGuide.reticle;
    this.fusionAim.add(this.fusionAimLine, this.fusionAimReticle);
    this.fusionAim.visible = false;
    this.fusionAim.traverse((o) => { o.frustumCulled = false; });
    this.root.add(this.fusionAim);

    /* --- POOLS --- */
    for (let i = 0; i < 6; i++) this.flights.push(this.makeFlight());
    for (let i = 0; i < 12; i++) this.rings.push(this.makeRingBurst());
    for (let i = 0; i < 10; i++) this.sparks.push(this.makeSparkBurst());
    for (let i = 0; i < 8; i++) this.shocks.push(this.makeShockBurst());
    for (let i = 0; i < 12; i++) {
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.glowTex, color: 0xffffff, transparent: true, opacity: 0,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      sprite.visible = false;
      sprite.renderOrder = 13;
      this.root.add(sprite);
      this.flashes.push({ sprite, age: 0, life: 0, maxSize: 1 });
    }
  }

  private makeTorus(radius: number, tube: number, color: number): THREE.Mesh {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(radius, tube, 8, 72),
      new THREE.MeshBasicMaterial({
        color, transparent: true, opacity: .52, depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    mesh.renderOrder = 7;
    return mesh;
  }

  private makeShards(count: number, size: number, color: number, seeds: number[]): THREE.InstancedMesh {
    const mesh = new THREE.InstancedMesh(
      new THREE.TetrahedronGeometry(size, 0),
      new THREE.MeshBasicMaterial({
        color, transparent: true, opacity: .72, depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
      count,
    );
    mesh.frustumCulled = false;
    mesh.renderOrder = 8;
    for (let i = 0; i < count; i++) {
      seeds.push(Math.random() * Math.PI * 2, .45 + Math.random() * .9, Math.random() * Math.PI * 2);
      const dummy = this.tmpObj;
      dummy.position.set(0, -999, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    return mesh;
  }

  private makeAimGuide(kind: 'red' | 'purple'): { line: THREE.Line; reticle: ShaderMesh } {
    const color = kind === 'red' ? 0xff586d : 0xd9a8ff;
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, -1),
    ]);
    const line = new THREE.Line(geo, new THREE.LineBasicMaterial({
      color, transparent: true, opacity: .34, depthWrite: false,
      blending: THREE.AdditiveBlending,
    }));
    line.renderOrder = 8;
    const reticle = this.makeBillboardRing(kind === 'red' ? 'red' : 'purple');
    reticle.scale.setScalar(2.4);
    reticle.material.uniforms.uLife.value = .36;
    reticle.renderOrder = 9;
    return { line, reticle };
  }

  private makeBillboardRing(kind: 'blue' | 'red' | 'purple'): ShaderMesh {
    const color = kind === 'blue' ? new THREE.Color(0x3fc8ff) : kind === 'red' ? new THREE.Color(0xff2a3a) : new THREE.Color(0x9a4cff);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), additiveMaterial(
      { uColor: { value: color }, uLife: { value: 0 }, uTime: { value: 0 }, uThickness: { value: .09 } },
      RING_FRAG, PANEL_VERT, THREE.DoubleSide,
    ));
    mesh.renderOrder = 8;
    return mesh;
  }

  private makeInfall(count: number, color: number, seeds: number[]): THREE.LineSegments {
    const positions = new Float32Array(count * 6);
    for (let i = 0; i < count; i++) {
      seeds.push(
        Math.random() * Math.PI * 2,
        (Math.random() - .5) * .5,
        .18 + Math.random() * .42,
        Math.random(),
        .8 + Math.random() * 2.8,
      );
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const lines = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({
      color, transparent: true, opacity: .6, depthWrite: false,
      blending: THREE.AdditiveBlending,
    }));
    lines.frustumCulled = false;
    lines.renderOrder = 9;
    lines.visible = false;
    return lines;
  }

  private updateInfall(
    lines: THREE.LineSegments,
    seeds: number[],
    count: number,
    elapsed: number,
    radius: number,
    life: number,
    spin: number,
    opacity: number,
  ): void {
    const attr = lines.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      const a = seeds[i * 5] + spin;
      const yb = seeds[i * 5 + 1];
      const speed = seeds[i * 5 + 2];
      const phase = seeds[i * 5 + 3];
      const len = seeds[i * 5 + 4];
      const t = (phase + elapsed * speed) % 1;
      const r = radius * (1 - t) * (1 - t) + .9;
      const r2 = r + len * (.4 + t * .8);
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      attr.setXYZ(i * 2, ca * r, yb * r * .85, sa * r);
      attr.setXYZ(i * 2 + 1, ca * r2, yb * r2 * .85, sa * r2);
    }
    attr.needsUpdate = true;
    lines.visible = life > .01;
    (lines.material as THREE.LineBasicMaterial).opacity = opacity * life;
  }

  private makeShockBurst(): ShockBurst {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, this.mobile ? 18 : 30, this.mobile ? 12 : 20),
      additiveMaterial(
        { uTime: { value: 0 }, uLife: { value: 0 }, uColor: { value: new THREE.Color(0xffffff) }, uSeed: { value: 0 } },
        SHOCK_FRAG, CORE_VERT, THREE.DoubleSide,
      ),
    ) as ShaderMesh;
    mesh.visible = false;
    mesh.renderOrder = 11;
    this.root.add(mesh);
    return { mesh, age: 0, life: 0, maxRadius: 1 };
  }

  private makeVortex(arms: number, segments: number, color: number, hot: number): THREE.LineSegments {
    const verts = arms * segments * 2;
    const positions = new Float32Array(verts * 3);
    const colors = new Float32Array(verts * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.LineBasicMaterial({
      color: 0xffffff, vertexColors: true, transparent: true, opacity: .9,
      depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const lines = new THREE.LineSegments(geo, mat);
    lines.frustumCulled = false;
    lines.renderOrder = 11;
    lines.visible = false;
    (lines as unknown as { userData: { arms: number; segments: number; hot: THREE.Color; cold: THREE.Color } }).userData = {
      arms, segments, hot: new THREE.Color(hot), cold: new THREE.Color(color),
    };
    return lines;
  }

  private updateVortex(
    lines: THREE.LineSegments,
    elapsed: number,
    radius: number,
    coreR: number,
    life: number,
    spin: number,
  ): void {
    const data = (lines as unknown as { userData: { arms: number; segments: number; hot: THREE.Color; cold: THREE.Color } }).userData;
    const { arms, segments, hot, cold } = data;
    const pos = lines.geometry.getAttribute('position') as THREE.BufferAttribute;
    const col = lines.geometry.getAttribute('color') as THREE.BufferAttribute;
    let v = 0;
    for (let i = 0; i < arms; i++) {
      const base = i / arms * Math.PI * 2;
      for (let j = 0; j < segments; j++) {
        for (let k = 0; k < 2; k++) {
          const t = (j + k) / segments;
          const ang = base + t * 3.9 - elapsed * (.55 + i * .04) + spin;
          const r = coreR + (radius - coreR) * Math.pow(1 - t, 1.32);
          const z = Math.sin(t * Math.PI) * .85 * Math.sin(i * 2.1 + elapsed * .6);
          pos.setXYZ(v, Math.cos(ang) * r, Math.sin(ang) * r * .94, z);
          const fade = Math.pow(t, 1.35);
          col.setXYZ(v, hot.r + (cold.r - hot.r) * fade, hot.g + (cold.g - hot.g) * fade, hot.b + (cold.b - hot.b) * fade);
          v++;
        }
      }
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;
    lines.visible = life > .01;
    (lines.material as THREE.LineBasicMaterial).opacity = .95 * life;
  }

  private makeArcs(color: number): THREE.LineSegments {
    const pos: number[] = [];
    for (let i = 0; i < 42; i++) {
      const a = Math.random() * Math.PI * 2;
      const b = a + (Math.random() - .5) * 1.6;
      const r1 = 1.05 + Math.random() * .7;
      const r2 = r1 + .25 + Math.random() * .55;
      const y1 = (Math.random() - .5) * 1.3;
      const y2 = y1 + (Math.random() - .5) * .6;
      pos.push(Math.cos(a) * r1, y1, Math.sin(a) * r1);
      pos.push(Math.cos(b) * r2, y2, Math.sin(b) * r2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    return new THREE.LineSegments(geo, new THREE.LineBasicMaterial({
      color, transparent: true, opacity: .85, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
  }

  private makeParticleCloud(count: number, spread: number, inward: boolean, a: number[], b: number[]) {
    const dir = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const y = Math.random() * 2 - 1;
      const r = Math.sqrt(1 - y * y);
      dir[i * 3] = Math.cos(theta) * r * spread * (.55 + Math.random() * .45);
      dir[i * 3 + 1] = y * spread * (.45 + Math.random() * .55);
      dir[i * 3 + 2] = Math.sin(theta) * r * spread * (.55 + Math.random() * .45);
      seed[i] = Math.random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(count * 3), 3));
    geo.setAttribute('aDir', new THREE.BufferAttribute(dir, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    const mat = additiveMaterial({
      uAge: { value: 0 }, uLife: { value: 0 }, uSize: { value: 2.2 }, uPixel: { value: Math.min(2, window.devicePixelRatio || 1) },
      uInward: { value: inward ? 1 : 0 }, uSpread: { value: 1 },
      uColorA: { value: new THREE.Color(a[0], a[1], a[2]) },
      uColorB: { value: new THREE.Color(b[0], b[1], b[2]) },
    }, PARTICLE_FRAG, PARTICLE_VERT, THREE.DoubleSide);
    return new THREE.Points(geo, mat);
  }

  private makeFlight(): RedFlightVfx {
    const group = new THREE.Group();
    group.visible = false;
    group.renderOrder = 4;
    const shell = new THREE.Mesh(new THREE.SphereGeometry(1, 26, 18), additiveMaterial(
      { uTime: { value: 0 }, uCharge: { value: 1 }, uLife: { value: 1 } },
      RED_SHELL,
    ));
    shell.renderOrder = 6;
    const voidMesh = new THREE.Mesh(new THREE.SphereGeometry(.55, 20, 14), additiveMaterial(
      { uTime: { value: 0 }, uLife: { value: 1 } },
      RED_VOID,
    ));
    voidMesh.renderOrder = 7;
    const core = new THREE.Mesh(new THREE.SphereGeometry(1.7, 20, 14), additiveMaterial(
      { uTime: { value: 0 }, uLife: { value: .8 } },
      /* glsl */ `
        uniform float uTime,uLife;
        varying vec3 vN,vV,vP;
        void main(){
          float rim=1.0-abs(dot(normalize(vN),normalize(vV)));
          gl_FragColor=vec4(vec3(1.0,.08,.08)*(.6+rim*1.6), pow(rim,2.0)*uLife*.45);
        }
      `,
    ));
    core.renderOrder = 5;
    const arcs = this.makeArcs(0xff3355);
    arcs.scale.setScalar(1.6);
    const trail = new RibbonTrail(this.root as unknown as THREE.Scene, {
      maxPoints: 44, width: 1.25, maxAge: .42, color: 0xff2a4a, minSpacing: .3,
    });
    trail.clear();
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.glowTex, color: 0xff2a12, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    glow.scale.setScalar(7.5);
    glow.renderOrder = 9;
    const hot = new THREE.Mesh(
      new THREE.SphereGeometry(.55, 18, 12),
      new THREE.MeshBasicMaterial({
        color: 0xfff6ec, transparent: true, opacity: .85, depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    hot.renderOrder = 10;
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(.95, 5.4, 14, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xff3355, transparent: true, opacity: .22, depthWrite: false,
        blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      }),
    );
    cone.rotation.x = Math.PI / 2;
    cone.position.z = 2.2;
    cone.renderOrder = 5;
    group.add(core, shell, voidMesh, glow, hot, arcs, cone);
    this.root.add(group);
    group.traverse((o) => { o.frustumCulled = false; });
    return { group, core, shell, voidMesh, hot, glow, trail, arcs, cone, active: false, seed: Math.random() * 10 };
  }

  private makeRingBurst(): RingBurst {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), additiveMaterial(
      { uColor: { value: new THREE.Color(0xffffff) }, uLife: { value: 0 }, uTime: { value: 0 }, uThickness: { value: .1 } },
      RING_FRAG, PANEL_VERT, THREE.DoubleSide,
    ));
    mesh.visible = false;
    mesh.renderOrder = 9;
    this.root.add(mesh);
    return { mesh, age: 0, life: 0, maxRadius: 1 };
  }

  private makeSparkBurst(): SparkBurst {
    const count = this.mobile ? 56 : 120;
    const geo = new THREE.BufferGeometry();
    const dir = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const y = Math.random() * 2 - 1;
      const r = Math.sqrt(1 - y * y);
      const speed = .35 + Math.random() * .65;
      dir[i * 3] = Math.cos(theta) * r * speed;
      dir[i * 3 + 1] = y * speed;
      dir[i * 3 + 2] = Math.sin(theta) * r * speed;
      seed[i] = Math.random();
    }
    geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(count * 3), 3));
    geo.setAttribute('aDir', new THREE.BufferAttribute(dir, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    const mat = additiveMaterial({
      uAge: { value: 0 }, uLife: { value: 0 }, uSize: { value: 3.4 }, uPixel: { value: Math.min(2, window.devicePixelRatio || 1) },
      uInward: { value: 0 }, uSpread: { value: 12 },
      uColorA: { value: new THREE.Color(1, .35, .2) },
      uColorB: { value: new THREE.Color(1, .95, .8) },
    }, PARTICLE_FRAG, PARTICLE_VERT, THREE.DoubleSide);
    const points = new THREE.Points(geo, mat);
    points.visible = false;
    points.renderOrder = 11;
    this.root.add(points);
    return { points, age: 0, life: 0, active: false };
  }

  public setQuality(quality: GraphicsQuality): void {
    this.quality = quality;
    const visible = quality === 'high' ? 190 : quality === 'balanced' ? 120 : 58;
    this.blueParticles.geometry.setDrawRange(0, visible);
    this.blueDebris.geometry.setDrawRange(0, Math.max(24, Math.floor(visible * .38)));
    this.fusionParticles.geometry.setDrawRange(0, Math.min(240, visible + 40));
  }

  public setBluePreview(pos: THREE.Vector3 | null, camera: THREE.PerspectiveCamera, dt: number): void {
    this.bluePreview.visible = !!pos;
    if (!pos) return;
    this.bluePreview.position.copy(pos);
    const pulse = 1 + Math.sin(this.elapsed * 3.6) * .07;
    this.bluePreviewCore.scale.setScalar(3.6 * pulse);
    this.bluePreviewCore.rotation.y += dt * .8;
    (this.bluePreviewCore.material as THREE.MeshBasicMaterial).opacity = .26 + Math.sin(this.elapsed * 5.1) * .05;
    this.bluePreviewRing.material.uniforms.uTime.value = this.elapsed;
    this.bluePreviewRing.material.uniforms.uLife.value = .46 + Math.sin(this.elapsed * 4.2) * .08;
    this.bluePreviewRing.quaternion.copy(camera.quaternion);
    this.bluePreviewRing.rotation.z += this.elapsed * .001;
    this.bluePreviewRing.scale.setScalar(10.5 + Math.sin(this.elapsed * 3.1) * .45);
    const dropHeight = Math.max(.5, pos.y);
    this.bluePreviewDrop.visible = pos.y > 1.4;
    this.bluePreviewDrop.position.y = -pos.y;
    this.bluePreviewDrop.scale.set(1, dropHeight, 1);
    (this.bluePreviewDrop.material as THREE.MeshBasicMaterial).opacity = .1 + Math.sin(this.elapsed * 3.4) * .03;
  }

  public setBlue(view: BlueView | null, camera: THREE.PerspectiveCamera, dt: number): void {
    const active = !!view && view.intensity > .001;
    if (!view || !active) {
      this.blueLife = Math.max(0, this.blueLife - dt * 2.4);
      this.blue.visible = this.blueLife > 0.01;
      this.blueSweepTrail.clear();
      if (this.blueLife > 0.01) {
        this.blueShell.material.uniforms.uLife.value = this.blueLife;
        this.blueCorona.material.uniforms.uLife.value = this.blueLife;
        this.blueGlow.material.opacity = this.blueLife * .24;
        this.blueLight.intensity = 8 * this.blueLife;
        (this.blueDiskA.material as THREE.MeshBasicMaterial).opacity = .44 * this.blueLife;
        (this.blueDiskB.material as THREE.MeshBasicMaterial).opacity = .34 * this.blueLife;
        (this.blueShards.material as THREE.MeshBasicMaterial).opacity = .6 * this.blueLife;
        this.blueSpiral.material.uniforms.uLife.value = this.blueLife;
        this.blueSpiral.material.uniforms.uTime.value = this.elapsed;
        this.blueHalo.material.opacity = .16 * this.blueLife;
        (this.blueArcsA.material as THREE.LineBasicMaterial).opacity = .3 * this.blueLife;
        (this.blueArcsB.material as THREE.LineBasicMaterial).opacity = .22 * this.blueLife;
        (this.blueRim.material as THREE.MeshBasicMaterial).opacity = .8 * this.blueLife;
        this.blueVortex.visible = false;
        this.blueInfall.visible = false;
      } else {
        this.blueInfall.visible = false;
      }
      return;
    }
    this.blue.visible = true;
    this.blueLife = THREE.MathUtils.lerp(this.blueLife, 1, 1 - Math.exp(-8 * dt));
    this.bluePos.copy(view.pos);
    this.blue.position.copy(view.pos);
    const breath = Math.sin(this.elapsed * 4.4) * .05;
    this.blueShell.scale.setScalar(7.1 + breath * 1.3);
    this.blueCorona.scale.setScalar(9.2 + breath * 2.1);
    this.blueVoid.scale.setScalar(8.6 + Math.sin(this.elapsed * 6.4) * .18);
    this.blueRim.scale.setScalar(6.7 + Math.sin(this.elapsed * 4.1) * .07);
    this.blueRim.quaternion.copy(camera.quaternion);
    this.blueShell.material.uniforms.uTime.value = this.elapsed;
    this.blueShell.material.uniforms.uLife.value = this.blueLife * view.intensity;
    this.blueShell.material.uniforms.uSteer.value = view.steering ? 1 : 0;
    this.blueShell.material.uniforms.uPulse.value = view.steering ? 1 : .25;
    (this.blueCorona.material as THREE.ShaderMaterial).uniforms.uTime.value = this.elapsed;
    (this.blueCorona.material as THREE.ShaderMaterial).uniforms.uLife.value = this.blueLife * view.intensity;
    this.blueRing.material.uniforms.uTime.value = this.elapsed;
    this.blueRing.material.uniforms.uLife.value = this.blueLife * .72;
    this.blueRing.scale.setScalar(11.8 + Math.sin(this.elapsed * 3.1) * .3);
    this.blueRing2.material.uniforms.uTime.value = this.elapsed + 4;
    this.blueRing2.material.uniforms.uLife.value = this.blueLife * .42;
    this.blueRing2.scale.setScalar(16.4 + Math.sin(this.elapsed * 2.2) * .5);
    this.cameraQuat.copy(camera.quaternion);
    this.blueRing.quaternion.copy(this.cameraQuat);
    this.blueRing.rotation.z += this.elapsed * .8;
    this.blueRing2.quaternion.copy(this.cameraQuat);
    this.blueRing2.rotation.z -= this.elapsed * 1.2;
    this.blueDiskA.rotation.z += dt * 1.6;
    this.blueDiskB.rotation.z -= dt * 1.05;
    (this.blueDiskA.material as THREE.MeshBasicMaterial).opacity = .5;
    (this.blueDiskB.material as THREE.MeshBasicMaterial).opacity = .38;
    const bs = this.blueSpiral.material.uniforms;
    bs.uTime.value = this.elapsed;
    bs.uLife.value = this.blueLife * (.85 + view.absorbed * .012);
    bs.uSpin.value = this.elapsed * .35;
    this.blueSpiral.rotation.set(Math.PI * .46, .2, this.elapsed * (.14 + (view.steering ? .32 : 0)));
    this.blueSpiral.scale.setScalar(19 + view.absorbed * .24 + Math.sin(this.elapsed * 1.7) * .5);
    this.blueHalo.position.set(0, 0, 0);
    this.blueHalo.material.opacity = .64 * this.blueLife;
    this.blueHalo.scale.setScalar(54 + view.absorbed * .5 + Math.sin(this.elapsed * 2.2) * 1.4);
    this.blueArcsA.rotation.y += dt * 1.1;
    this.blueArcsA.rotation.z -= dt * .7;
    this.blueArcsB.rotation.y -= dt * .8;
    this.blueArcsB.rotation.x += dt * .5;
    this.blueArcsA.scale.setScalar(7.4 + Math.sin(this.elapsed * 2.4) * .35);
    this.blueArcsB.scale.setScalar(10.0 + Math.sin(this.elapsed * 1.8) * .45);
    (this.blueArcsA.material as THREE.LineBasicMaterial).opacity = .5 * this.blueLife;
    (this.blueArcsB.material as THREE.LineBasicMaterial).opacity = .38 * this.blueLife;
    this.updateInfall(this.blueInfall, this.blueInfallSeeds, this.blueInfallSeeds.length / 5,
      this.elapsed + view.age * .35, 20.0, this.blueLife, this.elapsed * .55, .9);
    this.blueVortex.quaternion.copy(camera.quaternion);
    this.updateVortex(this.blueVortex, this.elapsed + view.age * .3, 19.5, 5.6, this.blueLife, view.steering ? 1.2 : 0);
    this.blueVortex.scale.setScalar(1 + Math.sin(this.elapsed * 4.6) * .025);
    this.blueRays.quaternion.copy(camera.quaternion);
    this.blueRays.rotation.z += dt * (.3 + (view.steering ? .5 : 0));
    this.blueRays.material.uniforms.uTime.value = this.elapsed;
    this.blueRays.material.uniforms.uLife.value = this.blueLife * .5;
    this.blueRays.scale.setScalar(23 + view.absorbed * .25 + Math.sin(this.elapsed * 3.4) * .7);
    const shardMat = this.blueShards.material as THREE.MeshBasicMaterial;
    shardMat.opacity = .74;
    for (let i = 0; i < this.blueShards.count; i++) {
      const speed = this.blueShardSeeds[i * 3];
      const drift = this.blueShardSeeds[i * 3 + 1];
      const tilt = this.blueShardSeeds[i * 3 + 2];
      const t = (view.age * (.09 + drift * .05) + speed * .13 + tilt * .07) % 1;
      const a = this.elapsed * (.55 + drift * .95) + speed;
      const r = 1.4 + 9.4 * Math.pow(1 - t, 1.7);
      const y = Math.sin(this.elapsed * 1.4 + tilt * 2.3) * 1.15 * (1 - t);
      this.tmpObj.position.set(Math.cos(a) * r, y, Math.sin(a) * r * .82);
      this.tmpObj.rotation.set(a * 1.4, tilt, a);
      this.tmpObj.scale.setScalar(.25 + (1 - t) * .85);
      this.tmpObj.updateMatrix();
      this.blueShards.setMatrixAt(i, this.tmpObj.matrix);
    }
    this.blueShards.instanceMatrix.needsUpdate = true;
    if (view.steering) {
      this.blueSweepTrail.addPoint(view.pos);
      this.blueSweepTrail.setFade(.82);
      this.blueSweepTrail.update(dt, camera.position);
    } else {
      this.blueSweepTrail.clear();
    }
    const pointMat = this.blueParticles.material as THREE.ShaderMaterial;
    pointMat.uniforms.uAge.value = view.age;
    pointMat.uniforms.uLife.value = this.blueLife;
    pointMat.uniforms.uSpread.value = 1.3;
    const debrisMat = this.blueDebris.material as THREE.ShaderMaterial;
    debrisMat.uniforms.uAge.value = view.age + 1.7;
    debrisMat.uniforms.uLife.value = this.blueLife;
    debrisMat.uniforms.uSpread.value = 1.15;
    this.blueLight.intensity = (9 + view.absorbed * .9) * this.blueLife * (this.quality === 'lite' ? .4 : 1);
    this.blueGlow.material.opacity = this.blueLife * (.05 + view.absorbed * .002);
    this.blueGlow.scale.setScalar(11 + view.absorbed * .1 + Math.sin(this.elapsed * 5.1) * .5);
  }

  public setRedCharge(view: RedChargeView | null, camera: THREE.PerspectiveCamera, dt: number): void {
    const active = !!view;
    this.redCharge.visible = active;
    if (!view) {
      this.redChargeLife = Math.max(0, this.redChargeLife - dt * 4);
      this.redAim.visible = false;
      return;
    }
    this.redChargeLife = THREE.MathUtils.lerp(this.redChargeLife, 1, 1 - Math.exp(-10 * dt));
    this.redPos.copy(view.pos);
    this.redCharge.position.copy(view.pos);
    this.redChargeShell.material.uniforms.uTime.value = this.elapsed;
    this.redChargeShell.material.uniforms.uLife.value = this.redChargeLife;
    this.redChargeShell.material.uniforms.uCharge.value = view.ratio;
    const scale = 1.9 + view.ratio * 2.7;
    this.redChargeShell.scale.setScalar(scale);
    this.redChargeVoid.scale.setScalar(scale * .8);
    this.redChargeRing.material.uniforms.uTime.value = this.elapsed;
    this.redChargeRing.material.uniforms.uLife.value = this.redChargeLife * (.2 + view.ratio * .4);
    this.redChargeRing.quaternion.copy(camera.quaternion);
    this.redChargeRing.rotation.z -= this.elapsed * 1.9;
    this.redChargeRing.scale.setScalar(2.6 + view.ratio * 3.4);
    this.redChargeRingB.material.uniforms.uTime.value = this.elapsed + 2.3;
    this.redChargeRingB.material.uniforms.uLife.value = this.redChargeLife * (.14 + view.ratio * .3);
    this.redChargeRingB.quaternion.copy(camera.quaternion);
    this.redChargeRingB.rotation.z += this.elapsed * 1.25;
    this.redChargeRingB.scale.setScalar(6.2 - view.ratio * 2.4 + Math.sin(this.elapsed * 4.4) * .2);
    this.redChargeArcs.rotation.y += dt * (1.5 + view.ratio * 4);
    this.redChargeArcs.rotation.z -= dt * 2.4;
    this.redChargeArcs.scale.setScalar(scale);
    (this.redChargeArcs.material as THREE.LineBasicMaterial).opacity = .35 + view.ratio * .6;
    this.redChargeArcsB.rotation.y -= dt * (2.2 + view.ratio * 5.5);
    this.redChargeArcsB.rotation.x += dt * 1.7;
    this.redChargeArcsB.scale.setScalar(scale * (1.35 + view.ratio * .5));
    (this.redChargeArcsB.material as THREE.LineBasicMaterial).opacity = .2 + view.ratio * .5;
    this.redChargeHot.scale.setScalar(.3 + view.ratio * .8);
    (this.redChargeHot.material as THREE.MeshBasicMaterial).opacity = this.redChargeLife * (.12 + view.ratio * .22);
    this.redChargeGlow.scale.setScalar(12 + view.ratio * 9 + Math.sin(this.elapsed * 6.3) * .5);
    this.redChargeGlow.material.opacity = this.redChargeLife * (.3 + view.ratio * .28);
    for (let i = 0; i < this.redSpikes.length; i++) {
      const spike = this.redSpikes[i];
      const a = i / this.redSpikes.length * Math.PI * 2 + this.elapsed * .6;
      const tilt = (i % 2 ? 1 : -1) * (.25 + view.ratio * .55);
      spike.position.set(Math.cos(a) * scale * .92, Math.sin(a * 1.7) * scale * .28, Math.sin(a) * scale * .92);
      spike.lookAt(this.redCharge.position.clone().add(spike.position.clone().multiplyScalar(2)));
      spike.scale.set(1.4 + view.ratio * 1.2, .5 + view.ratio * 1.05, 1.4 + view.ratio * 1.2);
      spike.rotation.z += tilt * .1;
    }
    this.redChargeLight.intensity = (12 + view.ratio * 34) * this.redChargeLife * (this.quality === 'lite' ? .4 : 1);
    this.redAim.visible = !!view.aim;
    if (view.aim) {
      this.redAim.position.copy(view.pos);
      this.updateAimLine(this.redAimLine, this.tmp.copy(view.aim).sub(view.pos));
      this.redAimReticle.position.copy(this.tmp);
      this.redAimReticle.quaternion.copy(camera.quaternion);
      this.redAimReticle.material.uniforms.uTime.value = this.elapsed;
      this.redAimReticle.material.uniforms.uLife.value = .26 + view.ratio * .3;
      this.redAimReticle.scale.setScalar(2.1 + view.ratio * .9);
      (this.redAimLine.material as THREE.LineBasicMaterial).opacity = .18 + view.ratio * .3;
    }
  }

  public setRedFlights(flights: RedFlightView[], camera: THREE.PerspectiveCamera, dt: number): void {
    for (let i = 0; i < this.flights.length; i++) {
      const vfx = this.flights[i];
      const view = flights[i];
      if (!view) {
        if (vfx.active) {
          vfx.active = false;
          vfx.group.visible = false;
          vfx.trail.setFade(0);
          vfx.trail.clear();
        }
        continue;
      }
      if (!vfx.active) {
        vfx.active = true;
        vfx.group.visible = true;
        vfx.trail.clear();
      }
      const fade = 1 - THREE.MathUtils.clamp(view.age / view.life, 0, 1);
      vfx.group.position.copy(view.pos);
      vfx.group.lookAt(this.tmp.copy(view.pos).add(view.direction));
      vfx.group.scale.setScalar((view.charged ? 2.35 : 1.45) * (.8 + fade * .2));
      vfx.trail.addPoint(view.pos);
      vfx.trail.setFade(.9);
      vfx.trail.update(dt, camera.position);
      const shell = vfx.shell.material.uniforms;
      shell.uTime.value = this.elapsed + vfx.seed;
      shell.uLife.value = fade;
      shell.uCharge.value = view.charged ? 1 : .6;
      const voidMat = vfx.voidMesh.material.uniforms;
      voidMat.uTime.value = this.elapsed;
      voidMat.uLife.value = fade;
      vfx.core.material.uniforms.uTime.value = this.elapsed;
      vfx.core.material.uniforms.uLife.value = fade * .8;
      (vfx.arcs.material as THREE.LineBasicMaterial).opacity = fade * .75;
      vfx.arcs.rotation.z += dt * 5.5;
      (vfx.cone.material as THREE.MeshBasicMaterial).opacity = fade * (view.charged ? .3 : .18);
      vfx.cone.scale.setScalar(view.charged ? 1.25 : .9);
      (vfx.hot.material as THREE.MeshBasicMaterial).opacity = fade * (view.charged ? 1 : .75);
      vfx.hot.scale.setScalar(view.charged ? 1.35 : .95);
      vfx.glow.material.opacity = fade * (view.charged ? .6 : .38);
      vfx.glow.scale.setScalar(view.charged ? 10.5 : 7.2);
    }
    let lit: RedFlightView | null = null;
    for (const f of flights) {
      if (f.age < f.life) { lit = f; break; }
    }
    if (lit) {
      this.redFlightLight.position.copy(lit.pos);
      this.redFlightLight.intensity = (lit.charged ? 30 : 14) * (1 - lit.age / lit.life) * (this.quality === 'lite' ? .35 : 1);
    } else {
      this.redFlightLight.intensity = 0;
    }
  }

  public setFusion(view: FusionView | null, camera: THREE.PerspectiveCamera, dt: number): void {
    this.fusion.visible = !!view;
    this.fusionAim.visible = !!view;
    if (!view) {
      this.fusionLife = Math.max(0, this.fusionLife - dt * 3);
      return;
    }
    this.fusionLife = THREE.MathUtils.lerp(this.fusionLife, 1, 1 - Math.exp(-9 * dt));
    this.fusionPos.copy(view.pos);
    this.fusion.position.copy(view.pos);
    this.fusionShell.material.uniforms.uTime.value = this.elapsed;
    this.fusionShell.material.uniforms.uLife.value = this.fusionLife;
    this.fusionShell.material.uniforms.uCharge.value = view.charge;
    this.fusionShell.scale.setScalar(5.9 + view.charge * 1.9 + (view.ready ? Math.sin(this.elapsed * 8.5) * .16 : 0));
    this.fusionVoid.scale.setScalar(9.4 + view.charge * 2.5);
    this.fusionRim.scale.setScalar(5.6 + view.charge * 1.7 + (view.ready ? Math.sin(this.elapsed * 8.5) * .09 : 0));
    this.fusionRim.quaternion.copy(camera.quaternion);
    this.fusionRingA.material.uniforms.uTime.value = this.elapsed;
    this.fusionRingA.material.uniforms.uLife.value = this.fusionLife * (.42 + view.charge * .28);
    this.fusionRingB.material.uniforms.uTime.value = this.elapsed + 3;
    this.fusionRingB.material.uniforms.uLife.value = this.fusionLife * (.2 + view.charge * .2);
    this.fusionRingA.quaternion.copy(camera.quaternion);
    this.fusionRingB.quaternion.copy(camera.quaternion);
    this.fusionRingA.rotation.z += this.elapsed * .9;
    this.fusionRingB.rotation.z -= this.elapsed * 1.4;
    this.fusionRingA.scale.setScalar(10.0 + view.charge * 2.6);
    this.fusionRingB.scale.setScalar(14.2 + view.charge * 3.6);
    this.fusionTorusA.rotation.z += dt * 1.5;
    this.fusionTorusB.rotation.z -= dt * 1.1;
    this.fusionTorusC.rotation.x += dt * .9;
    this.fusionTorusC.rotation.y -= dt * 1.3;
    (this.fusionTorusA.material as THREE.MeshBasicMaterial).opacity = .48 + view.charge * .2;
    (this.fusionTorusB.material as THREE.MeshBasicMaterial).opacity = .34 + view.charge * .16;
    (this.fusionTorusC.material as THREE.MeshBasicMaterial).opacity = .28 + view.charge * .18;
    (this.fusionRim.material as THREE.MeshBasicMaterial).opacity = this.fusionLife * (.72 + view.charge * .28);
    const fs = this.fusionSpiral.material.uniforms;
    fs.uTime.value = this.elapsed;
    fs.uLife.value = this.fusionLife * (.8 + view.charge * .22);
    fs.uSpin.value = this.elapsed * .5 + view.charge * 2.4;
    this.fusionSpiral.rotation.set(Math.PI * .47, -.18, this.elapsed * (.18 + view.charge * .4));
    this.fusionSpiral.scale.setScalar(25 + view.charge * 10 + (view.ready ? Math.sin(this.elapsed * 8.5) * 1.2 : 0));
    this.fusionHalo.material.opacity = .34 * this.fusionLife;
    this.fusionHalo.scale.setScalar(66 + view.charge * 15 + Math.sin(this.elapsed * 3.1) * 1.8);
    this.fusionArcsA.rotation.y += dt * 1.3;
    this.fusionArcsA.rotation.z -= dt * .9;
    this.fusionArcsB.rotation.y -= dt * .95;
    this.fusionArcsB.rotation.x += dt * .65;
    this.fusionArcsA.scale.setScalar(8.2 + Math.sin(this.elapsed * 2.6) * .4);
    this.fusionArcsB.scale.setScalar(11.4 + Math.sin(this.elapsed * 1.9) * .6);
    (this.fusionArcsA.material as THREE.LineBasicMaterial).opacity = .48 * this.fusionLife;
    (this.fusionArcsB.material as THREE.LineBasicMaterial).opacity = .36 * this.fusionLife;
    this.updateInfall(this.fusionInfall, this.fusionInfallSeeds, this.fusionInfallSeeds.length / 5,
      this.elapsed + view.age * .4, 24, this.fusionLife, this.elapsed * .7, .72);
    this.fusionVortex.quaternion.copy(camera.quaternion);
    this.updateVortex(this.fusionVortex, this.elapsed + view.age * .3, 21.5, 5.8,
      this.fusionLife, view.ready ? 2.4 : 0);
    this.fusionVortex.scale.setScalar(1 + Math.sin(this.elapsed * 5.1) * .03);
    this.fusionRays.quaternion.copy(camera.quaternion);
    this.fusionRays.rotation.z -= dt * (.35 + view.charge * .6);
    this.fusionRays.material.uniforms.uTime.value = this.elapsed;
    this.fusionRays.material.uniforms.uLife.value = this.fusionLife * (.42 + view.charge * .16);
    this.fusionRays.scale.setScalar(25 + view.charge * 7 + Math.sin(this.elapsed * 4.1) * .8);
    for (let i = 0; i < this.fusionShards.count; i++) {
      const drift = this.fusionShardSeeds[i * 3 + 1];
      const seed = this.fusionShardSeeds[i * 3 + 2];
      const t = (view.age * (.1 + drift * .06) * (1 + view.charge) + seed * .11) % 1;
      const a = this.fusionShardSeeds[i * 3] + this.elapsed * (.65 + drift * .8);
      const r = 1.6 + (8.6 + view.charge * 1.8) * Math.pow(1 - t, 1.65);
      this.tmpObj.position.set(Math.cos(a) * r, Math.sin(this.elapsed * 1.7 + a) * 1.25 * (1 - t), Math.sin(a) * r * .8);
      this.tmpObj.rotation.set(a * 1.2, a, a * .7);
      this.tmpObj.scale.setScalar(.3 + (1 - t) * .8);
      this.tmpObj.updateMatrix();
      this.fusionShards.setMatrixAt(i, this.tmpObj.matrix);
    }
    this.fusionShards.instanceMatrix.needsUpdate = true;
    (this.fusionShards.material as THREE.MeshBasicMaterial).opacity = .62 + view.charge * .2;
    const pmat = this.fusionParticles.material as THREE.ShaderMaterial;
    pmat.uniforms.uAge.value = view.age;
    pmat.uniforms.uLife.value = this.fusionLife;
    pmat.uniforms.uSpread.value = 1.25;
    this.fusionLight.intensity = (12 + view.charge * 28) * this.fusionLife * (this.quality === 'lite' ? .4 : 1);
    this.fusionGlow.material.opacity = this.fusionLife * (.25 + view.charge * .22);
    this.fusionGlow.scale.setScalar(38 + view.charge * 14 + Math.sin(this.elapsed * 6.2) * 1.8);
    this.fusionAim.position.copy(view.pos);
    this.updateAimLine(this.fusionAimLine, this.tmp.copy(view.aim).sub(view.pos));
    this.fusionAimReticle.position.copy(this.tmp);
    this.fusionAimReticle.quaternion.copy(camera.quaternion);
    this.fusionAimReticle.material.uniforms.uTime.value = this.elapsed;
    this.fusionAimReticle.material.uniforms.uLife.value = .3 + view.charge * .34;
    this.fusionAimReticle.scale.setScalar(2.6 + view.charge * 2.2 + (view.ready ? Math.sin(this.elapsed * 7) * .3 : 0));
    (this.fusionAimLine.material as THREE.LineBasicMaterial).opacity = .2 + view.charge * .3;
  }

  private updateAimLine(line: THREE.Line, delta: THREE.Vector3): void {
    const attr = line.geometry.getAttribute('position') as THREE.BufferAttribute;
    attr.setXYZ(0, 0, 0, 0);
    attr.setXYZ(1, delta.x, delta.y, delta.z);
    attr.needsUpdate = true;
  }

  public setBeam(view: BeamView | null, camera: THREE.PerspectiveCamera, dt: number): void {
    this.beam.visible = !!view;
    if (!view) {
      this.beamLife = Math.max(0, this.beamLife - dt * 4);
      this.beam.visible = this.beamLife > .01;
      const fade = this.beamLife;
      (this.beamOuter.material as THREE.ShaderMaterial).uniforms.uLife.value = fade;
      (this.beamCore.material as THREE.ShaderMaterial).uniforms.uLife.value = fade;
      (this.beamDark.material as THREE.ShaderMaterial).uniforms.uLife.value = fade * .86;
      (this.beamHalo.material as THREE.ShaderMaterial).uniforms.uLife.value = fade * .8;
      for (const ring of this.beamRings) {
        (ring.material as THREE.MeshBasicMaterial).opacity = fade * .25;
      }
      this.beamOriginFlare.material.opacity = fade;
      this.beamEndFlare.material.opacity = fade;
      (this.beamHead.material as THREE.MeshBasicMaterial).opacity = fade;
      this.beamLight.intensity = 26 * fade * (this.quality === 'lite' ? .4 : 1);
      return;
    }
    this.beamLife = THREE.MathUtils.lerp(this.beamLife, 1, 1 - Math.exp(-18 * dt));
    this.beamOrigin.copy(view.origin);
    this.beamDirection.copy(view.direction).normalize();
    this.beamLength = view.length;
    const head = Math.min(1, view.age / .11);
    const length = Math.max(.2, view.length * (view.age < .11 ? head * head * (3 - 2 * head) : 1));
    const life = this.beamLife * (view.age > view.life - .22 ? Math.max(0, (view.life - view.age) / .22) : 1);
    this.beam.position.copy(view.origin);
    this.tmpQ.setFromUnitVectors(Y, this.beamDirection);
    this.beam.quaternion.copy(this.tmpQ);
    this.beamOuter.scale.set(view.radius * 3.4, length, view.radius * 3.4);
    this.beamOuter.position.y = .5;
    this.beamCore.scale.set(view.radius * .42, length, view.radius * .42);
    this.beamCore.position.y = .5;
    this.beamDark.scale.set(view.radius * 1.02, length, view.radius * 1.02);
    this.beamDark.position.y = .5;
    this.beamHalo.scale.set(view.radius * 4.2, length, view.radius * 4.2);
    this.beamHalo.position.y = .5;
    const om = this.beamOuter.material.uniforms;
    om.uTime.value = this.elapsed;
    om.uLife.value = life;
    om.uAge.value = view.age;
    const cm = this.beamCore.material.uniforms;
    cm.uTime.value = this.elapsed + 2.7;
    cm.uLife.value = life;
    cm.uAge.value = view.age;
    const dm = (this.beamDark.material as THREE.ShaderMaterial).uniforms;
    dm.uTime.value = this.elapsed;
    dm.uLife.value = life * .86;
    const hm = (this.beamHalo.material as THREE.ShaderMaterial).uniforms;
    hm.uTime.value = this.elapsed;
    hm.uLife.value = life;
    hm.uAge.value = view.age;
    this.beamRibbon.scale.set(2.2, length, 2.2);
    (this.beamRibbon.material as THREE.LineBasicMaterial).opacity = life * .38;
    this.beamRibbon.rotation.y += dt * 2.8;
    this.beamRibbon.position.y = 0;
    for (let i = 0; i < this.beamRings.length; i++) {
      const ring = this.beamRings[i];
      const p = (this.elapsed * (.72 + i * .11) + i / this.beamRings.length) % 1;
      ring.position.y = p * length;
      ring.scale.setScalar(view.radius * (1.5 + p * .35));
      (ring.material as THREE.MeshBasicMaterial).opacity = life * (.16 + p * .18);
      ring.rotation.z += dt * (i % 2 ? 1.8 : -1.5);
    }
    const cameraGap = camera.position.distanceTo(view.origin);
    const flareScale = THREE.MathUtils.clamp(cameraGap * .22, 4.5, 20);
    this.beamOriginFlare.position.set(0, .018, 0);
    this.beamOriginFlare.material.opacity = life;
    this.beamOriginFlare.scale.setScalar(flareScale + Math.sin(this.elapsed * 12) * flareScale * .08);
    this.beamEndFlare.position.set(0, length, 0);
    this.beamEndFlare.material.opacity = life;
    this.beamEndFlare.scale.setScalar(17 + Math.sin(this.elapsed * 17) * 1.9);
    this.beamHead.position.set(0, length, 0);
    this.beamHead.scale.setScalar(view.radius * (2.0 + Math.sin(this.elapsed * 22) * .1));
    (this.beamHead.material as THREE.MeshBasicMaterial).opacity = life;
    this.beamLight.position.set(0, length * .5, 0);
    this.beamLight.intensity = 38 * life * (this.quality === 'lite' ? .4 : 1);
    this.bluePos.copy(view.origin);
  }

  public spawnFlash(pos: THREE.Vector3, size: number, life: number, color: number): void {
    const burst = this.flashes.find((f) => f.life <= 0 || !f.sprite.visible) ?? this.flashes[0];
    burst.age = 0;
    burst.life = life;
    burst.maxSize = size;
    burst.sprite.visible = true;
    burst.sprite.position.copy(pos);
    burst.sprite.material.color.setHex(color);
    burst.sprite.material.opacity = 1;
    burst.sprite.scale.setScalar(size * .25);
  }

  public spawnShock(pos: THREE.Vector3, maxRadius: number, life: number, color: number): void {
    const burst = this.shocks.find((s) => s.life <= 0 || !s.mesh.visible) ?? this.shocks[0];
    burst.age = 0;
    burst.life = life;
    burst.maxRadius = maxRadius;
    burst.mesh.visible = true;
    burst.mesh.position.copy(pos);
    burst.mesh.scale.setScalar(.2);
    burst.mesh.material.uniforms.uColor.value.setHex(color);
    burst.mesh.material.uniforms.uLife.value = 1;
    burst.mesh.material.uniforms.uTime.value = this.elapsed;
    burst.mesh.material.uniforms.uSeed.value = Math.random() * 10;
  }

  public spawnRing(pos: THREE.Vector3, normal: THREE.Vector3, maxRadius: number, life: number, color: number, thickness = .1): void {
    const burst = this.rings.find((r) => r.life <= 0 || !r.mesh.visible) ?? this.rings[0];
    burst.age = 0;
    burst.life = life;
    burst.maxRadius = maxRadius;
    burst.mesh.visible = true;
    burst.mesh.position.copy(pos).addScaledVector(normal, .06);
    burst.mesh.quaternion.setFromUnitVectors(Z, normal.clone().normalize());
    const mat = burst.mesh.material;
    mat.uniforms.uColor.value.setHex(color);
    mat.uniforms.uLife.value = 1;
    mat.uniforms.uTime.value = this.elapsed;
    mat.uniforms.uThickness.value = thickness;
    burst.mesh.scale.setScalar(.4);
  }

  public spawnSparks(pos: THREE.Vector3, colorA: number, colorB: number, life: number, spread: number, inward = false): void {
    const burst = this.sparks.find((s) => !s.active) ?? this.sparks[0];
    burst.active = true;
    burst.age = 0;
    burst.life = life;
    burst.points.visible = true;
    burst.points.position.copy(pos);
    const mat = burst.points.material;
    mat.uniforms.uAge.value = 0;
    mat.uniforms.uLife.value = 1;
    mat.uniforms.uSpread.value = spread;
    mat.uniforms.uInward.value = inward ? 1 : 0;
    mat.uniforms.uColorA.value.setHex(colorA);
    mat.uniforms.uColorB.value.setHex(colorB);
  }

  public spawnBluePlace(pos: THREE.Vector3): void {
    this.spawnFlash(pos, 10, .3, 0xbfefff);
    this.spawnShock(pos, 8.5, .52, 0x9fe9ff);
    this.spawnRing(pos, new THREE.Vector3(0, 1, 0), 14, .6, 0x4bc7ff, .08);
    this.spawnSparks(pos, 0x37b8ff, 0xd9fbff, .72, 11, true);
  }

  public spawnBlueCollapse(pos: THREE.Vector3): void {
    this.spawnFlash(pos, 18, .42, 0xe8fbff);
    this.spawnShock(pos, 15, .58, 0xd8f8ff);
    this.spawnShock(pos, 9, .44, 0x39a8ff);
    this.spawnRing(pos, new THREE.Vector3(0, 1, 0), 24, .5, 0xa8efff, .06);
    this.spawnSparks(pos, 0x2f9dff, 0xffffff, .5, 14, false);
  }

  public spawnRedBlast(pos: THREE.Vector3, _direction: THREE.Vector3, charged: boolean): void {
    const scale = charged ? 1.5 : 1;
    this.spawnFlash(pos, 14 * scale, .34, 0xffc070);
    this.spawnFlash(pos, 8 * scale, .22, 0xff5a2a);
    this.spawnShock(pos, 6.5 * scale, .34, 0xffc890);
    this.spawnShock(pos, 10.5 * scale, .52, charged ? 0xff2a1f : 0xff5a30);
    this.spawnRing(pos, new THREE.Vector3(0, 1, 0), 13 * scale, .55, 0xff4a30, .12);
    this.spawnSparks(pos, 0xff2a26, 0xfff1b8, charged ? .72 : .55, 17 * scale, false);
  }

  public spawnFusion(pos: THREE.Vector3): void {
    this.spawnFlash(pos, 20, .5, 0xf0d8ff);
    this.spawnShock(pos, 12, .7, 0xe6c8ff);
    this.spawnShock(pos, 19, .9, 0x8a3cff);
    this.spawnRing(pos, new THREE.Vector3(0, 1, 0), 22, .8, 0xc07bff, .07);
    this.spawnRing(pos, new THREE.Vector3(0, 0, 1), 18, .7, 0x6fb6ff, .06);
    this.spawnSparks(pos, 0x4aa8ff, 0xffc6ff, .9, 15, true);
  }

  public spawnPurpleEnd(pos: THREE.Vector3, direction: THREE.Vector3): void {
    this.spawnFlash(pos, 26, .6, 0xf0d8ff);
    this.spawnShock(pos, 18, .8, 0xf0d8ff);
    this.spawnShock(pos, 28, 1.1, 0x9a4cff);
    this.spawnRing(pos, direction.clone().normalize(), 34, .7, 0xd9a8ff, .06);
    this.spawnRing(pos, new THREE.Vector3(0, 1, 0), 26, .8, 0xb05cff, .1);
    this.spawnSparks(pos, 0xa45cff, 0xffffff, .8, 19, false);
  }

  public spawnCavity(spec: CavitySpec): void {
    const group = new THREE.Group();
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uRim: { value: new THREE.Color(0xa45cff) },
        uHot: { value: new THREE.Color(0xffe6ff) },
        uLife: { value: 1 },
        uTime: { value: this.elapsed },
        uCrescent: { value: spec.crescent ? 1 : 0 },
        uSeed: { value: Math.random() * 20 },
      },
      vertexShader: PANEL_VERT,
      fragmentShader: CAVITY_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(spec.radius * 2.1, spec.radius * 2.1), mat) as ShaderMesh;
    plane.renderOrder = 12;
    plane.position.copy(spec.point).addScaledVector(spec.normal, .08);
    plane.quaternion.setFromUnitVectors(Z, spec.normal.clone().normalize());
    group.add(plane);

    const sleeveMat = new THREE.ShaderMaterial({
      uniforms: {
        uRim: { value: new THREE.Color(0x8f4dff) },
        uHot: { value: new THREE.Color(0xffffff) },
        uLife: { value: 1 },
        uTime: { value: this.elapsed },
      },
      vertexShader: PANEL_VERT,
      fragmentShader: /* glsl */ `
        uniform float uTime,uLife;
        uniform vec3 uRim,uHot;
        varying vec2 vUv;
        void main(){
          float edge = smoothstep(0.0,.16,vUv.y)*(1.0-smoothstep(.84,1.0,vUv.y));
          float s = smoothstep(.1,.9,abs(sin(vUv.x*6.2831+uTime*.5)));
          vec3 col = mix(vec3(.003,.0,.008), uRim, s*.7);
          col += uHot*smoothstep(.82,1.0,vUv.y)*.22;
          gl_FragColor = vec4(col, edge*uLife*.62);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(spec.radius * .72, spec.radius * .86, 5.2, 24, 1, true), sleeveMat) as ShaderMesh;
    sleeve.renderOrder = 11;
    sleeve.position.copy(spec.point).addScaledVector(spec.direction, 2.4);
    sleeve.quaternion.setFromUnitVectors(Y, spec.direction.clone().normalize());
    group.add(sleeve);
    this.root.add(group);
    this.cavities.push({ group, plane, sleeve, age: 0, life: spec.life });
    const maxCavities = this.mobile ? 6 : 10;
    while (this.cavities.length > maxCavities) {
      const old = this.cavities.shift()!;
      this.root.remove(old.group);
      old.plane.geometry.dispose();
      old.plane.material.dispose();
      old.sleeve.geometry.dispose();
      old.sleeve.material.dispose();
    }
  }

  public update(dt: number, camera: THREE.PerspectiveCamera): void {
    this.elapsed += dt;
    const pixel = Math.min(2, window.devicePixelRatio || 1);
    for (const points of [this.blueParticles, this.blueDebris, this.fusionParticles]) {
      (points.material as THREE.ShaderMaterial).uniforms.uPixel.value = pixel;
    }
    for (const ring of this.rings) {
      if (ring.life <= 0 || !ring.mesh.visible) continue;
      ring.age += dt;
      const t = Math.min(1, ring.age / ring.life);
      ring.mesh.scale.setScalar(.4 + (ring.maxRadius - .4) * (1 - Math.pow(1 - t, 2.4)));
      ring.mesh.material.uniforms.uLife.value = Math.pow(1 - t, 1.2);
      ring.mesh.material.uniforms.uTime.value = this.elapsed;
      if (t >= 1) {
        ring.life = 0;
        ring.mesh.visible = false;
      }
    }
    for (const burst of this.sparks) {
      if (!burst.active) continue;
      burst.age += dt;
      const t = burst.age / burst.life;
      burst.points.material.uniforms.uAge.value = burst.age;
      burst.points.material.uniforms.uLife.value = Math.max(0, 1 - t);
      if (t >= 1) {
        burst.active = false;
        burst.points.visible = false;
      }
    }
    for (const flash of this.flashes) {
      if (flash.life <= 0 || !flash.sprite.visible) continue;
      flash.age += dt;
      const t = Math.min(1, flash.age / flash.life);
      flash.sprite.scale.setScalar(flash.maxSize * (.25 + .75 * Math.sqrt(t)));
      flash.sprite.material.opacity = Math.pow(1 - t, 2.2);
      if (t >= 1) {
        flash.life = 0;
        flash.sprite.visible = false;
      }
    }
    for (const shock of this.shocks) {
      if (shock.life <= 0 || !shock.mesh.visible) continue;
      shock.age += dt;
      const t = Math.min(1, shock.age / shock.life);
      shock.mesh.scale.setScalar(.2 + (shock.maxRadius - .2) * (1 - Math.pow(1 - t, 2.6)));
      shock.mesh.material.uniforms.uLife.value = Math.pow(1 - t, 1.6);
      shock.mesh.material.uniforms.uTime.value = this.elapsed;
      if (t >= 1) {
        shock.life = 0;
        shock.mesh.visible = false;
      }
    }
    for (let i = this.cavities.length - 1; i >= 0; i--) {
      const cavity = this.cavities[i];
      cavity.age += dt;
      const fade = cavity.age > cavity.life - 2 ? Math.max(0, (cavity.life - cavity.age) / 2) : 1;
      cavity.plane.material.uniforms.uTime.value = this.elapsed;
      cavity.plane.material.uniforms.uLife.value = fade;
      (cavity.sleeve.material as THREE.ShaderMaterial).uniforms.uLife.value = fade;
      (cavity.sleeve.material as THREE.ShaderMaterial).uniforms.uTime.value = this.elapsed;
      if (cavity.age >= cavity.life) {
        this.root.remove(cavity.group);
        cavity.plane.geometry.dispose();
        cavity.plane.material.dispose();
        cavity.sleeve.geometry.dispose();
        cavity.sleeve.material.dispose();
        this.cavities.splice(i, 1);
      }
    }
    // Keep billboards camera-facing when they are visible.
    this.cameraQuat.copy(camera.quaternion);
    this.blueRing.quaternion.copy(this.cameraQuat);
    this.blueRing2.quaternion.copy(this.cameraQuat);
    this.fusionRingA.quaternion.copy(this.cameraQuat);
    this.fusionRingB.quaternion.copy(this.cameraQuat);
    this.redChargeRing.quaternion.copy(this.cameraQuat);
  }

  public reset(): void {
    this.blue.visible = false;
    this.redCharge.visible = false;
    this.fusion.visible = false;
    this.beam.visible = false;
    this.blueLife = this.redChargeLife = this.fusionLife = this.beamLife = 0;
    for (const f of this.flights) {
      f.active = false;
      f.group.visible = false;
      f.trail.clear();
    }
    for (const r of this.rings) {
      r.life = 0;
      r.mesh.visible = false;
    }
    for (const s of this.sparks) {
      s.active = false;
      s.points.visible = false;
    }
    for (const s of this.shocks) {
      s.life = 0;
      s.mesh.visible = false;
    }
    for (const f of this.flashes) {
      f.life = 0;
      f.sprite.visible = false;
    }
    (this.beamHalo.material as THREE.ShaderMaterial).uniforms.uLife.value = 0;
    (this.beamHead.material as THREE.MeshBasicMaterial).opacity = 0;
    for (const c of this.cavities) {
      this.root.remove(c.group);
      c.plane.geometry.dispose();
      c.plane.material.dispose();
      c.sleeve.geometry.dispose();
      c.sleeve.material.dispose();
    }
    this.cavities.length = 0;
    for (const ring of this.beamRings) (ring.material as THREE.MeshBasicMaterial).opacity = 0;
    this.beamOriginFlare.material.opacity = 0;
    this.beamEndFlare.material.opacity = 0;
  }

  public dispose(): void {
    this.reset();
    for (const flight of this.flights) flight.trail.dispose(this.scene);
    this.root.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const material = (obj as THREE.Mesh).material;
      if (Array.isArray(material)) {
        for (const m of material) m.dispose();
      } else if (material) {
        material.dispose();
      }
    });
    this.scene.remove(this.root);
    this.glowTex.dispose();
  }
}

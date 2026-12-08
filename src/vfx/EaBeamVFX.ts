import * as THREE from 'three';
import type { EaBeamFrame } from '../combat/Ea';
import { EA, eaBeamPower, eaEase, eaRadius } from '../spells/EaConfig';
import type { GraphicsQuality } from '../types/game';
import { EA_BEAM_FRAG, EA_BEAM_VERT, EA_HAZE_FRAG, EA_NOISE, EA_PRESSURE_FRAG, eaShader } from './EaShaders';
import { EaSparks, eaSeed } from './EaParticles';

type Mesh = THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;

function beamProxy(segments: number): THREE.BufferGeometry {
  const pos: number[] = [], idx: number[] = [];
  const n = segments + 1;
  for (const z of [0, 1]) for (let j = 0; j <= segments; j++) {
    const a = j / segments * Math.PI * 2;
    pos.push(Math.cos(a), Math.sin(a), z);
  }
  pos.push(0, 0, 0, 0, 0, 1);
  for (let i = 0; i < segments; i++) {
    idx.push(i, i + 1, i + n, i + n, i + 1, i + n + 1);
    idx.push(2 * n, i + 1, i, 2 * n + 1, i + n, i + n + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  return g;
}

export function eaRibbons(lanes: number, segments: number): THREE.BufferGeometry {
  const pos: number[] = [], idx: number[] = [];
  for (let lane = 0; lane < lanes; lane++) {
    const base = pos.length / 3;
    for (let i = 0; i <= segments; i++) {
      for (let j = 0; j < 5; j++) {
        pos.push(j / 2 - 1, i / segments, lane);
        if (i < segments && j < 4) {
          const a = base + i * 5 + j;
          idx.push(a, a + 5, a + 1, a + 1, a + 5, a + 6);
        }
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  return g;
}

const CURRENTS_VERT = /* glsl */ `
  uniform float uTime,uLength,uScale;
  varying vec3 vCoord;
  void main() {
    float t=position.y, w=position.x, id=position.z, k=fract(id*.6180339);
    float section=.19+.41*k;
    float offset=fract(id*.1716 + uTime*(.54+.19*k))*(1.0+section)-section;
    float f=clamp(offset + t*section,0.0,1.0);
    float z=uLength*f;
    float a=id*2.399963 + f*(3.3+k*5.7) + uTime*(3.5+k) + w*(.032+.138*k);
    float r=(6.4+.0853333*z)*uScale*(.79+.53*k+.072*sin(t*15.0+id+.64*w));
    r*=mix(.24,1.0,smoothstep(0.0,13.0,z));
    vCoord=vec3(w,t,fract(id*.39));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(cos(a)*r,sin(a)*r,z,1.0);
  }
`;
const CURRENTS_FRAG = /* glsl */ `
  varying vec3 vCoord;
  uniform float uLife,uTime;
  ${EA_NOISE}
  void main(){
    float t=vCoord.y,w=vCoord.x;
    float n=noise(vec2(t*17.0-uTime*3.3+w*.9,vCoord.z*9.0+w*3.4));
    float cross=abs(w+(n-.50)*.82);
    float blade=exp(-abs(cross-.61)*20.0)*(.35+.65*n);
    float matte=(1.0-smoothstep(.57,.98,cross))*smoothstep(.28,.83,n+.14);
    float soft=4.0*t*(1.0-t);
    float alpha=max(matte*.63,blade*.87)*soft*uLife;
    if(alpha<.022) discard;
    gl_FragColor=vec4(mix(vec3(.018,.0016,.013),vec3(2.35,.066,.14),clamp(blade*1.56,0.0,1.0)),alpha);
  }
`;

const FLOOR_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime, uLife, uLength, uHeight, uEnd, uScale;
  ${EA_NOISE}
  void main() {
    float x=abs(vUv.x*2.0-1.0), t=vUv.y;
    float r=.36+.64*t;
    float height=max(0.0,mix(uHeight,uEnd,t));
    float air = exp(-height/(8.2+uLength*t*.043*uScale));
    float n=noise(vec2(vUv.x*11.0,t*23.0-uTime*3.0));
    float lane=exp(-x*x*6.2/(r*r))*(1.0-smoothstep(.73,1.0,x));
    float alpha=lane*air*(.25+.44*n)*uLife*smoothstep(0.0,.12,t)*(1.0-smoothstep(.86,1.0,t));
    if(alpha<.015) discard;
    gl_FragColor=vec4(mix(vec3(.52,.007,.031),vec3(1.97,.31,.035),n*n),alpha);
  }
`;

const Y = new THREE.Vector3(0, 1, 0);
const BUDGET = { high: { samples: 7, sparks: 148 }, balanced: { samples: 5, sparks: 86 }, lite: { samples: 3, sparks: 49 } } as const;

/** Continuous beam: white-gold turbulent body under a crimson/ink mantle,
 * translating with the actual barrel on the one committed bearing. */
export class EaBeamVFX {
  public readonly root = new THREE.Group();
  private readonly ray = new THREE.Group();
  private readonly proxy = beamProxy(36);
  private readonly volumes = { high: this.makeVolume('high'), balanced: this.makeVolume('balanced'), lite: this.makeVolume('lite') };
  private readonly ribbonGeo = { high: eaRibbons(16, 28), balanced: eaRibbons(11, 21), lite: eaRibbons(7, 16) };
  private readonly panel = new THREE.PlaneGeometry(2, 2);
  private readonly body: Mesh;
  private readonly currents: Mesh;
  private readonly sparks = new EaSparks(BUDGET.high.sparks, 'Enuma Elish · streaming embers');
  private readonly floor: Mesh;
  private readonly mouth: Mesh[];
  private readonly strike: Mesh;
  private readonly groundGlow: Mesh;
  private readonly forward = new THREE.Vector3();
  private readonly right = new THREE.Vector3();
  private readonly matrix = new THREE.Matrix4();
  private readonly inv = new THREE.Quaternion();
  private quality: GraphicsQuality = 'high';

  constructor() {
    this.root.name = 'Enuma Elish · sustained spatial rupture';
    this.body = new THREE.Mesh(this.proxy, this.volumes.high);
    this.body.name = 'Enuma Elish · white-gold core inside the scarlet mantle';
    this.body.frustumCulled = false;
    this.body.renderOrder = 3;
    this.currents = new THREE.Mesh(this.ribbonGeo.high, eaShader(CURRENTS_FRAG,
      { uTime: 0, uLength: 0, uScale: 1, uLife: 0 }, CURRENTS_VERT));
    this.currents.frustumCulled = false; this.currents.renderOrder = 5;
    this.sparks.mesh.renderOrder = 6;
    this.mouth = [1, 0].map(gold => new THREE.Mesh(this.panel,
      eaShader(EA_PRESSURE_FRAG, { uTime: 0, uLife: 0, uGold: gold }, undefined, THREE.AdditiveBlending)));
    for (const m of this.mouth) m.renderOrder = 6;
    this.strike = new THREE.Mesh(this.panel, eaShader(EA_PRESSURE_FRAG, { uTime: 0, uLife: 0, uGold: .72 }, undefined, THREE.AdditiveBlending));
    this.strike.renderOrder = 5;
    this.floor = new THREE.Mesh(this.panel, eaShader(FLOOR_FRAG, { uTime: 0, uLife: 0, uLength: 0, uHeight: 0, uEnd: 0, uScale: 1 }, undefined, THREE.AdditiveBlending));
    this.groundGlow = new THREE.Mesh(this.panel, eaShader(EA_HAZE_FRAG, { uTime: 0, uLife: 0, uGold: .73 }, undefined, THREE.AdditiveBlending));
    this.groundGlow.renderOrder = 6;
    this.ray.add(this.body, this.currents, this.sparks.mesh, ...this.mouth, this.strike);
    this.root.add(this.ray, this.floor, this.groundGlow);
    this.root.visible = false;
  }

  private makeVolume(q: GraphicsQuality): THREE.ShaderMaterial {
    const m = eaShader(EA_BEAM_FRAG, {
      uTime: 0, uLength: 0, uScale: 1, uLife: 0, uLight: 1, uBase: EA.startRadius, uSpread: (EA.endRadius - EA.startRadius) / EA.range, uHeight: 0,
    }, EA_BEAM_VERT, THREE.NormalBlending, THREE.BackSide);
    m.defines.EA_BEAM_SAMPLES = BUDGET[q].samples;
    m.uniforms.uEye = { value: new THREE.Vector3() };
    m.uniforms.uUp = { value: new THREE.Vector3(0, 1, 0) };
    m.uniforms.uClip = { value: new THREE.Matrix4() };
    return m;
  }

  public setQuality(q: GraphicsQuality): void {
    this.quality = q;
    this.body.material = this.volumes[q];
    this.currents.geometry = this.ribbonGeo[q];
  }

  public update(beam: EaBeamFrame | null, camera: THREE.PerspectiveCamera, pixels: number, light: number): void {
    const v = beam?.volume;
    this.root.visible = !!v && v.front > .02 && v.radiusScale > .005;
    if (!beam || !v || !this.root.visible) return;
    const t = beam.age, power = eaBeamPower(t), radius = v.radiusScale, length = v.front;
    this.ray.position.copy(v.path.origin);
    this.ray.quaternion.copy(v.path.rotation);
    camera.updateMatrixWorld(true);
    this.ray.updateWorldMatrix(true, false);
    this.inv.copy(v.path.rotation).invert();
    const optics = this.body.material.uniforms;
    optics.uEye.value.copy(camera.position).sub(v.path.origin).applyQuaternion(this.inv);
    optics.uUp.value.copy(Y).applyQuaternion(this.inv);
    optics.uHeight.value = v.path.origin.y;
    optics.uClip.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(this.ray.matrixWorld);
    for (const m of [this.body, this.currents]) {
      const u = m.material.uniforms;
      u.uTime.value = t;
      u.uLength.value = length;
      u.uScale.value = radius;
      u.uLife.value = Math.min(1, power * 1.15);
      if (u.uLight) u.uLight.value = light;
    }
    for (let i = 0; i < this.mouth.length; i++) {
      const m = this.mouth[i];
      const travel = t * 4.1 - i * .59;
      const wave = travel - Math.floor(travel);
      const z = 1.2 + wave * (i === 0 ? 14.8 : 24.0);
      m.visible = z < length;
      m.position.z = z;
      m.scale.setScalar(eaRadius(z) * (1.11 + wave * 1.08) * radius);
      m.material.uniforms.uLife.value = power * (i === 0 ? .63 : .43) *
        (1 - .53 * eaEase(t, .32, 1.2)) * (1 - eaEase(wave, .28, 1));
      m.material.uniforms.uTime.value = t + i * 2.4;
    }
    const atFloor = v.path.hitsFloor && length >= v.path.length - .03;
    this.strike.visible = atFloor || t < .27;
    this.strike.position.z = length - .03;
    this.strike.scale.setScalar(eaRadius(length) * radius * (atFloor ? 1.65 : 1.25));
    this.strike.material.uniforms.uLife.value = power * (atFloor ? .98 : .68 * (1 - eaEase(t, .16, .28)));
    this.strike.material.uniforms.uTime.value = t;
    const count = BUDGET[this.quality].sparks;
    for (let i = 0; i < count; i++) {
      const a = i * 2.39996 + t * (.69 + .45 * eaSeed(i * .77));
      const q = eaSeed(i), s = eaSeed(i + .6381);
      const travel = t * (287 + 220 * q) + 410 * s;
      const f = (travel % Math.max(1, length)) / Math.max(1, length);
      const d = f * length, r = eaRadius(d) * radius * (.67 + .98 * s) * (.31 + .69 * eaEase(d, 0, 16));
      const ends = eaEase(f, 0, .10) * (1 - eaEase(f, .88, 1));
      this.sparks.set(i, r * Math.cos(a + f * 5), r * Math.sin(a + f * 5), d,
        .14 + .49 * q * q, power * ends * (.35 + .64 * s), s < .52 ? s * .6 : .91);
    }
    this.sparks.upload(count, pixels);
    const end = v.path.origin.clone().addScaledVector(v.path.dir, length);
    this.forward.copy(v.path.dir).setY(0);
    const horizontal = this.forward.length() * length;
    this.floor.visible = horizontal > 1 && Math.min(end.y, v.path.origin.y) < 45;
    if (this.floor.visible) {
      this.forward.normalize(); this.right.crossVectors(this.forward, Y);
      this.floor.position.copy(v.path.origin).lerp(end, .5).setY(.10);
      this.floor.quaternion.setFromRotationMatrix(this.matrix.makeBasis(this.right, this.forward, Y));
      this.floor.scale.set(eaRadius(length) * 1.63 * radius, horizontal * .5, 1);
      const u = this.floor.material.uniforms;
      u.uTime.value = t; u.uLength.value = length; u.uLife.value = power; u.uScale.value = radius;
      u.uHeight.value = v.path.origin.y; u.uEnd.value = end.y;
    }
    this.groundGlow.visible = atFloor;
    if (atFloor) {
      this.groundGlow.position.copy(end).setY(.15);
      this.groundGlow.rotation.x = -Math.PI / 2;
      this.groundGlow.scale.setScalar(eaRadius(length) * 2.42 * radius);
      this.groundGlow.material.uniforms.uTime.value = t;
      this.groundGlow.material.uniforms.uLife.value = power * (.85 + .15 * Math.sin(t * 27));
    }
  }

  public dispose(): void {
    for (const m of [this.currents, this.floor, this.strike, this.groundGlow, ...this.mouth]) m.material.dispose();
    for (const m of Object.values(this.volumes)) m.dispose();
    for (const g of [...Object.values(this.ribbonGeo), this.proxy, this.panel]) g.dispose();
    this.sparks.dispose();
    this.root.removeFromParent();
  }
}

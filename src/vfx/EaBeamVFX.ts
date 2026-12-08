import * as THREE from 'three';
import type { EaBeamFrame } from '../combat/Ea';
import { EA, eaBeamPower, eaEase, eaRadius } from '../spells/EaConfig';
import type { GraphicsQuality } from '../types/game';
import { EA_BEAM_FRAG, EA_BEAM_VERT, EA_CONTACT_FRAG, EA_HAZE_FRAG, EA_NOISE, EA_PRESSURE_FRAG, eaShader } from './EaShaders';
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
  uniform float uTime,uLength,uScale,uBase,uSpread;
  varying vec3 vCoord;
  varying float vDepth,vTravel;
  void main() {
    float t=position.y, w=position.x, id=position.z, k=fract(id*.6180339);
    float section=.22+.48*k;
    float offset=fract(id*.1716 + uTime*(.39+.32*k))*(1.0+section)-section;
    float f=offset + t*section;
    // Don't stack off-screen ribbon segments onto the cap; each scrolls
    // through the same longitudinal fade and disappears before reaching it.
    float z=uLength*f;
    vTravel=f;
    float a=id*2.399963 + z*(.027+.025*k) + uTime*(2.57+1.24*k) + w*(.032+.138*k);
    float r=(uBase+uSpread*max(0.0,z))*uScale*(.82+.57*k+.11*sin(t*13.4+id+.64*w));
    r*=mix(.24,1.0,smoothstep(0.0,13.0,z));
    vCoord=vec3(w,t,fract(id*.39));
    vDepth=z;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(cos(a)*r,sin(a)*r,z,1.0);
  }
`;
const CURRENTS_FRAG = /* glsl */ `
  varying vec3 vCoord;
  varying float vDepth,vTravel;
  uniform float uLife,uTime,uHorizon;
  ${EA_NOISE}
  void main(){
    if(vTravel<0.0 || vTravel>1.0) discard;
    float t=vCoord.y,w=vCoord.x;
    float n=noise(vec2(t*17.0-uTime*3.3+w*.9,vCoord.z*9.0+w*3.4));
    float cross=abs(w+(n-.50)*.82);
    float blade=exp(-abs(cross-.61)*20.0)*(.35+.65*n);
    float matte=(1.0-smoothstep(.57,.98,cross))*smoothstep(.28,.83,n+.14);
    float soft=4.0*t*(1.0-t);
    float fog=1.0-smoothstep(uHorizon*.243,uHorizon*.83,vDepth);
    float trim=smoothstep(.2,3.3,vDepth)*(1.0-smoothstep(.85,1.0,vTravel));
    float alpha=max(matte*.71,blade*.85)*soft*uLife*fog*trim;
    if(alpha<.022) discard;
    gl_FragColor=vec4(mix(vec3(.018,.0016,.013),vec3(2.35,.066,.14),clamp(blade*1.56,0.0,1.0)),alpha);
  }
`;

const FLOOR_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime, uLife, uLength, uHeight, uEnd, uScale, uWidth, uBase, uSpread;
  ${EA_NOISE}
  void main() {
    float x=abs(vUv.x*2.0-1.0), t=vUv.y;
    float radius=(uBase+uSpread*uLength*t)*uScale;
    float r=clamp(radius*1.63/uWidth,.017,1.45);
    float height=max(0.0,mix(uHeight,uEnd,t));
    float air = exp(-height/(2.1+.72*radius));
    float n=noise(vec2(vUv.x*11.0,t*23.0-uTime*3.0));
    float lane=exp(-x*x*6.2/(r*r))*(1.0-smoothstep(.73,1.0,x));
    float alpha=lane*air*(.25+.44*n)*uLife*smoothstep(0.0,.12,t)*(1.0-smoothstep(.86,1.0,t));
    if(alpha<.015) discard;
    gl_FragColor=vec4(mix(vec3(.52,.007,.031),vec3(1.97,.31,.035),n*n),alpha);
  }
`;

const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);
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
  private readonly surface = new THREE.Group();
  private readonly groundGlow: Mesh;
  private readonly contactFlare: Mesh;
  private readonly impactWaves: readonly Mesh[];
  private readonly scatter = new EaSparks(94, 'Enuma Elish · reflected molten spray');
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
      { uTime: 0, uLength: 0, uScale: 1, uLife: 0, uBase: EA.startRadius, uSpread: EA.spread, uHorizon: 1 }, CURRENTS_VERT));
    this.currents.frustumCulled = false; this.currents.renderOrder = 5;
    this.sparks.mesh.renderOrder = 6;
    this.mouth = [1, 0].map(gold => new THREE.Mesh(this.panel,
      eaShader(EA_PRESSURE_FRAG, { uTime: 0, uLife: 0, uGold: gold }, undefined, THREE.AdditiveBlending)));
    for (const m of this.mouth) m.renderOrder = 6;
    this.strike = new THREE.Mesh(this.panel, eaShader(EA_PRESSURE_FRAG, { uTime: 0, uLife: 0, uGold: .72 }, undefined, THREE.AdditiveBlending));
    this.strike.renderOrder = 5;
    this.floor = new THREE.Mesh(this.panel, eaShader(FLOOR_FRAG, { uTime: 0, uLife: 0, uLength: 0, uHeight: 0, uEnd: 0, uScale: 1, uWidth: 1, uBase: EA.startRadius, uSpread: EA.spread }, undefined, THREE.AdditiveBlending));
    this.groundGlow = new THREE.Mesh(this.panel, eaShader(EA_HAZE_FRAG, { uTime: 0, uLife: 0, uGold: .73 }, undefined, THREE.AdditiveBlending));
    this.groundGlow.renderOrder = 6;
    this.contactFlare = new THREE.Mesh(this.panel, eaShader(EA_CONTACT_FRAG, { uTime: 0, uLife: 0, uPulse: 0, uScale: 1 }, undefined, THREE.AdditiveBlending));
    this.contactFlare.name = 'Enuma Elish · molten arrest surface';
    this.contactFlare.position.z = .067;
    this.contactFlare.renderOrder = 7;
    this.impactWaves = [1, .36].map((gold, i) => {
      const ring = new THREE.Mesh(this.panel, eaShader(EA_PRESSURE_FRAG, { uTime: 0, uLife: 0, uGold: gold }, undefined, THREE.AdditiveBlending));
      ring.name = 'Enuma Elish · reflected surface pressure';
      ring.position.z = .11 + .026 * i;
      ring.renderOrder = 7;
      return ring;
    });
    this.scatter.mesh.renderOrder = 8;
    this.surface.add(this.contactFlare, this.groundGlow, ...this.impactWaves, this.scatter.mesh);
    this.ray.add(this.body, this.currents, this.sparks.mesh, ...this.mouth, this.strike);
    this.root.add(this.ray, this.floor, this.surface);
    this.root.visible = false;
  }

  private makeVolume(q: GraphicsQuality): THREE.ShaderMaterial {
    const m = eaShader(EA_BEAM_FRAG, {
      uTime: 0, uLength: 0, uScale: 1, uLife: 0, uLight: 1, uBase: EA.startRadius, uSpread: EA.spread, uHeight: 0, uHorizon: 1, uProxy: 0, uStop: 0,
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
    const contact = v?.path.stop && v.front >= v.path.length - .015 ? v.path.stop : null;
    this.root.visible = !!v && (v.front > .02 || !!contact) && v.radiusScale > .005;
    if (!beam || !v || !this.root.visible) return;
    const t = beam.age, power = eaBeamPower(t), radius = v.radiusScale, length = v.front;
    // Back-face proxy must stay in the camera frustum even when aimed at
    // empty sky. This horizon fog is optical only; the live front keeps going.
    const horizon = camera.far * .80;
    const viewLength = Math.min(length, horizon);
    this.ray.visible = viewLength > .02;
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
    optics.uProxy.value = viewLength;
    optics.uStop.value = Number(!!contact);
    optics.uLight.value = light;
    for (const m of [this.body, this.currents]) {
      const u = m.material.uniforms;
      u.uTime.value = t;
      u.uLength.value = m === this.body ? length : viewLength;
      u.uHorizon.value = horizon;
      u.uScale.value = radius;
      u.uLife.value = Math.min(1, power * 1.18);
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
    this.strike.visible = !contact && t < .24 && length > .09;
    this.strike.position.z = length - .03;
    this.strike.scale.setScalar(eaRadius(length) * radius * 1.27);
    this.strike.material.uniforms.uLife.value = power * .67 * (1 - eaEase(t, .11, .24));
    this.strike.material.uniforms.uTime.value = t;
    const count = BUDGET[this.quality].sparks;
    for (let i = 0; i < count; i++) {
      const a = i * 2.39996 + t * (.69 + .45 * eaSeed(i * .77));
      const q = eaSeed(i), s = eaSeed(i + .6381);
      const travel = t * (287 + 220 * q) + 410 * s;
      const f = (travel % Math.max(1, viewLength)) / Math.max(1, viewLength);
      const d = f * viewLength, r = eaRadius(d) * radius * (.67 + .98 * s) * (.31 + .69 * eaEase(d, 0, 16));
      const ends = eaEase(d, 0, 7.5) * (1 - eaEase(f, .87, 1)) * (1 - eaEase(d, horizon*.59, horizon));
      this.sparks.set(i, r * Math.cos(a + f * 5), r * Math.sin(a + f * 5), d,
        .14 + .49 * q * q, power * ends * (.35 + .64 * s), s < .52 ? s * .6 : .91);
    }
    this.sparks.upload(count, pixels);
    const end = v.path.origin.clone().addScaledVector(v.path.dir, viewLength);
    this.forward.copy(v.path.dir).setY(0);
    const horizontal = this.forward.length() * viewLength;
    this.floor.visible = horizontal > 1 && Math.min(end.y, v.path.origin.y) < 45;
    if (this.floor.visible) {
      this.forward.normalize(); this.right.crossVectors(this.forward, Y);
      this.floor.position.copy(v.path.origin).lerp(end, .5).setY(.10);
      this.floor.quaternion.setFromRotationMatrix(this.matrix.makeBasis(this.right, this.forward, Y));
      this.floor.scale.set(Math.min(eaRadius(viewLength) * 1.63 * radius, 84), horizontal * .5, 1);
      const u = this.floor.material.uniforms;
      u.uTime.value = t; u.uLength.value = viewLength; u.uLife.value = power; u.uScale.value = radius;
      u.uHeight.value = v.path.origin.y; u.uEnd.value = end.y;
      u.uWidth.value = this.floor.scale.x;
    }
    this.surface.visible = !!contact && length < horizon;
    if (contact && this.surface.visible) {
      const n = contact.normal;
      const spread = THREE.MathUtils.clamp(eaRadius(length) * radius, 3, 40);
      const contactAge = t - (beam.terminal?.since ?? t);
      const first = 1 - eaEase(contactAge, .085, .56);
      const wave = (contactAge * 2.19) % 1;
      const incidence = Math.max(.30, -n.dot(v.path.dir));
      const stretch = 1 + (1 - incidence) * .86;
      this.forward.copy(v.path.dir).addScaledVector(n, -v.path.dir.dot(n));
      if (this.forward.lengthSq() < .0001) {
        const up = Math.abs(n.y) < .86 ? Y : X;
        this.forward.copy(up).addScaledVector(n, -up.dot(n));
      }
      this.forward.normalize();
      this.right.crossVectors(this.forward, n).normalize();
      this.surface.position.copy(contact.point).addScaledVector(n, .108);
      this.surface.quaternion.setFromRotationMatrix(this.matrix.makeBasis(this.right, this.forward, n));
      this.contactFlare.scale.set(spread * (1.66 + first * .34), spread * (1.54 + first * .37) * stretch, 1);
      this.groundGlow.scale.set(spread * 2.85, spread * 2.47 * stretch, 1);
      for (let i = 0; i < this.impactWaves.length; i++) {
        const ring = this.impactWaves[i];
        const life = (contactAge - i * .12) / (.75 + i * .39);
        ring.visible = life > 0 && life < 1;
        if (!ring.visible) continue;
        const travel = 1 - (1 - life) ** 2.5;
        const r = spread * (.72 + travel * (3.24 + i * .95));
        ring.scale.set(r, r * (1 + (stretch - 1) * .43), 1);
        ring.rotation.z = .61 + 1.92 * i;
        ring.material.uniforms.uTime.value = t + i * 1.19;
        ring.material.uniforms.uLife.value = power * (i === 0 ? .95 : .65) * eaEase(life, 0, .07) * (1 - eaEase(life, .20, 1));
      }
      const u = this.contactFlare.material.uniforms;
      u.uTime.value = t; u.uLife.value = (.73 + .38 * first) * power * light;
      u.uPulse.value = Math.max(first, (1 - wave) ** 3 * .49);
      u.uScale.value = radius;
      this.groundGlow.material.uniforms.uTime.value = t;
      this.groundGlow.material.uniforms.uLife.value = power * (.36 + first * .29);
      const count = this.quality === 'high' ? 94 : this.quality === 'balanced' ? 62 : 35;
      for (let i = 0; i < count; i++) {
        const s = eaSeed(i + .17), q = eaSeed(i * 4.7 + .21);
        const f = (s * .79 + contactAge * (1.03 + .92 * q)) % 1;
        const a = i * 2.399963 + f * (.11 + s * .32);
        const r = spread * (.03 + f * (1.8 + .96 * s));
        const h = spread * (4 * f * (1 - f) * (.16 + .88 * q));
        const slip = spread * (stretch - 1) * f * (.36 + s * .32);
        this.scatter.set(i, Math.cos(a) * r, Math.sin(a) * r * stretch + slip, .17 + h,
          .11 + .66 * q * q + .21 * first, power * eaEase(f, 0, .06) * (1 - eaEase(f, .39, 1)), s < .64 ? .91 : .25);
      }
      this.scatter.upload(count, pixels);
    }
  }

  public dispose(): void {
    for (const m of [this.currents, this.floor, this.strike, this.groundGlow, this.contactFlare, ...this.mouth, ...this.impactWaves]) m.material.dispose();
    for (const m of Object.values(this.volumes)) m.dispose();
    for (const g of [...Object.values(this.ribbonGeo), this.proxy, this.panel]) g.dispose();
    this.sparks.dispose(); this.scatter.dispose();
    this.root.removeFromParent();
  }
}

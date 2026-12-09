import * as THREE from 'three';
import type { SpeechWave } from '../combat/CursedSpeech';
import type { SpeechBinding } from '../combat/SpeechBinding';
import type { ProjectileSystem } from '../combat/ProjectileSystem';
import { CURSED_SPEECH as S, SPEECH_COMMANDS, SPEECH_ORDER, type SpeechCommand, type SpeechMotion } from '../spells/CursedSpeechConfig';
import type { GraphicsQuality } from '../types/game';

const TAU = 2 * Math.PI;
const Z = new THREE.Vector3(0, 0, 1);
const UP = new THREE.Vector3(0, 1, 0);
const clamp01 = (x: number): number => Math.max(0, Math.min(x, 1));
const random = (i: number): number => { const x = Math.sin(18.77 * i + 16.53) * 43758.54; return x - Math.floor(x); };
const ECHO_LAGS = [0, 4, 9.5, 16.5, 25.5, 37];
const FRONT_PROFILE: Partial<Record<SpeechCommand, { edge: number; curl: number; lag: number }>> = {
  stop: { edge: .41, curl: .84, lag: 1 },
  silence: { edge: .92, curl: .26, lag: .82 },
  launch: { edge: .31, curl: 1.03, lag: 1.13 },
  come_here: { edge: .45, curl: -.69, lag: 1.22 },
  blast_away: { edge: .82, curl: 1.35, lag: .75 },
  crush: { edge: .69, curl: -.88, lag: .9 },
};
const COLORS = Object.fromEntries(Object.entries(SPEECH_COMMANDS).map(([id, c]) => [id, new THREE.Color(c.color)])) as Record<SpeechCommand, THREE.Color>;

// The striated front is a displaced annulus, not a flat decal or camera-facing sprite.
// Bright hairlines sit in a lavender seam; a dark edge makes it read even on the daytime sky.
const VERT = /* glsl */ `
  uniform float uTime, uSeed, uFold, uAngular;
  varying vec2 vRing;
  void main() {
    float a = uv.x * 6.283185;
    float w = sin(5.0*a - uTime*29.0 + uSeed) + .52*sin(13.0*a + uTime*39.0 - uSeed);
    float r = mix(.70,1.15,uv.y) * (1.0 + uFold*.045*w - uAngular*.21*(1.0-abs(cos(2.0*a))));
    float curl = (-.185 * pow(abs(uv.y-.48)*1.92,1.65) + .039*w + .033*sin(3.0*a+uSeed)) * uFold;
    vRing = vec2(a,uv.y);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(cos(a)*r, sin(a)*r, curl, 1.0);
  }
`;
const FRAG = /* glsl */ `
  uniform float uTime, uSeed, uAlpha, uAngular;
  uniform vec3 uColor;
  varying vec2 vRing;
  void main() {
    float a = vRing.x;
    float r = vRing.y - .51 + .020*sin(a*15.0 + uSeed - uTime*21.0);
    float tear = sin(a*11.0+uSeed+.28*sin(17.0*a+uTime*21.0));
    float bead = .42 + .58*smoothstep(-.62,.44,tear);
    float paper = exp(-abs(r)*9.6) * .78;
    float aura = exp(-abs(r+.13)*6.9) * .29;
    float rim = (1.0-smoothstep(.016,.045,abs(r))) * (.53+.47*bead);
    float filament = (1.0-smoothstep(.010,.034,abs(r+.166))) * bead;
    float cut = mix(1.0, .43 + .57*smoothstep(.14,.51,abs(sin(a*8.0+.59))), uAngular);
    float falloff = smoothstep(0.0,.11,vRing.y) * (1.0-smoothstep(.82,1.0,vRing.y));
    vec3 ink = vec3(.035,.015,.071);
    vec3 tone = mix(ink,uColor*.86,max(rim, .34*bead+filament*.36));
    tone = mix(tone, vec3(1.46,1.36,1.60), clamp(rim*.97+filament*.48,0.0,1.0));
    gl_FragColor = vec4(tone, min(.98, (paper+aura+rim*.44+filament*.45)*uAlpha*falloff*cut));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

type Disc = THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
interface WaveFx {
  group: THREE.Group;
  discs: Disc[];
  threads: THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial>;
  positions: THREE.BufferAttribute;
  colors: THREE.BufferAttribute;
}
interface Echo {
  group: THREE.Group;
  discs: Disc[];
  age: number;
  life: number;
  radius: number;
  command: SpeechCommand;
}
interface SpeechFxTarget {
  binding: SpeechBinding | null;
  motion: SpeechMotion | null;
  silenceLeft: number;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
}
export interface SpeechLensSample { point: THREE.Vector3; radius: number; power: number; color: THREE.Color }

export class CursedSpeechVFX {
  private readonly root = new THREE.Group();
  private readonly mouth = new THREE.Group();
  private readonly waveRoot = new THREE.Group();
  private readonly bound = new THREE.Group();
  private readonly muteSeal = new THREE.Group();
  private readonly muteStroke: THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial>;
  private readonly muteHalo: Disc;
  private readonly crushRim: THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial>;
  private readonly discGeo = new THREE.PlaneGeometry(2, 2, 112, 18);
  private readonly fronts = new Map<SpeechCommand, WaveFx>();
  private readonly braces: Disc[] = [];
  private readonly echoes: Echo[] = [];
  private readonly mouthMark: THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial>;
  private readonly frozenMarks: THREE.InstancedMesh<THREE.OctahedronGeometry, THREE.MeshBasicMaterial>;
  private readonly marker = new THREE.Object3D();
  private readonly lensPoint = new THREE.Vector3();
  private readonly lens: SpeechLensSample = { point: this.lensPoint, radius: 1, power: 0, color: COLORS.dont_move };
  private readonly tmp = new THREE.Vector3();
  private readonly orient = new THREE.Quaternion();
  private detail = 1;
  private blastAge = 0;

  constructor(private readonly scene: THREE.Scene) {
    this.root.name = 'Cursed Speech · sound pressure';
    scene.add(this.root);
    this.root.add(this.mouth, this.waveRoot, this.bound, this.muteSeal);
    for (const command of SPEECH_ORDER) this.fronts.set(command, this.createFront());
    this.braces = Array.from({ length: 4 }, () => this.disc(this.bound));
    for (let i = 0; i < 3; i++) {
      const group = new THREE.Group();
      this.root.add(group);
      this.echoes.push({ group, discs: [this.disc(group), this.disc(group)], age: 0, life: 0, radius: 0, command: 'dont_move' });
    }

    const mouthLines: number[] = [];
    const stroke = (points: number[][]): void => {
      for (let i = 1; i < points.length; i++) mouthLines.push(...points[i - 1], 0, ...points[i], 0);
    };
    stroke([[-1.4, .1], [-.75, .18], [-.47, .49], [-.19, -.22], [0, .62], [.19, -.22], [.47, .49], [.75, .18], [1.4, .1]]);
    stroke([[-1.2, -.12], [-.82, -.52], [-.49, -.64], [-.55, -.34]]);
    stroke([[1.2, -.12], [.82, -.52], [.49, -.64], [.55, -.34]]);
    for (let wedge = 0; wedge < 4; wedge++) {
      const pts: number[][] = [];
      for (let j = 0; j <= 16; j++) {
        const a = wedge * Math.PI / 2 + j / 16 * 1.43;
        pts.push([Math.cos(a) * 1.51, Math.sin(a) * .93]);
      }
      stroke(pts);
    }
    this.mouthMark = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(mouthLines, 3)),
      new THREE.LineBasicMaterial({ color: 0xead8ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.mouth.add(this.mouthMark);
    this.disc(this.mouth);

    // A cut waveform reads as a skill lock, not a stationary prison. It
    // follows the Boss even if a second titah is currently driving its body.
    const seal: number[] = [];
    for (let i = 0; i < 36; i++) {
      if (i % 9 === 0) continue;
      const a = TAU * i / 36, b = TAU * (i + 1) / 36;
      seal.push(1.76 * Math.cos(a), 1.14 * Math.sin(a), 0, 1.76 * Math.cos(b), 1.14 * Math.sin(b), 0);
    }
    seal.push(-1.3, -.14, 0, -.85, -.14, 0, -.85, -.14, 0, -.59, .4, 0, -.59, .4, 0, -.28, -.37, 0,
       .28, .37, 0, .59, -.4, 0, .59, -.4, 0, .85, .14, 0, .85, .14, 0, 1.3, .14, 0,
       -.88, -.88, .02, .88, .88, .02, -.79, -.94, .02, .97, .82, .02);
    this.muteStroke = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(seal, 3)),
      new THREE.LineBasicMaterial({ color: COLORS.silence, transparent: true, opacity: .92, depthWrite: false }));
    this.muteSeal.add(this.muteStroke);
    this.muteHalo = this.disc(this.muteSeal);
    this.muteHalo.position.z = -.04;
    this.muteHalo.scale.set(1.78, 1.15, 1);

    // Horizontal projection of the anchored Crush column. Teeth point in
    // towards the source of the pressure; the outer strokes mark the real rim.
    const rim: number[] = [];
    for (let i = 0; i < 96; i++) {
      if (i % 12 === 0) continue;
      const a = TAU * i / 96, b = TAU * (i + 1) / 96;
      rim.push(Math.cos(a), 0, Math.sin(a), Math.cos(b), 0, Math.sin(b));
      if (i % 6 === 3) {
        rim.push(Math.cos(a - .031), 0, Math.sin(a - .031), .88 * Math.cos(a), 0, .88 * Math.sin(a),
          .88 * Math.cos(a), 0, .88 * Math.sin(a), Math.cos(a + .031), 0, Math.sin(a + .031));
      }
    }
    this.crushRim = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(rim, 3)),
      new THREE.LineBasicMaterial({ color: COLORS.crush, transparent: true, opacity: .9, depthWrite: false }));
    this.crushRim.scale.setScalar(S.crushRadius);
    this.root.add(this.crushRim);

    this.frozenMarks = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 0),
      new THREE.MeshBasicMaterial({ color: 0xaad9ff, wireframe: true, transparent: true, opacity: .56, depthWrite: false }), 132);
    this.frozenMarks.frustumCulled = false;
    this.frozenMarks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.root.add(this.frozenMarks);
    this.reset();
  }

  private createFront(): WaveFx {
    const group = new THREE.Group();
    group.visible = false;
    this.waveRoot.add(group);
    const discs = ECHO_LAGS.map(() => this.disc(group));
    const positions = new THREE.BufferAttribute(new Float32Array(96 * 6), 3).setUsage(THREE.DynamicDrawUsage);
    const colors = new THREE.BufferAttribute(new Float32Array(96 * 6), 3).setUsage(THREE.DynamicDrawUsage);
    const geo = new THREE.BufferGeometry().setAttribute('position', positions).setAttribute('color', colors);
    const threads = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xffffff, vertexColors: true, transparent: true,
      opacity: .86, depthWrite: false, blending: THREE.AdditiveBlending }));
    threads.frustumCulled = false;
    group.add(threads);
    return { group, discs, threads, positions, colors };
  }

  private disc(parent: THREE.Group): Disc {
    const d = new THREE.Mesh(this.discGeo, new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide,
      transparent: true, depthWrite: false, uniforms: {
        uColor: { value: COLORS.dont_move }, uTime: { value: 0 }, uSeed: { value: 0 },
        uAlpha: { value: 0 }, uFold: { value: 1 }, uAngular: { value: 0 },
      } }));
    d.frustumCulled = false;
    parent.add(d);
    return d;
  }

  private paint(d: Disc, id: SpeechCommand, age: number, seed: number, alpha: number, fold: number, angular = 0): void {
    d.visible = alpha > .013;
    if (!d.visible) return;
    const u = d.material.uniforms;
    u.uColor.value = COLORS[id];
    u.uTime.value = age;
    u.uSeed.value = seed;
    u.uAlpha.value = alpha;
    u.uFold.value = fold;
    u.uAngular.value = angular;
  }

  public setQuality(quality: GraphicsQuality): void { this.detail = quality === 'high' ? 1 : quality === 'balanced' ? .73 : .46; }

  public echo(point: THREE.Vector3, dir: THREE.Vector3, command: SpeechCommand, radius: number, life: number): void {
    const e = this.echoes.find(slot => slot.age >= slot.life) ?? this.echoes.reduce((a, b) => a.age / a.life > b.age / b.life ? a : b);
    e.group.position.copy(point).addScaledVector(dir, .20);
    e.group.quaternion.setFromUnitVectors(Z, dir);
    e.radius = radius;
    e.life = life;
    e.age = 0;
    e.command = command;
  }

  public update(dt: number, waves: readonly SpeechWave[], target: SpeechFxTarget, viewer: THREE.Vector3,
    projectiles: ProjectileSystem, intensity: number, firstPerson: boolean): SpeechLensSample | null {
    this.root.visible = true;
    this.lens.power = 0;
    let breath: SpeechWave | null = null, travelling = 0;
    for (const wave of waves) {
      if (wave.age < 0) breath = wave;
      else travelling++;
    }
    this.mouth.visible = breath !== null;
    if (breath) this.drawMouth(breath, firstPerson, intensity);
    this.waveRoot.visible = travelling > 0;
    for (const { group } of this.fronts.values()) group.visible = false;
    // Keep each front readable without multiplying the entire screen
    // coverage when someone chains words across both presets.
    const budget = Math.min(1, 2 / Math.max(1, travelling));
    for (const wave of waves) {
      if (wave.age >= 0) this.drawWave(wave, this.fronts.get(wave.command)!, intensity, budget);
    }
    const { binding, motion, silenceLeft, pos, vel } = target;
    const blast = motion === 'blast_away' && vel.lengthSq() > 40;
    this.bound.visible = binding !== null || blast;
    this.blastAge = motion === 'blast_away' ? this.blastAge + dt : 0;
    if (binding) this.drawBinding(binding, pos, vel);
    else if (blast) this.drawBlast(pos, vel);
    this.drawMute(silenceLeft, pos, viewer);
    this.crushRim.visible = binding?.command === 'crush';
    if (binding?.command === 'crush') {
      this.crushRim.position.set(binding.anchor.x, Math.max(.14, pos.y - 3.02), binding.anchor.z);
      this.crushRim.material.opacity = .53 + .35 * (1 - (binding.age % S.crushInterval) / S.crushInterval) ** 3;
    }
    this.drawFrozen(projectiles);
    for (const e of this.echoes) {
      e.age += dt;
      e.group.visible = e.age < e.life;
      if (!e.group.visible) continue;
      const t = e.age / e.life, q = 1 - (1 - t) ** 2;
      e.discs.forEach((d, i) => {
        d.position.z = q * (i === 0 ? 1.3 : 3.1);
        d.rotation.z = i * .8 + t * .22;
        d.scale.setScalar(e.radius * (.31 + q * (i ? 1.01 : 1.58)));
        this.paint(d, e.command, e.age, i * 2, (1 - t) ** (i ? 1.3 : 1.6) * (.74 + .26 * intensity),
          e.command === 'blast_away' ? 1.05 : .37, e.command === 'stop' ? .74 : FRONT_PROFILE[e.command]?.edge ?? 0);
      });
      const power = (1 - t) ** 1.65 * intensity * .82;
      if (power > this.lens.power) this.setLens(e.group.position, e.radius * (.37 + q * 2.19), power, e.command);
    }
    return this.lens.power > .008 ? this.lens : null;
  }

  private setLens(at: THREE.Vector3, radius: number, power: number, command: SpeechCommand): void {
    if (power < this.lens.power) return;
    this.lensPoint.copy(at);
    this.lens.radius = radius;
    this.lens.power = power;
    this.lens.color = COLORS[command];
  }

  private drawMouth(wave: SpeechWave, firstPerson: boolean, intensity: number): void {
    const t = clamp01(1 + wave.age / S.windup);
    this.mouth.position.copy(wave.origin);
    this.mouth.quaternion.setFromUnitVectors(Z, wave.direction);
    this.mouth.scale.setScalar((firstPerson ? .69 : 1.4) * (1.09 - .46 * t));
    this.mouthMark.material.color.copy(COLORS[wave.command]);
    this.mouthMark.material.opacity = .22 + .66 * t;
    const d = this.mouth.children[1] as Disc;
    d.scale.set(1.73, 1.23, 1);
    d.position.z = -.16;
    this.paint(d, wave.command, wave.age, 1.9, .20 + .64 * t, .39);
    this.setLens(wave.origin, 2.7 - t * 1.43, intensity * t * .23, wave.command);
  }

  private drawWave(wave: SpeechWave, frontFx: WaveFx, intensity: number, budget: number): void {
    const z = wave.age * S.speed;
    const at = Math.min(z, wave.reach);
    const { group, discs, positions, colors, threads } = frontFx;
    const visibleLayers = Math.max(1, Math.floor((this.detail > .8 ? 6 : this.detail > .5 ? 5 : 4) * budget));
    const profile = FRONT_PROFILE[wave.command];
    const wallReach = wave.surface ? Math.max(0, wave.reach - .16) : wave.reach;
    group.visible = true;
    group.position.copy(wave.origin);
    group.quaternion.setFromUnitVectors(Z, wave.direction);
    const powered = .78 + .22 * Math.min(intensity, 1.5);
    for (let i = 0; i < discs.length; i++) {
      const d = discs[i], front = z - ECHO_LAGS[i] * (profile?.lag ?? 1);
      if (front < 0 || i >= visibleLayers) { d.visible = false; continue; }
      const depth = Math.min(front, wallReach);
      const radius = S.baseRadius + depth * S.spread;
      const arrived = (front - wallReach) / S.speed;
      const life = i < 2 ? .115 : .175;
      const energy = (1 - clamp01(arrived / life)) ** 2 * (1 - i * .102);
      d.position.set(Math.sin(wave.age * 31 + i) * .051 * radius, Math.cos(wave.age * 23 + i * .9) * .028 * radius, depth);
      d.rotation.z = wave.age * (i % 2 ? -.47 : .54) + i * .89;
      d.scale.set(radius, radius * (1 - .025 * (i % 3)), radius * (i ? .28 : .41));
      this.paint(d, wave.command, wave.age, i * .79, powered * energy * (.58 + .42 * budget), profile?.curl ?? .84, profile?.edge ?? 0);
    }
    const gone = clamp01((z - wave.reach) / (S.speed * .21));
    const lensDepth = Math.min(Math.max(z, 2.5), wave.reach);
    this.tmp.copy(wave.origin).addScaledVector(wave.direction, lensDepth);
    this.setLens(this.tmp, S.baseRadius + lensDepth * S.spread, (1 - gone) ** 1.6 * intensity * (1 - .30 * clamp01(at / S.range)), wave.command);
    const count = Math.round(94 * this.detail * budget);
    const tint = COLORS[wave.command];
    let drawn = 0;
    for (let i = 0; i < count; i++) {
      const lag = 1 + random(i + .3) ** .81 * 51;
      const h = at - lag;
      if (h <= 0 || gone > .995) continue;
      const angle = TAU * random(i + 1.1) + wave.age * (random(i + 3) - .5) * 1.85;
      const r = (S.baseRadius + h * S.spread) * (.53 + .63 * random(i + 5.2));
      const c = Math.cos(angle), s = Math.sin(angle);
      const len = 1.1 + r * (.021 + .14 * random(i + 6.8));
      const energy = (.33 + .66 * random(i + 3.9)) * (1 - gone);
      positions.setXYZ(drawn * 2, c * r, s * r, Math.min(wallReach, h + len));
      positions.setXYZ(drawn * 2 + 1, c * (r - len * .19), s * (r - len * .19), Math.max(0, h - len));
      colors.setXYZ(drawn * 2, tint.r * energy, tint.g * energy, tint.b * energy);
      colors.setXYZ(drawn * 2 + 1, tint.r * energy * .065, tint.g * energy * .065, tint.b * energy * .065);
      drawn++;
    }
    threads.geometry.setDrawRange(0, drawn * 2);
    positions.needsUpdate = colors.needsUpdate = true;
  }

  private drawBinding(binding: SpeechBinding, pos: THREE.Vector3, vel: THREE.Vector3): void {
    const { age, command } = binding;
    const speed = vel.length();
    this.bound.position.copy(pos);
    this.bound.quaternion.identity();
    const begin = Math.min(1, age / .085 + .18);
    for (let i = 0; i < this.braces.length; i++) {
      const d = this.braces[i];
      d.position.set(0, 0, 0);
      if (command === 'stop') {
        d.rotation.set(i * 1.051 + .31, .72 - i * .51, .38 + i * .21);
        d.scale.setScalar((5.6 + i * .72) * (1 + .22 * Math.exp(-age * 11)));
        this.paint(d, command, Math.min(age, .23), i + .6, begin * (i === 0 ? .94 : .67), .21, .94);
      } else if (command === 'sleep') {
        const drift = binding.landed ? .6 : 1;
        const scale = (5.18 + i * 1.95) * (1 + .057 * Math.sin(age * 4.2 - i));
        d.position.y = (i * (binding.landed ? 1.06 : 2.45) - 1.26);
        d.rotation.set(-Math.PI / 2 + Math.sin(age * 1.6 + i) * .14, .15 * Math.cos(age * 1.6 + i), age * .27 - i * .52);
        d.scale.set(scale, scale, 3.3);
        this.paint(d, command, age * .37, i, begin * (.83 - i * .135) * drift, .55);
      } else if (command === 'run_away') {
        d.quaternion.copy(this.orient.setFromUnitVectors(Z, binding.axis));
        d.position.addScaledVector(binding.axis, -(3.2 + i * (3.2 + speed * .033)));
        d.scale.setScalar((4.9 + i * 3.5) * (.90 + .15 * Math.sin(age * 17 + i)));
        this.paint(d, command, age, i, begin * (.98 - i * .177) * clamp01(speed / 60 + .19), .97);
      } else if (command === 'launch') {
        const flow = vel.y > 0 ? 1 : -1;
        d.rotation.set(-Math.PI / 2, 0, age * .82 + i * 1.23);
        d.position.y = -flow * (2.6 + i * (2.28 + Math.abs(vel.y) * .023));
        d.scale.setScalar(4.4 + i * 2.4);
        this.paint(d, command, age, i * 1.4, begin * (.94 - i * .173) * (.25 + .75 * clamp01(speed / 62)), .78, .39);
      } else if (command === 'come_here') {
        d.quaternion.copy(this.orient.setFromUnitVectors(Z, binding.axis));
        const t = (age * 3.2 + i * .25) % 1;
        d.position.addScaledVector(binding.axis, 2.4 + 15 * t);
        d.scale.setScalar(7.4 - 4.4 * t);
        this.paint(d, command, age, i * 1.34, begin * (.2 + .8 * Math.sin(Math.PI * t)), -.79, .53);
      } else if (command === 'crush') {
        const t = (age / S.crushInterval + i * .25) % 1;
        d.position.y = 8.9 - t * 11;
        d.rotation.set(-Math.PI / 2, 0, i * .78 - age * 1.38);
        d.scale.set(8.7 - 4 * t, 8.7 - 4 * t, 3.7);
        this.paint(d, command, age, i * 2.1, begin * (.35 + .58 * Math.sin(Math.PI * t)), -.71, .84);
      } else {
        const scale = 5.7 + .8 * i;
        d.rotation.set(i * .92 + .28, -i * .63 + .27, age * (i % 2 ? -.59 : .63) + i * 1.34);
        d.scale.set(scale, scale * .88, scale * .8);
        this.paint(d, command, age, i * 1.34, begin * (.75 - i * .085), .45);
      }
    }
  }

  private drawMute(left: number, pos: THREE.Vector3, viewer: THREE.Vector3): void {
    this.muteSeal.visible = left > 0;
    if (!this.muteSeal.visible) return;
    const age = S.silenceTime - left;
    this.muteSeal.position.copy(pos).addScaledVector(UP, 5.25 + .17 * Math.sin(age * 3.15));
    this.muteSeal.lookAt(viewer);
    this.muteSeal.scale.setScalar(1.18 + .29 * Math.exp(-age * 7.4));
    this.muteStroke.material.opacity = .79 + .15 * Math.sin(age * 6);
    this.paint(this.muteHalo, 'silence', age, 2.3, .47, .18, .96);
  }

  private drawBlast(pos: THREE.Vector3, vel: THREE.Vector3): void {
    const speed = vel.length(), axis = this.tmp.copy(vel).normalize();
    this.bound.position.copy(pos);
    this.bound.quaternion.identity();
    for (let i = 0; i < this.braces.length; i++) {
      const d = this.braces[i];
      d.quaternion.copy(this.orient.setFromUnitVectors(Z, axis));
      d.rotateZ(this.blastAge * (i % 2 ? -.79 : 1.15) + i * 1.4);
      d.position.copy(axis).multiplyScalar(-3.4 - i * (4.6 + .033 * speed));
      d.scale.setScalar(5.8 + i * 3.35);
      this.paint(d, 'blast_away', this.blastAge, i * 1.7, (.96 - .18 * i) * clamp01(speed / 110), 1.06, .76);
    }
  }

  private drawFrozen(projectiles: ProjectileSystem): void {
    this.frozenMarks.visible = projectiles.areBossProjectilesFrozen;
    if (!this.frozenMarks.visible) return;
    let n = 0;
    const cap = Math.floor(132 * (.44 + this.detail * .56));
    const mark = (pos: THREE.Vector3, dir: THREE.Vector3, r: number): void => {
      if (n >= cap) return;
      this.marker.position.copy(pos);
      this.marker.quaternion.setFromUnitVectors(UP, dir);
      this.marker.scale.set(r, r * 1.35, r);
      this.marker.updateMatrix();
      this.frozenMarks.setMatrixAt(n++, this.marker.matrix);
    };
    for (const b of projectiles.bolts) {
      if (b.active && b.team === 'boss' && !b.dispersed) mark(b.pos, this.tmp.copy(b.vel).normalize(), b.radius * 2.06 + .43);
    }
    for (const b of projectiles.beams) {
      if (!b.active || b.team !== 'boss') continue;
      mark(b.origin, b.dir, b.radius * 1.91);
      mark(b.endPoint, b.dir, b.radius * 1.63);
    }
    this.frozenMarks.count = n;
    this.frozenMarks.instanceMatrix.needsUpdate = true;
  }

  public hide(): void { this.root.visible = false; }

  public reset(): void {
    this.hide();
    for (const e of this.echoes) e.age = e.life;
    this.frozenMarks.count = 0;
    this.blastAge = 0;
  }

  public dispose(): void {
    this.scene.remove(this.root);
    this.root.traverse(o => { if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments) (o.material as THREE.Material).dispose(); });
    this.discGeo.dispose();
    this.mouthMark.geometry.dispose();
    this.muteStroke.geometry.dispose();
    this.crushRim.geometry.dispose();
    for (const { threads } of this.fronts.values()) threads.geometry.dispose();
    this.frozenMarks.geometry.dispose();
    this.frozenMarks.dispose();
  }
}

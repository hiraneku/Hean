import * as THREE from 'three';
import type { EaFrame } from '../combat/Ea';
import { EA_TIMES, eaBeamPower, eaEase, eaRadius, eaRotor } from '../spells/EaConfig';
import type { GraphicsQuality } from '../types/game';
import { EaRelic } from './EaRelic';
import { EaGauntlet, EaKey } from './EaKey';
import { EaLattice, EaLightning } from './EaLattice';
import { poseEa, type EaPose } from './EaPose';
import { EA_PARTICLE_BUDGET, EaShards, EaSparks, eaSeed } from './EaParticles';
import { EaBeamVFX, eaRibbons } from './EaBeamVFX';
import { EA_GLINT_FRAG, EA_HAZE_FRAG, EA_NOVA_FRAG, EA_PORTAL_FRAG, EA_PRESSURE_FRAG, EA_RIFT_FRAG,
  EA_STORM_FRAG, EA_STORM_VERT, eaShader } from './EaShaders';

const UP = new THREE.Vector3(0, 1, 0);
const Q = { high: [13, 44, 24], balanced: [10, 34, 31], lite: [7, 26, 43] } as const;
const PRE_FORGE = new Set(['summon', 'catch', 'raise', 'unseal', 'lattice', 'recall']);
const LATTICE = new Set(['unseal', 'lattice', 'recall']);
const GOLD = new THREE.Color(0xff9b2e), RED = new THREE.Color(0xff2b42);
type Mesh = THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
interface Rift { crack: Mesh; burst: Mesh; age: number; span: number; size: number; hit: boolean }

export class EaVFX {
  private readonly root = new THREE.Group();
  private readonly key = new EaKey();
  private readonly grip = new EaGauntlet();
  private readonly relic = new EaRelic();
  private readonly lattice = new EaLattice();
  private readonly lightning = new EaLightning();
  private readonly beam = new EaBeamVFX();
  private readonly shards = new EaShards();
  private readonly sparks = new EaSparks(EA_PARTICLE_BUDGET.high, 'Ea · rising star-motes');
  private readonly panel = new THREE.PlaneGeometry(2, 2);
  private readonly canopyGeometry = { high: eaRibbons(Q.high[0], Q.high[1]), balanced: eaRibbons(Q.balanced[0], Q.balanced[1]), lite: eaRibbons(Q.lite[0], Q.lite[1]) };
  private readonly portal: Mesh;
  private readonly forgeRing: Mesh;
  private readonly nova: Mesh;
  private readonly glint: Mesh;
  private readonly redHaze: Mesh;
  private readonly storm = new THREE.Group();
  private readonly winds: Mesh;
  private readonly light = new THREE.PointLight(GOLD, 0, 24, 2);
  private readonly rifts: Rift[] = [];
  private readonly anchor = new THREE.Vector3();
  private readonly temp = new THREE.Vector3();
  private readonly orient = new THREE.Quaternion();
  private readonly turn = new THREE.Euler();
  private phase: EaFrame['phase'] | null = null;
  private quality: GraphicsQuality = 'high';
  private clock = 0;
  private riftId = 0;
  private nextRift = 0;

  constructor(scene: THREE.Scene) {
    this.root.name = 'Ea · Noble Phantasm';
    const plane = (name: string, shader: string, uniforms: Record<string, number>, additive = false): Mesh => {
      const m = new THREE.Mesh(this.panel, eaShader(shader, uniforms, undefined, additive ? THREE.AdditiveBlending : THREE.NormalBlending));
      m.name = name;
      return m;
    };
    this.portal = plane('Babylon · downward aperture', EA_PORTAL_FRAG, { uTime: 0, uLife: 0 });
    this.portal.rotation.x = Math.PI / 2;
    this.forgeRing = plane('Ea · golden transformation shell', EA_PRESSURE_FRAG, { uTime: 0, uLife: 0, uGold: 1 }, true);
    this.nova = plane('Ea · condensed star at the crown', EA_NOVA_FRAG, { uTime: 0, uLife: 0, uGold: 0, uHot: 1 });
    this.glint = plane('Ea · anamorphic glint', EA_GLINT_FRAG, { uLife: 0, uGold: 1 }, true);
    this.redHaze = plane('Ea · red pressure haze', EA_HAZE_FRAG, { uTime: 0, uLife: 0, uGold: 0 });
    this.glint.renderOrder = 8;
    this.nova.renderOrder = 2;
    this.redHaze.renderOrder = -2;
    this.winds = new THREE.Mesh(this.canopyGeometry.high, eaShader(EA_STORM_FRAG, { uTime: 0, uAngle: 0, uLife: 0, uSpan: 0 }, EA_STORM_VERT));
    this.winds.frustumCulled = false;
    this.winds.renderOrder = 1;
    this.lightning.mesh.renderOrder = 3;
    this.storm.add(this.winds, this.lightning.mesh);
    this.storm.name = 'Ea · counter-rotating storm';
    this.root.add(this.portal, this.key.root, this.grip.root, this.lattice.root, this.relic.root, this.forgeRing, this.redHaze,
      this.nova, this.glint, this.storm, this.sparks.mesh, this.beam.root, this.shards.mesh, this.shards.sparks.mesh);
    for (let i = 0; i < 20; i++) {
      const crack = plane('Enuma Elish · severed space', EA_RIFT_FRAG, { uLife: 0, uSeed: i + 2.17, uTime: 0, uLight: 1 });
      const burst = plane('Enuma Elish · impact boundary', EA_PRESSURE_FRAG, { uTime: 0, uLife: 0, uGold: .4 }, true);
      burst.renderOrder = 4;
      this.rifts.push({ crack, burst, age: 0, span: 0, size: 1, hit: false });
      this.root.add(crack, burst);
    }
    scene.add(this.root, this.light);
    this.reset();
  }

  public setQuality(q: GraphicsQuality): void {
    this.quality = q;
    this.winds.geometry = this.canopyGeometry[q];
    this.lattice.setQuality(q);
    this.beam.setQuality(q);
  }

  public hide(): void { this.root.visible = false; this.light.intensity = 0; }

  public reset(): void {
    this.hide();
    this.phase = null;
    this.clock = this.riftId = this.nextRift = 0;
    this.shards.hide();
    for (const r of this.rifts) {
      r.span = 0;
      r.crack.visible = r.burst.visible = false;
    }
  }

  public impact(point: THREE.Vector3, rotation: THREE.Quaternion, size: number): void {
    this.openRift(point, rotation, size, 1.46, true);
  }

  private openRift(position: THREE.Vector3, rotation: THREE.Quaternion, size: number, life: number, hit: boolean): void {
    const r = this.rifts[this.riftId++ % this.rifts.length];
    const k = this.riftId * 1.61803399;
    r.age = 0; r.span = life; r.size = size; r.hit = hit;
    r.crack.position.copy(position);
    r.crack.scale.set(size * 1.27, size * (hit ? .34 : .23), 1);
    this.orient.setFromEuler(this.turn.set(.34 * Math.sin(k), (hit ? .76 : .46) * Math.cos(k * 2), k));
    r.crack.quaternion.copy(rotation).multiply(this.orient);
    r.burst.position.copy(position);
    r.burst.quaternion.copy(rotation);
    r.crack.visible = true;
  }

  public update(dt: number, frame: EaFrame | null, camera: THREE.PerspectiveCamera, player: THREE.Vector3,
    forward: THREE.Vector3, right: THREE.Vector3, fp: boolean, flashScale: number, pixels: number): void {
    const phase = frame?.phase ?? null;
    if (phase === 'summon' && this.phase !== 'summon') { this.clock = 0; this.nextRift = 20; }
    this.clock += frame ? dt : 0;
    const highlight = .84 + .16 * Math.min(1.5, flashScale);
    const density = pixels * camera.projectionMatrix.elements[5] * .5;
    const beam = frame?.phase === 'beam' ? frame : null;
    this.beam.update(beam, camera, density, highlight);
    if (beam) {
      const { path, front } = beam.volume;
      while (this.nextRift <= front) {
        const d = this.nextRift, a = d * .89, r = eaRadius(d);
        this.temp.set(.70 * r * Math.cos(a), .63 * r * Math.sin(a), d).applyQuaternion(path.rotation).add(path.origin);
        this.openRift(this.temp, path.rotation, 4.5 + r * .72, 1.25 + .59 * eaSeed(a), false);
        this.nextRift += Q[this.quality][2];
      }
    }
    let scars = false;
    for (const r of this.rifts) {
      if (r.span <= 0) continue;
      r.age += dt;
      r.crack.visible = r.age < r.span;
      r.burst.visible = r.hit && r.age < .61;
      scars ||= r.crack.visible || r.burst.visible;
      if (!r.crack.visible) { r.span = 0; continue; }
      const u = r.crack.material.uniforms;
      u.uLife.value = eaEase(r.age, 0, .091) * (1 - eaEase(r.age / r.span, .18, 1));
      u.uTime.value = r.age;
      u.uLight.value = highlight;
      if (r.burst.visible) {
        r.burst.scale.setScalar(r.size * (.65 + 1.79 * eaEase(r.age, 0, .56)));
        r.burst.material.uniforms.uLife.value = (.62 + highlight * .29) * (1 - eaEase(r.age, .055, .61));
        r.burst.material.uniforms.uTime.value = r.age;
      }
    }

    this.root.visible = !!frame || scars;
    if (!frame) {
      this.phase = null;
      this.light.intensity = 0;
      this.forgeRing.visible = this.portal.visible = this.key.root.visible = this.relic.root.visible = this.grip.root.visible = false;
      this.lattice.root.visible = this.sparks.mesh.visible = this.redHaze.visible = this.nova.visible = this.glint.visible = this.storm.visible = false;
      this.shards.hide();
      return;
    }
    const { age } = frame, p = age / EA_TIMES[frame.phase];
    const pose = poseEa(frame, player, forward, right);
    const forge = frame.phase === 'forge';
    const shedding = frame.phase === 'dissolve';
    const stillKey = PRE_FORGE.has(frame.phase) || (forge && p < .69);
    const blade = !PRE_FORGE.has(frame.phase) && (!forge || p > .19);
    this.key.root.visible = stillKey;
    if (stillKey) this.key.update(pose, frame.phase === 'summon', forge ? eaEase(p, .13, .69) : 0);
    this.relic.root.visible = blade && (!shedding || p < .94);
    // The disintegrating blade and its chips remain where the grip releases
    // them, instead of following the player in a new direction as they fade.
    const lockedAsh = shedding && this.phase === 'dissolve';
    if (!lockedAsh) {
      this.relic.root.position.copy(pose.guard);
      this.relic.root.quaternion.copy(pose.rotation);
      this.relic.root.scale.setScalar(pose.scale);
    }
    const rotor = eaRotor(frame.phase, age);
    if (blade) this.relic.animate(rotor.angle, rotor.speed, shedding ? eaEase(p, .01, .97) : forge ? 1 - eaEase(p, .21, .94) : 0);
    if (shedding) {
      if (!lockedAsh) {
        this.relic.root.updateMatrixWorld(true);
        this.shards.capture(this.relic.root.matrixWorld);
      }
      this.shards.update(eaEase(p, .01, .995), density, this.quality);
    } else this.shards.hide();

    const reach = frame.phase === 'summon' ? eaEase(p, .42, .98) : shedding ? 1 - eaEase(p, .14, .81) : 1;
    this.grip.update(pose, reach, shedding ? reach : 1, fp, stillKey && !blade);
    const opening = frame.phase === 'summon' ? eaEase(p, .01, .28) : frame.phase === 'catch' ? 1 - eaEase(p, .06, .87) : 0;
    this.portal.visible = opening > .01;
    if (this.portal.visible) {
      this.portal.position.copy(pose.portal);
      this.portal.scale.setScalar(1.88 * (.27 + .73 * opening));
      this.portal.material.uniforms.uTime.value = this.clock;
      this.portal.material.uniforms.uLife.value = opening;
    }
    const lattice = LATTICE.has(frame.phase);
    const open = frame.phase === 'unseal' ? eaEase(p, .02, .92) : Number(lattice);
    const shut = frame.phase === 'recall' ? eaEase(p, 0, .97) : 0;
    this.lattice.root.position.copy(pose.keyTip);
    this.lattice.root.quaternion.setFromAxisAngle(UP, Math.atan2(-pose.heading.x, -pose.heading.z) + .14);
    this.lattice.update(open, shut, this.clock, Number(lattice) * (1 - eaEase(shut, .76, 1)), camera.aspect < .9);

    const storm = frame.phase === 'charge' ? eaEase(p, .025, .76) : frame.phase === 'aim' || frame.phase === 'focus'
      ? 1 : beam ? eaBeamPower(age) * (.37 + .63 * (1 - eaEase(age, .19, 1.0))) : 0;
    const ball = frame.phase === 'charge' ? eaEase(p, .27, .97) : frame.phase === 'aim' || frame.phase === 'focus' ? 1 : 0;
    const full = frame.phase === 'charge' ? eaEase(p, .84, .98) : frame.phase === 'aim' || frame.phase === 'focus' ? 1 : 0;
    const readyStar = frame.phase === 'charge' ? eaEase(p, .88, .995) : frame.phase === 'aim' ? 1 - .81 * eaEase(p, .11, .67) : frame.phase === 'focus' ? .27 + .22 * p : 0;
    const gold = forge ? eaEase(p, 0, .28) * (1 - eaEase(p, .51, 1)) : 0;
    const clasp = frame.phase === 'catch' ? (1 - eaEase(p, .02, 1)) * eaEase(p, 0, .11) : 0;
    const muzzle = beam ? (1 - eaEase(age, .071, .43)) * eaEase(age, 0, .04) : 0;
    const flare = Math.max(gold, ball, muzzle * .84);
    const crown = pose.tip.clone().addScaledVector(pose.axis, ball * .32);
    this.anchor.copy(forge ? pose.key.clone().lerp(pose.guard, .52).addScaledVector(pose.axis, 1.14) : beam ? beam.volume.path.origin : crown);
    this.nova.visible = flare > .01;
    if (this.nova.visible) {
      this.nova.position.copy(this.anchor);
      this.nova.quaternion.copy(camera.quaternion);
      const size = forge ? 2.1 + 2.32 * gold : beam ? 5.4 + 2.2 * muzzle : .36 + 3.69 * ball;
      this.nova.scale.set(size * (forge ? .72 : .91), size * (forge ? 1.21 : 1.07), size);
      this.nova.material.uniforms.uTime.value = this.clock;
      this.nova.material.uniforms.uLife.value = flare * (.69 + .31 * highlight);
      this.nova.material.uniforms.uGold.value = Math.max(gold, full * .98, muzzle * .79);
      this.nova.material.uniforms.uHot.value = (.71 + .29 * highlight) * (.84 + .28 * Math.max(full, gold));
    }
    const patternStar = lattice ? .58 * eaEase(open, .44, .93) * (1 - shut) : 0;
    const glint = Math.max(gold * .91, readyStar, patternStar, muzzle * .61);
    this.glint.visible = glint > .01;
    if (this.glint.visible) {
      this.glint.position.copy(this.anchor);
      if (patternStar > 0) this.glint.position.copy(pose.keyTip).addScaledVector(UP, 9.2 * (1 - .91 * shut));
      this.glint.quaternion.copy(camera.quaternion);
      this.glint.scale.set((patternStar > 0 ? 21 : fp ? 7.5 : 13.4) * (.47 + .53 * glint), .98 + glint * .34, 1);
      this.glint.material.uniforms.uLife.value = glint * (.48 + .46 * highlight);
      this.glint.material.uniforms.uGold.value = patternStar > 0 ? .09 : 1;
    }
    this.forgeRing.visible = gold > .01 || clasp > .02;
    if (this.forgeRing.visible) {
      this.forgeRing.position.copy(forge ? this.anchor : pose.grip);
      this.orient.setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
      this.forgeRing.quaternion.copy(pose.rotation).multiply(this.orient);
      this.forgeRing.scale.setScalar(forge ? 1.2 + 3.2 * p : .37 + 1.4 * p);
      this.forgeRing.material.uniforms.uLife.value = Math.max(clasp * .95, gold * .93);
      this.forgeRing.material.uniforms.uTime.value = this.clock;
    }
    this.showStorm(pose, camera, storm, ball, rotor.angle, flashScale);
    if (!shedding) this.showMotes(frame, pose, density, opening, open, shut, gold, storm, ball, full);
    else this.sparks.mesh.visible = false;
    this.light.position.copy(forge ? this.anchor : blade ? crown : pose.keyTip);
    if (!blade && !forge) this.light.position.addScaledVector(pose.axis, -.90).addScaledVector(pose.heading, -1.64);
    const plasma = beam ? eaBeamPower(age) : 0;
    this.light.color.copy(GOLD).lerp(RED, Math.max(plasma * .89, storm * (1 - full * .72), open * (1 - shut) * .82));
    this.light.intensity = shedding ? 23 * (1 - p) : 21 + opening * 39 + gold * 108 + storm * 35 + ball * 57 + muzzle * 48 + plasma * 46;
    this.phase = phase;
  }

  private showStorm(pose: EaPose, camera: THREE.PerspectiveCamera, amount: number, ball: number, angle: number, flash: number): void {
    this.storm.visible = this.redHaze.visible = amount > .012;
    if (!this.storm.visible) return;
    this.storm.position.copy(pose.guard);
    this.storm.quaternion.copy(pose.rotation);
    this.storm.scale.setScalar(pose.scale);
    const u = this.winds.material.uniforms;
    u.uTime.value = this.clock;
    u.uAngle.value = angle;
    u.uLife.value = amount * (.83 + .14 * ball);
    u.uSpan.value = amount;
    this.lightning.update(this.clock, amount, ball, Math.min(1.5, flash), this.quality);
    this.redHaze.position.copy(pose.guard).addScaledVector(pose.axis, 2.29).addScaledVector(pose.heading, 5.4);
    this.redHaze.quaternion.copy(camera.quaternion);
    this.redHaze.scale.set(12.5 + 2.9 * ball, 7.1 + 2.3 * ball, 1);
    this.redHaze.material.uniforms.uLife.value = amount * (.74 + .20 * ball);
    this.redHaze.material.uniforms.uTime.value = this.clock;
    this.redHaze.material.uniforms.uGold.value = .16 * ball;
  }

  private showMotes(frame: EaFrame, pose: EaPose, pixels: number, portal: number, lattice: number, recall: number,
    forge: number, storm: number, ball: number, full: number): void {
    const count = EA_PARTICLE_BUDGET[this.quality];
    const isPattern = LATTICE.has(frame.phase);
    const energy = Math.max(portal, lattice, forge, storm);
    if (energy <= .016) { this.sparks.mesh.visible = false; return; }
    for (let i = 0; i < count; i++) {
      const s = eaSeed(i * 1.76), q = eaSeed(i + 1.331);
      const flow = (q + this.clock * (.32 + .46 * s)) % 1;
      const az = i * 2.39996, angle = az + flow * 1.3;
      const glimmer = .52 + .48 * Math.sin(az + this.clock * (2.3 + s * 3.5)) ** 2;
      let gold = 1, strength = glimmer * (1 - eaEase(flow, .72, 1));
      if (isPattern) {
        const h = lattice * (.13 + .84 * flow) * (1 - .93 * recall);
        const r = (.22 + h * 5.9) * (.41 + .58 * s) * (1 - .89 * recall);
        this.temp.set(Math.cos(angle) * r, h * 23.4, Math.sin(angle) * r).add(pose.keyTip);
        gold = 1 - Math.min(1, h * 2.2);
      } else if (frame.phase === 'summon' || frame.phase === 'catch') {
        const r = (1.53 - flow * .98) * (.50 + .45 * s);
        this.temp.set(Math.cos(angle) * r, -.07 - flow * 2.33, Math.sin(angle) * r).add(pose.portal);
      } else if (frame.phase === 'forge') {
        const r = (.29 + flow * 3.11) * (.47 + .64 * s);
        this.temp.set(Math.cos(angle) * r, (q - .39) * (2.9 + flow * 3.71), Math.sin(angle) * r).applyQuaternion(pose.rotation).add(this.anchor);
        strength *= forge;
      } else {
        const r = (.31 + (1 - flow) * (4.3 + 5 * ball)) * (.39 + .77 * s);
        const a = angle + this.clock * (i % 2 ? 1.8 : -1.2) + 3.77 * flow;
        const y = -.44 + q * (6.44 + ball * 1.52) + flow * 1.11;
        this.temp.set(Math.cos(a) * r, y, Math.sin(a) * r).applyQuaternion(pose.rotation).add(pose.guard);
        gold = i % 5 === 0 ? .83 : eaSeed(i * .64) * .45 + .41 * full;
        strength *= .67 + .33 * full;
      }
      const starSlice = full > .1 && i < 14;
      if (starSlice) {
        const a = angle + this.clock * 3.13;
        const r = (.21 + s * .66) * flow;
        this.temp.set(Math.cos(a) * r, .33 + flow * (1.18 + s * .84), Math.sin(a) * r)
          .applyQuaternion(pose.rotation).add(pose.tip);
        strength *= full * .95;
        gold = 1;
      }
      this.sparks.set(i, this.temp.x, this.temp.y, this.temp.z, (starSlice ? .128 : .041) + .23 * s * s, energy * strength, gold);
    }
    this.sparks.upload(count, pixels);
  }

  public dispose(): void {
    this.key.dispose(); this.grip.dispose(); this.relic.dispose(); this.lattice.dispose(); this.lightning.dispose();
    this.beam.dispose(); this.shards.dispose(); this.sparks.dispose();
    this.panel.dispose();
    for (const g of Object.values(this.canopyGeometry)) g.dispose();
    for (const m of [this.portal, this.forgeRing, this.nova, this.glint, this.redHaze, this.winds,
      ...this.rifts.flatMap(r => [r.crack, r.burst])]) m.material.dispose();
    this.light.removeFromParent();
    this.root.removeFromParent();
  }
}

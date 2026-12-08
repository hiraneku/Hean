import * as THREE from 'three';
import type { EaFrame } from '../combat/Ea';
import { EA_PATTERN, EA_TIMES, eaBeamPower, eaEase, eaGlide, eaPatternDepth, eaPatternFront, eaPatternHalfSpan, eaPatternRise, eaRadius, eaRotor } from '../spells/EaConfig';
import type { GraphicsQuality } from '../types/game';
import { EaRelic } from './EaRelic';
import { EaKey } from './EaKey';
import { EaGroundScorch } from './EaGroundScorch';
import { EaLattice, EaLightning } from './EaLattice';
import { poseEa, type EaPose } from './EaPose';
import { EA_PARTICLE_BUDGET, EaShards, EaSparks, eaSeed } from './EaParticles';
import { EaBeamVFX, eaRibbons } from './EaBeamVFX';
import { EA_GLINT_FRAG, EA_HAZE_FRAG, EA_NOVA_FRAG, EA_PORTAL_FRAG, EA_PRESSURE_FRAG, EA_RIFT_FRAG, EA_SEAL_FRAG,
  EA_STORM_FRAG, EA_STORM_VERT, eaShader } from './EaShaders';

const UP = new THREE.Vector3(0, 1, 0), MX = new THREE.Vector3(1, 0, 0);
const Q = {
  high: [18, 52, 38, 54], balanced: [13, 40, 52, 36], lite: [9, 29, 69, 22],
} as const;
const PRE_FORGE = new Set(['summon', 'hover', 'raise', 'unseal', 'lattice', 'recall']);
const LATTICE = new Set(['unseal', 'lattice', 'recall']);
const GOLD = new THREE.Color(0xff9b2e), RED = new THREE.Color(0xff2b42);
type Mesh = THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
interface Rift { crack: Mesh; burst: Mesh; age: number; span: number; size: number; hit: boolean }

export class EaVFX {
  private readonly root = new THREE.Group();
  private readonly key = new EaKey();
  private readonly relic = new EaRelic();
  private readonly lattice = new EaLattice();
  private readonly lightning = new EaLightning();
  private readonly beam = new EaBeamVFX();
  private readonly groundScorch: EaGroundScorch;
  private readonly shards = new EaShards();
  private readonly sparks = new EaSparks(EA_PARTICLE_BUDGET.high, 'Ea · rising star-motes');
  private readonly panel = new THREE.PlaneGeometry(2, 2);
  private readonly canopyGeometry = { high: eaRibbons(Q.high[0], Q.high[1]), balanced: eaRibbons(Q.balanced[0], Q.balanced[1]), lite: eaRibbons(Q.lite[0], Q.lite[1]) };
  private readonly portal: Mesh;
  private readonly forgeRing: Mesh;
  private readonly nova: Mesh;
  private readonly glint: Mesh;
  private readonly redHaze: Mesh;
  private readonly seals: Mesh[];
  private readonly storm = new THREE.Group();
  private readonly winds: Mesh;
  private readonly light = new THREE.PointLight(GOLD, 0, 58, 2);
  private readonly rifts: Rift[] = [];
  private readonly anchor = new THREE.Vector3();
  private readonly temp = new THREE.Vector3();
  private readonly orient = new THREE.Quaternion();
  private readonly orientOffset = new THREE.Vector3();
  private readonly turn = new THREE.Euler();
  private phase: EaFrame['phase'] | null = null;
  private quality: GraphicsQuality = 'high';
  private clock = 0;
  private riftId = 0;
  private nextRift = 0;

  constructor(scene: THREE.Scene, arenaHalfSize: number) {
    this.groundScorch = new EaGroundScorch(scene, arenaHalfSize);
    this.root.name = 'Ea · Noble Phantasm';
    const plane = (name: string, shader: string, uniforms: Record<string, number>, additive = false): Mesh => {
      const m = new THREE.Mesh(this.panel, eaShader(shader, uniforms, undefined, additive ? THREE.AdditiveBlending : THREE.NormalBlending));
      m.name = name;
      return m;
    };
    this.portal = plane('Babylon · downward aperture', EA_PORTAL_FRAG, { uTime: 0, uLife: 0 });
    this.portal.rotation.x = Math.PI / 2;
    this.forgeRing = plane('Ea · golden transformation shell', EA_PRESSURE_FRAG, { uTime: 0, uLife: 0, uGold: 1 }, true);
    this.nova = plane('Ea · condensed star at the crown', EA_NOVA_FRAG, { uTime: 0, uLife: 0, uGold: 0, uHot: 1, uOrb: 0 });
    this.glint = plane('Ea · anamorphic glint', EA_GLINT_FRAG, { uLife: 0, uGold: 1, uSpark: 0 }, true);
    this.redHaze = plane('Ea · red pressure haze', EA_HAZE_FRAG, { uTime: 0, uLife: 0, uGold: 0 });
    this.seals = [0, 1, 2].map(i => plane(`Ea · orbital seal ${i + 1}`, EA_SEAL_FRAG, { uTime: 0, uLife: 0, uGold: 1 }, true));
    this.glint.renderOrder = 8;
    this.nova.renderOrder = 2;
    this.redHaze.renderOrder = -2;
    this.winds = new THREE.Mesh(this.canopyGeometry.high, eaShader(EA_STORM_FRAG, { uTime: 0, uAngle: 0, uLife: 0, uSpan: 0 }, EA_STORM_VERT));
    this.winds.frustumCulled = false;
    this.winds.renderOrder = 1;
    this.lightning.mesh.renderOrder = 3;
    this.storm.add(this.winds, this.lightning.mesh);
    this.storm.name = 'Ea · counter-rotating storm';
    this.root.add(this.portal, this.key.root, this.lattice.root, this.relic.root, this.forgeRing, this.redHaze, ...this.seals,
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

  public patternPoint(x: number, height: number): THREE.Vector3 | null {
    if (!this.phase || !LATTICE.has(this.phase)) return null;
    return new THREE.Vector3(x, height, -eaPatternDepth(height))
      .applyQuaternion(this.lattice.root.quaternion).add(this.lattice.root.position);
  }

  public hide(): void { this.root.visible = false; this.light.intensity = 0; }

  public reset(): void {
    this.hide();
    this.phase = null;
    this.clock = this.riftId = this.nextRift = 0;
    this.shards.hide();
    this.groundScorch.reset();
    for (const r of this.rifts) {
      r.span = 0;
      r.crack.visible = r.burst.visible = false;
    }
  }

  public impact(point: THREE.Vector3, rotation: THREE.Quaternion, size: number): void {
    this.openRift(point, rotation, size, 1.81, true);
  }

  public scorchImpact(point: THREE.Vector3, dir: THREE.Vector3, size: number): void {
    this.groundScorch.strike(point, dir, size);
  }

  public burnPulse(point: THREE.Vector3, rotation: THREE.Quaternion): void {
    this.openRift(point, rotation, 3.9, .38, false);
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
    forward: THREE.Vector3, right: THREE.Vector3, aimPreview: THREE.Vector3 | null, fp: boolean, flashScale: number, pixels: number): void {
    const phase = frame?.phase ?? null;
    if (phase === 'summon' && this.phase !== 'summon') { this.clock = 0; this.nextRift = 24; }
    this.clock += frame ? dt : 0;
    const highlight = .84 + .16 * Math.min(1.5, flashScale);
    const density = pixels * camera.projectionMatrix.elements[5] * .5;
    const beam = frame?.phase === 'beam' ? frame : null;
    this.beam.update(beam, camera, density, highlight);
    if (beam) {
      if (this.phase !== 'beam') this.groundScorch.beginCast();
      const { path, front } = beam.volume;
      this.groundScorch.trace(beam.volume, beam.age);
      while (this.nextRift <= Math.min(front, 920)) {
        const d = this.nextRift, a = d * .89, r = eaRadius(d) * beam.volume.radiusScale;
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
      r.burst.visible = r.hit && r.age < .94;
      scars ||= r.crack.visible || r.burst.visible;
      if (!r.crack.visible) { r.span = 0; continue; }
      const u = r.crack.material.uniforms;
      u.uLife.value = eaEase(r.age, 0, .091) * (1 - eaEase(r.age / r.span, .18, 1));
      u.uTime.value = r.age;
      u.uLight.value = highlight;
      if (r.burst.visible) {
        r.burst.scale.setScalar(r.size * (.64 + 3.14 * (1 - (1 - Math.min(1, r.age / .94)) ** 2)));
        r.burst.material.uniforms.uLife.value = (.52 + highlight * .34) * (1 - eaEase(r.age, .075, .94));
        r.burst.material.uniforms.uTime.value = r.age;
      }
    }

    this.root.visible = !!frame || scars;
    if (!frame) {
      this.phase = null;
      this.light.intensity = 0;
      this.forgeRing.visible = this.portal.visible = this.key.root.visible = this.relic.root.visible = false;
      for (const seal of this.seals) seal.visible = false;
      this.lattice.root.visible = this.sparks.mesh.visible = this.redHaze.visible = this.nova.visible = this.glint.visible = this.storm.visible = false;
      this.shards.hide();
      return;
    }
    const { age } = frame, p = age / EA_TIMES[frame.phase];
    const pose = poseEa(aimPreview ? { ...frame, direction: aimPreview } : frame, player, forward, right);
    const forge = frame.phase === 'forge';
    const shedding = frame.phase === 'dissolve';
    const stillKey = PRE_FORGE.has(frame.phase) || (forge && p < .71);
    const blade = !PRE_FORGE.has(frame.phase) && (!forge || p > .19);
    this.key.root.visible = stillKey;
    if (stillKey) this.key.update(pose, frame.phase === 'summon', forge ? eaGlide(p, .09, .71) : 0, this.clock);
    this.relic.root.visible = blade && (!shedding || p < .94);
    // The blade and flakes hold their last world-space position as they fade.
    const lockedAsh = shedding && this.phase === 'dissolve';
    if (!lockedAsh) {
      this.relic.root.position.copy(pose.guard);
      this.relic.root.quaternion.copy(pose.rotation);
      this.relic.root.scale.setScalar(pose.scale);
    }
    const rotor = eaRotor(frame.phase, age);
    if (blade) this.relic.animate(rotor.angle, rotor.speed, shedding ? eaEase(p, .01, .97) : forge ? 1 - eaGlide(p, .19, .94) : 0, this.clock);
    if (shedding) {
      if (!lockedAsh) {
        this.relic.root.updateMatrixWorld(true);
        this.shards.capture(this.relic.root.matrixWorld);
      }
      this.shards.update(eaEase(p, .01, .995), density, this.quality);
    } else this.shards.hide();

    const opening = frame.phase === 'summon' ? eaGlide(p, 0, .31) : frame.phase === 'hover' ? 1 - eaGlide(p, .03, .92) : 0;
    this.portal.visible = opening > .01;
    if (this.portal.visible) {
      this.portal.position.copy(pose.portal);
      this.portal.scale.setScalar(1.72 * (.31 + .69 * opening));
      this.portal.material.uniforms.uTime.value = this.clock;
      this.portal.material.uniforms.uLife.value = opening;
    }
    const lattice = LATTICE.has(frame.phase);
    const engraving = frame.phase === 'unseal' ? p : Number(lattice);
    const open = eaGlide(engraving, .02, .98);
    const shut = frame.phase === 'recall' ? p : 0;
    const livePattern = open * (1 - eaEase(shut, .20, .98));
    if (lattice && (!this.phase || !LATTICE.has(this.phase))) {
      // The monumental architecture is fixed in world space after engraving.
      // Motion of the caster, the key or the camera does not drag its walls.
      this.lattice.root.position.copy(pose.keyTip);
      this.lattice.root.quaternion.setFromAxisAngle(UP, Math.atan2(-pose.heading.x, -pose.heading.z) + .08);
    }
    this.lattice.update(engraving, shut, this.clock, lattice);

    const power = beam ? eaBeamPower(age) : 0;
    const storm = frame.phase === 'reveal' ? .12 * eaGlide(p) : frame.phase === 'charge' ? .12 + .88 * eaGlide(p, .02, .78)
      : frame.phase === 'aim' || frame.phase === 'focus' ? 1
      : beam ? (.23 + .77 * (1 - eaGlide(age, .04, .92))) * (.8 + .20 * power) * Math.sqrt(rotor.speed) : 0;
    const ball = frame.phase === 'charge' ? eaEase(p, .24, .96) : frame.phase === 'aim' || frame.phase === 'focus' ? 1 : 0;
    const full = frame.phase === 'charge' ? eaGlide(p, .76, .96) : frame.phase === 'aim' || frame.phase === 'focus' ? 1 : 0;
    const readyStar = frame.phase === 'charge' ? eaGlide(p, .81, .996) : frame.phase === 'aim' ? 1 - .68 * eaGlide(p, .09, .82) : frame.phase === 'focus' ? .32 + .09 * p : 0;
    const gold = forge ? eaGlide(p, .03, .36) * (1 - eaGlide(p, .44, 1)) : 0;
    const bloom = frame.phase === 'hover' ? (1 - eaGlide(p, .15, .96)) * eaGlide(p, 0, .18) : 0;
    const muzzle = beam ? 1 - eaGlide(age, .035, .54) : 0;
    const flare = Math.max(gold * .91, ball, muzzle);
    this.anchor.copy(forge ? pose.keyTip.clone().lerp(pose.tip, p * .51) : beam ? beam.volume.path.origin : pose.tip);
    this.nova.visible = flare > .01;
    if (this.nova.visible) {
      this.nova.position.copy(this.anchor);
      this.nova.quaternion.copy(camera.quaternion);
      const size = forge ? 1.30 + 3.04 * gold : beam ? (5.31 + 3.63 * eaGlide(age, 0, .19))
        : (.36 + 4.78 * ball) * (1 + .036 * ball * Math.sin(this.clock * 9.4));
      this.nova.scale.set(size * (forge ? .74 : 1), size * (forge ? 1.23 : 1), 1);
      const u = this.nova.material.uniforms;
      u.uTime.value = this.clock;
      u.uLife.value = flare * (.74 + .26 * highlight);
      u.uGold.value = Math.max(gold, full * .94, muzzle * .96);
      u.uHot.value = (.75 + .25 * highlight) * (.95 + .31 * Math.max(full, gold, muzzle));
      u.uOrb.value = Number(ball > .01);
    }
    const patternStar = lattice ? .51 * eaEase(open, .36, .92) * (1 - eaEase(shut, .46, 1)) : 0;
    const glint = Math.max(gold * .89, readyStar * .87, ball * .27, patternStar, bloom * .35, muzzle * .92);
    this.glint.visible = glint > .01;
    if (this.glint.visible) {
      this.glint.position.copy(this.anchor);
      if (patternStar > 0) this.glint.position.copy(this.lattice.root.position).addScaledVector(UP, .85);
      if (bloom > .02 && !forge) this.glint.position.copy(pose.keyTip);
      this.glint.quaternion.copy(camera.quaternion);
      if (patternStar > 0) this.glint.scale.set(17.9, 1.61, 1);
      else this.glint.scale.set((fp ? 10.8 : 17.4) * (.41 + .59 * glint), 1.27 + glint * .82, 1);
      const u = this.glint.material.uniforms;
      u.uLife.value = glint * (.49 + .51 * highlight);
      u.uGold.value = patternStar > 0 ? .42 : 1;
      u.uSpark.value = ball * (.44 + .56 * Math.sin(this.clock * 7.1) ** 2);
    }
    this.forgeRing.visible = gold > .01 || bloom > .02;
    if (this.forgeRing.visible) {
      this.forgeRing.position.copy(forge ? this.anchor : pose.key);
      this.orient.setFromAxisAngle(MX, -Math.PI / 2);
      this.forgeRing.quaternion.copy(pose.rotation).multiply(this.orient);
      this.forgeRing.scale.setScalar(forge ? .79 + 4.28 * eaGlide(p, .08, 1) : .51 + 1.53 * eaEase(p));
      this.forgeRing.material.uniforms.uLife.value = Math.max(bloom * .66, gold * .86);
      this.forgeRing.material.uniforms.uTime.value = this.clock;
    }
    const keyHalo = frame.phase === 'hover' ? eaGlide(p, 0, .32) : frame.phase === 'raise' ? 1 : frame.phase === 'unseal' ? 1 - eaGlide(p, 0, .33) : 0;
    this.showSeals(pose, gold, ball, full, open, shut, muzzle, beam ? eaGlide(age, 0, .23) : 0, shedding, keyHalo);
    this.showStorm(pose, camera, storm, Math.max(ball, muzzle), rotor.angle, flashScale);
    if (!shedding) this.showMotes(frame, pose, density, opening, open, eaPatternRise(engraving), shut, gold, storm, ball, full);
    else this.sparks.mesh.visible = false;
    this.light.position.copy(forge ? this.anchor : blade ? pose.tip : pose.keyTip);
    if (!blade && !forge) this.light.position.addScaledVector(pose.heading, -2.2);
    if (beam) this.light.position.addScaledVector(beam.direction, Math.min(12.5, beam.volume.front * .28));
    this.light.color.copy(GOLD).lerp(RED, Math.max(power * .79, storm * (1 - full * .74), livePattern * .64));
    this.light.intensity = shedding ? 26 * (1 - p) : 22 + opening * 42 + gold * 123 + storm * 75 + ball * 108 + muzzle * 129 + power * 170 + livePattern * 78;
    this.phase = phase;
  }

  private showSeals(pose: EaPose, forge: number, ball: number, full: number, vault: number, recall: number,
    muzzle: number, release: number, ending: boolean, keyHalo: number): void {
    for (let i = 0; i < this.seals.length; i++) {
      const seal = this.seals[i];
      const height = .29 + i * 3.9;
      const ink = vault * eaEase(eaPatternFront(recall), height - 1.9, height + EA_PATTERN.band);
      const strength = Math.max(forge * (1 - i * .14), full * (.91 - i * .20), ink * (i === 0 ? .70 : .48),
        i === 0 ? keyHalo * .26 : 0, muzzle * (.91 - i * .20));
      seal.visible = !ending && strength > .017 && (this.quality !== 'lite' || i < 2);
      if (!seal.visible) continue;
      const t = this.clock, hasOrb = ball + muzzle > .17;
      if (vault > 0) seal.position.copy(this.lattice.root.position).addScaledVector(UP, height);
      else seal.position.copy(forge > .01 || hasOrb ? this.anchor : pose.key).addScaledVector(pose.axis, hasOrb ? -.45 - i * .55 : -.56 + i * .53);
      const size = hasOrb ? 2.24 + Math.max(ball, muzzle) * .63 + i * 1.02 + muzzle * release * (2.08 + i * 2.43) : forge > .01 ? .66 + i * .76 + forge * 2.36 : .98 + vault * (3.32 + i * 2.18);
      seal.scale.setScalar(size);
      const tilt = hasOrb ? (.23 + i * .30) * Math.sin(t * 1.5 + i * 2.1) : .42 + .29 * i;
      this.orient.setFromEuler(this.turn.set(-Math.PI * .5 + tilt, .27 * i, t * (i % 2 === 0 ? .72 : -.81) + i));
      seal.quaternion.copy(vault > 0 ? this.lattice.root.quaternion : pose.rotation).multiply(this.orient);
      const u = seal.material.uniforms;
      u.uLife.value = strength * (.55 + .12 * i);
      u.uTime.value = t + i * 1.63;
      u.uGold.value = vault > .05 ? .67 - .25 * i : hasOrb ? .87 + full * .10 : 1;
    }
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
    u.uLife.value = amount * (.89 + .18 * ball);
    u.uSpan.value = amount;
    this.lightning.update(this.clock, amount, ball, angle, Math.min(1.5, flash), this.quality);
    this.redHaze.position.copy(pose.guard).addScaledVector(pose.axis, 2.29).addScaledVector(pose.heading, 5.4);
    this.redHaze.quaternion.copy(camera.quaternion);
    this.redHaze.scale.set(12.5 + 2.9 * ball, 7.1 + 2.3 * ball, 1);
    this.redHaze.material.uniforms.uLife.value = amount * (.74 + .20 * ball);
    this.redHaze.material.uniforms.uTime.value = this.clock;
    this.redHaze.material.uniforms.uGold.value = .16 * ball;
  }

  private showMotes(frame: EaFrame, pose: EaPose, pixels: number, portal: number, lattice: number, upFront: number, recall: number,
    forge: number, storm: number, ball: number, full: number): void {
    const count = EA_PARTICLE_BUDGET[this.quality];
    const isPattern = LATTICE.has(frame.phase);
    const energy = Math.max(portal, lattice, forge, storm, PRE_FORGE.has(frame.phase) ? .40 : 0);
    if (energy <= .016) { this.sparks.mesh.visible = false; return; }
    const downFront = eaPatternFront(recall);
    for (let i = 0; i < count; i++) {
      const s = eaSeed(i * 1.76), q = eaSeed(i + 1.331);
      const flow = (q + this.clock * (.32 + .46 * s)) % 1;
      const az = i * 2.39996, angle = az + flow * 1.3;
      const glimmer = .52 + .48 * Math.sin(az + this.clock * (2.3 + s * 3.5)) ** 2;
      let gold = 1, strength = glimmer * (1 - eaEase(flow, .72, 1));
      if (isPattern) {
        // Keep the small golden motes at the old root while new red motes
        // occupy the added terraces. Their sizes are not stretched either.
        const h = i % 5 < 2 ? (.022 + .969 * s ** .85) * EA_PATTERN.base.height
          : EA_PATTERN.base.height + (EA_PATTERN.height - EA_PATTERN.base.height) * s;
        const bloom = eaEase(upFront - h, 0, EA_PATTERN.band);
        const extinguish = h - downFront;
        const fall = eaEase(extinguish, -2.1, 17.0);
        const live = 1 - eaEase(extinguish, 1.9, 13.0);
        const r = (.15 + eaPatternHalfSpan(h) * .85) * (.26 + .74 * q);
        const x = Math.cos(az) * r + .47 * Math.sin(angle), y = h - fall * (2.9 + 7.3 * q);
        this.temp.set(x + Math.sin(angle) * fall * 1.89, y, -eaPatternDepth(h) + Math.sin(az) * r * .51)
          .applyQuaternion(this.lattice.root.quaternion).add(this.lattice.root.position);
        gold = Math.max(Math.exp(-h * .062), .88 * fall);
        strength *= bloom * live * (.65 + .52 * Math.sin(angle + flow) ** 4);
      } else if (frame.phase === 'summon' || frame.phase === 'hover' || frame.phase === 'raise') {
        const corona = Math.max(portal, .32);
        const r = (1.47 - flow * .57) * (.48 + .50 * s) * (.62 + .38 * portal);
        const trailing = this.temp.set(Math.cos(angle) * r, -flow * (.78 + 1.81 * portal), Math.sin(angle) * r);
        trailing.add(pose.key).addScaledVector(this.orientOffset.subVectors(pose.portal, pose.key), eaEase(portal, .05, .67));
        strength *= corona;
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
      const starSlice = ball > .13 && i < Q[this.quality][3];
      if (starSlice) {
        const a = az + this.clock * (3.0 + 2.7 * q) + flow * (3.6 + 3.1 * s);
        const eject = i % 4 === 0;
        const r = (.44 + .65 * s + (eject ? 2.15 * flow : .49 * flow)) * (.52 + .69 * ball);
        const h = (.30 + .89 * flow + (q - .42) * 2.21) * ball;
        this.temp.set(Math.cos(a)*r, h + Math.sin(a * .91) * .31, Math.sin(a)*r)
          .applyQuaternion(pose.rotation).add(pose.tip);
        strength *= ball * (.76 + full * .46) * (.31 + .69 * Math.sin(angle * 1.47 + this.clock * 5.6) ** 2);
        gold = .61 + .39 * s;
      }
      const size = isPattern ? .23 + .48 * s * s : (starSlice ? .17 : .052) + .26 * s * s;
      this.sparks.set(i, this.temp.x, this.temp.y, this.temp.z, size, energy * strength, gold);
    }
    this.sparks.upload(count, pixels);
  }

  public dispose(): void {
    this.key.dispose(); this.relic.dispose(); this.lattice.dispose(); this.lightning.dispose();
    this.beam.dispose(); this.groundScorch.dispose(); this.shards.dispose(); this.sparks.dispose();
    this.panel.dispose();
    for (const g of Object.values(this.canopyGeometry)) g.dispose();
    for (const m of [this.portal, this.forgeRing, this.nova, this.glint, this.redHaze, ...this.seals, this.winds,
      ...this.rifts.flatMap(r => [r.crack, r.burst])]) m.material.dispose();
    this.light.removeFromParent();
    this.root.removeFromParent();
  }
}

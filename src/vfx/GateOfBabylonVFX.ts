import * as THREE from 'three';
import { GATE_OF_BABYLON, GATE_OPEN_SECONDS, lightBudgetForQuality } from '../spells/gateOfBabylon/GateOfBabylonConfig.ts';
import type { RoyalWeaponVariant } from '../spells/gateOfBabylon/GateOfBabylonConfig.ts';
import { apertureReadability, GATE_LENS_EXTENT, projectGateFootprint } from '../spells/gateOfBabylon/GateView.ts';
import type { GraphicsQuality } from '../types/game';

/** A world-space orbit, with phase relative to the frame the Gate was cast. */
export interface OrbitAnchor {
  center: THREE.Vector3;
  angle: number;
  radius: number;
  height: number;
  spin: number;
  spinPhase: number;
  right: THREE.Vector3;
  forward: THREE.Vector3;
}

type GateBank = 'armory' | 'deluge';

export interface GoldenGateHandle {
  index: number;
  /** A recycled slot must never receive another relic's aiming or launch cues. */
  generation: number;
}

interface GoldenGatePortal {
  index: number;
  bank: GateBank;
  group: THREE.Group;
  rippleMat: THREE.ShaderMaterial;
  age: number;
  life: number;
  launchAge: number;
  refillAge: number;
  glint: number;
  charge: number;
  scale: number;
  seed: number;
  generation: number;
  orbit: OrbitAnchor | null;
  active: boolean;
  onOpen: ((position: THREE.Vector3) => void) | null;
  brightness: number;
  light: THREE.PointLight | null;
}

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// An opening in liquid gold, not a printed sigil. The broad amber caustics,
// hot seams and closing wake all share this one depth-tested lens.
const FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
  uniform float uOpen;
  uniform float uOpacity;
  uniform float uReadability;
  uniform float uGlint;
  uniform float uCharge;
  uniform float uRelease;
  uniform float uDetail;
  uniform float uAwaken;
  uniform float uDeluge;
  uniform float uRefill;
  uniform vec3 uMetal;
  varying vec2 vUv;

  float band(float d, float width) {
    return 1.0 - smoothstep(width * 0.21, width, abs(d));
  }

  float hash(float x) {
    return fract(sin(x * 142.37 + 17.1) * 4538.19);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float aa = min(0.040, fwidth(r) * 0.76);
    if (r > 0.999) discard;
    float a = atan(p.y, p.x + 0.00001);
    float t = uTime;
    // Long, irregular crests: the distortion travels round the edge instead of spinning the disc.
    float flow = sin(a * 3.0 - 2.4 * r - t * 5.4 + uSeed) * 0.015;
    flow += sin(a * 7.0 + 7.4 * r + t * 8.0) * 0.007;
    float d = r + flow * smoothstep(0.01, 0.44, r);
    float glareArc = 0.50 + 0.50 * cos(2.0 * a + t * 3.4 + uSeed);
    float shimmer = 0.23 + 0.77 * glareArc * glareArc;

    float lens = 1.0 - smoothstep(0.61, 0.82, r);
    float phase = (d * 4.75 - t * 2.45 + uCharge * 0.72) * 6.2831853 + sin(a * 2.0 + d * 4.9 - t * 3.4 + uSeed) * 0.99;
    float crest = 0.5 + 0.5 * cos(phase);
    // Frequent soft amber crests break into hot arcs where two caustics overlap.
    float lobe = 0.5 + 0.5 * cos(2.0 * a - d * 4.4 - t * 4.8 + uSeed * 0.27);
    float caustics = smoothstep(0.18, 1.0, crest) * smoothstep(0.09, 0.24, r) * lens;
    caustics *= 0.21 + lobe * 0.96;
    float causticGlare = smoothstep(0.40, 0.95, caustics) * smoothstep(0.48, 1.0, lobe);
    float seam = band(d - 0.766, 0.037 + aa * 0.79) * (0.44 + 0.81 * shimmer);
    float echo = band(d - 0.872 - 0.012 * sin(a * 5.0 + t * 4.0), 0.026 + aa * 0.61) * (0.35 + 0.65 * lobe);
    float lip = band(d - 0.669, 0.024 + aa * 0.66) * (0.23 + 0.72 * lobe);
    float corona = band(d - 0.75, 0.24) * (0.27 + 0.34 * shimmer);

    float opening = 1.0 - uOpen;
    float bootWave = band(d - (0.10 + 0.80 * uOpen), 0.070 + aa) * opening;
    float release = max(0.0, uRelease);
    float pulse = step(0.0, uRelease) * (1.0 - release);
    float wake = band(d - (0.25 + release * 0.75), 0.037 + aa * 0.72) * pulse;
    float wakeEcho = band(d - (0.13 + release * 0.64), 0.026 + aa * 0.52) * pulse * 0.47;
    float intake = band(d - (0.80 - uCharge * 0.55), 0.059 + aa * 0.52) * uCharge * (0.56 + 0.44 * lobe);
    float glintAngle = 0.50 + 0.50 * cos(a - 1.35 - uSeed * 0.81);
    float glint = pow(glintAngle, 19.0) * band(d - 0.774, 0.109) * uGlint;
    float streak = band(p.y + 0.14 * p.x, 0.029 + aa * 0.5) * (1.0 - smoothstep(0.08, 0.94, r));
    float irisSlash = streak * (0.82 * opening + 0.92 * pulse * pulse + 0.15 * uCharge);
    float star = band(p.x - p.y * 0.14, 0.028 + aa * 0.45) * (1.0 - smoothstep(0.08, 0.53, r)) * pulse * pulse;
    vec2 focus = (p + 0.047 * vec2(sin(t * 6.3 + uSeed), cos(t * 5.6 + uSeed))) * vec2(1.0, 1.23);
    float iris = 1.0 - smoothstep(0.08, 0.52, length(focus));
    // The curtains breathe between hard, Primary-style launch flashes. Keep
    // the gold rim defined instead of leaving 80 white cores on at once.
    float irisFlare = iris * (0.48 + 0.40 * opening + 0.25 * uCharge + 0.86 * pulse);
    irisFlare *= 1.0 - uDeluge * 0.49 * uOpen * (1.0 - pulse) * (1.0 - uCharge);
    float molten = lens * (0.58 + 0.42 * crest);

    float flecks = 0.0;
    if (uDetail > 0.1) {
      float cell = a * 3.82 + uSeed;
      float seed = hash(floor(cell));
      float distance = abs(fract(cell) - 0.5) * 0.21;
      float emberR = 0.79 + (0.16 * fract(t * 1.4 + seed));
      flecks = band(distance + abs(r - emberR), 0.013 + aa * 0.24) * seed * (0.42 + pulse * 0.52) * uDetail;
    }
    // Deluge lights this same lens like an opening shutter. A white-gold
    // fracture blooms into a radial crest, then drops back to liquid gold.
    float ignition = 0.0;
    if (uAwaken < 1.0) {
      float envelope = 1.0 - smoothstep(0.12, 1.0, uAwaken);
      float crestR = 0.13 + 0.79 * (1.0 - pow(1.0 - uAwaken, 2.2));
      float flash = exp(-p.y * p.y * 180.0) * (1.0 - smoothstep(0.15, 0.91, abs(p.x)));
      float crown = band(d - crestR, 0.034 + aa) * (0.60 + 0.40 * cos(a * 3.0 + uSeed));
      ignition = envelope * (crown * 1.67 + flash * 1.6 * (1.0 - uOpen) + iris * .59);
    }
    // Two gilded crescents race around the still-open lip on a refill.
    if (uRefill < 1.0) {
      float turn = a * 2.0 + uRefill * 7.0 + uSeed;
      float gold = smoothstep(0.30, 0.93, cos(turn));
      float refill = band(d - (0.83 - 0.31 * uRefill), 0.036 + aa) * gold;
      ignition += (refill * 1.26 + iris * 0.26) * (1.0 - smoothstep(0.12, 1.0, uRefill));
    }
    float hot = seam * 0.95 + echo * 0.66 + lip * 0.71 + causticGlare * 0.49;
    hot += wake * 1.36 + wakeEcho + bootWave * 0.73 + glint * 0.64 + flecks + intake * 0.78 + irisSlash + star * 0.56 + ignition;
    float amber = molten * 0.30 + caustics * 0.77 + corona + intake * 0.25;
    vec3 color = uMetal * (amber + hot * 0.14);
    color += vec3(3.65, 2.81, 1.36) * (hot * 0.68 + caustics * caustics * 0.17);
    color += vec3(3.67, 2.88, 1.57) * irisFlare;
    float alpha = clamp(lens * 0.38 + amber * 0.42 + irisFlare * 0.55 + hot * 0.84, 0.0, 0.98);
    alpha *= (1.0 - smoothstep(0.957, 1.0, r)) * uOpacity * uReadability;
    gl_FragColor = vec4(color, alpha);
  }
`;

const PALETTE: Record<RoyalWeaponVariant, [number, number, number]> = {
  sword: [1.62, 0.69, 0.12],
  spear: [1.53, 1.03, 0.36],
  axe: [1.82, 0.57, 0.065],
  royal: [1.98, 1.13, 0.27],
};

export class GateOfBabylonVFX {
  private readonly scene: THREE.Scene;
  private readonly portals: GoldenGatePortal[];
  private readonly banks: Record<GateBank, GoldenGatePortal[]>;
  private readonly portalNormal = new THREE.Vector3(0, 0, 1);
  private readonly lensGeo = new THREE.PlaneGeometry(2, 2);
  private readonly lights: THREE.PointLight[] = [];
  private readonly lightCandidates: GoldenGatePortal[] = [];
  private readonly selectedPortals = new Set<GoldenGatePortal>();
  private readonly usedLights = new Set<THREE.PointLight>();
  private lightBudget = GATE_OF_BABYLON.lights.high;
  private detail = 1;
  private readonly nextPortal: Record<GateBank, number> = { armory: 0, deluge: 0 };
  private time = 0;
  private debugRing: THREE.Mesh | null = null;
  private debugSlots: THREE.InstancedMesh | null = null;
  private debugVisible = false;

  constructor(scene: THREE.Scene, delugeCapacity = 0) {
    this.scene = scene;
    const armoryCapacity = GATE_OF_BABYLON.portalPool;
    // Separate slot budgets, but the same geometry, material, animation and light pool.
    this.banks = {
      armory: Array.from({ length: armoryCapacity }, (_, i) => this.createPortal(i, 'armory')),
      deluge: Array.from({ length: delugeCapacity }, (_, i) => this.createPortal(armoryCapacity + i, 'deluge')),
    };
    this.portals = [...this.banks.armory, ...this.banks.deluge];
    const cfg = GATE_OF_BABYLON.lights;
    for (let i = 0; i < cfg.high; i++) {
      const light = new THREE.PointLight(cfg.color, 0, cfg.distance, cfg.decay);
      this.scene.add(light);
      this.lights.push(light);
    }
  }

  public setDebugVisible(visible: boolean): void {
    this.debugVisible = visible;
    if (this.debugRing) this.debugRing.visible = visible;
    if (this.debugSlots) this.debugSlots.visible = visible;
  }

  public setQuality(quality: GraphicsQuality): void {
    this.lightBudget = lightBudgetForQuality(quality);
    this.detail = quality === 'high' ? 1 : quality === 'balanced' ? 0.64 : 0;
    for (const p of this.portals) {
      p.rippleMat.uniforms.uDetail.value = this.detail;
      if (p.light && this.lights.indexOf(p.light) >= this.lightBudget) p.light = null;
    }
    for (let i = 0; i < this.lights.length; i++) {
      const light = this.lights[i];
      light.visible = i < this.lightBudget;
      if (!light.visible) light.intensity = 0;
    }
  }

  public get clock(): number {
    return this.time;
  }

  public openPortal(
    position: THREE.Vector3,
    facing: THREE.Vector3,
    options: {
      scale: number;
      delay: number;
      life: number;
      seed: number;
      variant: RoyalWeaponVariant;
      orbit?: OrbitAnchor;
      bank?: GateBank;
      onOpen?: (point: THREE.Vector3) => void;
    }
  ): GoldenGateHandle {
    const bank = options.bank ?? 'armory';
    const pool = this.banks[bank];
    const free = pool.findIndex(p => !p.active);
    const index = free < 0 ? this.nextPortal[bank] : free;
    const portal = pool[index];
    if (!portal) throw new Error(`No ${bank} portal slots configured`);
    this.nextPortal[bank] = (index + 1) % pool.length;
    if (portal.active) this.close(portal);
    portal.group.position.copy(position);
    portal.group.quaternion.setFromUnitVectors(this.portalNormal, facing);
    portal.group.visible = false;
    portal.group.scale.setScalar(options.scale);
    portal.age = -options.delay;
    portal.life = options.life;
    portal.launchAge = -1;
    portal.refillAge = -1;
    portal.glint = 0;
    portal.charge = 0;
    portal.scale = options.scale;
    portal.seed = (options.seed % 97) * 0.173;
    portal.active = true;
    portal.orbit = options.orbit ?? null;
    portal.generation += 1;
    portal.onOpen = options.onOpen ?? null;
    portal.brightness = 0;
    const u = portal.rippleMat.uniforms;
    u.uTime.value = 0;
    u.uOpen.value = 0;
    u.uOpacity.value = 0;
    u.uReadability.value = 1;
    u.uSeed.value = portal.seed;
    u.uGlint.value = 0;
    u.uCharge.value = 0;
    u.uRelease.value = -1;
    u.uAwaken.value = bank === 'deluge' ? 0 : 1;
    u.uRefill.value = 1;
    (u.uMetal.value as THREE.Color).setRGB(...PALETTE[options.variant]);
    return { index: portal.index, generation: portal.generation };
  }

  private resolve(handle: GoldenGateHandle): GoldenGatePortal | null {
    const p = this.portals[handle.index];
    return p?.active && p.generation === handle.generation ? p : null;
  }

  public aimPortal(handle: GoldenGateHandle, facing: THREE.Vector3, charge: number): void {
    const portal = this.resolve(handle);
    if (!portal) return;
    portal.group.quaternion.setFromUnitVectors(this.portalNormal, facing);
    portal.charge = charge;
    portal.rippleMat.uniforms.uCharge.value = charge;
  }

  public setPortalRelic(handle: GoldenGateHandle, variant: RoyalWeaponVariant, reload: boolean): void {
    const portal = this.resolve(handle);
    if (!portal) return;
    const u = portal.rippleMat.uniforms;
    (u.uMetal.value as THREE.Color).setRGB(...PALETTE[variant]);
    if (reload && portal.bank === 'deluge') {
      portal.refillAge = 0;
      u.uRefill.value = 0;
    }
  }

  public glintPortal(handle: GoldenGateHandle): void {
    const p = this.resolve(handle);
    if (!p) return;
    p.glint = 1;
    p.rippleMat.uniforms.uGlint.value = 1;
  }

  public pulsePortal(handle: GoldenGateHandle): void {
    const p = this.resolve(handle);
    if (!p) return;
    p.launchAge = 0;
    p.charge = 0;
    p.rippleMat.uniforms.uCharge.value = 0;
    p.rippleMat.uniforms.uRelease.value = 0;
  }

  public closePortal(handle: GoldenGateHandle): void {
    const p = this.resolve(handle);
    if (p) this.close(p);
  }

  /** The Armory surround bonus must not scale with an equipped Heavy spell. */
  public countActivePortals(bank: GateBank = 'armory'): number {
    return this.banks[bank].reduce((n, p) => n + Number(p.active && p.age >= 0 && p.group.visible), 0);
  }

  /** Both visible and reserved apertures participate in formation placement. */
  public getPlacementSamples(): { position: THREE.Vector3; scale: number; orbiting: boolean }[] {
    return this.portals.filter((p) => p.active).map((p) => ({
      position: p.group.position,
      scale: p.scale,
      orbiting: p.orbit !== null,
    }));
  }

  public static orbitPositionAt(orbit: OrbitAnchor, clock: number, out = new THREE.Vector3()): THREE.Vector3 {
    const angle = orbit.angle + (clock - orbit.spinPhase) * orbit.spin;
    const radius = orbit.radius * (1 + Math.sin(clock * 1.7) * GATE_OF_BABYLON.orbitRadiusBreath);
    out.copy(orbit.center)
      .addScaledVector(orbit.right, Math.cos(angle) * radius)
      .addScaledVector(orbit.forward, Math.sin(angle) * radius);
    out.y = orbit.center.y + orbit.height;
    return out;
  }

  public portalPosition(handle: GoldenGateHandle, lookback: number): THREE.Vector3 | null {
    const portal = this.resolve(handle);
    if (!portal) return null;
    // The release can occur between two samples of the orbit.
    return portal.orbit && lookback > 0
      ? GateOfBabylonVFX.orbitPositionAt(portal.orbit, this.time - lookback)
      : portal.group.position;
  }

  public update(dt: number): void {
    this.time += dt;
    for (const p of this.portals) {
      if (!p.active) continue;
      p.age += dt;
      if (p.orbit) GateOfBabylonVFX.orbitPositionAt(p.orbit, this.time, p.group.position);
      if (p.age < 0) continue;
      if (p.age >= p.life) {
        this.close(p);
        continue;
      }
      if (p.onOpen) {
        p.onOpen(p.group.position);
        p.onOpen = null;
      }
      p.group.visible = true;
      const open = THREE.MathUtils.smoothstep(p.age, 0, GATE_OPEN_SECONDS);
      const closeStart = p.life - GATE_OF_BABYLON.portalLifeHeadroom;
      const close = 1 - THREE.MathUtils.smoothstep(p.age, closeStart, p.life);
      const awaken = p.bank === 'deluge' ? Math.min(1, p.age / .28) : 1;
      const squeeze = 0.56 + 0.44 * open;
      if (p.launchAge >= 0) p.launchAge += dt;
      if (p.refillAge >= 0) p.refillAge += dt;
      const refill = p.refillAge < 0 ? 1 : Math.min(1, p.refillAge / .23);
      if (refill === 1) p.refillAge = -1;
      const release = p.launchAge < 0 ? -1 : Math.min(1, p.launchAge / 0.22);
      const recoil = Math.sin(Math.max(0, release) * Math.PI) * (1 - Math.max(0, release));
      const rebound = 1 + recoil * 0.16 - p.charge * 0.085;
      p.group.scale.set(
        p.scale * squeeze * rebound,
        p.scale * (0.10 + open * 0.99) * rebound * (0.77 + 0.23 * close),
        1
      );
      p.glint = Math.max(0, p.glint - dt * 7.0);
      const u = p.rippleMat.uniforms;
      u.uTime.value = p.age;
      u.uOpen.value = open;
      u.uOpacity.value = Math.max(open, THREE.MathUtils.smoothstep(p.age, 0, 0.025) * (1 - open) * 0.62) * close;
      u.uGlint.value = p.glint ** 2;
      u.uRelease.value = release;
      u.uAwaken.value = awaken;
      u.uRefill.value = refill;
      p.brightness = open * close * (0.58 + 0.80 * (1 - Math.abs(release)) + 0.22 * p.glint +
        0.28 * p.charge + 0.75 * (1 - awaken) + 0.19 * (1 - refill));
    }
    this.updateLights(dt);
    this.updateDebugOverlay();
  }

  /** Viewport protection runs after the camera moves. The Gate itself stays in the world. */
  public updateReadability(camera: THREE.PerspectiveCamera): void {
    if (!this.portals.some((p) => p.active && p.group.visible)) return;
    camera.updateMatrixWorld();
    for (const p of this.portals) {
      if (!p.active || !p.group.visible) continue;
      const footprint = projectGateFootprint(camera, p.group.position, p.scale * GATE_LENS_EXTENT);
      p.rippleMat.uniforms.uReadability.value = footprint ? apertureReadability(footprint, camera.aspect) : 0;
    }
  }

  private updateLights(dt: number): void {
    const cfg = GATE_OF_BABYLON.lights;
    const candidates = this.lightCandidates;
    candidates.length = 0;
    const budget = Math.max(0, this.lightBudget);
    if (budget > 0) {
      for (const p of this.portals) {
        if (!p.active || !(p.brightness > 0.10)) continue;
        const length = candidates.length;
        const full = length === budget;
        // Stable insertion keeps equal-brightness portals in pool order and
        // retains only the same top-budget prefix as sort + slice did.
        if (full && p.brightness <= candidates[budget - 1].brightness) continue;
        let index = 0;
        const limit = full ? budget - 1 : length;
        while (index < limit && candidates[index].brightness >= p.brightness) index++;
        const end = full ? budget - 1 : length;
        for (let i = end; i > index; i--) candidates[i] = candidates[i - 1];
        candidates[index] = p;
        if (!full) candidates.length = length + 1;
      }
    }
    const selected = this.selectedPortals;
    selected.clear();
    for (const p of candidates) selected.add(p);
    for (const p of this.portals) {
      if (!p.light || selected.has(p)) continue;
      p.light.intensity = 0;
      p.light = null;
    }
    const used = this.usedLights;
    used.clear();
    for (const p of candidates) if (p.light) used.add(p.light);
    const lightCount = Math.min(budget, this.lights.length);
    for (const p of candidates) {
      if (!p.light) {
        for (let i = 0; i < lightCount; i++) {
          const light = this.lights[i];
          if (!used.has(light)) {
            p.light = light;
            break;
          }
        }
      }
      if (!p.light) continue;
      used.add(p.light);
      const target = cfg.baseIntensity * p.brightness + cfg.launchBoost * (p.launchAge >= 0 ? Math.max(0, 1 - p.launchAge / 0.16) : 0);
      p.light.position.copy(p.group.position);
      p.light.intensity = THREE.MathUtils.lerp(p.light.intensity, target, 1 - Math.exp(-20 * dt));
    }
  }

  private close(p: GoldenGatePortal): void {
    p.active = false;
    p.group.visible = false;
    p.orbit = null;
    p.onOpen = null;
    p.brightness = 0;
    if (p.light) p.light.intensity = 0;
    p.light = null;
  }

  public reset(): void {
    this.nextPortal.armory = this.nextPortal.deluge = 0;
    this.time = 0;
    for (const p of this.portals) this.close(p);
    for (const l of this.lights) l.intensity = 0;
    if (this.debugRing) this.debugRing.visible = false;
    if (this.debugSlots) this.debugSlots.visible = false;
  }

  public dispose(): void {
    for (const p of this.portals) {
      this.scene.remove(p.group);
      p.rippleMat.dispose();
    }
    this.lensGeo.dispose();
    for (const l of this.lights) {
      this.scene.remove(l);
      l.dispose();
    }
    for (const mesh of [this.debugRing, this.debugSlots]) {
      if (!mesh) continue;
      this.scene.remove(mesh);
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
    }
    this.debugSlots?.dispose();
  }

  private createPortal(index: number, bank: GateBank): GoldenGatePortal {
    const rippleMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      forceSinglePass: true,
      uniforms: {
        uTime: { value: 0 }, uSeed: { value: 0 }, uOpen: { value: 0 }, uOpacity: { value: 0 },
        uReadability: { value: 1 }, uGlint: { value: 0 }, uCharge: { value: 0 }, uRelease: { value: -1 },
        uDetail: { value: this.detail }, uAwaken: { value: 1 }, uRefill: { value: 1 },
        uDeluge: { value: bank === 'deluge' ? 1 : 0 }, uMetal: { value: new THREE.Color() },
      },
      vertexShader: VERT,
      fragmentShader: FRAG,
    });
    const group = new THREE.Group();
    group.name = `gate-of-babylon-${bank}`;
    group.visible = false;
    group.add(new THREE.Mesh(this.lensGeo, rippleMat));
    this.scene.add(group);
    return {
      index, bank, group, rippleMat, age: 0, life: 0, launchAge: -1, refillAge: -1, glint: 0, charge: 0, scale: 1,
      seed: 0, generation: 0, orbit: null, active: false, onOpen: null, brightness: 0, light: null,
    };
  }

  /**
   * Debug visualisation of the orbit ring: one translucent ring at the spawn
   * radius plus a dot per live gate. Only built when first enabled.
   */
  private updateDebugOverlay(): void {
    if (!this.debugVisible) {
      if (this.debugRing) this.debugRing.visible = false;
      if (this.debugSlots) this.debugSlots.visible = false;
      return;
    }

    const liveOrbits = this.portals.filter((p) => p.active && p.orbit && p.age >= 0);
    const anchor = liveOrbits[0]?.orbit;
    if (!anchor) {
      if (this.debugRing) this.debugRing.visible = false;
      if (this.debugSlots) this.debugSlots.visible = false;
      return;
    }

    if (!this.debugRing) {
      const geo = new THREE.RingGeometry(
        1 - GATE_OF_BABYLON.thirdPerson.ringThickness,
        1,
        96
      );
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setRGB(1.2, 0.9, 0.35),
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      this.debugRing = new THREE.Mesh(geo, mat);
      this.debugRing.rotation.x = -Math.PI / 2;
      this.debugRing.renderOrder = 30;
      this.scene.add(this.debugRing);

      const slotGeo = new THREE.SphereGeometry(0.09, 8, 6);
      const slotMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setRGB(1.8, 1.3, 0.4),
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      this.debugSlots = new THREE.InstancedMesh(slotGeo, slotMat, this.portals.length);
      this.debugSlots.renderOrder = 31;
      this.scene.add(this.debugSlots);
    }

    // Average the live ring radii so the debug band shows the real footprint.
    let sumRadius = 0;
    let sumHeight = 0;
    for (const portal of liveOrbits) {
      const orbit = portal.orbit!;
      sumRadius += Math.hypot(portal.group.position.x - orbit.center.x, portal.group.position.z - orbit.center.z);
      sumHeight += portal.group.position.y - orbit.center.y;
    }
    const avgRadius = sumRadius / liveOrbits.length;
    const avgHeight = sumHeight / liveOrbits.length;
    this.debugRing.visible = true;
    this.debugRing.position.set(anchor.center.x, anchor.center.y + avgHeight, anchor.center.z);
    this.debugRing.scale.setScalar(avgRadius);

    if (this.debugSlots) {
      this.debugSlots.visible = true;
      const dummy = new THREE.Object3D();
      let count = 0;
      for (const portal of this.portals) {
        if (!portal.active || !portal.orbit || portal.age < 0) continue;
        dummy.position.copy(portal.group.position);
        dummy.scale.setScalar(1 + Math.sin(this.time * 8 + portal.seed) * 0.25);
        dummy.updateMatrix();
        this.debugSlots.setMatrixAt(count++, dummy.matrix);
      }
      this.debugSlots.count = count;
      this.debugSlots.instanceMatrix.needsUpdate = true;
    }
  }

}

import * as THREE from 'three';
import { GATE_OF_BABYLON, lightBudgetForQuality } from '../spells/gateOfBabylon/GateOfBabylonConfig';
import type { RoyalWeaponVariant } from '../spells/gateOfBabylon/GateOfBabylonConfig';
import { apertureReadability, GATE_LENS_EXTENT, projectGateFootprint } from '../spells/gateOfBabylon/GateView';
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

export interface GoldenGateHandle {
  index: number;
  /** A recycled slot must never receive another relic's aiming or launch cues. */
  generation: number;
}

interface GoldenGatePortal {
  index: number;
  group: THREE.Group;
  rippleMat: THREE.ShaderMaterial;
  age: number;
  life: number;
  launchAge: number;
  glint: number;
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

// One lens pass: smoked interior, refracting rim, carved dial and outgoing ripple.
// Keep the hot pixels at the seam, not under the relic silhouette.
const FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
  uniform float uOpacity;
  uniform float uReadability;
  uniform float uGlint;
  uniform float uRelease;
  uniform float uDetail;
  uniform vec3 uMetal;
  varying vec2 vUv;

  float band(float d, float width) {
    return 1.0 - smoothstep(width * 0.30, width, abs(d));
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 0.995) discard;
    float a = atan(p.y, p.x);
    float wobble = sin(a * 5.0 + uTime * 6.0 + uSeed) * 0.008;
    wobble += sin(a * 9.0 - uTime * 4.2) * 0.004;
    float d = r + wobble;
    float sweep = pow(0.5 + 0.5 * cos(a - uTime * 5.1 + uSeed), 4.0);

    float aa = min(0.045, fwidth(r) * 0.66);
    float contour = band(d - 0.742, 0.032 + aa);
    float lip = band(d - 0.681, 0.013 + aa * 0.62);
    float halo = band(d - 0.77, 0.16) * 0.24;
    float corona = band(d - 0.867 - sin(a * 6.0 + uTime * 3.0) * 0.013, 0.019 + aa * 0.46);
    corona *= 0.43 + sweep * 0.56;
    float molten = band(d - 0.755, 0.014 + aa * 0.37) * pow(sweep, 1.4);
    float edgeShade = band(d - 0.774, 0.125);
    float wave = sin((d - uTime * 0.23) * 76.0 + sin(a * 5.0) * 1.18);
    float lamina = band(wave, 0.45) * smoothstep(0.44, 0.57, r) * (1.0 - smoothstep(0.68, 0.72, r));
    float glyph = 0.0;
    if (uDetail > 0.1) {
      float tick = abs(fract(a * (12.0 / 6.2831853) + uSeed * 0.064) - 0.5);
      float tickMark = 1.0 - smoothstep(0.018, 0.081, tick);
      glyph = tickMark * band(r - 0.808, 0.039 + aa * 0.33) * uDetail;
    }
    // Four small inlaid lozenges, visible on Lite as well.
    float sector = abs(fract((a + 0.785398) * (4.0 / 6.2831853)) - 0.5);
    float key = 1.0 - smoothstep(0.022, 0.044, abs(r - 0.814) + sector * 0.59);

    float release = max(0.0, uRelease);
    float wake = band(d - (0.36 + release * 0.60), 0.036 + aa) * (1.0 - release);
    wake *= step(0.0, uRelease);
    float hot = contour * (0.69 + sweep * 0.39) + lip * 0.46 + key * 0.62 + wake * 0.86;
    float light = hot + corona * 0.52 + lamina * 0.28 + halo + glyph * 0.64;
    float glintPoint = pow(0.5 + 0.5 * cos(a - uSeed - 1.3), 14.0);
    light += uGlint * (contour * 0.19 + glintPoint * band(d - 0.76, 0.085) * 0.71);
    float interior = 1.0 - smoothstep(0.53, 0.72, r);
    float smoke = 0.55 + 0.45 * sin(a * 4.0 + r * 13.0 - uTime * 1.7 + uSeed);
    vec3 umber = mix(vec3(0.017, 0.009, 0.006), vec3(0.15, 0.063, 0.015), smoothstep(0.26, 0.73, r) * smoke);
    vec3 gold = mix(uMetal, vec3(2.85, 1.93, 0.65), clamp(hot, 0.0, 1.0));
    vec3 color = mix(umber, gold, clamp(light * 1.20, 0.0, 1.0));
    color += vec3(0.83, 0.68, 0.42) * molten;
    float alpha = min(0.98, interior * 0.43 + edgeShade * 0.26 + light * 0.83) * uOpacity * uReadability;
    gl_FragColor = vec4(color, alpha);
  }
`;

const PALETTE: Record<RoyalWeaponVariant, [number, number, number]> = {
  sword: [1.34, 0.63, 0.17],
  spear: [1.55, 1.09, 0.50],
  axe: [1.47, 0.45, 0.095],
  royal: [1.63, 0.52, 0.24],
};

export class GateOfBabylonVFX {
  private readonly portals: GoldenGatePortal[] = [];
  private readonly portalNormal = new THREE.Vector3(0, 0, 1);
  private readonly lensGeo = new THREE.PlaneGeometry(2, 2);
  private readonly lights: THREE.PointLight[] = [];
  private lightBudget = GATE_OF_BABYLON.lights.high;
  private detail = 1;
  private nextPortal = 0;
  private time = 0;
  private debugRing: THREE.Mesh | null = null;
  private debugSlots: THREE.InstancedMesh | null = null;
  private debugVisible = false;

  constructor(private readonly scene: THREE.Scene, poolSize = GATE_OF_BABYLON.portalPool) {
    for (let i = 0; i < poolSize; i++) this.portals.push(this.createPortal(i));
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
      onOpen: (point: THREE.Vector3) => void;
    }
  ): GoldenGateHandle {
    // A normal volley is well below the pool limit. Prefer free slots if a burst leaves holes.
    const index = this.portals.findIndex((p) => !p.active);
    const portal = this.portals[index < 0 ? this.nextPortal : index];
    this.nextPortal = (portal.index + 1) % this.portals.length;
    if (portal.active) this.close(portal);
    portal.group.position.copy(position);
    portal.group.quaternion.setFromUnitVectors(this.portalNormal, facing);
    portal.group.visible = false;
    portal.group.scale.setScalar(options.scale);
    portal.age = -options.delay;
    portal.life = options.life;
    portal.launchAge = -1;
    portal.glint = 0;
    portal.scale = options.scale;
    portal.seed = (options.seed % 97) * 0.173;
    portal.active = true;
    portal.orbit = options.orbit ?? null;
    portal.generation += 1;
    portal.onOpen = options.onOpen;
    portal.brightness = 0;
    const u = portal.rippleMat.uniforms;
    u.uTime.value = 0;
    u.uOpacity.value = 0;
    u.uReadability.value = 1;
    u.uSeed.value = portal.seed;
    u.uGlint.value = 0;
    u.uRelease.value = -1;
    (u.uMetal.value as THREE.Color).setRGB(...PALETTE[options.variant]);
    return { index: portal.index, generation: portal.generation };
  }

  private resolve(handle: GoldenGateHandle): GoldenGatePortal | null {
    const p = this.portals[handle.index];
    return p?.active && p.generation === handle.generation ? p : null;
  }

  public aimPortal(handle: GoldenGateHandle, facing: THREE.Vector3): void {
    this.resolve(handle)?.group.quaternion.setFromUnitVectors(this.portalNormal, facing);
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
    p.rippleMat.uniforms.uRelease.value = 0;
  }

  public countActivePortals(): number {
    return this.portals.reduce((n, p) => n + Number(p.active && p.age >= 0 && p.group.visible), 0);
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
      const open = THREE.MathUtils.smoothstep(p.age, 0, 0.085);
      const closeStart = p.life - GATE_OF_BABYLON.portalLifeHeadroom;
      const close = 1 - THREE.MathUtils.smoothstep(p.age, closeStart, p.life);
      const squeeze = 0.38 + 0.62 * open;
      if (p.launchAge >= 0) p.launchAge += dt;
      const release = p.launchAge < 0 ? -1 : Math.min(1, p.launchAge / 0.205);
      const rebound = 1 + Math.sin(Math.max(0, release) * Math.PI) * 0.085;
      p.group.scale.set(p.scale * squeeze * rebound, p.scale * (0.50 + 0.50 * open) * 1.10, 1);
      p.glint = Math.max(0, p.glint - dt * 7.0);
      const u = p.rippleMat.uniforms;
      u.uTime.value = p.age;
      u.uOpacity.value = open * close;
      u.uGlint.value = p.glint ** 2;
      u.uRelease.value = release;
      p.brightness = open * close * (0.58 + 0.80 * (1 - Math.abs(release)) + 0.22 * p.glint);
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
    const candidates = this.portals.filter((p) => p.active && p.brightness > 0.10)
      .sort((a, b) => b.brightness - a.brightness).slice(0, this.lightBudget);
    for (const p of this.portals) {
      if (!p.light || candidates.includes(p)) continue;
      p.light.intensity = 0;
      p.light = null;
    }
    const used = new Set(candidates.map((p) => p.light));
    for (const p of candidates) {
      p.light ??= this.lights.find((l, index) => index < this.lightBudget && !used.has(l)) ?? null;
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
    this.nextPortal = 0;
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

  private createPortal(index: number): GoldenGatePortal {
    const rippleMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      forceSinglePass: true,
      uniforms: {
        uTime: { value: 0 }, uSeed: { value: 0 }, uOpacity: { value: 0 },
        uReadability: { value: 1 }, uGlint: { value: 0 }, uRelease: { value: -1 },
        uDetail: { value: this.detail }, uMetal: { value: new THREE.Color() },
      },
      vertexShader: VERT,
      fragmentShader: FRAG,
    });
    const group = new THREE.Group();
    group.visible = false;
    group.add(new THREE.Mesh(this.lensGeo, rippleMat));
    this.scene.add(group);
    return {
      index, group, rippleMat, age: 0, life: 0, launchAge: -1, glint: 0, scale: 1,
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

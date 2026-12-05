import * as THREE from 'three';
import { GATE_OF_BABYLON } from '../spells/gateOfBabylon/GateOfBabylonConfig';
import { occlusionOpacity } from '../spells/gateOfBabylon/GateOrbitMath';

/**
 * Ring anchor for a revolving gate.
 *
 * `angle` is a phase in the ring's own 2D basis (`right` / `forward`), NOT a
 * world bearing, matching how gameplay places slots. `spin` is applied relative
 * to `spinPhase`, the ring clock when this gate opened, so a gate never jumps to
 * the ring's accumulated rotation on its first frame (that jump is what threw
 * newly spawned gates clear of the treasury ring).
 */
export interface OrbitAnchor {
  center: THREE.Vector3;
  angle: number;
  radius: number;
  height: number;
  spin: number;
  /** Ring clock at spawn time; spin is measured from here. */
  spinPhase: number;
  /** Horizontal unit vector of ring angle 0. */
  right: THREE.Vector3;
  /** Horizontal unit vector of ring angle +90°. */
  forward: THREE.Vector3;
}

export interface GoldenGateHandle {
  /** Pool slot index (0..poolSize-1). */
  index: number;
  /** Monotonic generation counter so a recycled slot never resumes an old launch pulse. */
  generation: number;
}

interface GoldenGatePortal {
  index: number;
  group: THREE.Group;
  apertureMat: THREE.MeshBasicMaterial;
  rippleMat: THREE.ShaderMaterial;
  outerRing: THREE.Mesh;
  outerMat: THREE.MeshBasicMaterial;
  haloRing: THREE.Mesh;
  haloMat: THREE.MeshBasicMaterial;
  shockwaveRing: THREE.Mesh;
  shockwaveMat: THREE.MeshBasicMaterial;
  innerRing: THREE.Mesh;
  innerMat: THREE.MeshBasicMaterial;
  crownRing: THREE.Mesh;
  crownMat: THREE.MeshBasicMaterial;
  glyphs: THREE.LineSegments;
  glyphMat: THREE.LineBasicMaterial;
  jewelOrbit: THREE.Group;
  jewelMat: THREE.MeshBasicMaterial;
  /** Shared world-space light lent to this gate while it is the brightest live portal. */
  light: THREE.PointLight | null;
  lightIntensity: number;
  /** 0..1 camera visibility dim (single ray test per frame). */
  visibility: number;
  /** Last world position used for the light (avoids recomputing after close). */
  lightPos: THREE.Vector3;
  age: number;
  life: number;
  launchAge: number;
  shockwaveAge: number;
  /** 0..1 half-drawn glint: blooms the aperture the moment the relic peeks out. */
  glint: number;
  scale: number;
  seed: number;
  generation: number;
  /** Base aim direction the gate faces. */
  facing: THREE.Vector3;
  /** Optional orbit anchor: the gate revolves with the ring while it is open. */
  orbit: OrbitAnchor | null;
  /** 0..1 recoil kick applied to the portal when its relic launches. */
  recoil: number;
  active: boolean;
}

const GATE_PORTAL_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Additive gold vortex inside the aperture: animated spatial ripples, rotating treasury spokes, and a hot inner ring.
const GATE_PORTAL_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uSeed;
  uniform float uLaunchProgress;
  uniform float uLaunchEnergy;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 0.98) discard;

    float a = atan(p.y, p.x);
    float twist = a + r * 5.4 - uTime * 3.2 + uSeed;
    float spiralWave = sin(twist * 3.0 + sin(r * 21.0 - uTime * 7.5) * 0.72);
    float spiral = 1.0 - smoothstep(0.04, 0.28, abs(spiralWave));
    float rippleR = 0.31 + 0.10 * sin(a * 4.0 + uTime * 3.4 + uSeed);
    float ripple = 1.0 - smoothstep(0.012, 0.078, abs(r - rippleR));
    float innerRing = 1.0 - smoothstep(0.012, 0.055, abs(r - 0.18));
    float rayWave = 0.5 + 0.5 * cos(a * 18.0 - uTime * 1.6 + uSeed * 2.0);
    float spokes = pow(rayWave, 18.0) * smoothstep(0.22, 0.40, r) * (1.0 - smoothstep(0.76, 0.95, r));
    float rim = 1.0 - smoothstep(0.015, 0.085, abs(r - 0.88));
    float veil = (1.0 - smoothstep(0.46, 0.92, r)) * (0.16 + spiral * 0.34);
    float burstRadius = 0.035 + uLaunchProgress * 0.92;
    float launchBurst = (1.0 - smoothstep(0.0, 0.075, abs(r - burstRadius))) * uLaunchEnergy;

    vec3 deepGold = vec3(1.15, 0.35, 0.018);
    vec3 royalGold = vec3(2.45, 1.12, 0.10);
    vec3 hotGold = vec3(3.8, 2.55, 0.92);
    float energy = clamp(spiral * 0.64 + ripple * 0.48 + spokes * 0.72 + innerRing * 0.35 + rim * 0.58, 0.0, 1.0);
    vec3 col = mix(deepGold, royalGold, clamp(spiral * 0.65 + spokes * 0.55, 0.0, 1.0));
    col = mix(col, hotGold, clamp(innerRing * 0.72 + ripple * 0.30 + rim * 0.22, 0.0, 1.0));
    col += vec3(2.15, 1.05, 0.075) * (veil + spokes * 0.48);
    col += vec3(2.8, 1.75, 0.64) * launchBurst;

    float alpha = clamp((spiral * 0.28 + ripple * 0.38 + spokes * 0.28 + innerRing * 0.45 + rim * 0.72 + veil * 0.26) * uOpacity + launchBurst * 0.72, 0.0, 0.96);
    alpha *= 1.0 - smoothstep(0.94, 0.99, r);
    gl_FragColor = vec4(col * (1.0 + energy * 0.55), alpha);
  }
`;

/**
 * Gilgamesh's golden spatial apertures.
 *
 * A reusable pool means gates from held or rapidly repeated FIRE inputs overlap
 * without allocating geometry, materials, or shader programs. The pool also owns
 * a small set of shared PointLights so the treasury visibly spills light onto the
 * arena instead of reading as a flat decal.
 */
export class GateOfBabylonVFX {
  private readonly scene: THREE.Scene;
  private readonly portals: GoldenGatePortal[] = [];
  private readonly portalNormal = new THREE.Vector3(0, 0, 1);
  private readonly jewelGeo = new THREE.OctahedronGeometry(0.072, 0);
  private readonly apertureGeo = new THREE.CircleGeometry(0.78, 48);
  private readonly outerRingGeo = new THREE.TorusGeometry(0.94, 0.043, 8, 48);
  private readonly haloRingGeo = new THREE.TorusGeometry(1.28, 0.018, 5, 48);
  private readonly shockwaveGeo = new THREE.TorusGeometry(1.04, 0.026, 5, 48);
  private readonly innerRingGeo = new THREE.TorusGeometry(0.66, 0.019, 6, 40);
  private readonly crownRingGeo = new THREE.TorusGeometry(0.4, 0.013, 5, 32);
  private readonly glyphGeo: THREE.BufferGeometry;
  private readonly lights: THREE.PointLight[] = [];
  private readonly lightLease = new Map<number, number>();
  private lightBudget = GATE_OF_BABYLON.lights.high;
  private nextPortal = 0;
  private time = 0;
  /** Round-robin visible portal, refreshed every few frames (cheap occlusion). */
  private occlusionCursor = 0;
  private occlNext = 0;

  /** Debug overlay: shows the treasury orbit ring and live slot markers. */
  private debugRing: THREE.Mesh | null = null;
  private debugSlots: THREE.InstancedMesh | null = null;
  private debugVisible = false;

  public setDebugVisible(visible: boolean): void {
    this.debugVisible = visible;
    if (this.debugRing) this.debugRing.visible = visible;
    if (this.debugSlots) this.debugSlots.visible = visible;
  }

  /** Optional environment raycast used to dim gates hidden behind monoliths. */
  public occlusionTest: ((origin: THREE.Vector3, target: THREE.Vector3) => boolean) | null = null;

  constructor(scene: THREE.Scene, poolSize = GATE_OF_BABYLON.portalPool) {
    this.scene = scene;
    this.glyphGeo = this.createGlyphGeometry();
    for (let i = 0; i < poolSize; i++) {
      this.portals.push(this.createPortal(i));
    }
    this.allocateLights(GATE_OF_BABYLON.lights.high);
  }

  /** Raised by the graphics preset; lights are created once and then leased out. */
  public setLightBudget(count: number): void {
    this.lightBudget = Math.max(0, Math.min(this.lights.length, Math.floor(count)));
    // Drop leases that no longer fit the new budget.
    const leased = [...this.lightLease.entries()].sort((a, b) => a[0] - b[0]);
    for (let i = this.lightBudget; i < leased.length; i++) {
      const [lightIndex, portalIndex] = leased[i];
      const light = this.lights[lightIndex];
      if (light) light.intensity = 0;
      this.lightLease.delete(lightIndex);
      const portal = this.portals[portalIndex];
      if (portal) portal.light = null;
    }
  }

  /**
   * Open one royal aperture and return its pool handle (used later for the
   * launch pulse and for stage-managed formations).
   */
  /** Configured open time for a gate, before the hosting reveal headroom. */
  public get portalLifetime(): number {
    return GATE_OF_BABYLON.portalLife;
  }

  public openPortal(
    position: THREE.Vector3,
    direction: THREE.Vector3,
    firstPerson: boolean,
    seed: number,
    options: {
      scale?: number;
      delay?: number;
      /** Open time override, so a gate can outlive a staged relic reveal. */
      life?: number;
      facing?: THREE.Vector3;
      orbit?: OrbitAnchor;
    } = {}
  ): GoldenGateHandle {
    const portalIndex = this.nextPortal;
    const portal = this.portals[portalIndex];
    this.nextPortal = (this.nextPortal + 1) % this.portals.length;

    const normal = direction.lengthSq() > 1e-5 ? direction.clone().normalize() : this.portalNormal.clone();
    const facing = options.facing?.lengthSq() ? options.facing.clone().normalize() : normal.clone();

    portal.group.position.copy(position);
    // The gate roughly faces what it shoots; `facing` carries the readability tilt.
    portal.group.quaternion.setFromUnitVectors(this.portalNormal, facing);
    portal.group.visible = true;
    portal.group.scale.setScalar(0);
    portal.age = -Math.max(0, options.delay ?? 0);
    portal.life = Math.max(0.05, options.life ?? GATE_OF_BABYLON.portalLife);
    portal.launchAge = -1;
    portal.shockwaveAge = 0;
    portal.glint = 0;
    portal.scale = options.scale ?? (firstPerson ? 0.92 : 1.16);
    portal.seed = (seed % 97) * 0.173;
    portal.active = true;
    portal.facing.copy(facing);
    portal.orbit = options.orbit
      ? {
          ...options.orbit,
          center: options.orbit.center.clone(),
          right: options.orbit.right.clone(),
          forward: options.orbit.forward.clone(),
        }
      : null;
    portal.recoil = 0;
    portal.visibility = 1;
    portal.generation += 1;
    portal.lightPos.copy(position);
    portal.apertureMat.opacity = 0;
    portal.rippleMat.uniforms.uTime.value = 0;
    portal.rippleMat.uniforms.uOpacity.value = 0;
    portal.rippleMat.uniforms.uSeed.value = portal.seed;
    portal.rippleMat.uniforms.uLaunchProgress.value = 0;
    portal.rippleMat.uniforms.uLaunchEnergy.value = 0;
    portal.outerMat.opacity = 0;
    portal.haloMat.opacity = 0;
    portal.shockwaveMat.opacity = 0;
    portal.shockwaveRing.scale.setScalar(0.22);
    portal.innerMat.opacity = 0;
    portal.crownMat.opacity = 0;
    portal.glyphMat.opacity = 0;
    portal.jewelMat.opacity = 0;

    // The layered ellipses rotate against one another, like each Gate is a separate lens into the Treasury.
    portal.outerRing.rotation.z = portal.seed * 1.7;
    portal.haloRing.rotation.z = -portal.seed * 0.68;
    portal.innerRing.rotation.z = -portal.seed * 1.2;
    portal.crownRing.rotation.z = portal.seed * 0.8;
    portal.glyphs.rotation.z = -portal.seed * 0.45;
    portal.jewelOrbit.rotation.z = portal.seed * 0.95;
    return { index: portalIndex, generation: portal.generation };
  }

  /**
   * Re-aim a live gate (used by the boss-facing telegraph so the treasury
   * visibly tracks the player before the relic launches).
   */
  public aimPortal(handle: GoldenGateHandle, direction: THREE.Vector3, facing?: THREE.Vector3): void {
    const portal = this.portals[handle.index];
    if (!portal || !portal.active || portal.generation !== handle.generation) return;
    if (direction.lengthSq() < 1e-5) return;
    const target = (facing ?? direction).clone().normalize();
    portal.facing.copy(target);
    portal.group.quaternion.setFromUnitVectors(this.portalNormal, target);
  }

  /**
   * Half-drawn glint: the relic has just peeked out of the aperture and catches
   * the treasury light. Kept as its own curve so the peek reads separately from
   * the launch burst.
   */
  public glintPortal(handle: GoldenGateHandle): void {
    const portal = this.portals[handle.index];
    if (!portal || !portal.active || portal.generation !== handle.generation) return;
    portal.glint = 1;
  }

  /** Send a bright radial ripple across the aperture as its relic leaves. */
  public pulsePortal(handle: GoldenGateHandle): void {
    const portal = this.portals[handle.index];
    if (!portal || !portal.active || portal.generation !== handle.generation) return;
    portal.launchAge = 0;
    portal.shockwaveAge = 0;
    portal.recoil = 1;
    portal.rippleMat.uniforms.uLaunchProgress.value = 0;
    portal.shockwaveRing.scale.setScalar(0.22);
  }

  /** Number of apertures currently open (surround-bonus input). */
  public countActivePortals(): number {
    let count = 0;
    for (const portal of this.portals) {
      if (portal.active && portal.age >= 0) count++;
    }
    return count;
  }

  /**
   * Ring position for a slot at a given clock time.
   *
   * `angle` is the gate's bearing at the moment it opened; the ring then
   * revolves from there. Pure function so the mapping can be unit-tested
   * without a WebGL context.
   */
  public static orbitPositionAt(
    orbit: Pick<OrbitAnchor, 'center' | 'angle' | 'radius' | 'height' | 'spin' | 'spinPhase' | 'right' | 'forward'>,
    clock: number,
    out = new THREE.Vector3()
  ): THREE.Vector3 {
    const angle = orbit.angle + (clock - orbit.spinPhase) * orbit.spin;
    out.copy(orbit.center)
      .addScaledVector(orbit.right, Math.cos(angle) * orbit.radius)
      .addScaledVector(orbit.forward, Math.sin(angle) * orbit.radius);
    out.y = orbit.center.y + orbit.height;
    return out;
  }

  /**
   * Ring position at the given clock time.
   *
   * The phase is a parameter in the ring basis: `x = right`, `z = forward`.
   * Placement computes the same expression from the caster's facing, so the
   * first rendered frame matches the chosen slot exactly. The spin term is
   * relative to `spinPhase` (the gate's spawn time), which keeps every gate at
   * its assigned angle instead of jumping to the ring's accumulated rotation.
   */
  private updateOrbitPosition(portal: GoldenGatePortal): void {
    const orbit = portal.orbit;
    if (!orbit) return;
    // Breathing lives here so gameplay never has to replicate the curve.
    const radius = orbit.radius * (1 + Math.sin(this.time * 1.7) * 0.03);
    GateOfBabylonVFX.orbitPositionAt({ ...orbit, radius }, this.time, portal.group.position);
  }

  /**
   * Live world position of a still-open gate, or null once it has closed.
   * Relics mid-draw parent themselves to this so they ride the ring.
   */
  public portalPosition(handle: GoldenGateHandle): THREE.Vector3 | null {
    const portal = this.portals[handle.index];
    if (!portal || !portal.active || portal.generation !== handle.generation) return null;
    return portal.group.position;
  }

  public update(dt: number, cameraPos?: THREE.Vector3): void {
    this.time += dt;
    this.refreshOcclusion(cameraPos);
    this.updateDebugOverlay();
    for (const portal of this.portals) {
      if (!portal.active) continue;

      portal.age += dt;
      // Revolve BEFORE the age gate below can skip this frame, so a relic that
      // is still being drawn always has a live, up-to-date ring position.
      if (portal.orbit) {
        this.updateOrbitPosition(portal);
        portal.lightPos.copy(portal.group.position);
      }
      if (portal.age < 0) continue;
      if (portal.age >= portal.life) {
        portal.active = false;
        portal.group.visible = false;
        portal.shockwaveMat.opacity = 0;
        this.releaseLight(portal.index);
        continue;
      }


      portal.recoil = Math.max(0, portal.recoil - dt * 7.5);

      const vis = portal.visibility;

      // Each Gate unfolds on its own beat, holds through its staged relic reveal, then leaves a short afterimage.
      const open = THREE.MathUtils.smoothstep(portal.age, 0, 0.095);
      // Long-lived gates (the unsealing holds gates open for ~10 s) must not
      // start fading a fraction of a second after they open, so the close ramp
      // keeps a guaranteed solid window before it begins.
      const fadeStart = Math.min(0.46, portal.life * 0.55);
      const close = 1 - THREE.MathUtils.smoothstep(portal.age, fadeStart, portal.life);
      const opacity = open * close * vis;
      const pulse = 1 + Math.sin(portal.age * 48 + portal.seed) * 0.045 * close;

      const recoilKick = 1 + Math.sin(portal.recoil * Math.PI) * 0.12;
      portal.group.scale.set(
        portal.scale * open * pulse * recoilKick,
        portal.scale * 1.2 * open * pulse * recoilKick,
        portal.scale * 0.3 * open * (1 + Math.sin(portal.recoil * Math.PI) * 0.5)
      );
      portal.glint = Math.max(0, portal.glint - dt * 5.5);
      const glintGlow = Math.sin(portal.glint * Math.PI) * 0.45;
      portal.apertureMat.opacity = Math.min(1, opacity * 0.62 + glintGlow * 0.4);
      portal.rippleMat.uniforms.uTime.value = portal.age;
      portal.rippleMat.uniforms.uOpacity.value = Math.min(1.25, opacity * 1.05 + glintGlow);
      if (portal.launchAge >= 0) {
        portal.launchAge += dt;
        const launchDuration = 0.24;
        portal.rippleMat.uniforms.uLaunchProgress.value = THREE.MathUtils.clamp(
          portal.launchAge / launchDuration,
          0,
          1
        );
        // HDR energy spike: the aperture itself is the brightest point source in
        // the scene for a few frames, so bloom carries the leak into the world.
        const burst = 1 - THREE.MathUtils.smoothstep(portal.launchAge, 0, launchDuration);
        portal.rippleMat.uniforms.uLaunchEnergy.value = burst * 1.55;
        if (portal.launchAge >= launchDuration) portal.launchAge = -1;
      } else {
        portal.rippleMat.uniforms.uLaunchEnergy.value = 0;
      }
      if (portal.shockwaveAge >= 0) {
        portal.shockwaveAge += dt;
        const waveProgress = THREE.MathUtils.clamp(portal.shockwaveAge / 0.32, 0, 1);
        const waveEase = THREE.MathUtils.smoothstep(waveProgress, 0, 1);
        portal.shockwaveRing.scale.setScalar(0.2 + waveEase * 1.45);
        portal.shockwaveMat.opacity = opacity * Math.pow(1 - waveProgress, 1.45) * 0.92;
        if (waveProgress >= 1) portal.shockwaveAge = -1;
      } else {
        portal.shockwaveMat.opacity = 0;
      }
      portal.outerMat.opacity = opacity * 1.0;
      portal.haloMat.opacity = opacity * 0.72;
      portal.innerMat.opacity = opacity * 0.9;
      portal.crownMat.opacity = opacity * 0.74;
      portal.glyphMat.opacity = opacity * 0.92;
      portal.jewelMat.opacity = opacity * 0.98;

      portal.outerRing.rotation.z += dt * 4.2;
      portal.haloRing.rotation.z -= dt * 2.2;
      portal.innerRing.rotation.z -= dt * 7.1;
      portal.crownRing.rotation.z += dt * 10.0;
      portal.glyphs.rotation.z -= dt * 2.0;
      portal.jewelOrbit.rotation.z += dt * 3.0;
    }

    this.updateLights(dt);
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

  /**
   * Cheap occlusion pass: tests ONE live portal every ~0.1 s instead of every
   * gate every frame, so hidden apertures dim without a raycast storm.
   */
  private refreshOcclusion(cameraPos?: THREE.Vector3): void {
    if (!cameraPos || !this.occlusionTest) {
      for (const portal of this.portals) {
        if (portal.active) portal.visibility = 1;
      }
      return;
    }
    if (this.time < this.occlNext) return;
    this.occlNext = this.time + 0.1;

    for (let step = 0; step < this.portals.length; step++) {
      const index = (this.occlusionCursor + step) % this.portals.length;
      const portal = this.portals[index];
      if (!portal.active || portal.age < 0) continue;
      const blocked = this.occlusionTest(cameraPos, portal.group.position);
      portal.visibility = occlusionOpacity(blocked, GATE_OF_BABYLON.occludedOpacity);
      this.occlusionCursor = (index + 1) % this.portals.length;
      return;
    }
  }

  /** Leases the shared point lights to the most intense live gates. */
  private updateLights(dt: number): void {
    if (this.lights.length === 0) return;

    // Rank live gates by how bright they should be (launch burst dominates).
    const candidates: { portal: GoldenGatePortal; demand: number }[] = [];
    for (const portal of this.portals) {
      if (!portal.active || portal.age < 0) {
        this.releaseLight(portal.index);
        continue;
      }
      const energy = portal.rippleMat.uniforms.uLaunchEnergy.value as number;
      const open = THREE.MathUtils.smoothstep(portal.age, 0, 0.095);
      // Long-lived gates (the unsealing holds gates open for ~10 s) must not
      // start fading a fraction of a second after they open, so the close ramp
      // keeps a guaranteed solid window before it begins.
      const fadeStart = Math.min(0.46, portal.life * 0.55);
      const close = 1 - THREE.MathUtils.smoothstep(portal.age, fadeStart, portal.life);
      const demand = open * close * (0.55 + energy * 1.6 + Math.sin(portal.glint * Math.PI) * 0.9);
      candidates.push({ portal, demand });
    }
    candidates.sort((a, b) => b.demand - a.demand);

    const wanted = new Set<number>();
    for (let i = 0; i < Math.min(this.lightBudget, candidates.length); i++) {
      wanted.add(candidates[i].portal.index);
    }

    // Drop leases for portals that fell out of the top N (and dim their light so
    // no stale glow is left floating at the old position).
    for (const [lightIndex, portalIndex] of [...this.lightLease.entries()]) {
      if (!wanted.has(portalIndex)) {
        this.lightLease.delete(lightIndex);
        const portal = this.portals[portalIndex];
        if (portal) {
          portal.light = null;
          portal.lightIntensity = 0;
        }
        const light = this.lights[lightIndex];
        if (light) light.intensity = 0;
      }
    }

    // Assign free lights to the brightest portals that are still leased-eligible.
    for (const { portal } of candidates) {
      if (portal.light) continue;
      let free = -1;
      for (let i = 0; i < this.lightBudget; i++) {
        if (!this.lightLease.has(i)) {
          free = i;
          break;
        }
      }
      if (free < 0) break;
      this.lightLease.set(free, portal.index);
      portal.light = this.lights[free];
      portal.light.position.copy(portal.group.position);
      portal.lightIntensity = 0;
      portal.light.intensity = 0;
    }

    // Smoothly drive each leased light; also drift it toward the gate on re-lease.
    const cfg = GATE_OF_BABYLON.lights;
    const ease = 1 - Math.exp(-18 * dt);
    for (const portal of this.portals) {
      if (!portal.light) continue;
      const energy = portal.rippleMat.uniforms.uLaunchEnergy.value as number;
      const open = THREE.MathUtils.smoothstep(portal.age, 0, 0.095);
      // Long-lived gates (the unsealing holds gates open for ~10 s) must not
      // start fading a fraction of a second after they open, so the close ramp
      // keeps a guaranteed solid window before it begins.
      const fadeStart = Math.min(0.46, portal.life * 0.55);
      const close = 1 - THREE.MathUtils.smoothstep(portal.age, fadeStart, portal.life);
      const glint = Math.sin(portal.glint * Math.PI) * 0.5;
      const target = (cfg.baseIntensity + energy * cfg.launchBoost + glint * cfg.baseIntensity * 1.4) * open * close * portal.visibility;
      portal.lightIntensity += (target - portal.lightIntensity) * ease;
      portal.light.position.lerp(portal.group.position, Math.min(1, dt * 30));
      const flicker = 1 + Math.sin(portal.age * 51 + portal.seed) * 0.05;
      portal.light.intensity = portal.lightIntensity * flicker;
    }
  }

  private releaseLight(portalIndex: number): void {
    for (const [lightIndex, ownedBy] of this.lightLease.entries()) {
      if (ownedBy !== portalIndex) continue;
      this.lightLease.delete(lightIndex);
      const light = this.lights[lightIndex];
      if (light) light.intensity = 0;
      const portal = this.portals[portalIndex];
      if (portal && portal.light === light) {
        portal.light = null;
        portal.lightIntensity = 0;
      }
    }
  }

  public reset(): void {
    this.nextPortal = 0;
    this.lightLease.clear();
    this.occlusionCursor = 0;
    this.occlNext = 0;
    for (const portal of this.portals) {
      portal.active = false;
      portal.age = 0;
      portal.launchAge = -1;
      portal.shockwaveAge = -1;
      portal.glint = 0;
      portal.recoil = 0;
      portal.orbit = null;
      portal.group.visible = false;
      portal.light = null;
      portal.lightIntensity = 0;
      portal.visibility = 1;
      portal.apertureMat.opacity = 0;
      portal.rippleMat.uniforms.uOpacity.value = 0;
      portal.rippleMat.uniforms.uLaunchProgress.value = 0;
      portal.rippleMat.uniforms.uLaunchEnergy.value = 0;
      portal.outerMat.opacity = 0;
      portal.haloMat.opacity = 0;
      portal.shockwaveMat.opacity = 0;
      portal.innerMat.opacity = 0;
      portal.crownMat.opacity = 0;
      portal.glyphMat.opacity = 0;
      portal.jewelMat.opacity = 0;
    }
    for (const light of this.lights) light.intensity = 0;
  }

  public dispose(): void {
    for (const portal of this.portals) {
      this.scene.remove(portal.group);
      portal.apertureMat.dispose();
      portal.rippleMat.dispose();
      portal.outerMat.dispose();
      portal.haloMat.dispose();
      portal.shockwaveMat.dispose();
      portal.innerMat.dispose();
      portal.crownMat.dispose();
      portal.glyphMat.dispose();
      portal.jewelMat.dispose();
    }
    if (this.debugRing) {
      this.scene.remove(this.debugRing);
      this.debugRing.geometry.dispose();
      (this.debugRing.material as THREE.Material).dispose();
      this.debugRing = null;
    }
    if (this.debugSlots) {
      this.scene.remove(this.debugSlots);
      this.debugSlots.geometry.dispose();
      (this.debugSlots.material as THREE.Material).dispose();
      this.debugSlots = null;
    }
    for (const light of this.lights) {
      this.scene.remove(light);
      light.dispose();
    }
    this.lights.length = 0;
    this.lightLease.clear();
    this.apertureGeo.dispose();
    this.outerRingGeo.dispose();
    this.haloRingGeo.dispose();
    this.shockwaveGeo.dispose();
    this.innerRingGeo.dispose();
    this.crownRingGeo.dispose();
    this.glyphGeo.dispose();
    this.jewelGeo.dispose();
  }

  private allocateLights(count: number): void {
    const cfg = GATE_OF_BABYLON.lights;
    for (let i = 0; i < count; i++) {
      const light = new THREE.PointLight(cfg.color, 0, cfg.distance, cfg.decay);
      light.castShadow = false;
      light.visible = true;
      this.scene.add(light);
      this.lights.push(light);
    }
  }

  private createPortal(index: number): GoldenGatePortal {
    const group = new THREE.Group();
    group.visible = false;
    group.renderOrder = 10;

    const apertureMat = new THREE.MeshBasicMaterial({
      color: 0x211104,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const aperture = new THREE.Mesh(this.apertureGeo, apertureMat);
    aperture.position.z = -0.016;
    aperture.renderOrder = 8;

    const rippleMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uSeed: { value: 0 },
        uLaunchProgress: { value: 0 },
        uLaunchEnergy: { value: 0 },
      },
      vertexShader: GATE_PORTAL_VERT,
      fragmentShader: GATE_PORTAL_FRAG,
    });
    const rippleMesh = new THREE.Mesh(this.apertureGeo, rippleMat);
    rippleMesh.position.z = 0.002;
    rippleMesh.renderOrder = 9;

    const outerMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(2.3, 1.1, 0.12),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const outerRing = new THREE.Mesh(this.outerRingGeo, outerMat);
    outerRing.renderOrder = 10;

    const haloMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(2.55, 1.85, 0.42),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const haloRing = new THREE.Mesh(this.haloRingGeo, haloMat);
    haloRing.position.z = -0.006;
    haloRing.renderOrder = 9;

    const shockwaveMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(3.0, 1.6, 0.24),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const shockwaveRing = new THREE.Mesh(this.shockwaveGeo, shockwaveMat);
    shockwaveRing.position.z = 0.01;
    shockwaveRing.scale.setScalar(0.2);
    shockwaveRing.renderOrder = 10;

    const innerMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(3.0, 2.35, 0.92),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const innerRing = new THREE.Mesh(this.innerRingGeo, innerMat);
    innerRing.position.z = 0.018;
    innerRing.renderOrder = 11;

    const crownMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(2.2, 0.76, 0.035),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const crownRing = new THREE.Mesh(this.crownRingGeo, crownMat);
    crownRing.position.z = 0.025;
    crownRing.renderOrder = 11;

    const glyphMat = new THREE.LineBasicMaterial({
      color: new THREE.Color().setRGB(2.65, 1.9, 0.68),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const glyphs = new THREE.LineSegments(this.glyphGeo, glyphMat);
    glyphs.position.z = 0.034;
    glyphs.renderOrder = 12;

    const jewelMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(3.1, 1.95, 0.31),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const jewelOrbit = new THREE.Group();
    const jewels = new THREE.InstancedMesh(this.jewelGeo, jewelMat, 8);
    jewels.instanceMatrix.setUsage(THREE.StaticDrawUsage);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      dummy.position.set(Math.cos(angle) * 1.12, Math.sin(angle) * 1.12, 0.045);
      dummy.rotation.set(angle * 0.4, angle, angle * 0.6);
      dummy.scale.setScalar(i % 2 === 0 ? 1 : 0.72);
      dummy.updateMatrix();
      jewels.setMatrixAt(i, dummy.matrix);
    }
    jewelOrbit.add(jewels);
    jewels.renderOrder = 13;

    group.add(aperture, rippleMesh, haloRing, shockwaveRing, outerRing, innerRing, crownRing, glyphs, jewelOrbit);
    this.scene.add(group);

    return {
      index,
      group,
      apertureMat,
      rippleMat,
      outerRing,
      outerMat,
      haloRing,
      haloMat,
      shockwaveRing,
      shockwaveMat,
      innerRing,
      innerMat,
      crownRing,
      crownMat,
      glyphs,
      glyphMat,
      jewelOrbit,
      jewelMat,
      light: null,
      lightIntensity: 0,
      visibility: 1,
      lightPos: new THREE.Vector3(),
      age: 0,
      life: GATE_OF_BABYLON.portalLife,
      launchAge: -1,
      shockwaveAge: -1,
      glint: 0,
      recoil: 0,
      orbit: null,
      scale: 1,
      seed: 0,
      generation: 0,
      facing: new THREE.Vector3(0, 0, 1),
      active: false,
    };
  }

  private createGlyphGeometry(): THREE.BufferGeometry {
    const points: number[] = [];
    const sectors = 12;
    for (let i = 0; i < sectors; i++) {
      const angle = (i / sectors) * Math.PI * 2;
      const radial = i % 3 === 0 ? 0.19 : 0.13;
      const x1 = Math.cos(angle);
      const y1 = Math.sin(angle);
      points.push(x1 * 0.73, y1 * 0.73, 0, x1 * (0.73 + radial), y1 * (0.73 + radial), 0);

      const tangentX = -y1;
      const tangentY = x1;
      const midX = x1 * 0.67;
      const midY = y1 * 0.67;
      const halfWidth = i % 2 === 0 ? 0.045 : 0.032;
      points.push(
        midX - tangentX * halfWidth,
        midY - tangentY * halfWidth,
        0,
        midX + tangentX * halfWidth,
        midY + tangentY * halfWidth,
        0
      );
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    return geometry;
  }

  /** Current time accumulator, exposed for shaders that need phase alignment. */
  public get elapsed(): number {
    return this.time;
  }
}

import * as THREE from 'three';

interface GoldenGatePortal {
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
  age: number;
  life: number;
  launchAge: number;
  shockwaveAge: number;
  scale: number;
  seed: number;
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
 * Gilgamesh's golden spatial apertures. A reusable pool lets Gates from held or rapidly repeated FIRE
 * inputs overlap without allocating geometry, materials, or shader programs while firing.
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
  private readonly glyphGeo = this.createGlyphGeometry();
  private nextPortal = 0;

  constructor(scene: THREE.Scene, poolSize = 15) {
    this.scene = scene;
    for (let i = 0; i < poolSize; i++) {
      this.portals.push(this.createPortal());
    }
  }

  /** Open one royal aperture and return its pool handle for the later weapon-launch pulse. */
  public openPortal(
    position: THREE.Vector3,
    direction: THREE.Vector3,
    firstPerson: boolean,
    seed: number,
    options: { scale?: number; delay?: number } = {}
  ): number {
    const portalIndex = this.nextPortal;
    const portal = this.portals[portalIndex];
    this.nextPortal = (this.nextPortal + 1) % this.portals.length;

    const normal = direction.lengthSq() > 1e-5 ? direction.clone().normalize() : this.portalNormal;
    portal.group.position.copy(position);
    portal.group.quaternion.setFromUnitVectors(this.portalNormal, normal);
    portal.group.visible = true;
    portal.group.scale.setScalar(0);
    portal.age = -Math.max(0, options.delay ?? 0);
    portal.life = 0.98;
    portal.launchAge = -1;
    portal.shockwaveAge = 0;
    // A modest size boost makes the Gate read clearly without crowding the first-person frame.
    portal.scale = (options.scale ?? (firstPerson ? 0.92 : 1.16)) * 1.12;
    portal.seed = (seed % 97) * 0.173;
    portal.active = true;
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
    return portalIndex;
  }

  /** Send a bright radial ripple across the aperture as its relic leaves. */
  public pulsePortal(portalIndex: number): void {
    const portal = this.portals[portalIndex];
    if (!portal?.active) return;
    portal.launchAge = 0;
    portal.shockwaveAge = 0;
    portal.rippleMat.uniforms.uLaunchProgress.value = 0;
    portal.shockwaveRing.scale.setScalar(0.22);
  }

  public update(dt: number): void {
    for (const portal of this.portals) {
      if (!portal.active) continue;

      portal.age += dt;
      if (portal.age < 0) continue;
      if (portal.age >= portal.life) {
        portal.active = false;
        portal.group.visible = false;
        portal.shockwaveMat.opacity = 0;
        continue;
      }

      // The Gate snaps open with a small overshoot, then holds until the relic has cleared its launch beat.
      const openProgress = THREE.MathUtils.clamp(portal.age / 0.2, 0, 1);
      const openEase = 1 - Math.pow(1 - openProgress, 3);
      const openingOvershoot = 1 + Math.sin(openProgress * Math.PI) * (1 - openProgress) * 0.12;
      const open = Math.min(1.06, openEase * openingOvershoot);
      const close = 1 - THREE.MathUtils.smoothstep(portal.age, 0.72, portal.life);
      const opacity = THREE.MathUtils.clamp(open * close, 0, 1);
      const pulse = 1 + Math.sin(portal.age * 48 + portal.seed) * 0.045 * close;
      const outerBloom = THREE.MathUtils.smoothstep(portal.age, 0, 0.24);
      const haloBloom = THREE.MathUtils.smoothstep(portal.age, 0.04, 0.28);
      const innerBloom = THREE.MathUtils.smoothstep(portal.age, 0.08, 0.3);
      const crownBloom = THREE.MathUtils.smoothstep(portal.age, 0.12, 0.32);

      portal.group.scale.set(
        portal.scale * open * pulse,
        portal.scale * 1.2 * open * pulse,
        portal.scale * 0.3 * open * pulse
      );
      portal.outerRing.scale.setScalar(0.84 + outerBloom * 0.16);
      portal.haloRing.scale.setScalar(0.7 + haloBloom * 0.3);
      portal.innerRing.scale.setScalar(0.68 + innerBloom * 0.32);
      portal.crownRing.scale.setScalar(0.52 + crownBloom * 0.48);
      portal.jewelOrbit.scale.setScalar(0.85 + haloBloom * 0.15);
      portal.apertureMat.opacity = opacity * 0.62;
      portal.rippleMat.uniforms.uTime.value = portal.age;
      portal.rippleMat.uniforms.uOpacity.value = opacity * 1.05;
      if (portal.launchAge >= 0) {
        portal.launchAge += dt;
        const launchDuration = 0.24;
        portal.rippleMat.uniforms.uLaunchProgress.value = THREE.MathUtils.clamp(
          portal.launchAge / launchDuration,
          0,
          1
        );
        portal.rippleMat.uniforms.uLaunchEnergy.value =
          1 - THREE.MathUtils.smoothstep(portal.launchAge, 0, launchDuration);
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

      const spinUp = 0.45 + openProgress * 0.55;
      const launchSpin = portal.launchAge >= 0 ? 1.35 : 1;
      portal.outerRing.rotation.z += dt * 4.2 * spinUp * launchSpin;
      portal.haloRing.rotation.z -= dt * 2.2 * spinUp;
      portal.innerRing.rotation.z -= dt * 7.1 * spinUp * launchSpin;
      portal.crownRing.rotation.z += dt * 10.0 * spinUp * launchSpin;
      portal.glyphs.rotation.z -= dt * 2.0 * spinUp;
      portal.jewelOrbit.rotation.z += dt * 3.0 * spinUp * launchSpin;
    }
  }

  public reset(): void {
    this.nextPortal = 0;
    for (const portal of this.portals) {
      portal.active = false;
      portal.age = 0;
      portal.launchAge = -1;
      portal.shockwaveAge = -1;
      portal.group.visible = false;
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
    this.apertureGeo.dispose();
    this.outerRingGeo.dispose();
    this.haloRingGeo.dispose();
    this.shockwaveGeo.dispose();
    this.innerRingGeo.dispose();
    this.crownRingGeo.dispose();
    this.glyphGeo.dispose();
    this.jewelGeo.dispose();
  }

  private createPortal(): GoldenGatePortal {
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
      age: 0,
      life: 0.7,
      launchAge: -1,
      shockwaveAge: -1,
      scale: 1,
      seed: 0,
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
}

import * as THREE from 'three';

interface GoldenGatePortal {
  group: THREE.Group;
  apertureMat: THREE.MeshBasicMaterial;
  rippleMat: THREE.ShaderMaterial;
  outerRing: THREE.Mesh;
  outerMat: THREE.MeshBasicMaterial;
  haloRing: THREE.Mesh;
  haloMat: THREE.MeshBasicMaterial;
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

  const float PI = 3.14159265359;
  const float TAU = 6.28318530718;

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

    vec3 deepGold = vec3(0.82, 0.31, 0.035);
    vec3 royalGold = vec3(1.65, 0.88, 0.18);
    vec3 hotGold = vec3(2.0, 1.72, 0.78);
    float energy = clamp(spiral * 0.64 + ripple * 0.48 + spokes * 0.72 + innerRing * 0.35 + rim * 0.58, 0.0, 1.0);
    vec3 col = mix(deepGold, royalGold, clamp(spiral * 0.65 + spokes * 0.55, 0.0, 1.0));
    col = mix(col, hotGold, clamp(innerRing * 0.72 + ripple * 0.30 + rim * 0.22, 0.0, 1.0));
    col += vec3(1.6, 0.82, 0.12) * (veil + spokes * 0.48);
    col += vec3(1.8, 1.25, 0.5) * launchBurst;

    float alpha = clamp((spiral * 0.28 + ripple * 0.38 + spokes * 0.28 + innerRing * 0.45 + rim * 0.72 + veil * 0.26) * uOpacity + launchBurst * 0.72, 0.0, 0.96);
    alpha *= 1.0 - smoothstep(0.94, 0.99, r);
    gl_FragColor = vec4(col * (1.0 + energy * 0.55), alpha);
  }
`;

/**
 * Gilgamesh's golden spatial apertures. A reusable pool keeps the three-gate volley lush without
 * allocating geometry, materials, or shader programs on every primary-fire frame.
 */
export class GateOfBabylonVFX {
  private readonly scene: THREE.Scene;
  private readonly portals: GoldenGatePortal[] = [];
  private readonly portalNormal = new THREE.Vector3(0, 0, 1);
  private readonly jewelGeo = new THREE.OctahedronGeometry(0.072, 0);
  private readonly apertureGeo = new THREE.CircleGeometry(0.78, 48);
  private readonly outerRingGeo = new THREE.TorusGeometry(0.91, 0.038, 8, 48);
  private readonly haloRingGeo = new THREE.TorusGeometry(1.08, 0.012, 5, 48);
  private readonly innerRingGeo = new THREE.TorusGeometry(0.72, 0.016, 6, 40);
  private readonly crownRingGeo = new THREE.TorusGeometry(0.55, 0.009, 5, 32);
  private readonly glyphGeo = this.createGlyphGeometry();
  private nextPortal = 0;

  constructor(scene: THREE.Scene, poolSize = 12) {
    this.scene = scene;
    for (let i = 0; i < poolSize; i++) {
      this.portals.push(this.createPortal());
    }
  }

  /** Open one portal in the three-gate formation before its weapon leaves the treasury. */
  public openPortal(
    position: THREE.Vector3,
    direction: THREE.Vector3,
    firstPerson: boolean,
    seed: number
  ): number {
    const portalIndex = this.nextPortal;
    const portal = this.portals[portalIndex];
    this.nextPortal = (this.nextPortal + 1) % this.portals.length;

    const normal = direction.lengthSq() > 1e-5 ? direction.clone().normalize() : this.portalNormal;
    portal.group.position.copy(position);
    portal.group.quaternion.setFromUnitVectors(this.portalNormal, normal);
    portal.group.visible = true;
    portal.age = 0;
    portal.life = 0.62;
    portal.launchAge = -1;
    portal.scale = firstPerson ? 0.92 : 1.16;
    portal.seed = (seed % 97) * 0.173;
    portal.active = true;
    portal.rippleMat.uniforms.uSeed.value = portal.seed;
    portal.rippleMat.uniforms.uLaunchProgress.value = 0;
    portal.rippleMat.uniforms.uLaunchEnergy.value = 0;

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
  }

  public update(dt: number): void {
    for (const portal of this.portals) {
      if (!portal.active) continue;

      portal.age += dt;
      if (portal.age >= portal.life) {
        portal.active = false;
        portal.group.visible = false;
        continue;
      }

      // A sharp spatial snap, a short stable aperture, then a layered golden after-ripple.
      const open = THREE.MathUtils.smoothstep(portal.age, 0, 0.075);
      const close = 1 - THREE.MathUtils.smoothstep(portal.age, 0.34, portal.life);
      const opacity = open * close;
      const pulse = 1 + Math.sin(portal.age * 48 + portal.seed) * 0.045 * close;

      portal.group.scale.set(
        portal.scale * open * pulse,
        portal.scale * 1.2 * open * pulse,
        portal.scale * 0.3 * open
      );
      portal.apertureMat.opacity = opacity * 0.62;
      portal.rippleMat.uniforms.uTime.value = portal.age;
      portal.rippleMat.uniforms.uOpacity.value = opacity * 0.92;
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
      portal.outerMat.opacity = opacity * 0.98;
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
  }

  public reset(): void {
    this.nextPortal = 0;
    for (const portal of this.portals) {
      portal.active = false;
      portal.age = 0;
      portal.launchAge = -1;
      portal.group.visible = false;
      portal.apertureMat.opacity = 0;
      portal.rippleMat.uniforms.uOpacity.value = 0;
      portal.rippleMat.uniforms.uLaunchProgress.value = 0;
      portal.rippleMat.uniforms.uLaunchEnergy.value = 0;
      portal.outerMat.opacity = 0;
      portal.haloMat.opacity = 0;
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
      portal.innerMat.dispose();
      portal.crownMat.dispose();
      portal.glyphMat.dispose();
      portal.jewelMat.dispose();
    }
    this.apertureGeo.dispose();
    this.outerRingGeo.dispose();
    this.haloRingGeo.dispose();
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
      color: 0xffbd43,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const outerRing = new THREE.Mesh(this.outerRingGeo, outerMat);
    outerRing.renderOrder = 10;

    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xffe398,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const haloRing = new THREE.Mesh(this.haloRingGeo, haloMat);
    haloRing.position.z = -0.006;
    haloRing.renderOrder = 9;

    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xfff4cb,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const innerRing = new THREE.Mesh(this.innerRingGeo, innerMat);
    innerRing.position.z = 0.018;
    innerRing.renderOrder = 11;

    const crownMat = new THREE.MeshBasicMaterial({
      color: 0xffa92e,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const crownRing = new THREE.Mesh(this.crownRingGeo, crownMat);
    crownRing.position.z = 0.025;
    crownRing.renderOrder = 11;

    const glyphMat = new THREE.LineBasicMaterial({
      color: 0xffe8aa,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const glyphs = new THREE.LineSegments(this.glyphGeo, glyphMat);
    glyphs.position.z = 0.034;
    glyphs.renderOrder = 12;

    const jewelMat = new THREE.MeshBasicMaterial({
      color: 0xffdc7b,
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
      dummy.position.set(Math.cos(angle) * 0.91, Math.sin(angle) * 0.91, 0.045);
      dummy.rotation.set(angle * 0.4, angle, angle * 0.6);
      dummy.scale.setScalar(i % 2 === 0 ? 1 : 0.72);
      dummy.updateMatrix();
      jewels.setMatrixAt(i, dummy.matrix);
    }
    jewelOrbit.add(jewels);
    jewels.renderOrder = 13;

    group.add(aperture, rippleMesh, haloRing, outerRing, innerRing, crownRing, glyphs, jewelOrbit);
    this.scene.add(group);

    return {
      group,
      apertureMat,
      rippleMat,
      outerRing,
      outerMat,
      haloRing,
      haloMat,
      innerRing,
      innerMat,
      crownRing,
      crownMat,
      glyphs,
      glyphMat,
      jewelOrbit,
      jewelMat,
      age: 0,
      life: 0.62,
      launchAge: -1,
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

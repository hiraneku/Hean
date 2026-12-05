import * as THREE from 'three';

interface GoldenGatePortal {
  group: THREE.Group;
  apertureMat: THREE.MeshBasicMaterial;
  outerRing: THREE.Mesh;
  outerMat: THREE.MeshBasicMaterial;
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
  scale: number;
  active: boolean;
}

/**
 * Gate of Babylon's golden spatial ripples.
 * A small pool of reusable, short-lived portals keeps rapid primary fire allocation-free.
 */
export class GateOfBabylonVFX {
  private readonly scene: THREE.Scene;
  private readonly portals: GoldenGatePortal[] = [];
  private readonly portalNormal = new THREE.Vector3(0, 0, 1);
  private readonly jewelGeo = new THREE.OctahedronGeometry(0.072, 0);
  private readonly apertureGeo = new THREE.CircleGeometry(0.78, 48);
  private readonly outerRingGeo = new THREE.TorusGeometry(0.91, 0.038, 8, 48);
  private readonly innerRingGeo = new THREE.TorusGeometry(0.72, 0.016, 6, 40);
  private readonly crownRingGeo = new THREE.TorusGeometry(0.55, 0.009, 5, 32);
  private readonly glyphGeo = this.createGlyphGeometry();
  private nextPortal = 0;

  constructor(scene: THREE.Scene, poolSize = 9) {
    this.scene = scene;
    for (let i = 0; i < poolSize; i++) {
      this.portals.push(this.createPortal());
    }
  }

  /** Opens a brief, rune-edged spatial gate immediately before a treasury weapon launches. */
  public openPortal(
    position: THREE.Vector3,
    direction: THREE.Vector3,
    firstPerson: boolean,
    seed: number
  ): void {
    const portal = this.portals[this.nextPortal];
    this.nextPortal = (this.nextPortal + 1) % this.portals.length;

    const normal = direction.lengthSq() > 1e-5 ? direction.clone().normalize() : this.portalNormal;
    portal.group.position.copy(position);
    portal.group.quaternion.setFromUnitVectors(this.portalNormal, normal);
    portal.group.scale.set(firstPerson ? 0.84 : 1.0, firstPerson ? 1.03 : 1.2, 1.0);
    portal.group.visible = true;
    portal.age = 0;
    portal.life = 0.32;
    portal.scale = firstPerson ? 0.78 : 0.95;
    portal.active = true;

    // A slightly different starting angle makes each opening feel like a separate aperture in the treasury.
    portal.outerRing.rotation.z = seed * 0.73;
    portal.innerRing.rotation.z = -seed * 0.51;
    portal.crownRing.rotation.z = seed * 0.29;
    portal.glyphs.rotation.z = -seed * 0.17;
    portal.jewelOrbit.rotation.z = seed * 0.41;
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

      const open = THREE.MathUtils.smoothstep(portal.age, 0, 0.055);
      const close = 1 - THREE.MathUtils.smoothstep(portal.age, 0.15, portal.life);
      const opacity = open * close;
      const pulse = 1 + Math.sin(portal.age * 82) * 0.035 * close;

      portal.group.scale.set(
        portal.scale * open * pulse,
        portal.scale * 1.16 * open * pulse,
        portal.scale * 0.22 * open
      );
      portal.apertureMat.opacity = opacity * 0.56;
      portal.outerMat.opacity = opacity * 0.98;
      portal.innerMat.opacity = opacity * 0.88;
      portal.crownMat.opacity = opacity * 0.66;
      portal.glyphMat.opacity = opacity * 0.88;
      portal.jewelMat.opacity = opacity * 0.96;

      portal.outerRing.rotation.z += dt * 5.6;
      portal.innerRing.rotation.z -= dt * 8.2;
      portal.crownRing.rotation.z += dt * 11.0;
      portal.glyphs.rotation.z -= dt * 2.6;
      portal.jewelOrbit.rotation.z += dt * 3.6;
    }
  }

  public reset(): void {
    this.nextPortal = 0;
    for (const portal of this.portals) {
      portal.active = false;
      portal.age = 0;
      portal.group.visible = false;
    }
  }

  public dispose(): void {
    for (const portal of this.portals) {
      this.scene.remove(portal.group);
      portal.apertureMat.dispose();
      portal.outerMat.dispose();
      portal.innerMat.dispose();
      portal.crownMat.dispose();
      portal.glyphMat.dispose();
      portal.jewelMat.dispose();
    }
    this.apertureGeo.dispose();
    this.outerRingGeo.dispose();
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
      color: 0x4b2607,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const aperture = new THREE.Mesh(this.apertureGeo, apertureMat);
    aperture.position.z = -0.012;
    aperture.renderOrder = 8;

    const outerMat = new THREE.MeshBasicMaterial({
      color: 0xffc24c,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const outerRing = new THREE.Mesh(this.outerRingGeo, outerMat);
    outerRing.renderOrder = 10;

    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xfff1b7,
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
      color: 0xffe39a,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const glyphs = new THREE.LineSegments(this.glyphGeo, glyphMat);
    glyphs.position.z = 0.034;
    glyphs.renderOrder = 12;

    const jewelMat = new THREE.MeshBasicMaterial({
      color: 0xffd66a,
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

    group.add(aperture, outerRing, innerRing, crownRing, glyphs, jewelOrbit);
    this.scene.add(group);

    return {
      group,
      apertureMat,
      outerRing,
      outerMat,
      innerRing,
      innerMat,
      crownRing,
      crownMat,
      glyphs,
      glyphMat,
      jewelOrbit,
      jewelMat,
      age: 0,
      life: 0.32,
      scale: 1,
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

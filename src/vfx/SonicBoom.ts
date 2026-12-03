import * as THREE from 'three';

interface BoomRing {
  mesh: THREE.Mesh;
  material: THREE.MeshBasicMaterial;
  age: number;
  maxAge: number;
  maxScale: number;
}

/**
 * Stylized jagged white anime air-break shockwave ring (reference.mp4 @ 2.81s!)
 */
export class SonicBoomSystem {
  private scene: THREE.Scene;
  private rings: BoomRing[] = [];
  private jaggedGeo: THREE.BufferGeometry;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.jaggedGeo = this.createJaggedRingGeometry(24);
  }

  private createJaggedRingGeometry(segments: number): THREE.BufferGeometry {
    const positions: number[] = [];
    const indices: number[] = [];

    for (let i = 0; i < segments; i++) {
      const a0 = (i / segments) * Math.PI * 2;
      const a1 = ((i + 1) / segments) * Math.PI * 2;
      const midA = (a0 + a1) * 0.5;

      // Irregular sharp anime feather spikes around ring perimeter
      const innerR = 0.25 + (i % 3) * 0.08;
      const outerR = i % 2 === 0 ? 1.55 + ((i * 17) % 10) * 0.08 : 0.92 + ((i * 13) % 7) * 0.06;

      const baseIdx = i * 3;
      positions.push(
        Math.cos(a0) * innerR, Math.sin(a0) * innerR, 0,
        Math.cos(a1) * innerR, Math.sin(a1) * innerR, 0,
        Math.cos(midA) * outerR, Math.sin(midA) * outerR, (i % 2 === 0 ? 0.16 : -0.1)
      );
      indices.push(baseIdx, baseIdx + 1, baseIdx + 2);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  public spawn(position: THREE.Vector3, forwardDir: THREE.Vector3, maxScale = 6.5): void {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(this.jaggedGeo, mat);
    mesh.position.copy(position);
    const target = position.clone().add(forwardDir);
    mesh.lookAt(target);
    mesh.rotateZ(Math.random() * Math.PI * 2);
    mesh.scale.setScalar(0.45);
    mesh.renderOrder = 9;
    this.scene.add(mesh);

    this.rings.push({
      mesh,
      material: mat,
      age: 0,
      maxAge: 0.3,
      maxScale,
    });
  }

  public update(dt: number): void {
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.age += dt;
      if (r.age >= r.maxAge) {
        this.scene.remove(r.mesh);
        r.material.dispose();
        this.rings.splice(i, 1);
        continue;
      }
      const t = r.age / r.maxAge;
      const ease = 1 - Math.pow(1 - t, 3);
      const s = 0.45 + ease * r.maxScale;
      r.mesh.scale.set(s, s, 1 + t * 1.4);
      r.material.opacity = Math.max(0, 1 - Math.pow(t, 1.6));
    }
  }

  public reset(): void {
    for (const r of this.rings) {
      this.scene.remove(r.mesh);
      r.material.dispose();
    }
    this.rings.length = 0;
  }
}

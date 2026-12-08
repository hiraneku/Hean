import * as THREE from 'three';
import type { GraphicsQuality } from '../types/game';
import { eaEase } from '../spells/EaConfig';

export function eaSeed(n: number): number {
  const v = Math.sin(n * 91.717 + 74.31) * 43758.5413;
  return v - Math.floor(v);
}
export const EA_PARTICLE_BUDGET = { high: 216, balanced: 132, lite: 74 } as const;

/** One draw for all star-motes, sparks, gold chips, or streaming beam dust. */
export class EaSparks {
  public readonly mesh: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly pos: THREE.BufferAttribute;
  private readonly style: THREE.BufferAttribute;

  constructor(capacity: number, name: string) {
    const geo = new THREE.BufferGeometry();
    this.pos = new THREE.BufferAttribute(new Float32Array(capacity * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.style = new THREE.BufferAttribute(new Float32Array(capacity * 3), 3).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', this.pos);
    geo.setAttribute('aStyle', this.style);
    this.mesh = new THREE.Points(geo, new THREE.ShaderMaterial({
      uniforms: { uPixels: { value: 420 } },
      vertexShader: /* glsl */ `
        attribute vec3 aStyle;
        uniform float uPixels;
        varying vec3 vStyle;
        void main() {
          vec4 view = modelViewMatrix * vec4(position,1.0);
          vStyle=aStyle;
          gl_PointSize=clamp(aStyle.x*uPixels/max(1.0,-view.z),1.05,19.0);
          gl_Position=projectionMatrix*view;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vStyle;
        void main() {
          vec2 p=gl_PointCoord*2.0-1.0;
          float r2=dot(p,p);
          float core=exp(-12.3*r2), halo=exp(-3.3*r2);
          float cross=exp(-abs(p.x)*31.0-abs(p.y)*3.8)+exp(-abs(p.y)*31.0-abs(p.x)*3.8);
          float alpha=(core*.78+halo*.38+cross*.18)*(1.0-smoothstep(.67,1.0,r2))*vStyle.y;
          if(alpha<.018) discard;
          vec3 ember=mix(vec3(1.61,.035,.14),vec3(1.99,1.17,.43),vStyle.z);
          gl_FragColor=vec4(mix(ember,vec3(2.85,2.1,1.7),core*.85), min(1.0,alpha));
        }
      `,
      transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending,
    }));
    this.mesh.name = name;
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
  }

  public set(i: number, x: number, y: number, z: number, size: number, intensity: number, gold: number): void {
    this.pos.setXYZ(i, x, y, z);
    this.style.setXYZ(i, size, intensity, gold);
  }

  public upload(count: number, pixels: number): void {
    this.mesh.visible = count > 0;
    this.pos.needsUpdate = this.style.needsUpdate = true;
    this.mesh.geometry.setDrawRange(0, count);
    this.mesh.material.uniforms.uPixels.value = pixels;
  }

  public dispose(): void { this.mesh.removeFromParent(); this.mesh.geometry.dispose(); this.mesh.material.dispose(); }
}

/** The sword is chipped from the crown downward. Larger pieces peel off as
 * lit, angular shards, trailing fine gold and scarlet ash in world space. */
export class EaShards {
  private readonly cap = 126;
  public readonly mesh: THREE.InstancedMesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  public readonly sparks = new EaSparks(this.cap, 'Ea · ash of the treasury');
  private readonly chip = new THREE.Object3D();
  private readonly transform = new THREE.Matrix4();
  private readonly color = new THREE.Color();

  constructor() {
    const geometry = new THREE.TetrahedronGeometry(1, 0);
    geometry.scale(.81, 1.88, .51);
    this.mesh = new THREE.InstancedMesh(geometry, new THREE.MeshBasicMaterial({ toneMapped: false }), this.cap);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    this.mesh.name = 'Ea · gold and obsidian fragments';
  }

  public capture(matrix: THREE.Matrix4): void { this.transform.copy(matrix); }

  public update(progress: number, pixels: number, quality: GraphicsQuality): void {
    this.mesh.visible = true;
    const count = quality === 'high' ? this.cap : quality === 'balanced' ? 90 : 57;
    let active = 0;
    for (let i = 0; i < count; i++) {
      const h = eaSeed(i + .17), a = i * 2.399963, s = eaSeed(i * 2.3 + 9.4);
      const birth = .70 * (1 - h) + .14 * eaSeed(i + 1.7);
      const t = (progress - birth) / (.26 + .13 * s);
      if (t <= 0 || t >= 1) continue;
      const y = -1.37 + 5.56 * h, gold = h < .29 || h > .954 || (i % 9 === 0);
      const r = (y < .25 ? .48 : .31) + t * (.56 + 2.5 * s);
      const p = this.chip.position.set(r * Math.cos(a + t), y + t * (.41 + s * 1.57), r * Math.sin(a + t)).applyMatrix4(this.transform);
      const life = (1 - eaEase(t, .37, 1)) * eaEase(t, 0, .16);
      this.chip.rotation.set(a + t * 7.4, s + t * 8.4, h + t * 5.2);
      this.chip.scale.setScalar(life * (.037 + .084 * s * s));
      this.chip.updateMatrix();
      this.mesh.setMatrixAt(active, this.chip.matrix);
      this.color.setHex(gold ? 0xffbf51 : i % 3 === 0 ? 0x68113b : 0xfd294c).multiplyScalar(.52 + life * .85);
      this.mesh.setColorAt(active, this.color);
      this.sparks.set(active, p.x, p.y, p.z, .091 + .17 * life * s, life * .92, gold ? 1 : .12);
      active++;
    }
    this.mesh.count = active;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    this.sparks.upload(active, pixels);
  }

  public hide(): void { this.mesh.visible = this.sparks.mesh.visible = false; }
  public dispose(): void {
    this.mesh.removeFromParent(); this.mesh.geometry.dispose(); this.mesh.material.dispose(); this.mesh.dispose(); this.sparks.dispose();
  }
}

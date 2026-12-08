import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

type Solid = THREE.MeshStandardMaterial | THREE.MeshBasicMaterial;

/** Traverse and dispose exactly once even when drums or mounts share a finish. */
export function disposeEaMesh(root: THREE.Object3D): void {
  const mats = new Set<THREE.Material>(), geos = new Set<THREE.BufferGeometry>();
  root.traverse(o => {
    if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
      geos.add(o.geometry);
      for (const m of [o.material].flat()) mats.add(m);
      if (o instanceof THREE.InstancedMesh) o.dispose();
    }
  });
  for (const g of geos) g.dispose();
  for (const m of mats) m.dispose();
  root.removeFromParent();
}

/** Bake only a rigid assembly's direct children. The key, guard, and each
 * independent rotor keep their joints without dozens of tiny draw calls. */
export function batchEaParts(parent: THREE.Group): void {
  const groups = new Map<THREE.Material, THREE.Mesh[]>();
  for (const o of parent.children) {
    if (!(o instanceof THREE.Mesh) || Array.isArray(o.material)) continue;
    const list = groups.get(o.material) ?? [];
    list.push(o);
    groups.set(o.material, list);
  }
  for (const [mat, list] of groups) {
    if (list.length < 2) continue;
    const parts = list.map(o => {
      o.updateMatrix();
      return (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrix);
    });
    const geometry = mergeGeometries(parts);
    for (const g of parts) g.dispose();
    if (!geometry) continue;
    for (const o of list) { parent.remove(o); o.geometry.dispose(); }
    parent.add(new THREE.Mesh(geometry, mat));
  }
}

/** Local, seeded crystal breakup, shared by forge (in reverse) and disarm.
 * Dots turn into actual drifting shards at the same heights. */
export class EaDisintegration {
  public readonly travel = { value: 0 };
  private readonly toRelic = { value: new THREE.Matrix4() };
  private readonly glimmer = { value: 0 };

  public apply(material: Solid, gold = false): void {
    material.customProgramCacheKey = () => `eanoble-dissolve-${gold ? 'metal' : 'plain'}`;
    material.onBeforeCompile = s => {
      s.uniforms.uEaCut = this.travel;
      s.uniforms.uEaInverse = this.toRelic;
      s.uniforms.uEaGlimmer = this.glimmer;
      s.vertexShader = `uniform mat4 uEaInverse; varying vec3 vEaLocal;\n${s.vertexShader}`.replace('#include <begin_vertex>',
        `#include <begin_vertex>\nvEaLocal = (uEaInverse * modelMatrix * vec4(position, 1.0)).xyz;`);
      s.fragmentShader = `uniform float uEaCut, uEaGlimmer; varying vec3 vEaLocal;\n${s.fragmentShader}`
        .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
          float eaCutEdge = 0.0;
          if (uEaCut > 0.0) {
            vec3 cell = floor(vEaLocal * vec3(15.0, 9.0, 15.0));
            float grain = fract(sin(dot(cell, vec3(37.17, 74.93, 91.41))) * 4319.62);
            float threshold = .70 * clamp((4.24 - vEaLocal.y) / 5.66, 0.0, 1.0) + grain * .27;
            if (uEaCut > threshold) discard;
            eaCutEdge = exp(-(threshold - uEaCut) * 37.0) * smoothstep(0.0, .13, uEaCut);
          }
        `).replace('#include <opaque_fragment>', `
          ${gold ? `
          vec3 V = normalize(vViewPosition);
          vec3 glintDir = reflect(-V, normal);
          float softGold = pow(max(0.0, dot(glintDir, normalize(vec3(-.57, .73, .37)))), 6.0);
          float cutGold = pow(max(0.0, dot(glintDir, normalize(vec3(.54, .52,.66)))), 21.0);
          float edge = pow(1.0 - abs(dot(V, normal)), 2.5);
          float scanY = mod(uEaGlimmer * .85, 7.0) - 1.9;
          float scan = exp(-abs(vEaLocal.y - vEaLocal.x*.09 - scanY)*6.1);
          outgoingLight += diffuseColor.rgb * (.25 + .81 * softGold + .56 * edge + .42 * scan);
          outgoingLight += vec3(1.0, .74, .37) * (1.96 * cutGold + .41 * softGold * scan);` : ''}
          outgoingLight += vec3(2.6, .89, .14) * eaCutEdge;
          #include <opaque_fragment>
        `);
    };
  }

  public update(root: THREE.Object3D, travel: number, time = 0): void {
    this.travel.value = travel;
    this.glimmer.value = time;
    root.updateWorldMatrix(true, false);
    this.toRelic.value.copy(root.matrixWorld).invert();
  }
}

export function eaGold(color = 0xeeb358, emission = 0x502806, roughness = .28): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, emissive: emission, emissiveIntensity: .48, metalness: .43, roughness });
}

import * as THREE from 'three';

/** Shared state for Hollow Purple's world-space wall tunnels. */
export const MAX_BEAM_HOLES = 10;

export const beamHoleState = {
  max: MAX_BEAM_HOLES,
  origins: Array.from({ length: MAX_BEAM_HOLES }, () => new THREE.Vector3()),
  dirs: Array.from({ length: MAX_BEAM_HOLES }, () => new THREE.Vector3(0, 0, -1)),
  radii: new Float32Array(MAX_BEAM_HOLES),
  ranges: new Float32Array(MAX_BEAM_HOLES),
  uniforms: {
    uBeamHoleCount: { value: 0 },
    uBeamHoleOrigin: { value: [] as THREE.Vector3[] },
    uBeamHoleDir: { value: [] as THREE.Vector3[] },
    uBeamHoleRadius: { value: new Float32Array(MAX_BEAM_HOLES) },
    uBeamHoleRange: { value: new Float32Array(MAX_BEAM_HOLES) },
  },
};
beamHoleState.uniforms.uBeamHoleOrigin.value = beamHoleState.origins;
beamHoleState.uniforms.uBeamHoleDir.value = beamHoleState.dirs;
beamHoleState.uniforms.uBeamHoleRadius.value = beamHoleState.radii;
beamHoleState.uniforms.uBeamHoleRange.value = beamHoleState.ranges;

/**
 * Makes a material invisible wherever a Hollow Purple tunnel has vaporised
 * the rock. Used by sliced cross-section caps so a cut wall still shows the
 * opening instead of sealing it with a molten cap.
 */
export function applyBeamHoleShader(mat: THREE.Material): void {
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, beamHoleState.uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vBeamHoleWorldPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBeamHoleWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform int uBeamHoleCount;
        uniform vec3 uBeamHoleOrigin[10];
        uniform vec3 uBeamHoleDir[10];
        uniform float uBeamHoleRadius[10];
        uniform float uBeamHoleRange[10];
        varying vec3 vBeamHoleWorldPos;
      `)
      .replace('void main() {', `void main() {
        for (int i = 0; i < 10; i++) {
          if (i >= uBeamHoleCount) break;
          vec3 holeRel = vBeamHoleWorldPos - uBeamHoleOrigin[i];
          float holeAlong = dot(holeRel, uBeamHoleDir[i]);
          if (holeAlong < -0.4 || holeAlong > uBeamHoleRange[i]) continue;
          vec3 holePerp = holeRel - uBeamHoleDir[i] * holeAlong;
          float holeEdge = 0.90
            + 0.115 * sin(vBeamHoleWorldPos.y * 1.7 + vBeamHoleWorldPos.x * 0.63)
            + 0.065 * sin(vBeamHoleWorldPos.z * 2.4 - vBeamHoleWorldPos.y * 0.8)
            + 0.045 * sin((vBeamHoleWorldPos.x + vBeamHoleWorldPos.z) * 3.1);
          if (length(holePerp) < uBeamHoleRadius[i] * holeEdge) discard;
        }
      `);
  };
  mat.customProgramCacheKey = () => 'hean-beam-hole-shared-v1';
  mat.needsUpdate = true;
}

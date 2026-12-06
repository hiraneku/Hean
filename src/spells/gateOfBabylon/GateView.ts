import * as THREE from 'three';
import type { RoyalWeaponVariant } from './GateOfBabylonConfig';

export interface GateFootprint {
  x: number;
  y: number;
  radiusX: number;
  radiusY: number;
}

// World-space half-width of the lens mesh; bound its ripple/recoil as well as its centre.
export const GATE_LENS_EXTENT = 1.20;
const viewPoint = new THREE.Vector3();

/** Conservative ellipse in NDC. The caller refreshes the camera matrix once per batch. */
export function projectGateFootprint(
  camera: THREE.PerspectiveCamera,
  position: THREE.Vector3,
  radius: number
): GateFootprint | null {
  viewPoint.copy(position).applyMatrix4(camera.matrixWorldInverse);
  const depth = -viewPoint.z;
  if (depth <= camera.near) return null;
  const e = camera.projectionMatrix.elements;
  return {
    x: (viewPoint.x * e[0]) / depth - e[8],
    y: (viewPoint.y * e[5]) / depth - e[9],
    radiusX: (radius * e[0]) / depth,
    radiusY: (radius * e[5]) / depth,
  };
}

function distanceFromAim(f: GateFootprint, aspect: number): number {
  // Use height units for both axes, so the protected area stays legible in portrait.
  const dx = Math.max(0, Math.abs(f.x) - f.radiusX) * aspect;
  const dy = Math.max(0, Math.abs(f.y + 0.04) - f.radiusY);
  return Math.hypot(dx, dy);
}

export function apertureReadability(f: GateFootprint, aspect: number): number {
  // Flying or aiming quickly can sweep an already-open Gate across the reticle.
  return 0.14 + 0.86 * THREE.MathUtils.smoothstep(distanceFromAim(f, aspect), 0.075, 0.19);
}

/** Cost for the whole lens intersecting the aim area, edges, or a live/reserved Gate. */
export function gateLayoutCost(f: GateFootprint, occupied: GateFootprint[], aspect: number): number {
  const aimCost = 4 * (1 - apertureReadability(f, aspect));
  const edgeCost = 7 * Math.max(0, Math.abs(f.x) + f.radiusX - 0.96, Math.abs(f.y) + f.radiusY - 0.94);
  const overlapCost = occupied.reduce((sum, other) => {
    const distance = Math.hypot(
      (f.x - other.x) / (f.radiusX + other.radiusX + 0.03),
      (f.y - other.y) / (f.radiusY + other.radiusY + 0.03)
    );
    return sum + 2.6 * Math.max(0, 1 - distance);
  }, 0);
  return aimCost + edgeCost + overlapCost;
}

// Balanced silhouette at the sides. Nothing is deliberately staged under the reticle.
export const FIRST_PERSON_GATE_LANES = [
  [-0.61, 0.24], [0.61, 0.24],
  [-0.70, -0.19], [0.70, -0.12],
  [-0.63, 0.57], [0.63, 0.57],
  [-0.59, -0.46], [0.58, 0.04],
] as const;

/** Frame the broad face and grip of a full-size relic, not its point, during the draw. */
export function royalRelicDisplayRotation(
  cameraRotation: THREE.Quaternion,
  side: number,
  variant: RoyalWeaponVariant
): THREE.Quaternion {
  const spread = variant === 'spear' ? 0.54 : variant === 'royal' ? 0.36 : variant === 'axe' ? 0.59 : 0.68;
  const tip = new THREE.Vector3(-side * spread, 0.77, -0.11).normalize();
  const face = new THREE.Vector3(0, 0, 1).addScaledVector(tip, -tip.z).normalize().applyAxisAngle(tip, side * 0.20);
  const right = new THREE.Vector3().crossVectors(face, tip);
  return cameraRotation.clone().multiply(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, face, tip)));
}

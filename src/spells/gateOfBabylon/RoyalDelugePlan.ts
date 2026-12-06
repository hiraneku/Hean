import * as THREE from 'three';
import type { GraphicsQuality } from '../../types/game';
import type { RoyalWeaponVariant } from './GateOfBabylonConfig';

export const ROYAL_DELUGE = {
  chargeSeconds: 0.86,
  manaCost: 40,
  cooldownSeconds: 9,
  crownOpenAt: 0.89,
  endAt: 2.55,
  portalBudget: { high: 168, balanced: 108, lite: 66 } as const satisfies Record<GraphicsQuality, number>,
} as const;

export const DELUGE_WAVES = [
  { name: 'Spear Rain', drawDelay: .10, drawTime: .20, first: 0.17, step: 0.045, windUp: 0.092, snap: 0.045 },
  { name: 'Sword Sweep', drawDelay: .10, drawTime: .24, first: 0.58, step: 0.052, windUp: 0.13, snap: 0.047 },
  { name: 'High Volley', drawDelay: .10, drawTime: .24, first: 1.08, step: 0.057, windUp: 0.16, snap: 0.052 },
  { name: 'Royal Treasure', drawDelay: .12, drawTime: .25, first: 1.96, step: 0, windUp: 0.27, snap: 0.065 },
] as const;

export const DELUGE_RELICS = {
  spear: { damage: 5.5, speed: 272, trail: 0.51, width: 0.62 },
  sword: { damage: 7.25, speed: 222, trail: 0.59, width: 0.70 },
  axe: { damage: 9.5, speed: 188, trail: 0.55, width: 0.87 },
  royal: { damage: 38, speed: 282, trail: 0.70, width: 1.26 },
} as const satisfies Record<RoyalWeaponVariant, { damage: number; speed: number; trail: number; width: number }>;

export type DelugeWave = 0 | 1 | 2 | 3;

export interface DelugeSite {
  x: number; // aim-space lanes, not a screen-space overlay
  y: number;
  depth: number; // metres past the near tranche of the canopy
  radius: number;
  opensAt: number;
  fireAt: number;
  seed: number;
}

export interface DelugeShot extends DelugeSite {
  wave: DelugeWave;
  variant: RoyalWeaponVariant;
  /** Turn the initial streak gently away from the convergence point (guided only). */
  bank: number;
  /** Off-centre endpoints for the lateral sweep and falling volley in free aim. */
  spread: number;
}

type ShotLane = [variant: RoyalWeaponVariant, x: number, y: number, depth: number, radius: number];

function waveShots(wave: DelugeWave, lanes: ShotLane[]): DelugeShot[] {
  const beat = DELUGE_WAVES[wave];
  return lanes.map(([variant, x, y, depth, radius], i) => ({
    wave, variant, x, y, depth, radius,
    seed: (i * 1.618 + wave * 2.31) % 9.7,
    opensAt: wave === 3 ? ROYAL_DELUGE.crownOpenAt : 0.022 + wave * 0.115 + i * 0.023,
    fireAt: beat.first + i * beat.step,
    bank: wave === 3 ? -0.085 : wave === 2 ? (i % 2 ? 0.13 : 0.19) : (wave === 0 ? 0.105 : 0.16) * Math.sign(x),
    spread: wave === 3 ? 0 : (i % 3 - 1) * 0.5,
  }));
}

// Shoulders -> left-to-right blade sweep -> high arch. Only these anchors
// produce physical relics. Each has a reserved, legible slot in both POVs.
export const DELUGE_SHOTS: readonly DelugeShot[] = [
  ...waveShots(0, [
    ['spear', -0.67, 0.22, 3, 0.118], ['spear', 0.70, 0.25, 5, 0.110],
    ['spear', -0.88, -0.13, 13, 0.071], ['spear', 0.90, -0.09, 15, 0.068],
    ['spear', -0.47, 0.43, 24, 0.065], ['spear', 0.49, 0.49, 28, 0.063],
  ]),
  ...waveShots(1, [
    ['sword', -0.93, 0.45, 23, 0.076], ['sword', -0.73, 0.58, 14, 0.102],
    ['sword', -0.46, -0.23, 17, 0.079], ['sword', -0.34, 0.66, 35, 0.058],
    ['sword', 0.36, 0.71, 34, 0.061], ['sword', 0.74, 0.59, 13, 0.110],
    ['sword', 0.92, 0.44, 24, 0.080],
  ]),
  ...waveShots(2, [
    ['axe', -0.51, 0.83, 24, 0.098], ['spear', -0.20, 0.83, 50, 0.059],
    ['sword', 0.09, 0.72, 48, 0.063], ['axe', 0.56, 0.84, 25, 0.097],
    ['spear', 0.27, 0.91, 62, 0.049], ['sword', -0.08, 0.51, 55, 0.060],
  ]),
  ...waveShots(3, [['royal', 0.56, 0.31, 2, 0.186]]),
];

const fract = (x: number) => x - Math.floor(x);

/** Nested, irregular depth strata. Lower quality drops a suffix, not a wing. */
export function buildDelugeCanopy(): DelugeSite[] {
  const n = ROYAL_DELUGE.portalBudget.high - DELUGE_SHOTS.length;
  return Array.from({ length: n }, (_, i) => {
    const theta = -0.23 + fract(i * 0.6180339887 + 0.32) * 3.60;
    const slab = i % 5;
    const noise = fract(i * 0.754877666 + 0.71);
    const r = 0.53 + noise * 0.63;
    const x = r * Math.cos(theta) * .96;
    const y = r * Math.sin(theta) * .86 + .065 + (fract(i * 0.424128) - 0.5) * 0.17;
    const depth = 15 + slab * 13.8 + fract(i * 0.414213562) * 13;
    const radius = (.019 + fract(i * .569840291) * .034) * (1.13 - slab * .125);
    const opensAt = 0.080 + Math.max(0, y) * 0.35 + slab * 0.026 + noise * 0.13;
    const wave = y > 0.66 ? 2 : y < 0.26 || (y < 0.5 && i % 3 === 0) ? 0 : 1;
    const beat = DELUGE_WAVES[wave];
    const run = wave === 1 ? (x + 1.25) / 2.5 : fract(i * 0.836);
    return { x, y, depth, radius, opensAt, fireAt: beat.first + run * 0.32, seed: noise * 11.9 };
  });
}

export interface DelugeFrame {
  eye: THREE.Vector3;
  right: THREE.Vector3;
  up: THREE.Vector3;
  forward: THREE.Vector3;
  rotation: THREE.Quaternion;
  aspect: number;
  tanHalfFov: number;
  nearDepth: number;
}

export function delugeFrame(camera: THREE.PerspectiveCamera, firstPerson: boolean): DelugeFrame {
  const rotation = camera.quaternion.clone();
  return {
    eye: camera.position.clone(), rotation,
    right: new THREE.Vector3(1, 0, 0).applyQuaternion(rotation),
    up: new THREE.Vector3(0, 1, 0).applyQuaternion(rotation),
    forward: new THREE.Vector3(0, 0, -1).applyQuaternion(rotation),
    aspect: camera.aspect,
    tanHalfFov: Math.tan(THREE.MathUtils.degToRad(camera.getEffectiveFOV()) * 0.5),
    nearDepth: firstPerson ? 10.5 : 26,
  };
}

export function placeDelugeSite(site: DelugeSite, frame: DelugeFrame, out: THREE.Vector3): number {
  const depth = frame.nearDepth + site.depth;
  const halfHeight = depth * frame.tanHalfFov;
  out.copy(frame.eye).addScaledVector(frame.forward, depth)
    .addScaledVector(frame.right, site.x * halfHeight * frame.aspect)
    .addScaledVector(frame.up, site.y * halfHeight);
  // On portrait displays the same angular height would crowd the centre.
  return halfHeight * site.radius * Math.min(1, frame.aspect * 1.48);
}

/** Keep the converging volley on the committed ray, with distinct crossing lanes. */
export function delugeFreeHeading(
  origin: THREE.Vector3,
  focus: THREE.Vector3,
  frame: DelugeFrame,
  shot: DelugeShot,
): THREE.Vector3 {
  const depth = focus.clone().sub(origin).dot(frame.forward);
  const freeSpread = Math.min(6.5, Math.max(0, depth) * 0.026);
  return focus.clone().sub(origin)
    .addScaledVector(frame.right, shot.spread * freeSpread)
    .addScaledVector(frame.up, shot.wave === 2 ? shot.spread * freeSpread * 0.57 : 0)
    .normalize();
}

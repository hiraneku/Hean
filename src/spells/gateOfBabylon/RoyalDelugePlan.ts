import * as THREE from 'three';
import type { GraphicsQuality } from '../../types/game';
import type { RoyalWeaponVariant } from './GateOfBabylonConfig';

export const ROYAL_DELUGE = {
  chargeSeconds: 0.98,
  manaCost: 40,
  cooldownSeconds: 9,
  crownOpenAt: 1.17,
  endAt: 2.86,
  portalBudget: { high: 248, balanced: 164, lite: 96 } as const satisfies Record<GraphicsQuality, number>,
} as const;

export const DELUGE_WAVES = [
  { name: 'Spear Rain', drawDelay: .095, drawTime: .235, first: .185, packet: 2, step: .057, rake: .007, windUp: .103, snap: .051 },
  { name: 'Sword Sweep', drawDelay: .118, drawTime: .249, first: .585, packet: 4, step: .116, rake: .014, windUp: .148, snap: .055 },
  { name: 'High Volley', drawDelay: .128, drawTime: .248, first: 1.135, packet: 3, step: .071, rake: .012, windUp: .170, snap: .061 },
  { name: 'Royal Treasure', drawDelay: .152, drawTime: .295, first: 2.115, packet: 1, step: 0, rake: 0, windUp: .305, snap: .069 },
] as const;

// More physical lanes, not 2.4× the damage. The hit-tested crown carries the
// finishing weight; the three ranks still have to get through Hex and stone.
export const DELUGE_RELICS = {
  spear: { damage: 2.4, speed: 279, trail: .54, width: .77 },
  sword: { damage: 2.75, speed: 230, trail: .65, width: 1.12 },
  axe: { damage: 3.7, speed: 202, trail: .67, width: 1.48 },
  royal: { damage: 42, speed: 297, trail: .77, width: 2.46 },
} as const satisfies Record<RoyalWeaponVariant, { damage: number; speed: number; trail: number; width: number }>;

export type DelugeWave = 0 | 1 | 2 | 3;
export type DelugeTier = 0 | 1 | 2 | 3; // distant lens, weapon rank, hero lens, crown

export interface DelugeSite {
  x: number; // aim-space lanes, not screen-space effects
  y: number;
  depth: number; // metres past the near tranche of the canopy
  radius: number;
  opensAt: number;
  fireAt: number;
  seed: number;
  tier: DelugeTier;
  wave: DelugeWave;
}

export interface DelugeShot extends DelugeSite {
  variant: RoyalWeaponVariant;
  /** Slight outward/vertical banking before a guided shot curves in. */
  bank: number;
  /** Off-centre endpoints for converging free aim lanes. */
  spread: number;
  /** Audible steel accents are scored by packet, not by individual projectile. */
  accentPan?: number;
}

type ShotLane = [variant: RoyalWeaponVariant, x: number, y: number, depth: number, radius: number, lead?: true];

function waveShots(wave: DelugeWave, lanes: ShotLane[]): DelugeShot[] {
  const beat = DELUGE_WAVES[wave];
  return lanes.map(([variant, x, y, depth, radius, lead], i) => {
    const seed = (i * 1.618 + wave * 2.31) % 9.7;
    const side = Math.sign(x);
    const delay = .017 + (Math.sin(seed * 2.82) + 1) * .012;
    // Open from the two shoulders, up each wing, finally the vaulted middle.
    // Launch order is a separate score: mirrored pairs, a lateral sweep, then high packs.
    const climb = wave === 0 ? Math.floor(i / 2) * .037 : wave === 1 ? .093 * (1 - Math.abs(x)) : .045 * (1 - Math.abs(x));
    const opensAt = wave === 3 ? ROYAL_DELUGE.crownOpenAt : .016 + wave * .151 + climb + delay;
    const accentPan = i % beat.packet === 0 ? (wave === 0 ? (i / beat.packet % 2 === 0 ? -.78 : .78) : x) : undefined;
    return {
      wave, variant, x, y, depth, radius, seed, opensAt, accentPan,
      tier: wave === 3 ? 3 : lead ? 2 : 1,
      fireAt: beat.first + Math.floor(i / beat.packet) * beat.step + (i % beat.packet) * beat.rake,
      bank: wave === 3 ? -.145 : wave === 2 ? (i % 2 ? .16 : .24) : (wave === 0 ? .15 : .22) * side,
      spread: wave === 3 ? 0 : ((i % 5) - 2) * .42,
    };
  });
}

const SPEAR_LANES: [x: number, y: number, depth: number, radius: number, lead?: true][] = [
  [.69, .16, 1.4, .147, true], [.87, -.055, 10, .109, true], [.53, .385, 17, .108, true],
  [.45, -.14, 23, .065], [.93, .262, 45, .060], [.62, .055, 60, .052],
];

export const DELUGE_SHOTS: readonly DelugeShot[] = [
  ...waveShots(0, SPEAR_LANES.flatMap(([x, y, d, r, lead], i): ShotLane[] => [
    ['spear', -x, y, d, r, lead], ['spear', x + .015 - i * .003, y + .025 - i * .005, d + 2.2, r * .96, lead],
  ])),
  ...waveShots(1, [
    ['sword', -.97, .455, 42, .063], ['sword', -.89, .388, 16, .100, true],
    ['sword', -.80, .651, 32, .075], ['sword', -.73, .494, 6, .126, true],
    ['sword', -.63, .645, 44, .057], ['sword', -.55, .506, 56, .051],
    ['sword', -.43, .563, 35, .086, true], ['sword', -.23, .485, 65, .059],
    ['sword', .23, .505, 63, .057], ['sword', .39, .572, 34, .083, true],
    ['sword', .53, .494, 52, .066], ['sword', .61, .675, 40, .060],
    ['sword', .74, .502, 9.2, .128, true], ['sword', .80, .621, 27, .086],
    ['sword', .89, .40, 19.7, .099, true], ['sword', .96, .545, 43, .064],
  ]),
  ...waveShots(2, [
    ['spear', -.57, .789, 56, .056], ['axe', .38, .837, 18, .121, true],
    ['sword', .07, .634, 59, .059], ['spear', .52, .789, 60, .059],
    ['axe', -.37, .803, 15, .122, true], ['sword', -.04, .694, 63, .053],
    ['spear', -.72, .842, 63, .062], ['sword', .69, .834, 58, .054],
    ['axe', -.19, .665, 28, .088, true], ['spear', -.22, .885, 63, .054],
    ['sword', .20, .884, 66, .056], ['spear', .08, .862, 78, .059],
    ['axe', .27, .692, 36, .083, true], ['sword', -.49, .900, 67, .057],
    ['spear', .53, .921, 74, .052], ['sword', -.83, .758, 45, .057],
    ['axe', .86, .763, 47, .074], ['spear', -.07, .924, 82, .051],
    ['sword', .93, .67, 66, .048],
  ]),
  ...waveShots(3, [['royal', .56, .32, 1.8, .287, true]]),
];

const fract = (x: number) => x - Math.floor(x);

/** Interleaved depth strata of small, distant lenses. Each preset retains every
 * weapon mouth, plus a progressive prefix of the same two wings and upper arch. */
export function buildDelugeCanopy(): DelugeSite[] {
  const n = ROYAL_DELUGE.portalBudget.high - DELUGE_SHOTS.length;
  return Array.from({ length: n }, (_, i) => {
    const ring = i % 5;
    const angle = -.403 + fract(i * .618033989 + .233) * 3.948;
    const phase = fract(i * .754877666 + .71);
    const rad = .58 + ring * .119 + phase * .10;
    const x = rad * Math.cos(angle) * .966;
    const y = rad * Math.sin(angle) * .82 + .086 + (phase - .5) * .10;
    const depth = 18 + ring * 16.2 + fract(i * .414213562) * 20;
    const radius = (.021 + fract(i * .569840291) * .031) * (1.12 - ring * .126);
    const altitude = Math.max(0, Math.sin(angle));
    const opensAt = .127 + altitude * .345 + ring * .041 + phase * .083 + (x > 0 ? .058 : 0);
    const wave = y > .69 ? 2 : y < .31 || (y < .5 && i % 3 === 0) ? 0 : 1;
    const beat = DELUGE_WAVES[wave];
    const run = wave === 1 ? (x + 1.21) / 2.42 : fract(i * .836);
    return { x, y, depth, radius, opensAt, fireAt: beat.first + run * .36, seed: phase * 13.7, tier: 0, wave };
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
  canopyHeight: number;
  canopyDrop: number;
}

export function delugeFrame(camera: THREE.PerspectiveCamera, firstPerson: boolean): DelugeFrame {
  const rotation = camera.quaternion.clone();
  // On tall screens the vault settles below stacked vitals and the boss bar.
  const portrait = 1 - THREE.MathUtils.smoothstep(camera.aspect, .64, .93);
  return {
    eye: camera.position.clone(), rotation,
    right: new THREE.Vector3(1, 0, 0).applyQuaternion(rotation),
    up: new THREE.Vector3(0, 1, 0).applyQuaternion(rotation),
    forward: new THREE.Vector3(0, 0, -1).applyQuaternion(rotation),
    aspect: camera.aspect,
    tanHalfFov: Math.tan(THREE.MathUtils.degToRad(camera.getEffectiveFOV()) * 0.5),
    nearDepth: firstPerson ? 9.4 : 26,
    canopyHeight: 1 - .24 * portrait,
    canopyDrop: .113 * portrait,
  };
}

export function placeDelugeSite(site: DelugeSite, frame: DelugeFrame, out: THREE.Vector3): number {
  const depth = frame.nearDepth + site.depth;
  const halfHeight = depth * frame.tanHalfFov;
  // Wings remain in the view on narrow screens without turning this into a HUD.
  const portrait = Math.min(1, frame.aspect * 1.55);
  out.copy(frame.eye).addScaledVector(frame.forward, depth)
    .addScaledVector(frame.right, site.x * halfHeight * frame.aspect)
    .addScaledVector(frame.up, (site.y * frame.canopyHeight - frame.canopyDrop) * halfHeight);
  return halfHeight * site.radius * portrait;
}

/** Converging lanes use only the committed aim frame. */
export function delugeFreeHeading(
  origin: THREE.Vector3,
  focus: THREE.Vector3,
  frame: DelugeFrame,
  shot: DelugeShot,
): THREE.Vector3 {
  const delta = focus.clone().sub(origin);
  const freeSpread = Math.min(8, Math.max(0, delta.dot(frame.forward)) * .031);
  return delta.addScaledVector(frame.right, shot.spread * freeSpread)
    .addScaledVector(frame.up, shot.wave === 2 ? shot.spread * freeSpread * .61 : 0)
    .normalize();
}

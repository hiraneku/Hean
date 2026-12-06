import * as THREE from 'three';
import type { RoyalWeaponVariant } from './GateOfBabylonConfig';

export const ROYAL_DELUGE = {
  manaCost: 40,
  cooldownSeconds: 9,
  durationSeconds: 4.5,
  firstFireAt: .36,
  fireInterval: .088,
  settleSeconds: .70,
  shutterSeconds: .205,
  crownShutterSeconds: .49,
} as const;

export const DELUGE_WAVES = [
  { name: 'Spear Rain', drawDelay: .044, drawTime: .122, peek: .056, windUp: .071, snap: .041 },
  { name: 'Sword Sweep', drawDelay: .050, drawTime: .148, peek: .064, windUp: .078, snap: .045 },
  { name: 'High Volley', drawDelay: .054, drawTime: .159, peek: .067, windUp: .091, snap: .049 },
  { name: 'Royal Treasure', drawDelay: .057, drawTime: .209, peek: .107, windUp: .202, snap: .062 },
] as const;

export const DELUGE_RELICS = {
  spear: { damage: 2.4, speed: 279, trail: .54, width: .77 },
  sword: { damage: 2.75, speed: 230, trail: .65, width: 1.12 },
  axe: { damage: 3.7, speed: 202, trail: .67, width: 1.48 },
  royal: { damage: 42, speed: 297, trail: .77, width: 2.46 },
} as const satisfies Record<RoyalWeaponVariant, { damage: number; speed: number; trail: number; width: number }>;

export type DelugeWave = 0 | 1 | 2 | 3;

export interface DelugeSite {
  x: number; // aim-space coordinates, not screen-space quads
  y: number;
  depth: number;
  radius: number;
}

// Three widely spaced registers. No decorative portals fill the gaps.
// The extra middle slot belongs only to the Royal Treasure.
export const DELUGE_SITES: readonly DelugeSite[] = [
  { x: -.83, y: -.115, depth: 3, radius: .145 }, { x: -.45, y: -.230, depth: 6, radius: .128 },
  { x:  .45, y: -.230, depth: 7, radius: .128 }, { x:  .83, y: -.104, depth: 4, radius: .143 },
  { x: -.79, y: .305, depth: 12, radius: .131 }, { x: -.43, y: .236, depth: 9, radius: .142 },
  { x:  .43, y: .248, depth: 10, radius: .142 }, { x:  .79, y: .313, depth: 13, radius: .131 },
  { x: -.73, y: .710, depth: 22, radius: .116 }, { x: -.35, y: .773, depth: 18, radius: .132 },
  { x:  .35, y: .778, depth: 19, radius: .132 }, { x:  .73, y: .720, depth: 23, radius: .116 },
  { x: 0, y: .51, depth: 3, radius: .224 },
];
const CROWN_SITE = DELUGE_SITES.length - 1;

export interface DelugeShot {
  slot: number;
  opensAt: number;
  fireAt: number;
  closesAt: number;
  seed: number;
  wave: DelugeWave;
  variant: RoyalWeaponVariant;
  bank: number;
  spread: number;
  accent: boolean;
}

const RANKS = [
  // Answering flanks climb across the three registers.
  { slots: [0, 3, 1, 2, 4, 7, 5, 6, 8, 11, 9, 10], variants: ['spear'] },
  // Lateral rakes. The register that just fired has time to close before reuse.
  { slots: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 1, 2, 3], variants: ['sword'] },
  { slots: [4, 7, 5, 6, 8, 11, 9, 10, 0, 3, 1, 2, 4, 7, 5, 6, 9, 8, 10], variants: [
    'sword', 'spear', 'sword', 'spear', 'axe', 'sword', 'axe', 'spear',
    'spear', 'sword', 'spear', 'sword', 'axe', 'sword', 'spear', 'sword', 'axe', 'spear', 'axe',
  ] },
  { slots: [CROWN_SITE], variants: ['royal'] },
] as const satisfies readonly { slots: readonly number[]; variants: readonly RoyalWeaponVariant[] }[];

function buildScore(): DelugeShot[] {
  const shots: DelugeShot[] = [];
  RANKS.forEach(({ slots, variants }, index) => {
    const wave = index as DelugeWave;
    const beat = DELUGE_WAVES[wave];
    const lead = beat.drawDelay + beat.drawTime + beat.peek + beat.windUp + beat.snap;
    slots.forEach((slot, lane) => {
      const { x, y } = DELUGE_SITES[slot];
      const fireAt = ROYAL_DELUGE.firstFireAt + shots.length * ROYAL_DELUGE.fireInterval;
      shots.push({
        slot, wave, variant: variants[lane % variants.length],
        opensAt: fireAt - lead, fireAt,
        closesAt: fireAt + (wave === 3 ? ROYAL_DELUGE.crownShutterSeconds : ROYAL_DELUGE.shutterSeconds),
        seed: (shots.length * 1.618 + wave * 2.31) % 9.7,
        bank: wave === 3 ? -.10 : wave === 2 ? .13 + .13 * Math.max(0, y) : Math.sign(x) * (wave === 0 ? .13 : .21),
        spread: wave === 3 ? 0 : ((lane % 5) - 2) * .42,
        accent: lane % 4 === 0,
      });
    });
  });
  // A longer reveal for the crown can begin before the preceding shots' apertures.
  return shots;
}

export const DELUGE_SHOTS: readonly DelugeShot[] = buildScore();
export const DELUGE_DRAW_ORDER = [...DELUGE_SHOTS].sort((a, b) => a.opensAt - b.opensAt);

export interface DelugeFrame {
  eye: THREE.Vector3;
  right: THREE.Vector3;
  up: THREE.Vector3;
  forward: THREE.Vector3;
  rotation: THREE.Quaternion;
  aspect: number;
  tanHalfFov: number;
  nearDepth: number;
  widthScale: number;
  heightScale: number;
  heightShift: number;
}

export function delugeFrame(camera: THREE.PerspectiveCamera, firstPerson: boolean): DelugeFrame {
  const rotation = camera.quaternion.clone();
  const portrait = 1 - THREE.MathUtils.smoothstep(camera.aspect, .64, .95);
  return {
    eye: camera.position.clone(), rotation,
    right: new THREE.Vector3(1, 0, 0).applyQuaternion(rotation),
    up: new THREE.Vector3(0, 1, 0).applyQuaternion(rotation),
    forward: new THREE.Vector3(0, 0, -1).applyQuaternion(rotation),
    aspect: camera.aspect,
    tanHalfFov: Math.tan(THREE.MathUtils.degToRad(camera.getEffectiveFOV()) * .5),
    nearDepth: firstPerson ? 11 : 27,
    // Keep the top register below the stacked boss bar and Deluge badge on phones.
    widthScale: 1 - .045 * portrait,
    heightScale: 1 - .36 * portrait,
    heightShift: -.225 * portrait,
  };
}

export function placeDelugeSite(site: DelugeSite, frame: DelugeFrame, out: THREE.Vector3): number {
  const depth = frame.nearDepth + site.depth;
  const halfHeight = depth * frame.tanHalfFov;
  out.copy(frame.eye).addScaledVector(frame.forward, depth)
    .addScaledVector(frame.right, site.x * frame.widthScale * halfHeight * frame.aspect)
    .addScaledVector(frame.up, (site.y * frame.heightScale + frame.heightShift) * halfHeight);
  // Bound each disk by the shorter viewport dimension. In portrait the
  // horizontal clearance between mouths is as important as the vertical gap.
  return halfHeight * site.radius * Math.min(1, frame.aspect);
}

/** Converging lanes use only the committed aim frame. */
export function delugeFreeHeading(
  origin: THREE.Vector3, focus: THREE.Vector3, frame: DelugeFrame, shot: DelugeShot,
): THREE.Vector3 {
  const delta = focus.clone().sub(origin);
  const freeSpread = Math.min(8, Math.max(0, delta.dot(frame.forward)) * .031);
  return delta.addScaledVector(frame.right, shot.spread * freeSpread)
    .addScaledVector(frame.up, shot.wave === 2 ? shot.spread * freeSpread * .61 : 0)
    .normalize();
}

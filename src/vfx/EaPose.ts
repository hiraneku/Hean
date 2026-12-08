import * as THREE from 'three';
import type { EaFrame } from '../combat/Ea.ts';
import { EA_OFFSETS, EA_PATTERN, EA_TIMES, eaBeamPower, eaGlide } from '../spells/EaConfig.ts';

export const EA_DRUMS = [{ r: .328, h: 1.30 }, { r: .305, h: 1.23 }, { r: .282, h: 1.17 }] as const;
export const EA_DRUM_GAP = .072;
export const EA_BLADE_TIP = .24 + EA_DRUMS.reduce((h, drum) => h + drum.h, 0) + 2 * EA_DRUM_GAP + .154;
export const EA_BLADE_GRIP = .89;
export const EA_KEY_TIP = 2.36;
export const EA_KEY_GRIP = .69;
export const EA_KEY_SCALE = .43;
export const EA_RELIC_SCALE = 1.04;

const UP = new THREE.Vector3(0, 1, 0);
type Beat = { phase: EaFrame['phase']; age: number; direction?: THREE.Vector3 };
export interface EaPose {
  floatAnchor: THREE.Vector3;
  guard: THREE.Vector3;
  tip: THREE.Vector3;
  key: THREE.Vector3;
  keyTip: THREE.Vector3;
  portal: THREE.Vector3;
  axis: THREE.Vector3;
  rotation: THREE.Quaternion;
  heading: THREE.Vector3;
  scale: number;
  keyScale: number;
}

/** The artifacts are suspended independently of the mage. The visible crown
 * and the gameplay barrel use the same pose, even during recoil or dive aim. */
export function poseEa(beat: Beat, player: THREE.Vector3, forward: THREE.Vector3, rightHint: THREE.Vector3): EaPose {
  const { phase, age } = beat;
  const p = age / EA_TIMES[phase], time = EA_OFFSETS[phase] + age;
  const point = phase === 'aim' ? eaGlide(p, .02, .97) : phase === 'focus' || phase === 'beam' || phase === 'dissolve' ? 1 : 0;
  const aim = beat.direction ?? forward;
  const heading = forward.clone().setY(0).normalize().lerp(aim.clone().setY(0).normalize(), point);
  if (heading.lengthSq() < .0001) heading.crossVectors(UP, rightHint);
  heading.normalize();
  const right = heading.clone().cross(UP).normalize();
  const lift = phase === 'summon' || phase === 'hover' ? 0 : phase === 'raise' ? eaGlide(p, .02, .91) : 1;
  const kick = phase === 'beam' ? .49 * eaGlide(age, 0, .068) * (1 - eaGlide(age, .075, .54)) : 0;
  const pressure = phase === 'beam' ? .037 * eaBeamPower(age) * Math.sin(age * 23) : 0;
  const drift = (1 - point) * Math.sin(time * 2.03) * .073;
  const floatAnchor = player.clone().addScaledVector(right, .89 + .22 * lift - .37 * point + drift * .49)
    .addScaledVector(heading, 3.02 + .90 * lift - .63 * point - kick + pressure);
  floatAnchor.y += .88 + lift * .83 - point * .76 + drift;
  const axis = UP.clone().addScaledVector(heading, .63 - .53 * lift).addScaledVector(right, .26 - .32 * lift).normalize();
  if (point > 0) {
    const lower = new THREE.Quaternion().setFromUnitVectors(axis, aim);
    axis.applyQuaternion(new THREE.Quaternion().slerp(lower, point)).normalize();
  }
  const top = EA_RELIC_SCALE * (EA_BLADE_TIP + EA_BLADE_GRIP);
  if (point > 0) {
    const clearance = Math.max(0, .27 - axis.y * top - floatAnchor.y);
    floatAnchor.y += clearance * eaGlide(point, .08, .98);
  }
  const normal = right.clone().cross(axis).normalize();
  const width = axis.clone().cross(normal).normalize();
  const rotation = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(width, axis, normal));
  // Slow rotation presents the broad cut face first, then exposes the bevels.
  const turn = -.29 + .41 * lift + .21 * point + (1 - point) * Math.sin(time * 1.07) * .16;
  rotation.multiply(new THREE.Quaternion().setFromAxisAngle(UP, turn));
  const portal = player.clone().addScaledVector(right, .89).addScaledVector(heading, 3.18);
  portal.y += 4.79;
  const keyPivot = floatAnchor.clone();
  if (phase === 'summon') {
    const fall = eaGlide(p, .18, .99);
    const above = portal.clone().addScaledVector(UP, .52);
    keyPivot.lerp(above, 1 - fall).addScaledVector(right, Math.sin(Math.PI * fall) * .20);
  }
  const key = keyPivot.addScaledVector(axis, EA_KEY_GRIP * EA_KEY_SCALE);
  return {
    floatAnchor, axis, rotation, heading, scale: EA_RELIC_SCALE, keyScale: EA_KEY_SCALE, portal,
    key, keyTip: key.clone().addScaledVector(axis, EA_KEY_TIP * EA_KEY_SCALE),
    guard: floatAnchor.clone().addScaledVector(axis, EA_BLADE_GRIP * EA_RELIC_SCALE),
    tip: floatAnchor.clone().addScaledVector(axis, top),
  };
}

/** Correct the lateral offset of the floating blade. Solve from its anchor
 * rather than its tip so a close target can't flip the bearing back and forth. */
export function aimEaAt(phase: 'focus' | 'beam', age: number, player: THREE.Vector3,
  forward: THREE.Vector3, right: THREE.Vector3, target: THREE.Vector3): THREE.Vector3 {
  const aim = target.clone().sub(player);
  if (aim.lengthSq() < 1) return forward;
  aim.normalize();
  const axis = new THREE.Vector3();
  for (let i = 0; i < 4; i++) {
    const anchor = poseEa({ phase, age, direction: aim }, player, forward, right).floatAnchor;
    axis.subVectors(target, anchor);
    if (axis.dot(aim) <= .25) break;
    aim.copy(axis).normalize();
  }
  return aim;
}

interface EaShot { weight: number; back: number; side: number; eye: number; look: number; ahead: number; pitch: number; fov: number; grade: number }
const SHOTS: Record<'combat' | 'key' | 'hover' | 'raise' | 'foundation' | 'vault' | 'crown' | 'forgeLead' | 'forge' | 'storm' | 'tempest' | 'ready' | 'strike' | 'beam' | 'coda', EaShot> = {
  combat: { weight: 0, back: 22, side: 0, eye: 4.4, look: 4.4, ahead: 58, pitch: 0, fov: 0, grade: 0 },
  key: { weight: .99, back: 3.85, side: 2.48, eye: .93, look: 2.93, ahead: 3.84, pitch: .57, fov: -4, grade: .64 },
  hover: { weight: 1, back: 2.75, side: 2.20, eye: 1.11, look: 1.70, ahead: 3.34, pitch: .16, fov: -7.5, grade: .66 },
  raise: { weight: .99, back: 4.12, side: 2.94, eye: .90, look: 2.64, ahead: 4.40, pitch: .34, fov: -2, grade: .74 },
  foundation: { weight: 1, back: 25.4, side: 7.9, eye: 2.45, look: 20.2, ahead: 22.8, pitch: .74, fov: 7.5, grade: .87 },
  vault: { weight: 1, back: 45.5, side: 13.4, eye: 14.6, look: 47.0, ahead: 35.0, pitch: .88, fov: 13.5, grade: .89 },
  crown: { weight: .99, back: 55.8, side: 17.1, eye: 18.8, look: 60.5, ahead: 49.0, pitch: .94, fov: 13.0, grade: .93 },
  forgeLead: { weight: .99, back: 19.1, side: 6.9, eye: 2.12, look: 11.8, ahead: 13.2, pitch: .59, fov: 3.5, grade: .85 },
  forge: { weight: .99, back: 6.35, side: 3.10, eye: .86, look: 3.54, ahead: 4.95, pitch: .44, fov: -2.5, grade: .82 },
  storm: { weight: .98, back: 9.1, side: 4.40, eye: 1.36, look: 4.86, ahead: 5.6, pitch: .43, fov: 3.8, grade: .97 },
  tempest: { weight: .98, back: 10.25, side: 4.92, eye: 2.15, look: 5.34, ahead: 5.6, pitch: .43, fov: 5.0, grade: .97 },
  ready: { weight: .96, back: 9.61, side: 9.15, eye: 3.14, look: 1.42, ahead: 18.5, pitch: -.035, fov: -2.6, grade: .95 },
  strike: { weight: .98, back: 7.95, side: 18.2, eye: 6.75, look: 2.31, ahead: 27.0, pitch: -.035, fov: 6.7, grade: .90 },
  beam: { weight: .98, back: 11.1, side: 32.9, eye: 12.8, look: 5.72, ahead: 48.2, pitch: -.013, fov: 7.0, grade: .82 },
  coda: { weight: .96, back: 8.56, side: 7.55, eye: 2.11, look: 1.61, ahead: 5.9, pitch: .015, fov: -1, grade: .54 },
};

function blend(a: EaShot, b: EaShot, t: number): EaShot {
  const mix = (x: number, y: number): number => THREE.MathUtils.lerp(x, y, t);
  return { weight: mix(a.weight, b.weight), back: mix(a.back, b.back), side: mix(a.side, b.side),
    eye: mix(a.eye, b.eye), look: mix(a.look, b.look), ahead: mix(a.ahead, b.ahead), pitch: mix(a.pitch, b.pitch),
    fov: mix(a.fov, b.fov), grade: mix(a.grade, b.grade) };
}

/** An acquisition dolly, vault pullback, forge insert, then a rolling reveal
 * of the actual beam. All shots blend without taking over directional input. */
export function eaShot(frame: EaFrame | null): EaShot {
  if (!frame) return SHOTS.combat;
  const p = frame.age / EA_TIMES[frame.phase];
  const move = (a: keyof typeof SHOTS, b: keyof typeof SHOTS, t = p): EaShot => blend(SHOTS[a], SHOTS[b], eaGlide(t));
  switch (frame.phase) {
    case 'summon': return frame.age < .54 ? move('combat', 'key', frame.age / .54) : move('key', 'hover', (p - .44) / .56);
    case 'hover': return SHOTS.hover;
    case 'raise': return move('hover', 'raise');
    case 'unseal': {
      const split = EA_PATTERN.foundationBeat;
      return p < split ? move('raise', 'foundation', p / split) : move('foundation', 'vault', (p - split) / (1 - split));
    }
    case 'lattice': return move('vault', 'crown');
    case 'recall': return move('crown', 'forgeLead', (p - .44) / .56);
    case 'forge': return move('forgeLead', 'forge', p / .72);
    case 'reveal': return move('forge', 'storm');
    case 'charge': return move('storm', 'tempest');
    case 'aim': return move('tempest', 'ready');
    case 'focus': return SHOTS.ready;
    case 'beam': {
      const t = frame.age;
      if (t < .60) return move('ready', 'strike', t / .60);
      if (t < 2.65) return move('strike', 'beam', (t - .60) / 2.05);
      const coda = EA_TIMES.beam - 1.64;
      return move('beam', 'coda', (t - coda) / (EA_TIMES.beam - coda));
    }
    case 'dissolve': return move('coda', 'combat', (p - .39) / .61);
  }
}

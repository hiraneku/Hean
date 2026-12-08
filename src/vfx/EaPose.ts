import * as THREE from 'three';
import type { EaFrame } from '../combat/Ea.ts';
import { EA_TIMES, eaBeamPower, eaEase } from '../spells/EaConfig.ts';

export const EA_DRUMS = [{ r: .328, h: 1.30 }, { r: .305, h: 1.23 }, { r: .282, h: 1.17 }] as const;
export const EA_DRUM_GAP = .072;
export const EA_BLADE_TIP = .24 + EA_DRUMS.reduce((h, drum) => h + drum.h, 0) + 2 * EA_DRUM_GAP + .154;
export const EA_BLADE_GRIP = .89;
export const EA_KEY_TIP = 2.36;
export const EA_KEY_GRIP = .69;

const UP = new THREE.Vector3(0, 1, 0);

type Beat = { phase: EaFrame['phase']; age: number; direction?: THREE.Vector3 };
export interface EaPose {
  grip: THREE.Vector3;
  shoulder: THREE.Vector3;
  guard: THREE.Vector3;
  tip: THREE.Vector3;
  key: THREE.Vector3;
  keyTip: THREE.Vector3;
  portal: THREE.Vector3;
  axis: THREE.Vector3;
  rotation: THREE.Quaternion;
  heading: THREE.Vector3;
  right: THREE.Vector3;
  scale: number;
  grasp: number;
}

/** A world rig, not a camera overlay. The gameplay barrel and the visible
 * crown use exactly the same transform, including moving and floor casts. */
export function poseEa(beat: Beat, player: THREE.Vector3, forward: THREE.Vector3, rightHint: THREE.Vector3): EaPose {
  const { phase, age } = beat;
  const aim = beat.direction ?? forward;
  const heading = aim.clone().setY(0);
  if (heading.lengthSq() < .0001) heading.crossVectors(UP, rightHint);
  heading.normalize();
  const right = heading.clone().cross(UP).normalize();
  const p = age / EA_TIMES[phase];
  const lift = phase === 'summon' || phase === 'catch' ? 0 : phase === 'raise' ? eaEase(p, 0, .62) : 1;
  const point = phase === 'aim' ? eaEase(p, .04, .88) : phase === 'focus' || phase === 'beam' || phase === 'dissolve' ? 1 : 0;
  const inBeam = phase === 'beam';
  const kick = inBeam ? .32 * eaEase(age, 0, .047) * (1 - eaEase(age, .05, .31)) : 0;
  const pressure = inBeam ? .025 * eaBeamPower(age) * Math.sin(age * 32) : 0;
  const grip = player.clone().addScaledVector(right, 1.16 + .06 * lift - .36 * point)
    .addScaledVector(heading, 2.13 + .92 * lift - 1.02 * point - kick + pressure);
  grip.y += .38 + lift * .90 - point * .71;
  if (phase === 'summon') grip.y -= .28 * (1 - eaEase(p, .56, 1));
  if (phase === 'catch') grip.y -= .17 * Math.sin(p * Math.PI) * (1 - p);
  const axis = UP.clone().addScaledVector(heading, .85 - .73 * lift).addScaledVector(right, .31 - .40 * lift).normalize();
  if (point > 0) {
    const lower = new THREE.Quaternion().setFromUnitVectors(axis, aim);
    axis.applyQuaternion(new THREE.Quaternion().slerp(lower, point)).normalize();
  }
  const scale = .87;
  const top = scale * (EA_BLADE_TIP + EA_BLADE_GRIP);
  if (point > 0) grip.y = Math.max(.57, grip.y, .26 - axis.y * top);
  const normal = right.clone().cross(axis).normalize();
  const width = axis.clone().cross(normal).normalize();
  const rotation = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(width, axis, normal));
  // Show the broad face of the key at acquisition. The relic's guard has
  // detail on both sides; the pose twists slightly as the wrist straightens.
  rotation.multiply(new THREE.Quaternion().setFromAxisAngle(UP, (1 - lift) * -.25 + point * .22));
  const portal = player.clone().addScaledVector(right, 1.16).addScaledVector(heading, 2.46);
  portal.y += 4.28;
  const keyGrip = grip.clone();
  if (phase === 'summon') {
    const fall = eaEase(p, .17, .99);
    keyGrip.x += (portal.x - grip.x) * (1 - fall);
    keyGrip.z += (portal.z - grip.z) * (1 - fall);
    keyGrip.y = THREE.MathUtils.lerp(portal.y + .61, grip.y, fall);
  }
  const key = keyGrip.addScaledVector(axis, EA_KEY_GRIP * scale);
  return {
    grip, axis, rotation, heading, right, scale, portal,
    shoulder: player.clone().addScaledVector(right, .53).addScaledVector(UP, .53),
    key, keyTip: key.clone().addScaledVector(axis, EA_KEY_TIP * scale),
    guard: grip.clone().addScaledVector(axis, EA_BLADE_GRIP * scale),
    tip: grip.clone().addScaledVector(axis, top),
    grasp: phase === 'summon' ? 0 : phase === 'catch' ? eaEase(p, 0, .55) : phase === 'dissolve' ? 1 - eaEase(p, .10, .77) : 1,
  };
}

interface EaShot { weight: number; back: number; side: number; eye: number; look: number; ahead: number; pitch: number; fov: number; grade: number }
const SHOTS: Record<'combat' | 'key' | 'grasp' | 'raise' | 'lattice' | 'forge' | 'storm' | 'ready' | 'beam' | 'coda', EaShot> = {
  combat: { weight: 0, back: 22, side: 0, eye: 4.4, look: 4.4, ahead: 58, pitch: 0, fov: 0, grade: 0 },
  key: { weight: .99, back: 5.25, side: 2.85, eye: .65, look: 2.68, ahead: 4.3, pitch: .50, fov: -4, grade: .62 },
  grasp: { weight: .99, back: 5.55, side: 3.08, eye: .78, look: 2.20, ahead: 4.05, pitch: .31, fov: -4, grade: .64 },
  raise: { weight: .96, back: 6.8, side: 3.55, eye: .82, look: 3.4, ahead: 4.2, pitch: .45, fov: -1, grade: .72 },
  lattice: { weight: .98, back: 19.5, side: 4.6, eye: 1.0, look: 12.05, ahead: 3.3, pitch: .70, fov: 6, grade: .96 },
  forge: { weight: .99, back: 6.70, side: 3.50, eye: .82, look: 3.65, ahead: 4.50, pitch: .39, fov: -2, grade: .85 },
  storm: { weight: .97, back: 7.2, side: 3.9, eye: 1.12, look: 4.55, ahead: 5.10, pitch: .47, fov: 1.2, grade: 1 },
  ready: { weight: .91, back: 10.9, side: 5.2, eye: 2.18, look: 1.91, ahead: 18, pitch: 0, fov: 0, grade: .88 },
  beam: { weight: .96, back: 8.9, side: 16.7, eye: 5.65, look: 2.44, ahead: 26, pitch: 0, fov: 5.5, grade: .79 },
  coda: { weight: .96, back: 7.4, side: 5.4, eye: 1.8, look: 1.52, ahead: 7, pitch: .019, fov: -.7, grade: .49 },
};

/** Soft shot changes, never a cutscene that steals the player's look input. */
export function eaShot(frame: EaFrame | null): EaShot {
  if (!frame) return SHOTS.combat;
  const p = frame.age / EA_TIMES[frame.phase];
  let a: EaShot, b: EaShot, t: number;
  switch (frame.phase) {
    case 'summon': a = SHOTS.combat; b = SHOTS.key; t = eaEase(p, 0, .47); break;
    case 'catch': a = SHOTS.key; b = SHOTS.grasp; t = eaEase(p); break;
    case 'raise': a = SHOTS.grasp; b = SHOTS.raise; t = eaEase(p); break;
    case 'unseal': a = SHOTS.raise; b = SHOTS.lattice; t = eaEase(p, 0, .87); break;
    case 'lattice': return SHOTS.lattice;
    case 'recall': a = SHOTS.lattice; b = SHOTS.forge; t = eaEase(p, .04, 1); break;
    case 'forge': return SHOTS.forge;
    case 'reveal': a = SHOTS.forge; b = SHOTS.storm; t = eaEase(p); break;
    case 'charge': return SHOTS.storm;
    case 'aim': a = SHOTS.storm; b = SHOTS.ready; t = eaEase(p, 0, .81); break;
    case 'focus': return SHOTS.ready;
    case 'beam':
      if (frame.age < .58) { a = SHOTS.ready; b = SHOTS.beam; t = eaEase(frame.age, .03, .58); }
      else { a = SHOTS.beam; b = SHOTS.coda; t = 1 - eaBeamPower(frame.age); }
      break;
    case 'dissolve': a = SHOTS.coda; b = SHOTS.combat; t = eaEase(p, .58, 1); break;
  }
  const mix = (x: number, y: number): number => THREE.MathUtils.lerp(x, y, t);
  return { weight: mix(a.weight, b.weight), back: mix(a.back, b.back), side: mix(a.side, b.side),
    eye: mix(a.eye, b.eye), look: mix(a.look, b.look), ahead: mix(a.ahead, b.ahead), pitch: mix(a.pitch, b.pitch),
    fov: mix(a.fov, b.fov), grade: mix(a.grade, b.grade) };
}

import * as THREE from 'three';
import { EA_KEY_TIP, type EaPose } from './EaPose.ts';
import { batchEaParts, disposeEaMesh, EaDisintegration, eaGold } from './EaMaterials.ts';

function rectangle(x: number, y: number, w: number, h: number): THREE.Path {
  return new THREE.Path().moveTo(x, y).lineTo(x, y + h).lineTo(x + w, y + h).lineTo(x + w, y).lineTo(x, y);
}

/** Treasure key: the windows and the semicircular bites are holes in the
 * extrusion, not decals. The grip below the stepped disk is solid obsidian. */
export class EaKey {
  public readonly root = new THREE.Group();
  private readonly breakup = new EaDisintegration();
  private readonly cut = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
  private readonly trim = eaGold(0xffd079, 0x945116, .22);
  private readonly body = eaGold(0xedac43, 0x633500, .29);
  private readonly ink = eaGold(0x221716, 0x120604, .38);
  private readonly etch = new THREE.MeshBasicMaterial({ color: 0xffb75e, toneMapped: false });

  constructor() {
    this.root.name = 'Babylon · key to the treasury';
    for (const m of [this.trim, this.body, this.ink, this.etch]) {
      m.clippingPlanes = [this.cut];
      this.breakup.apply(m, m === this.trim || m === this.body);
    }
    const place = (geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh => {
      const mesh = new THREE.Mesh(geo, m); mesh.position.set(x, y, z); this.root.add(mesh); return mesh;
    };
    const tooth = new THREE.Shape();
    tooth.moveTo(-.30, -.06).lineTo(-.30, .25).lineTo(-.65, .25).lineTo(-.65, .57)
      .lineTo(-.47, .57).lineTo(-.47, .80).lineTo(-.79, .80).lineTo(-.79, 1.15)
      .lineTo(-.57, 1.15).lineTo(-.57, 1.27).lineTo(-.73, 1.27).lineTo(-.73, 1.55)
      .lineTo(-.44, 1.55).lineTo(-.44, 1.84).lineTo(-.74, 1.84).lineTo(-.74, 2.26)
      .lineTo(-.62, EA_KEY_TIP - .034).lineTo(.59, EA_KEY_TIP - .034).lineTo(.68, 2.20)
      .lineTo(.68, 1.99);
    // Carved bites open toward the edge of the key.
    tooth.absarc(.68, 1.76, .23, Math.PI / 2, Math.PI * 1.5, false).lineTo(.68, 1.05);
    tooth.absarc(.68, .80, .25, Math.PI / 2, Math.PI * 1.5, false).lineTo(.68, .34)
      .lineTo(.42, .34).lineTo(.42, -.06).closePath();
    tooth.holes.push(rectangle(-.37, 1.30, .28, .28), rectangle(-.25, .89, .26, .26), rectangle(.073, 1.22, .22, .32));
    place(new THREE.ExtrudeGeometry(tooth, { depth: .158, bevelThickness: .034, bevelSize: .028, bevelSegments: 2, curveSegments: 14 }), this.body, 0, .035, -.079);
    const lathe = (points: number[][]): THREE.BufferGeometry => new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), 28);
    place(lathe([[0, -.17], [.58, -.17], [.63, -.12], [.64, -.053], [.57, .015], [.50, .085], [0, .085]]), this.body);
    place(lathe([[0, -1.48], [.27, -1.48], [.32, -1.37], [.31, -1.20], [.27, -1.12], [.30, -.34], [.41, -.23], [.46, -.17], [0, -.17]]), this.ink);
    for (const [r, y, w] of [[.57, -.11, .040], [.598, -.048, .020], [.43, -.225, .028], [.32, -.41, .021], [.31, -1.16, .025], [.30, -1.38, .030], [.23, -1.47, .033]]) {
      place(new THREE.TorusGeometry(r, w, 8, 36), this.trim, 0, y).rotation.x = Math.PI / 2;
    }
    const railGeo = new THREE.BoxGeometry(.11, .54, .053);
    const jewelGeo = new THREE.OctahedronGeometry(.12, 0);
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, x = Math.cos(a), z = Math.sin(a);
      const rail = place(railGeo.clone(), this.body, .306 * x, -.73, .306 * z);
      rail.rotation.y = Math.PI / 2 - a;
      const cap = place(jewelGeo.clone(), i % 2 ? this.body : this.trim, .317 * x, -1.21, .317 * z);
      cap.scale.set(.61, 1.05, .61);
      const upper = place(jewelGeo.clone(), this.trim, .390 * x, -.29, .390 * z);
      upper.scale.set(.71, 1.24, .71);
    }
    railGeo.dispose(); jewelGeo.dispose();
    // Raised machining and two dark channels on the squared cutting edge.
    for (const face of [-1, 1]) {
      for (const x of [-.42, -.22]) {
        const line = place(new THREE.BoxGeometry(.044, .243, .014), this.ink, x, 2.166, .086 * face);
        line.rotation.z = .31;
      }
      for (const [x, y, w] of [[-.20, .50, .42], [-.23, .60, .31], [-.07, 1.71, .53], [.05, 2.17, .28]]) {
        place(new THREE.BoxGeometry(w, .022, .015), this.trim, x, y, .085 * face);
      }
      place(new THREE.OctahedronGeometry(.085, 0), this.etch, .10, .135, face * .101).scale.set(1, .83, .4);
    }
    batchEaParts(this.root);
  }

  public update(pose: EaPose, isEmerging: boolean, dissolve: number): void {
    this.root.position.copy(pose.key);
    this.root.quaternion.copy(pose.rotation);
    this.root.scale.setScalar(pose.scale);
    this.cut.constant = isEmerging ? pose.portal.y : 1e5;
    this.breakup.update(this.root, dissolve);
  }

  public dispose(): void { disposeEaMesh(this.root); }
}

const Y = new THREE.Vector3(0, 1, 0);

/** Hean's mage is a monolith, not a humanoid. A summoned right gauntlet
 * reaches, closes around the actual handle, and works in 1ST and 3RD. */
export class EaGauntlet {
  public readonly root = new THREE.Group();
  private readonly hand = new THREE.Group();
  private readonly fingers: THREE.Group[] = [];
  private readonly curl: THREE.Group[] = [];
  private readonly thumb = new THREE.Group();
  private readonly sleeve = new THREE.Group();
  private readonly conduit: THREE.MeshBasicMaterial;
  private readonly arm = new THREE.Vector3();
  private readonly wrist = new THREE.Vector3();

  constructor() {
    this.root.name = 'Babylon · right casting gauntlet';
    const gold = eaGold(0xbd8146, 0x482209, .34), black = eaGold(0x231d28), edge = eaGold(0xe4b36c);
    const box = (w: number, h: number, d: number, m: THREE.Material, host: THREE.Group, x: number, y: number, z: number): THREE.Mesh => {
      const part = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); part.position.set(x, y, z); host.add(part); return part;
    };
    const palm = new THREE.Group(); this.hand.add(palm);
    box(.46, .47, .18, black, palm, .021, -.025, .346).rotation.z = -.12;
    box(.33, .37, .076, gold, palm, .034, -.017, .440).rotation.z = -.21;
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(.19, .235, .29, 8), edge);
    cuff.rotation.z = Math.PI / 2;
    cuff.position.set(.35, -.10, .31); palm.add(cuff);
    box(.12, .17, .027, new THREE.MeshBasicMaterial({ color: 0xff9c48 }), palm, .032, 0, .489).rotation.z = Math.PI / 4;
    batchEaParts(palm);
    for (let i = 0; i < 4; i++) {
      const finger = new THREE.Group(), tip = new THREE.Group();
      finger.position.set(-.23, -.177 + i * .126, .348);
      tip.position.x = -.175;
      finger.add(tip);
      box(.23, .087, .085, i % 2 ? gold : edge, finger, -.095, 0, 0);
      box(.153, .074, .081, black, tip, -.065, 0, 0);
      box(.093, .069, .041, edge, tip, -.126, 0, -.018);
      this.fingers.push(finger); this.curl.push(tip); this.hand.add(finger);
    }
    this.thumb.position.set(.255, .19, .292);
    box(.25, .118, .125, gold, this.thumb, .086, .015, 0).rotation.z = .29;
    box(.14, .12, .084, edge, this.thumb, .178, .053, -.03);
    this.hand.add(this.thumb);
    this.conduit = new THREE.MeshBasicMaterial({ color: 0xf96e2d, transparent: true, opacity: .35,
      depthWrite: false, blending: THREE.AdditiveBlending });
    const cuffLathe = new THREE.LatheGeometry([
      [0, -.42], [.072, -.42], [.099, -.31], [.138, .016], [.19, .34], [.18, .49], [0, .49],
    ].map(([r, y]) => new THREE.Vector2(r, y)), 8);
    const sleeveMat = new THREE.MeshStandardMaterial({ color: 0x261c28, emissive: 0x251110, emissiveIntensity: .34,
      metalness: .30, roughness: .38, transparent: true, opacity: .95 });
    this.sleeve.add(new THREE.Mesh(cuffLathe, sleeveMat));
    for (const [y, r, w] of [[.47,.181,.021],[.38,.189,.016],[.23,.170,.012],[-.135,.118,.010],[-.333,.089,.014]]) {
      const collar = new THREE.Mesh(new THREE.TorusGeometry(r, w, 5, 16), edge);
      collar.position.y = y;
      collar.rotation.x = Math.PI / 2;
      this.sleeve.add(collar);
    }
    for (let i = 0; i < 3; i++) {
      const a = i * Math.PI * 2 / 3, flare = new THREE.Mesh(new THREE.BoxGeometry(.030,.60,.016), this.conduit);
      flare.position.set(Math.cos(a)*.134,.105,Math.sin(a)*.134);
      flare.rotation.y = Math.PI / 2 - a;
      flare.rotateX(-.17);
      this.sleeve.add(flare);
    }
    batchEaParts(this.sleeve);
    this.root.add(this.hand, this.sleeve);
  }

  public update(pose: EaPose, reach: number, alpha: number, small: boolean, key: boolean): void {
    this.root.visible = reach > .01 && alpha > .02;
    if (!this.root.visible) return;
    const grasp = pose.grasp;
    const handScale = pose.scale * (key ? 1.00 : small ? .76 : .86);
    const h = handScale * (alpha * .43 + .57);
    this.hand.scale.set(h * (key ? 1 : .66), h, h * (key ? 1 : .65));
    this.hand.position.copy(pose.shoulder).lerp(pose.grip, reach);
    this.hand.quaternion.copy(pose.rotation);
    for (let i = 0; i < this.fingers.length; i++) {
      this.fingers[i].rotation.y = -.41 - (key ? .72 : .83) * grasp + .045 * i;
      this.fingers[i].rotation.z = (i - 1.5) * .19 * (1 - grasp);
      this.curl[i].rotation.y = -.19 - .54 * grasp;
    }
    this.thumb.rotation.y = .29 + 1.67 * grasp;
    this.thumb.rotation.x = .5 + .65 * grasp;
    this.wrist.set(.35, -.1, .31).multiply(this.hand.scale).applyQuaternion(pose.rotation).add(this.hand.position);
    this.arm.subVectors(this.wrist, pose.shoulder);
    this.sleeve.position.copy(pose.shoulder).addScaledVector(this.arm, .5);
    this.sleeve.quaternion.setFromUnitVectors(Y, this.arm.clone().normalize());
    this.sleeve.scale.set(.62 + .38 * reach, this.arm.length(), .62 + .38 * reach);
    this.conduit.opacity = alpha * (.20 + grasp * .16);
  }

  public dispose(): void { disposeEaMesh(this.root); }
}

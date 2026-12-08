import * as THREE from 'three';
import { EA_KEY_TIP, type EaPose } from './EaPose.ts';
import { batchEaParts, disposeEaMesh, EaDisintegration, eaGold } from './EaMaterials.ts';

function windowAt(x: number, y: number, w: number, h: number): THREE.Path {
  return new THREE.Path().moveTo(x, y).lineTo(x, y + h).lineTo(x + w, y + h).lineTo(x + w, y).closePath();
}

/** Lapis, dark bronze and a miniature gold casting. The three windows and two
 * semicircular cuts go through the plate, including its bevelled rim. */
export class EaKey {
  public readonly root = new THREE.Group();
  private readonly breakup = new EaDisintegration();
  private readonly cut = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);

  constructor() {
    this.root.name = 'Babylon · sovereign treasury key';
    const gold = eaGold(0xeab764, 0x75400e, .24);
    const bevel = eaGold(0xffda92, 0x966326, .16);
    const bronze = eaGold(0x7d4c2c, 0x2b0e05, .33);
    const stone = eaGold(0x1c1929, 0x100913, .24);
    const enamel = new THREE.MeshStandardMaterial({ color: 0x24375c, emissive: 0x112439, emissiveIntensity: .65, roughness: .22, metalness: .41 });
    const inscription = new THREE.MeshBasicMaterial({ color: 0xf0a450, toneMapped: false });
    const gemstone = new THREE.MeshBasicMaterial({ color: 0xffdf91, toneMapped: false });
    for (const m of [gold, bevel, bronze, stone, enamel, inscription, gemstone]) {
      m.clippingPlanes = [this.cut];
      this.breakup.apply(m, m === gold || m === bevel);
    }
    const put = (g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh => {
      const mesh = new THREE.Mesh(g, m);
      mesh.position.set(x, y, z);
      this.root.add(mesh);
      return mesh;
    };
    const plate = new THREE.Shape();
    plate.moveTo(-.33, -.085).lineTo(-.35, .30).lineTo(-.69, .30).lineTo(-.69, .55)
      .lineTo(-.51, .55).lineTo(-.51, .71).lineTo(-.80, .71).lineTo(-.80, .96)
      .lineTo(-.61, .96).lineTo(-.61, 1.14).lineTo(-.84, 1.14).lineTo(-.84, 1.46)
      .lineTo(-.61, 1.46).lineTo(-.61, 1.63).lineTo(-.45, 1.63).lineTo(-.45, 1.80)
      .lineTo(-.79, 1.80).lineTo(-.79, 2.22).lineTo(-.64, EA_KEY_TIP - .030)
      .lineTo(.55, EA_KEY_TIP - .030).lineTo(.66, 2.21).lineTo(.66, 1.99);
    plate.absarc(.66, 1.75, .24, Math.PI / 2, 3 * Math.PI / 2, false).lineTo(.66, 1.05);
    plate.absarc(.66, .79, .26, Math.PI / 2, 3 * Math.PI / 2, false).lineTo(.66, .35)
      .lineTo(.38, .35).lineTo(.38, -.085).closePath();
    const squares = [[-.37, 1.30, .29, .29], [-.27, .87, .26, .26], [.076, 1.18, .24, .35]] as const;
    for (const [x, y, w, h] of squares) plate.holes.push(windowAt(x, y, w, h));
    put(new THREE.ExtrudeGeometry(plate, { depth: .155, bevelThickness: .034, bevelSize: .027, bevelSegments: 3, curveSegments: 15 }), gold, 0, .02, -.0775);
    // Thin belt at the neutral plane, leaving two distinct polished edge bevels.
    put(new THREE.ExtrudeGeometry(plate, { depth: .037, bevelThickness: .006, bevelSize: .028, bevelSegments: 1, curveSegments: 15 }), bronze, 0, .02, -.0185);

    const lathe = (points: number[][], segments = 32): THREE.BufferGeometry => new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), segments);
    put(lathe([[0, -.238], [.49, -.238], [.65, -.194], [.71, -.128], [.715, -.061], [.64, -.005], [.53, .052], [0, .066]]), gold);
    put(lathe([[0, -1.51], [.242, -1.51], [.294, -1.42], [.319, -1.29], [.285, -1.16], [.313, -.52], [.335, -.42], [.424, -.29], [.45, -.19], [0, -.19]], 16), stone);
    put(lathe([[0,-1.51],[.224,-1.51],[.227,-1.44],[0,-1.44]], 16), enamel);
    for (const [r, y, w, m] of [
      [.66,-.095,.028,bronze], [.690,-.103,.023,bevel], [.630,-.024,.018,bevel], [.524,.038,.015,bevel],
      [.438,-.237,.027,bevel], [.324,-.416,.023,bevel], [.309,-1.21,.026,bronze], [.302,-1.33,.024,bevel], [.271,-1.442,.024,bevel],
    ] as const) put(new THREE.TorusGeometry(r, w, 7, 40), m, 0, y).rotation.x = Math.PI / 2;
    const collarPin = new THREE.OctahedronGeometry(.107, 0);
    for (let i = 0; i < 10; i++) {
      const a = Math.PI * 2 * i / 10, c = Math.cos(a), s = Math.sin(a);
      const pin = put(collarPin.clone(), i % 2 ? bronze : bevel, .561 * c, -.028, .561 * s);
      pin.scale.set(.69, .42, .69);
      const inlay = put(new THREE.BoxGeometry(.116, .58, .043), i % 2 ? enamel : bronze, .296 * c, -.829, .296 * s);
      inlay.rotation.y = Math.PI * .5 - a;
      for (const sign of [-1, 1]) {
        const edging = put(new THREE.BoxGeometry(.022, .55, .030), bevel,
          .319 * c + .057 * s * sign, -.824, .319 * s - .057 * c * sign);
        edging.rotation.y = inlay.rotation.y;
      }
      for (const y of [-.48, -1.17, -1.38]) {
        const jewel = put(collarPin.clone(), y === -1.17 && i % 2 === 0 ? gemstone : gold, .32 * c, y, .32 * s);
        jewel.scale.set(.49, .75, .49);
        jewel.rotation.y = a;
      }
    }
    collarPin.dispose();

    const chain = (coords: readonly number[][], z: number, width: number, m: THREE.Material): void => {
      for (let j = 1; j < coords.length; j++) {
        const [x, y] = coords[j - 1], [endX, endY] = coords[j];
        const bar = put(new THREE.BoxGeometry(Math.hypot(endX - x, endY - y) + width * .32, width, .012), m,
          (x + endX) * .5, (y + endY) * .5, z);
        bar.rotation.z = Math.atan2(endY - y, endX - x);
      }
    };
    for (const face of [-1, 1]) {
      const z = .081 * face;
      // Mirrored recessed tooling, including borders that never fill the holes.
      const crown = [[-.62,1.95],[-.69,2.10],[-.62,2.24],[.48,2.24],[.57,2.15],[.57,2.01],[.25,2.01],[.11,1.86],[-.37,1.86]];
      chain(crown, z, .045, bronze);
      chain(crown, z + face * .005, .012, bevel);
      chain([[-.22,.26],[.26,.26],[.42,.41],[.55,.41],[.56,.48]], z, .022, bronze);
      chain([[-.21,.32],[-.35,.44],[-.56,.44],[-.56,.49]], z, .022, bronze);
      for (const [x, y, w, h] of squares) {
        const edge = [[x-.030,y-.014],[x-.029,y+h+.050],[x+w+.029,y+h+.050],[x+w+.028,y-.014],[x-.030,y-.014]];
        chain(edge, z, .014, bevel);
      }
      for (const [x, y] of [[-.49,2.075],[-.31,2.08],[-.14,2.08],[.03,2.08],[.23,2.10],[-.45,1.25],[-.33,.67]]) {
        chain([[x-.041,y-.060],[x+.010,y+.050],[x+.049,y+.052],[x+.010,y-.040],[x-.045,y-.041]], z + face * .004, .016, inscription);
      }
      const gem = put(new THREE.OctahedronGeometry(.139, 0), enamel, .059, .195, face * .107);
      gem.scale.set(1, 1.35, .47);
      gem.rotation.z = Math.PI * .25;
      const bright = put(new THREE.OctahedronGeometry(.052, 0), gemstone, .061, .213, face * .170);
      bright.scale.set(.77, 1.12, .30);
    }
    batchEaParts(this.root);
  }

  public update(pose: EaPose, isEmerging: boolean, dissolve: number, shine: number): void {
    this.root.position.copy(pose.key);
    this.root.quaternion.copy(pose.rotation);
    this.root.scale.setScalar(pose.keyScale);
    this.cut.constant = isEmerging ? pose.portal.y : 1e5;
    this.breakup.update(this.root, dissolve, shine);
  }

  public dispose(): void { disposeEaMesh(this.root); }
}

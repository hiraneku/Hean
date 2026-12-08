import * as THREE from 'three';

const TAU = Math.PI * 2;
const DRUMS = [{ r: .328, h: 1.30 }, { r: .305, h: 1.23 }, { r: .282, h: 1.17 }];
const GAP = .072;
const PATTERNS = [
  [[.18, .10], [.18, .27], [.52, .38], [.52, .51], [.14, .63], [.14, .81], [.44, .90]],
  [[.71, .08], [1.06, .18], [1.06, .33], [.81, .41], [.81, .63], [1.18, .76], [1.18, .93]],
  [[1.59, .13], [1.42, .20], [1.42, .49], [1.71, .60], [1.71, .80], [1.54, .88]],
  [[.52, .38], [.75, .29], [.75, .17]],
  [[1.18, .76], [.87, .86], [.87, .92]],
] as const;

function engraving(radius: number, height: number, width: number, angleOffset: number): THREE.BufferGeometry {
  const vertices: number[] = [];
  const index: number[] = [];
  for (let panel = 0; panel < 3; panel++) {
    for (const run of PATTERNS) {
      for (let k = 1; k < run.length; k++) {
        const u = run[k - 1], v = run[k];
        const dx = (v[0] - u[0]) * radius, dy = (v[1] - u[1]) * height;
        const length = Math.hypot(dx, dy), count = Math.ceil(length / .038);
        const wa = -dy / length * width / radius, wy = dx / length * width;
        const start = vertices.length / 3;
        for (let j = 0; j <= count; j++) {
          const t = j / count;
          const a = THREE.MathUtils.lerp(u[0], v[0], t) + panel * TAU / 3 + angleOffset;
          const y = THREE.MathUtils.lerp(u[1], v[1], t) * height;
          vertices.push(radius * Math.cos(a - wa), y - wy, radius * Math.sin(a - wa),
            radius * Math.cos(a + wa), y + wy, radius * Math.sin(a + wa));
          const i = start + j * 2;
          if (j > 0) index.push(i - 2, i, i - 1, i, i + 1, i - 1);
        }
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geo.setIndex(index);
  return geo;
}

/** Local +Y runs from the fixed gold guard to the blunt crown. The three
 * drums are independent rigid meshes, not a texture rotating on one rod. */
export class EaRelic {
  public readonly root = new THREE.Group();
  public readonly drums: THREE.Group[] = [];
  public readonly tip: number;
  private readonly glow = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, color: 0xff1943, toneMapped: false });
  private readonly hue = new THREE.Color();
  private readonly hot = new THREE.Color(0xff4268);

  constructor() {
    this.root.name = 'Ea · Sword of Rupture';
    const gold = new THREE.MeshStandardMaterial({ color: 0xdd9d30, metalness: .46, roughness: .32, emissive: 0x59350a, emissiveIntensity: .62 });
    const trim = new THREE.MeshStandardMaterial({ color: 0xffd47e, metalness: .42, roughness: .25, emissive: 0x77460e, emissiveIntensity: .55 });
    const blue = new THREE.MeshStandardMaterial({ color: 0x10396b, metalness: .29, roughness: .33, emissive: 0x123679, emissiveIntensity: .57 });
    const black = new THREE.MeshStandardMaterial({ color: 0x1f202c, metalness: .36, roughness: .42, emissive: 0x1b1120, emissiveIntensity: .22 });
    const bevel = new THREE.MeshStandardMaterial({ color: 0x3c2832, metalness: .4, roughness: .32 });
    const incision = new THREE.MeshBasicMaterial({ color: 0x680e2b, side: THREE.DoubleSide });
    const piece = (geometry: THREE.BufferGeometry, mat: THREE.Material, host: THREE.Object3D, y: number, z = 0): THREE.Mesh => {
      const mesh = new THREE.Mesh(geometry, mat);
      mesh.position.set(0, y, z);
      host.add(mesh);
      return mesh;
    };
    const lathe = (p: number[][], segments = 40) => new THREE.LatheGeometry(p.map(([r, y]) => new THREE.Vector2(r, y)), segments);
    const ring = (host: THREE.Object3D, radius: number, y: number, tube: number, mat: THREE.Material): void => {
      piece(new THREE.TorusGeometry(radius, tube, 6, 40), mat, host, y).rotation.x = Math.PI / 2;
    };
    const plaque = (profile: number[][], mat: THREE.Material, z: number, depth: number, bevelSize: number): void => {
      const shape = new THREE.Shape(profile.map(([x, y]) => new THREE.Vector2(x, y)));
      piece(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize, bevelThickness: bevelSize, bevelSegments: 1 }), mat, this.root, 0, z);
    };

    // Stepped, winged gold guard with bevels and inset lapis enamel on both sides.
    plaque([[-.28, .13], [-.65, -.02], [-.98, -.37], [-.50, -.29], [-.70, -.67], [-.18, -.50],
      [0, -.57], [.31, -.58], [.66, -.33], [.87, -.17], [.50, -.11], [.36, .20]], gold, -.18, .36, .045);
    for (const front of [-1, 1]) {
      const face = front === 1 ? .219 : -.241;
      plaque([[-.27, .08], [-.52, -.06], [-.76, -.28], [-.36, -.21], [-.55, -.51],
        [-.18, -.39], [0, -.49], [.32, -.49], [.68, -.24], [.37, -.19], [.28, .11]], blue, face, .022, .009);
      plaque([[-.30, .096], [-.04, -.32], [.27, .14], [.16, -.12], [-.02, -.46], [-.29, -.21]], trim, face + front * .018, .017, .012);
      plaque([[.29, -.29], [.57, -.23], [.46, -.32], [.18, -.46]], trim, face + front * .017, .015, .007);
    }
    piece(lathe([[0, -1.46], [.15, -1.44], [.20, -1.35], [.12, -1.27], [.11, -.60], [.22, -.51], [.24, -.27], [0, -.22]], 16), gold, this.root, 0);
    piece(new THREE.CylinderGeometry(.104, .116, .60, 12), blue, this.root, -.94);
    for (let i = 0; i < 6; i++) ring(this.root, .115, -1.20 + i * .106, .012, trim);
    piece(new THREE.TorusGeometry(.114, .033, 7, 24), trim, this.root, -1.47);
    piece(lathe([[0, -.03], [.32, -.03], [.41, .04], [.35, .21], [.28, .25], [0, .25]]), trim, this.root, 0);
    piece(new THREE.CylinderGeometry(.222, .255, 3.97, 24), black, this.root, 2.16);

    let y = .24;
    for (const [i, { r, h }] of DRUMS.entries()) {
      const drum = new THREE.Group();
      drum.name = ['Ea · Earth Drum', 'Ea · Hollows Drum', 'Ea · Heaven Drum'][i];
      drum.position.y = y;
      this.root.add(drum);
      this.drums.push(drum);
      piece(lathe([[0, 0], [r * .84, 0], [r, .065], [r, h - .067], [r * .88, h], [0, h]]), black, drum, 0);
      ring(drum, r * .91, .044, .017, bevel);
      ring(drum, r * .92, h - .04, .018, bevel);
      piece(engraving(r + .003, h, .037, i * .39), incision, drum, 0);
      piece(engraving(r + .005, h, .020, i * .39), this.glow, drum, 0);
      // Make the rotating gap legible even when the engraving is between panels.
      for (let lug = 0; lug < 4; lug++) {
        const a = lug * TAU / 4 + i * .27;
        const inlay = piece(new THREE.BoxGeometry(.063, .104, .036), bevel, drum, .080);
        inlay.position.x = Math.sin(a) * r;
        inlay.position.z = Math.cos(a) * r;
        inlay.rotation.y = a;
      }
      y += h + GAP;
    }
    this.tip = y - GAP + .12;
    piece(lathe([[0, -.01], [.24, -.01], [.285, .035], [.23, .12], [.13, .154], [0, .154]], 12), gold, this.drums[2], DRUMS[2].h);
    ring(this.drums[2], .169, DRUMS[2].h + .133, .019, trim);
  }

  public animate(summonProgress: number, charge: number, drawSeconds: number, releaseAge: number): void {
    const angle = summonProgress * .23 + 2.0 * drawSeconds + 9.4 * charge ** 2.45 + 18 * releaseAge;
    for (let i = 0; i < 3; i++) this.drums[i].rotation.y = angle * (i === 1 ? -1.37 : i === 2 ? .83 : 1) + i * .43;
    this.hue.setHex(0xc41c36).lerp(this.hot, Math.max(summonProgress * .24, charge));
    this.glow.color.copy(this.hue).multiplyScalar(.83 + charge * .92);
  }

  public dispose(): void {
    const materials = new Set<THREE.Material>();
    this.root.traverse(o => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        materials.add(o.material as THREE.Material);
      }
    });
    for (const mat of materials) mat.dispose();
    this.root.removeFromParent();
  }
}

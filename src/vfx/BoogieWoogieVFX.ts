import * as THREE from 'three';
import type { BoogieIntentPreview, BoogiePreviewState, CursedPebble, ImbuedObstacleEntry } from '../combat/BoogieWoogie.ts';
import type { BoxObstacle } from '../types/game.ts';

interface SwapAfterimageNode {
  group: THREE.Group;
  shellMat: THREE.MeshBasicMaterial;
  coreMat: THREE.MeshBasicMaterial;
  ringA: THREE.Mesh;
  ringAMat: THREE.MeshBasicMaterial;
  ringB: THREE.Mesh;
  ringBMat: THREE.MeshBasicMaterial;
  age: number;
  maxAge: number;
  baseScale: number;
  active: boolean;
}

interface SwapFilament {
  line: THREE.Line;
  mat: THREE.LineBasicMaterial;
  geo: THREE.BufferGeometry;
  age: number;
  maxAge: number;
  active: boolean;
}

interface PebbleMeshEntry {
  group: THREE.Group;
  rock: THREE.Mesh;
  aura: THREE.Mesh;
  ring: THREE.Mesh;
}

export class BoogieWoogieVFX {
  private readonly root = new THREE.Group();
  private readonly nodes: SwapAfterimageNode[] = [];
  private readonly filaments: SwapFilament[] = [];
  private readonly pebbleMeshes: PebbleMeshEntry[] = [];
  private readonly imbuedRings: THREE.Mesh[] = [];

  // Tactical Pair Hold Reticle (Anchor A + Target B + Cobalt Spatial Thread)
  private readonly reticleGroup = new THREE.Group();
  private readonly anchorRingOuter: THREE.Mesh;
  private readonly anchorRingInner: THREE.Mesh;
  private readonly targetRingOuter: THREE.Mesh;
  private readonly targetDiamond: THREE.Mesh;
  private readonly tetherLine: THREE.Line;
  private readonly tetherGeo: THREE.BufferGeometry;
  private readonly tetherMat: THREE.LineBasicMaterial;

  // Live Pre-Clap Intent Indicator (Upgrade #5: clean cobalt/gold pre-lock diamond before pressing CLAP)
  private readonly intentGroup = new THREE.Group();
  private readonly intentDiamondOuter: THREE.Mesh;
  private readonly intentDiamondInner: THREE.Mesh;
  private readonly intentOuterMat: THREE.MeshBasicMaterial;
  private readonly intentLine: THREE.Line;
  private readonly intentLineGeo: THREE.BufferGeometry;

  // Shared Geometries
  private readonly shellGeo = new THREE.OctahedronGeometry(1.15, 1);
  private readonly coreGeo = new THREE.OctahedronGeometry(0.68, 0);
  private readonly ringGeo = new THREE.RingGeometry(0.84, 1.0, 32);
  private readonly diamondGeo = new THREE.RingGeometry(0.76, 1.0, 4);
  private readonly pebbleRockGeo = new THREE.DodecahedronGeometry(0.38, 0);
  private readonly pebbleAuraGeo = new THREE.OctahedronGeometry(0.62, 1);
  private readonly pebbleRockMat = new THREE.MeshStandardMaterial({
    color: 0x1a2336,
    roughness: 0.55,
    metalness: 0.25,
    emissive: 0x1648b8,
    emissiveIntensity: 0.85,
  });
  private readonly pebbleAuraMat = new THREE.MeshBasicMaterial({
    color: 0x4da2ff,
    transparent: true,
    opacity: 0.62,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    wireframe: true,
  });
  private readonly pebbleRingMat = new THREE.MeshBasicMaterial({
    color: 0xd6f0ff,
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  private readonly imbuedRingMat = new THREE.MeshBasicMaterial({
    color: 0x4ea4ff,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  private elapsed = 0;

  constructor(scene: THREE.Scene) {
    this.root.name = 'BoogieWoogieVFX';
    scene.add(this.root);

    // Pre-allocate Swap / Feint Afterimage Nodes
    for (let i = 0; i < 14; i++) {
      const group = new THREE.Group();
      group.visible = false;

      const shellMat = new THREE.MeshBasicMaterial({
        color: 0x3b82ff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        wireframe: true,
      });
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0xeaf6ff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const ringAMat = new THREE.MeshBasicMaterial({
        color: 0x62b0ff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const ringBMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });

      const shell = new THREE.Mesh(this.shellGeo, shellMat);
      shell.scale.set(1.0, 1.65, 1.0);
      const core = new THREE.Mesh(this.coreGeo, coreMat);
      core.scale.set(0.9, 1.45, 0.9);
      const ringA = new THREE.Mesh(this.ringGeo, ringAMat);
      ringA.rotation.x = Math.PI * 0.5;
      const ringB = new THREE.Mesh(this.diamondGeo, ringBMat);

      group.add(shell, core, ringA, ringB);
      this.root.add(group);
      this.nodes.push({
        group,
        shellMat,
        coreMat,
        ringA,
        ringAMat,
        ringB,
        ringBMat,
        age: 0,
        maxAge: 0.28,
        baseScale: 1,
        active: false,
      });
    }

    // Pre-allocate Spatial Swap Filaments
    for (let i = 0; i < 6; i++) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
      const mat = new THREE.LineBasicMaterial({
        color: 0x9cd2ff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const line = new THREE.Line(geo, mat);
      line.visible = false;
      line.frustumCulled = false;
      this.root.add(line);
      this.filaments.push({ line, mat, geo, age: 0, maxAge: 0.16, active: false });
    }

    // Pre-allocate 3D Cursed Pebble Meshes
    for (let i = 0; i < 4; i++) {
      const group = new THREE.Group();
      group.visible = false;
      const rock = new THREE.Mesh(this.pebbleRockGeo, this.pebbleRockMat);
      const aura = new THREE.Mesh(this.pebbleAuraGeo, this.pebbleAuraMat);
      const ring = new THREE.Mesh(this.ringGeo, this.pebbleRingMat);
      ring.scale.setScalar(0.95);
      group.add(rock, aura, ring);
      this.root.add(group);
      this.pebbleMeshes.push({ group, rock, aura, ring });
    }

    // Pre-allocate Imbued Obstacle Markers
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(this.diamondGeo, this.imbuedRingMat);
      m.visible = false;
      this.root.add(m);
      this.imbuedRings.push(m);
    }

    // Build Tactical Pair Hold Reticle
    this.reticleGroup.visible = false;
    const anchorOuterMat = new THREE.MeshBasicMaterial({
      color: 0x4da2ff,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const anchorInnerMat = new THREE.MeshBasicMaterial({
      color: 0xeaf6ff,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const targetOuterMat = new THREE.MeshBasicMaterial({
      color: 0x7cc4ff,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.anchorRingOuter = new THREE.Mesh(this.ringGeo, anchorOuterMat);
    this.anchorRingInner = new THREE.Mesh(this.diamondGeo, anchorInnerMat);
    this.targetRingOuter = new THREE.Mesh(this.ringGeo, targetOuterMat);
    this.targetDiamond = new THREE.Mesh(this.diamondGeo, anchorInnerMat);

    this.tetherGeo = new THREE.BufferGeometry();
    this.tetherGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
    this.tetherMat = new THREE.LineBasicMaterial({
      color: 0x76baff,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.tetherLine = new THREE.Line(this.tetherGeo, this.tetherMat);
    this.tetherLine.frustumCulled = false;

    this.reticleGroup.add(
      this.anchorRingOuter,
      this.anchorRingInner,
      this.targetRingOuter,
      this.targetDiamond,
      this.tetherLine
    );
    this.root.add(this.reticleGroup);

    // Build Live Pre-Clap Intent Indicator
    this.intentGroup.visible = false;
    this.intentOuterMat = new THREE.MeshBasicMaterial({
      color: 0x5eb2ff,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const intentInnerMat = new THREE.MeshBasicMaterial({
      color: 0xeaf6ff,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.intentDiamondOuter = new THREE.Mesh(this.diamondGeo, this.intentOuterMat);
    this.intentDiamondInner = new THREE.Mesh(this.ringGeo, intentInnerMat);
    this.intentLineGeo = new THREE.BufferGeometry();
    this.intentLineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
    const intentLineMat = new THREE.LineBasicMaterial({
      color: 0x8ad8ff,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.intentLine = new THREE.Line(this.intentLineGeo, intentLineMat);
    this.intentLine.frustumCulled = false;
    this.intentGroup.add(this.intentDiamondOuter, this.intentDiamondInner, this.intentLine);
    this.root.add(this.intentGroup);
  }

  private acquireNode(): SwapAfterimageNode {
    for (const n of this.nodes) {
      if (!n.active) return n;
    }
    return this.nodes[0];
  }

  /** Spawns instantaneous twin cobalt-white spatial transposition bursts at both swapped positions. */
  public spawnSwapBurst(posA: THREE.Vector3, posB: THREE.Vector3): void {
    this.activateNode(posA, 1.35, 0.30);
    this.activateNode(posB, 1.35, 0.30);

    let fil = this.filaments.find(f => !f.active) ?? this.filaments[0];
    const attr = fil.geo.getAttribute('position') as THREE.BufferAttribute;
    attr.setXYZ(0, posA.x, posA.y, posA.z);
    attr.setXYZ(1, posB.x, posB.y, posB.z);
    attr.needsUpdate = true;
    fil.age = 0;
    fil.maxAge = 0.16;
    fil.active = true;
    fil.line.visible = true;
    fil.mat.opacity = 0.95;
  }

  /** Spawns a crisp hand-clap acoustic shock-ring & cobalt spark flash without spatial transposition. */
  public spawnFeintBurst(origin: THREE.Vector3): void {
    this.activateNode(origin, 0.92, 0.22);
  }

  private activateNode(pos: THREE.Vector3, scale: number, duration: number): void {
    const n = this.acquireNode();
    n.active = true;
    n.age = 0;
    n.maxAge = duration;
    n.baseScale = scale;
    n.group.position.copy(pos);
    n.group.visible = true;
    n.group.scale.setScalar(scale);
    n.shellMat.opacity = 0.92;
    n.coreMat.opacity = 0.95;
    n.ringAMat.opacity = 0.9;
    n.ringBMat.opacity = 0.95;
  }

  public update(
    dt: number,
    cameraPos: THREE.Vector3,
    pebbles: readonly CursedPebble[],
    imbued: ReadonlyMap<BoxObstacle, ImbuedObstacleEntry>,
    preview: Readonly<BoogiePreviewState>,
    intent?: Readonly<BoogieIntentPreview>
  ): void {
    this.elapsed += dt;

    // 1. Update Swap / Feint Afterimage Nodes
    for (const n of this.nodes) {
      if (!n.active) continue;
      n.age += dt;
      if (n.age >= n.maxAge) {
        n.active = false;
        n.group.visible = false;
        continue;
      }
      const t = n.age / n.maxAge;
      const inv = 1 - t;
      n.shellMat.opacity = inv * inv * 0.9;
      n.coreMat.opacity = Math.max(0, 1 - t * 1.65) * 0.95;
      n.ringAMat.opacity = inv * 0.88;
      n.ringBMat.opacity = inv * inv * 0.94;
      n.group.rotation.y += dt * 9.5;
      n.ringA.scale.setScalar(n.baseScale * (1.1 + t * 5.6));
      n.ringB.lookAt(cameraPos);
      n.ringB.rotation.z = t * 2.2;
      n.ringB.scale.setScalar(n.baseScale * (0.9 + t * 4.4));
    }

    // 2. Update Spatial Filaments
    for (const f of this.filaments) {
      if (!f.active) continue;
      f.age += dt;
      if (f.age >= f.maxAge) {
        f.active = false;
        f.line.visible = false;
        continue;
      }
      const inv = 1 - f.age / f.maxAge;
      f.mat.opacity = inv * inv * 0.92;
    }

    // 3. Sync 3D Cursed Pebbles
    for (let i = 0; i < this.pebbleMeshes.length; i++) {
      const m = this.pebbleMeshes[i];
      const p = pebbles[i];
      if (!p || !p.active) {
        m.group.visible = false;
        continue;
      }
      m.group.visible = true;
      m.group.position.copy(p.pos);
      m.rock.rotation.set(p.spin, p.spin * 1.3, p.spin * 0.7);
      m.aura.rotation.set(-p.spin * 0.8, p.spin * 1.1, 0);
      const pulse = 1 + Math.sin(this.elapsed * 22 + i) * 0.14;
      m.aura.scale.setScalar(pulse);
      m.ring.lookAt(cameraPos);
      m.ring.rotation.z = this.elapsed * 5 + i;
    }

    // 4. Sync Imbued Arena Rock Markers
    let idx = 0;
    for (const [obs, entry] of imbued) {
      if (idx >= this.imbuedRings.length) break;
      if (obs.intact === false) continue;
      const ring = this.imbuedRings[idx++];
      ring.visible = true;
      ring.position.copy(entry.anchorPoint);
      ring.lookAt(cameraPos);
      ring.rotation.z = this.elapsed * 2.8 + idx;
      const s = 1.65 + Math.sin(this.elapsed * 8 + idx) * 0.22;
      ring.scale.setScalar(s);
    }
    for (let j = idx; j < this.imbuedRings.length; j++) {
      this.imbuedRings[j].visible = false;
    }

    // 5. Sync Live Pre-Clap Intent Indicator (hidden while Tactical Pair Hold is active)
    if (!preview.active && intent?.active && intent.primaryPos) {
      this.intentGroup.visible = true;
      const isSmartHighIQ = intent.mode === 'counter' || intent.mode === 'delivery' || intent.mode === 'trap';
      this.intentOuterMat.color.setHex(isSmartHighIQ ? 0xffe47a : 0x5eb2ff);
      this.intentOuterMat.opacity = isSmartHighIQ ? 0.86 : 0.56;
      const iScale = Math.max(1.35, intent.primaryRadius * 1.18) * (1 + Math.sin(this.elapsed * 12) * 0.06);

      this.intentDiamondOuter.position.copy(intent.primaryPos);
      this.intentDiamondOuter.lookAt(cameraPos);
      this.intentDiamondOuter.rotation.z = this.elapsed * (isSmartHighIQ ? 5.2 : 2.6);
      this.intentDiamondOuter.scale.setScalar(iScale);

      this.intentDiamondInner.position.copy(intent.primaryPos);
      this.intentDiamondInner.lookAt(cameraPos);
      this.intentDiamondInner.scale.setScalar(iScale * 0.68);

      if (intent.secondaryPos) {
        this.intentLine.visible = true;
        const attr = this.intentLineGeo.getAttribute('position') as THREE.BufferAttribute;
        attr.setXYZ(0, intent.primaryPos.x, intent.primaryPos.y, intent.primaryPos.z);
        attr.setXYZ(1, intent.secondaryPos.x, intent.secondaryPos.y, intent.secondaryPos.z);
        attr.needsUpdate = true;
      } else {
        this.intentLine.visible = false;
      }
    } else {
      this.intentGroup.visible = false;
    }

    // 6. Sync Tactical Pair Hold Reticle
    if (!preview.active || !preview.anchorPos) {
      this.reticleGroup.visible = false;
      return;
    }
    this.reticleGroup.visible = true;
    const aScale = Math.max(1.6, preview.anchorRadius * 1.35);
    this.anchorRingOuter.position.copy(preview.anchorPos);
    this.anchorRingOuter.lookAt(cameraPos);
    this.anchorRingOuter.rotation.z = this.elapsed * 3.6;
    this.anchorRingOuter.scale.setScalar(aScale);

    this.anchorRingInner.position.copy(preview.anchorPos);
    this.anchorRingInner.lookAt(cameraPos);
    this.anchorRingInner.rotation.z = -this.elapsed * 5.2;
    this.anchorRingInner.scale.setScalar(aScale * 0.74);

    if (preview.targetPos && !preview.isFeintPreview) {
      const bScale = Math.max(1.6, preview.targetRadius * 1.38);
      this.targetRingOuter.visible = true;
      this.targetDiamond.visible = true;
      this.tetherLine.visible = true;

      this.targetRingOuter.position.copy(preview.targetPos);
      this.targetRingOuter.lookAt(cameraPos);
      this.targetRingOuter.rotation.z = -this.elapsed * 4.2;
      this.targetRingOuter.scale.setScalar(bScale * (1 + Math.sin(this.elapsed * 16) * 0.08));

      this.targetDiamond.position.copy(preview.targetPos);
      this.targetDiamond.lookAt(cameraPos);
      this.targetDiamond.rotation.z = this.elapsed * 6.0;
      this.targetDiamond.scale.setScalar(bScale * 0.72);

      const attr = this.tetherGeo.getAttribute('position') as THREE.BufferAttribute;
      attr.setXYZ(0, preview.anchorPos.x, preview.anchorPos.y, preview.anchorPos.z);
      attr.setXYZ(1, preview.targetPos.x, preview.targetPos.y, preview.targetPos.z);
      attr.needsUpdate = true;
    } else {
      this.targetRingOuter.visible = false;
      this.targetDiamond.visible = false;
      this.tetherLine.visible = false;
    }
  }

  public reset(): void {
    this.reticleGroup.visible = false;
    this.intentGroup.visible = false;
    for (const n of this.nodes) {
      n.active = false;
      n.group.visible = false;
    }
    for (const f of this.filaments) {
      f.active = false;
      f.line.visible = false;
    }
    for (const p of this.pebbleMeshes) {
      p.group.visible = false;
    }
    for (const r of this.imbuedRings) {
      r.visible = false;
    }
  }
}

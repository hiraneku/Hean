import * as THREE from 'three';
import type { BoxObstacle } from '../types/game';
import type { DestructionSystem } from './DestructionSystem';
import type { AudioSystem } from '../engine/AudioSystem';

interface SlicedBuildingChunk {
  mesh: THREE.Mesh;
  cutMat: THREE.MeshStandardMaterial;
  vel: THREE.Vector3;
  slideVel: THREE.Vector3;
  angVel: THREE.Vector3;
  minLocalY: number;
  pauseTimer: number;
  age: number;
  maxAge: number;
  hasLanded: boolean;
  active: boolean;
}

interface PlaneSliceResult {
  lowerGeo: THREE.BufferGeometry;
  upperGeo: THREE.BufferGeometry;
  capCenterLocal: THREE.Vector3;
}

const EPS = 1e-4;

/**
 * True 3D Convex Mesh Plane Slicer (watertight with triangulated glowing cross-section caps!).
 * Works on any BoxGeometry AND recursively on already-sliced geometries so buildings can be
 * sliced multiple times at any horizontal or diagonal angle (exact reference4_Dismantle.mp4!).
 */
function sliceGeometryByLocalPlane(
  sourceGeo: THREE.BufferGeometry,
  planePointLocal: THREE.Vector3,
  planeNormalLocal: THREE.Vector3
): PlaneSliceResult | null {
  const n = planeNormalLocal.clone().normalize();
  const planeD = n.dot(planePointLocal);

  const posAttr = sourceGeo.getAttribute('position');
  if (!posAttr || posAttr.count < 3) return null;

  const indexAttr = sourceGeo.getIndex();
  const triCount = indexAttr ? indexAttr.count / 3 : posAttr.count / 3;

  const lowerOuter: number[] = [];
  const upperOuter: number[] = [];
  const capPoints: THREE.Vector3[] = [];

  const va = new THREE.Vector3();
  const vb = new THREE.Vector3();
  const vc = new THREE.Vector3();

  const pushTri = (arr: number[], p0: THREE.Vector3, p1: THREE.Vector3, p2: THREE.Vector3) => {
    arr.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
  };

  const intersectEdge = (
    p0: THREE.Vector3,
    d0: number,
    p1: THREE.Vector3,
    d1: number
  ): THREE.Vector3 => {
    const denom = d0 - d1;
    const t = Math.abs(denom) > 1e-7 ? THREE.MathUtils.clamp(d0 / denom, 0, 1) : 0.5;
    return new THREE.Vector3().lerpVectors(p0, p1, t);
  };

  for (let i = 0; i < triCount; i++) {
    const i0 = indexAttr ? indexAttr.getX(i * 3) : i * 3;
    const i1 = indexAttr ? indexAttr.getX(i * 3 + 1) : i * 3 + 1;
    const i2 = indexAttr ? indexAttr.getX(i * 3 + 2) : i * 3 + 2;

    va.fromBufferAttribute(posAttr, i0);
    vb.fromBufferAttribute(posAttr, i1);
    vc.fromBufferAttribute(posAttr, i2);

    const da = n.dot(va) - planeD;
    const db = n.dot(vb) - planeD;
    const dc = n.dot(vc) - planeD;

    const aAbove = da >= -EPS;
    const bAbove = db >= -EPS;
    const cAbove = dc >= -EPS;

    const aBelow = da <= EPS;
    const bBelow = db <= EPS;
    const cBelow = dc <= EPS;

    if (aAbove && bAbove && cAbove) {
      pushTri(upperOuter, va, vb, vc);
      continue;
    }
    if (aBelow && bBelow && cBelow) {
      pushTri(lowerOuter, va, vb, vc);
      continue;
    }

    // Triangle crosses the slice plane: rotate indices so v0 is the lone vertex on its side
    const verts = [va.clone(), vb.clone(), vc.clone()];
    const dists = [da, db, dc];
    const aboveFlags = [da > EPS, db > EPS, dc > EPS];
    const aboveCount = (aboveFlags[0] ? 1 : 0) + (aboveFlags[1] ? 1 : 0) + (aboveFlags[2] ? 1 : 0);

    let loneIdx = 0;
    const loneIsAbove = aboveCount === 1;
    for (let k = 0; k < 3; k++) {
      if (aboveFlags[k] === loneIsAbove) {
        loneIdx = k;
        break;
      }
    }

    const v0 = verts[loneIdx];
    const v1 = verts[(loneIdx + 1) % 3];
    const v2 = verts[(loneIdx + 2) % 3];
    const d0 = dists[loneIdx];
    const d1 = dists[(loneIdx + 1) % 3];
    const d2 = dists[(loneIdx + 2) % 3];

    const i01 = intersectEdge(v0, d0, v1, d1);
    const i02 = intersectEdge(v0, d0, v2, d2);

    capPoints.push(i01, i02);

    if (loneIsAbove) {
      // Single triangle goes to upper; quad (v1, v2, i02, i01) goes to lower
      pushTri(upperOuter, v0, i01, i02);
      pushTri(lowerOuter, v1, v2, i02);
      pushTri(lowerOuter, v1, i02, i01);
    } else {
      // Single triangle goes to lower; quad (v1, v2, i02, i01) goes to upper
      pushTri(lowerOuter, v0, i01, i02);
      pushTri(upperOuter, v1, v2, i02);
      pushTri(upperOuter, v1, i02, i01);
    }
  }

  if (lowerOuter.length < 9 || upperOuter.length < 9 || capPoints.length < 3) {
    return null;
  }

  // Deduplicate cross-section intersection vertices
  const uniqueCap: THREE.Vector3[] = [];
  for (let i = 0; i < capPoints.length; i++) {
    const p = capPoints[i];
    let dup = false;
    for (let j = 0; j < uniqueCap.length; j++) {
      if (uniqueCap[j].distanceToSquared(p) < 1e-4) {
        dup = true;
        break;
      }
    }
    if (!dup) uniqueCap.push(p);
  }

  if (uniqueCap.length < 3) return null;

  // Compute centroid & local orthonormal basis (u, v) on the cut plane
  const center = new THREE.Vector3();
  for (const p of uniqueCap) center.add(p);
  center.divideScalar(uniqueCap.length);

  const refAxis = Math.abs(n.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
  const uAxis = new THREE.Vector3().crossVectors(refAxis, n).normalize();
  const vAxis = new THREE.Vector3().crossVectors(n, uAxis).normalize();

  // Sort convex polygon boundary CCW around +n
  uniqueCap.sort((p1, p2) => {
    const a1 = Math.atan2(p1.clone().sub(center).dot(vAxis), p1.clone().sub(center).dot(uAxis));
    const a2 = Math.atan2(p2.clone().sub(center).dot(vAxis), p2.clone().sub(center).dot(uAxis));
    return a1 - a2;
  });

  // Build triangulated cross-section caps (Material Group 1 = Glowing Molten Cut Face!)
  const lowerCap: number[] = [];
  const upperCap: number[] = [];
  for (let i = 0; i < uniqueCap.length; i++) {
    const pA = uniqueCap[i];
    const pB = uniqueCap[(i + 1) % uniqueCap.length];
    // Lower cap normal faces +n
    pushTri(lowerCap, center, pA, pB);
    // Upper cap normal faces -n (reversed winding)
    pushTri(upperCap, center, pB, pA);
  }

  const buildGroupedGeo = (outer: number[], cap: number[]): THREE.BufferGeometry => {
    const outerVertCount = outer.length / 3;
    const capVertCount = cap.length / 3;
    const merged = new Float32Array(outer.length + cap.length);
    merged.set(outer, 0);
    merged.set(cap, outer.length);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(merged, 3));
    geo.computeVertexNormals();
    geo.addGroup(0, outerVertCount, 0); // Group 0: Monolith concrete material
    geo.addGroup(outerVertCount, capVertCount, 1); // Group 1: Molten golden-orange cut cross-section!
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
    return geo;
  };

  return {
    lowerGeo: buildGroupedGeo(lowerOuter, lowerCap),
    upperGeo: buildGroupedGeo(upperOuter, upperCap),
    capCenterLocal: center,
  };
}

export interface DismantleSliceSummary {
  slicedCount: number;
  slicePoints: THREE.Vector3[];
}

export class MonolithSlicer {
  private scene: THREE.Scene;
  private destruction: DestructionSystem;
  private audio: AudioSystem;
  private chunks: SlicedBuildingChunk[] = [];
  private activeGlowObstacles: BoxObstacle[] = [];
  private readonly maxDynamicChunks = 24;

  constructor(scene: THREE.Scene, destruction: DestructionSystem, audio: AudioSystem) {
    this.scene = scene;
    this.destruction = destruction;
    this.audio = audio;
  }

  private createMoltenCutMaterial(): THREE.MeshStandardMaterial {
    // Blazing golden-amber molten cut face matching reference4_Dismantle.mp4 f163-f175 & f345-f359!
    return new THREE.MeshStandardMaterial({
      color: 0xffd24a,
      emissive: 0xff9e1c,
      emissiveIntensity: 2.45,
      roughness: 0.35,
      metalness: 0.08,
    });
  }

  /**
   * Slices every monolith/tower/pillar intersected by a Dismantle spatial blade plane!
   * - Lower half remains standing with glowing molten cut top & updated collider Box3!
   * - Upper half detaches as a dynamic rigid body: micro-pause -> clean slide-off -> tumble & crash!
   */
  public sliceObstaclesAlongBlade(
    obstacles: BoxObstacle[],
    rayOrigin: THREE.Vector3,
    rayDir: THREE.Vector3,
    planeNormalWorld: THREE.Vector3,
    maxDistance = 280,
    halfWidth = 42
  ): DismantleSliceSummary {
    const dir = rayDir.clone().normalize();
    const nWorld = planeNormalWorld.clone().normalize();
    // Ensure plane normal consistently points upward so "upper" is always the falling top half!
    if (nWorld.y < 0) nWorld.negate();

    const rightAxis = new THREE.Vector3().crossVectors(dir, nWorld).normalize();
    const slicePoints: THREE.Vector3[] = [];
    let slicedCount = 0;

    // Sort candidates nearest-first so close dramatic towers always get priority
    const candidates: Array<{ obs: BoxObstacle; forwardDist: number }> = [];
    const corners = [
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
    ];

    for (let i = 0; i < obstacles.length; i++) {
      const obs = obstacles[i];
      if (obs.intact === false || !obs.mesh.visible) continue;
      if ((obs.slicedCount ?? 0) >= 4) continue; // Cap recursive slices per building for clean FPS

      const toCenter = obs.center.clone().sub(rayOrigin);
      const fwd = toCenter.dot(dir);
      const boundingRad = obs.size.length() * 0.5;
      if (fwd + boundingRad < 2.0 || fwd - boundingRad > maxDistance) continue;

      const lateral = Math.abs(toCenter.dot(rightAxis));
      if (lateral - boundingRad > halfWidth) continue;

      // Check if the infinite cut plane actually splits this obstacle's AABB (corners on both sides!)
      const b = obs.box;
      corners[0].set(b.min.x, b.min.y, b.min.z);
      corners[1].set(b.min.x, b.min.y, b.max.z);
      corners[2].set(b.min.x, b.max.y, b.min.z);
      corners[3].set(b.min.x, b.max.y, b.max.z);
      corners[4].set(b.max.x, b.min.y, b.min.z);
      corners[5].set(b.max.x, b.min.y, b.max.z);
      corners[6].set(b.max.x, b.max.y, b.min.z);
      corners[7].set(b.max.x, b.max.y, b.max.z);

      let minD = Infinity;
      let maxD = -Infinity;
      for (let c = 0; c < 8; c++) {
        const d = corners[c].clone().sub(rayOrigin).dot(nWorld);
        if (d < minD) minD = d;
        if (d > maxD) maxD = d;
      }

      // Require a meaningful cut thickness on both top and bottom (> 1.4m each)
      if (minD < -1.4 && maxD > 1.4) {
        candidates.push({ obs, forwardDist: fwd });
      }
    }

    candidates.sort((a, b) => a.forwardDist - b.forwardDist);
    // Allow slicing up to 10 buildings per single Dismantle swing (looks EPIC across skyline!)
    const maxSlicesPerCast = Math.min(candidates.length, 10);

    for (let i = 0; i < maxSlicesPerCast; i++) {
      const { obs } = candidates[i];
      const mesh = obs.mesh;
      mesh.updateMatrixWorld(true);

      // Transform world cut plane into the monolith mesh's local space
      const invMat = new THREE.Matrix4().copy(mesh.matrixWorld).invert();
      const planePtLocal = rayOrigin.clone().applyMatrix4(invMat);
      const normalMat = new THREE.Matrix3().getNormalMatrix(invMat);
      const planeNormalLocal = nWorld.clone().applyMatrix3(normalMat).normalize();

      const result = sliceGeometryByLocalPlane(mesh.geometry, planePtLocal, planeNormalLocal);
      if (!result) continue;

      // Preserve original intact geometry & box on first slice for clean Reset Arena
      if (!obs.originalGeo) {
        obs.originalGeo = mesh.geometry;
        obs.originalMat = mesh.material;
        obs.originalBox = obs.box.clone();
        obs.originalCenter = obs.center.clone();
        obs.originalSize = obs.size.clone();
      } else {
        // Dispose intermediate sliced geometry cleanly
        mesh.geometry.dispose();
      }

      const baseMat = Array.isArray(obs.originalMat) ? obs.originalMat[0] : obs.originalMat!;
      const lowerCutMat = this.createMoltenCutMaterial();
      const upperCutMat = this.createMoltenCutMaterial();

      // Dispose old glow mat if re-sliced
      if (obs.cutGlowMat) {
        obs.cutGlowMat.dispose();
      }
      obs.cutGlowMat = lowerCutMat;
      obs.cutGlowAge = 0;
      obs.slicedCount = (obs.slicedCount ?? 0) + 1;
      if (!this.activeGlowObstacles.includes(obs)) {
        this.activeGlowObstacles.push(obs);
      }

      // 1. Update Standing LOWER Half (real solid obstacle with updated Box3!)
      mesh.geometry = result.lowerGeo;
      mesh.material = [baseMat, lowerCutMat];
      mesh.updateMatrixWorld(true);
      obs.box.setFromObject(mesh);
      obs.box.getCenter(obs.center);
      obs.box.getSize(obs.size);

      // 2. Spawn Detached UPPER Half as Dynamic Sliding/Falling Building Rigid Body!
      const upperGeo = result.upperGeo;
      upperGeo.computeBoundingBox();
      const uBox = upperGeo.boundingBox!;
      const uLocalCenter = new THREE.Vector3();
      uBox.getCenter(uLocalCenter);

      // Recenter upperGeo vertices around its own mass centroid so physics tumbling pivots naturally!
      upperGeo.translate(-uLocalCenter.x, -uLocalCenter.y, -uLocalCenter.z);
      upperGeo.computeBoundingBox();
      const minLocalY = upperGeo.boundingBox!.min.y;

      const worldCentroid = uLocalCenter.clone().applyMatrix4(mesh.matrixWorld);
      const cutWorldPoint = result.capCenterLocal.clone().applyMatrix4(mesh.matrixWorld);
      slicePoints.push(cutWorldPoint);

      const upperMesh = new THREE.Mesh(upperGeo, [baseMat, upperCutMat]);
      upperMesh.position.copy(worldCentroid);
      upperMesh.quaternion.copy(mesh.quaternion);
      upperMesh.scale.copy(mesh.scale);
      upperMesh.castShadow = true;
      upperMesh.receiveShadow = true;
      this.scene.add(upperMesh);

      // Clean dramatic slide-off vector along cut plane (exact reference4_Dismantle.mp4 f163-f175 & f343-f359!)
      const slideSign = i % 2 === 0 ? 1 : -1;
      const slideDir = dir
        .clone()
        .multiplyScalar(0.55)
        .addScaledVector(rightAxis, slideSign * (0.65 + Math.random() * 0.35))
        .projectOnPlane(nWorld)
        .normalize();

      const slideSpeed = 10.5 + Math.random() * 6.5;
      const slideVel = slideDir.multiplyScalar(slideSpeed);
      const initialVel = slideVel.clone().add(new THREE.Vector3(0, 2.2 + Math.random() * 2.2, 0));

      // Gentle realistic topple angular velocity perpendicular to slide direction
      const tiltAxis = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), slideDir);
      if (tiltAxis.lengthSq() < 0.01) tiltAxis.set(1, 0, 0);
      tiltAxis.normalize();
      const angVel = tiltAxis.multiplyScalar(0.42 + Math.random() * 0.42);
      angVel.y += (Math.random() - 0.5) * 0.25;

      // Enforce pool cap so repeated arena-wide slicing stays silky 60 FPS on mobile
      if (this.chunks.length >= this.maxDynamicChunks) {
        const oldest = this.chunks.shift();
        if (oldest) this.disposeChunk(oldest);
      }

      this.chunks.push({
        mesh: upperMesh,
        cutMat: upperCutMat,
        vel: initialVel,
        slideVel,
        angVel,
        minLocalY,
        pauseTimer: 0.14 + Math.min(0.08, i * 0.015), // Iconic anime micro-pause before sliding off!
        age: 0,
        maxAge: 16.0,
        hasLanded: false,
        active: true,
      });

      // Spawn concrete dust burst right along the severed seam!
      this.destruction.spawnSkimDebris(cutWorldPoint, slideVel.clone().multiplyScalar(2.4), 1.35, cutWorldPoint.y);
      slicedCount++;
    }

    return { slicedCount, slicePoints };
  }

  private updateMoltenMaterial(mat: THREE.MeshStandardMaterial, age: number): void {
    // Glowing golden-yellow -> molten orange -> cooled charred concrete over ~6.5s!
    const t = THREE.MathUtils.clamp(age / 6.5, 0, 1);
    const cool = Math.pow(t, 0.72);
    if (cool < 0.45) {
      const k = cool / 0.45;
      mat.color.setRGB(
        THREE.MathUtils.lerp(1.0, 0.96, k),
        THREE.MathUtils.lerp(0.88, 0.48, k),
        THREE.MathUtils.lerp(0.28, 0.12, k)
      );
      mat.emissive.setRGB(1.0, THREE.MathUtils.lerp(0.72, 0.34, k), THREE.MathUtils.lerp(0.14, 0.04, k));
      mat.emissiveIntensity = THREE.MathUtils.lerp(2.45, 1.35, k);
    } else {
      const k = (cool - 0.45) / 0.55;
      mat.color.setRGB(
        THREE.MathUtils.lerp(0.96, 0.28, k),
        THREE.MathUtils.lerp(0.48, 0.3, k),
        THREE.MathUtils.lerp(0.12, 0.34, k)
      );
      mat.emissive.setRGB(
        THREE.MathUtils.lerp(1.0, 0.04, k),
        THREE.MathUtils.lerp(0.34, 0.02, k),
        0.02
      );
      mat.emissiveIntensity = THREE.MathUtils.lerp(1.35, 0.0, k);
    }
  }

  public update(dt: number): void {
    // 1. Cool molten cut glow on standing lower monolith halves
    for (let i = this.activeGlowObstacles.length - 1; i >= 0; i--) {
      const obs = this.activeGlowObstacles[i];
      if (!obs.cutGlowMat) {
        this.activeGlowObstacles.splice(i, 1);
        continue;
      }
      obs.cutGlowAge = (obs.cutGlowAge ?? 0) + dt;
      this.updateMoltenMaterial(obs.cutGlowMat, obs.cutGlowAge);
      if (obs.cutGlowAge >= 6.8) {
        this.activeGlowObstacles.splice(i, 1);
      }
    }

    // 2. Simulate detached falling upper monolith halves
    for (let i = this.chunks.length - 1; i >= 0; i--) {
      const c = this.chunks[i];
      if (!c.active) {
        this.chunks.splice(i, 1);
        continue;
      }

      c.age += dt;
      this.updateMoltenMaterial(c.cutMat, c.age);

      if (c.pauseTimer > 0) {
        // Dramatic micro-pause right after cut: tiny horizontal slip (1.5 m/s) so the seam opens visibly!
        c.pauseTimer -= dt;
        c.mesh.position.addScaledVector(c.slideVel, dt * 0.16);
      } else {
        c.vel.y -= 28 * dt;
        c.mesh.position.addScaledVector(c.vel, dt);
        c.mesh.rotation.x += c.angVel.x * dt;
        c.mesh.rotation.y += c.angVel.y * dt;
        c.mesh.rotation.z += c.angVel.z * dt;

        const floorStopY = Math.max(2.0, -c.minLocalY * 0.72);
        if (c.mesh.position.y <= floorStopY) {
          c.mesh.position.y = floorStopY;
          if (!c.hasLanded && Math.abs(c.vel.y) > 8) {
            c.hasLanded = true;
            const crashPt = new THREE.Vector3(c.mesh.position.x, 0.2, c.mesh.position.z);
            this.destruction.spawnCrater(crashPt, new THREE.Vector3(0, 1, 0), 5.6);
            this.audio.playBuildingCollapse(0.72);
          }
          c.vel.y = Math.abs(c.vel.y) * 0.16;
          if (c.vel.y < 1.5) c.vel.y = 0;
          c.vel.x *= Math.exp(-5.2 * dt);
          c.vel.z *= Math.exp(-5.2 * dt);
          c.angVel.multiplyScalar(Math.exp(-5.8 * dt));
        }
      }

      if (c.age >= c.maxAge - 1.5) {
        const fade = Math.max(0.01, (c.maxAge - c.age) / 1.5);
        c.mesh.scale.setScalar(fade);
      }
      if (c.age >= c.maxAge) {
        this.disposeChunk(c);
        this.chunks.splice(i, 1);
      }
    }
  }

  private disposeChunk(c: SlicedBuildingChunk): void {
    c.active = false;
    this.scene.remove(c.mesh);
    c.mesh.geometry.dispose();
    c.cutMat.dispose();
  }

  /**
   * Restores every sliced monolith back to its original intact geometry & clears all fallen upper chunks!
   */
  public reset(obstacles: BoxObstacle[]): void {
    for (const c of this.chunks) {
      this.disposeChunk(c);
    }
    this.chunks = [];
    this.activeGlowObstacles = [];

    for (const obs of obstacles) {
      if (obs.originalGeo) {
        if (obs.mesh.geometry !== obs.originalGeo) {
          obs.mesh.geometry.dispose();
          obs.mesh.geometry = obs.originalGeo;
        }
        if (obs.originalMat) {
          obs.mesh.material = obs.originalMat;
        }
        if (obs.cutGlowMat) {
          obs.cutGlowMat.dispose();
          obs.cutGlowMat = undefined;
        }
        if (obs.originalBox) obs.box.copy(obs.originalBox);
        if (obs.originalCenter) obs.center.copy(obs.originalCenter);
        if (obs.originalSize) obs.size.copy(obs.originalSize);
        obs.slicedCount = 0;
        obs.cutGlowAge = 0;
      }
    }
  }
}

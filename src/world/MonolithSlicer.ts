import * as THREE from 'three';
import { isInsideFreezeZone, type FreezeTimeZone } from '../combat/CursedSpeech';
import { BOOGIE_WOOGIE, type BoogieTargetCandidate } from '../spells/BoogieWoogieConfig.ts';
import type { BoxObstacle } from '../types/game';
import type { DestructionSystem } from './DestructionSystem';
import type { AudioSystem } from '../engine/AudioSystem';
import { applyBeamHoleShader } from './BeamHoleShader';

interface SlicedBuildingChunk {
  mesh: THREE.Mesh;
  obs: BoxObstacle;
  cutMat: THREE.MeshStandardMaterial;
  vel: THREE.Vector3;
  slideVel: THREE.Vector3;
  angVel: THREE.Vector3;
  pauseTimer: number;
  age: number;
  hasLanded: boolean;
  settled: boolean;
  boogieCrushArmed?: boolean;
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
 * Works on any BoxGeometry AND recursively on already-sliced geometries AND dynamic falling chunks,
 * so EVERY piece of rock remains 100% SOLID and can be sliced over and over again!
 */
export function sliceGeometryByLocalPlane(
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
      pushTri(upperOuter, v0, i01, i02);
      pushTri(lowerOuter, v1, v2, i02);
      pushTri(lowerOuter, v1, i02, i01);
    } else {
      pushTri(lowerOuter, v0, i01, i02);
      pushTri(upperOuter, v1, v2, i02);
      pushTri(upperOuter, v1, i02, i01);
    }
  }

  if (lowerOuter.length < 9 || upperOuter.length < 9 || capPoints.length < 3) {
    return null;
  }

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

  const center = new THREE.Vector3();
  for (const p of uniqueCap) center.add(p);
  center.divideScalar(uniqueCap.length);

  const refAxis = Math.abs(n.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
  const uAxis = new THREE.Vector3().crossVectors(refAxis, n).normalize();
  const vAxis = new THREE.Vector3().crossVectors(n, uAxis).normalize();

  uniqueCap.sort((p1, p2) => {
    const a1 = Math.atan2(p1.clone().sub(center).dot(vAxis), p1.clone().sub(center).dot(uAxis));
    const a2 = Math.atan2(p2.clone().sub(center).dot(vAxis), p2.clone().sub(center).dot(uAxis));
    return a1 - a2;
  });

  const lowerCap: number[] = [];
  const upperCap: number[] = [];
  for (let i = 0; i < uniqueCap.length; i++) {
    const pA = uniqueCap[i];
    const pB = uniqueCap[(i + 1) % uniqueCap.length];
    pushTri(lowerCap, center, pA, pB);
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
    geo.addGroup(0, outerVertCount, 0); // Group 0: Solid rock material
    geo.addGroup(outerVertCount, capVertCount, 1); // Group 1: Molten golden-amber cut face!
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
  private readonly pulverizedMonoliths = new Set<BoxObstacle>();
  private readonly erasedObstacles: Array<{ obstacle: BoxObstacle; parent: THREE.Object3D | null }> = [];
  private timeFreezeZone: FreezeTimeZone | null = null;
  private readonly maxDynamicChunks = 140;

  constructor(scene: THREE.Scene, destruction: DestructionSystem, audio: AudioSystem) {
    this.scene = scene;
    this.destruction = destruction;
    this.audio = audio;
  }

  private createMoltenCutMaterial(): THREE.MeshStandardMaterial {
    // DoubleSide guarantees zero backface transparency from any camera or slice angle!
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffd24a,
      emissive: 0xff9e1c,
      emissiveIntensity: 2.45,
      roughness: 0.35,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });
    // A Hollow Purple tunnel must survive Dismantle / World Cut: without this
    // the fresh cross-section cap seals the opening and the wall looks solid.
    applyBeamHoleShader(mat);
    return mat;
  }

  /**
   * Slices EVERY solid monolith, Titanic rock, AND previously-sliced chunk crossed by the Dismantle blade!
   * - Lower half remains 100% SOLID (updated Box3 + OBB) and can be sliced again!
   * - Detached Upper half is REGISTERED AS A SOLID OBSTACLE in `obstacles` so it NEVER turns into a ghost,
   *   blocks players/boss/projectiles cleanly, stays permanently on the arena floor, and CAN BE SLICED AGAIN!
   */
  public sliceObstaclesAlongBlade(
    obstacles: BoxObstacle[],
    rayOrigin: THREE.Vector3,
    rayDir: THREE.Vector3,
    planeNormalWorld: THREE.Vector3,
    maxDistance = 440,
    halfWidth = 60,
    maxSlices = 12
  ): DismantleSliceSummary {
    const dir = rayDir.clone().normalize();
    const nWorld = planeNormalWorld.clone().normalize();
    if (nWorld.y < 0) nWorld.negate();

    const rightAxis = new THREE.Vector3().crossVectors(dir, nWorld).normalize();
    const slicePoints: THREE.Vector3[] = [];
    let slicedCount = 0;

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

    // Snapshot count so newly-spawned upper chunks from THIS same cast aren't double-sliced in the same frame
    const initialObsCount = obstacles.length;
    for (let i = 0; i < initialObsCount; i++) {
      const obs = obstacles[i];
      if (obs.intact === false || !obs.mesh.visible) continue;
      if ((obs.slicedCount ?? 0) >= 6) continue;

      // Require minimum size so tiny rubble shards don't endlessly divide
      if (Math.max(obs.size.x, obs.size.y, obs.size.z) < 4.2) continue;

      const toCenter = obs.center.clone().sub(rayOrigin);
      const fwd = toCenter.dot(dir);
      const boundingRad = obs.size.length() * 0.5;
      if (fwd + boundingRad < 2.0 || fwd - boundingRad > maxDistance) continue;

      const lateral = Math.abs(toCenter.dot(rightAxis));
      if (lateral - boundingRad > halfWidth) continue;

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

      if (minD < -1.35 && maxD > 1.35) {
        candidates.push({ obs, forwardDist: fwd });
      }
    }

    candidates.sort((a, b) => a.forwardDist - b.forwardDist);
    const maxSlicesPerCast = Math.min(candidates.length, maxSlices);

    for (let i = 0; i < maxSlicesPerCast; i++) {
      const { obs, forwardDist } = candidates[i];
      const mesh = obs.mesh;
      mesh.updateMatrixWorld(true);

      const invMat = new THREE.Matrix4().copy(mesh.matrixWorld).invert();
      const planePtLocal = rayOrigin.clone().applyMatrix4(invMat);
      const normalMat = new THREE.Matrix3().getNormalMatrix(invMat);
      const planeNormalLocal = nWorld.clone().applyMatrix3(normalMat).normalize();

      const result = sliceGeometryByLocalPlane(mesh.geometry, planePtLocal, planeNormalLocal);
      if (!result) continue;

      // Preserve original intact geometry & box on first slice for clean Reset Arena
      if (!obs.isSlicedChunk) {
        if (!obs.originalGeo) {
          obs.originalGeo = mesh.geometry;
          obs.originalMat = mesh.material;
          obs.originalBox = obs.box.clone();
          obs.originalCenter = obs.center.clone();
          obs.originalSize = obs.size.clone();
        } else {
          mesh.geometry.dispose();
        }
      } else {
        // Re-slicing a dynamic chunk! Dispose its previous sliced mesh geometry cleanly
        mesh.geometry.dispose();
      }

      const rawBase = obs.originalMat ?? mesh.material;
      const baseMat = Array.isArray(rawBase) ? rawBase[0] : rawBase;
      const lowerCutMat = this.createMoltenCutMaterial();
      const upperCutMat = this.createMoltenCutMaterial();

      if (obs.cutGlowMat) {
        obs.cutGlowMat.dispose();
      }
      obs.cutGlowMat = lowerCutMat;
      obs.cutGlowAge = 0;
      obs.slicedCount = (obs.slicedCount ?? 0) + 1;
      if (!this.activeGlowObstacles.includes(obs)) {
        this.activeGlowObstacles.push(obs);
      }

      // If we re-sliced a dynamic chunk, also update its chunk glow material reference & wake it slightly!
      if (obs.isSlicedChunk) {
        const parentChunk = this.chunks.find((ch) => ch.obs === obs);
        if (parentChunk) {
          parentChunk.cutMat = lowerCutMat;
          parentChunk.age = 0;
        }
      }

      // 1. Update Standing/Lower Solid Half (exact updated Box3 & geometry!)
      mesh.geometry = result.lowerGeo;
      mesh.material = [baseMat, lowerCutMat];
      mesh.updateMatrixWorld(true);
      obs.box.setFromObject(mesh);
      obs.box.getCenter(obs.center);
      obs.box.getSize(obs.size);

      // 2. Spawn Detached Upper Half as a 100% SOLID, SLICEABLE Dynamic Obstacle!
      const upperGeo = result.upperGeo;
      upperGeo.computeBoundingBox();
      const uBox = upperGeo.boundingBox!;
      const uLocalCenter = new THREE.Vector3();
      uBox.getCenter(uLocalCenter);

      // Recenter upperGeo vertices around its mass centroid so tumbling pivots naturally
      upperGeo.translate(-uLocalCenter.x, -uLocalCenter.y, -uLocalCenter.z);
      upperGeo.computeBoundingBox();
      upperGeo.computeBoundingSphere();

      const worldCentroid = uLocalCenter.clone().applyMatrix4(mesh.matrixWorld);
      const cutWorldPoint = result.capCenterLocal.clone().applyMatrix4(mesh.matrixWorld);
      slicePoints.push(cutWorldPoint);

      const upperMesh = new THREE.Mesh(upperGeo, [baseMat, upperCutMat]);
      upperMesh.position.copy(worldCentroid);
      upperMesh.quaternion.copy(mesh.quaternion);
      upperMesh.scale.copy(mesh.scale);
      upperMesh.castShadow = true;
      upperMesh.receiveShadow = true;
      upperMesh.updateMatrixWorld(true);
      this.scene.add(upperMesh);

      const upperWorldBox = new THREE.Box3().setFromObject(upperMesh);
      const upperWorldCenter = new THREE.Vector3();
      const upperWorldSize = new THREE.Vector3();
      upperWorldBox.getCenter(upperWorldCenter);
      upperWorldBox.getSize(upperWorldSize);

      // Register upper chunk into `world.obstacles` so it is ALWAYS SOLID & RE-SLICEABLE!
      const upperObs: BoxObstacle = {
        box: upperWorldBox,
        center: upperWorldCenter,
        size: upperWorldSize,
        mesh: upperMesh,
        intact: true,
        isSlicedChunk: true,
        isRotated: true,
        slicedCount: obs.slicedCount,
        originalMat: baseMat,
        cutGlowMat: upperCutMat,
        cutGlowAge: 0,
      };
      obstacles.push(upperObs);

      // Clean dramatic slide-off vector along cut plane (reference4_Dismantle.mp4!)
      const slideSign = i % 2 === 0 ? 1 : -1;
      const slideDir = dir
        .clone()
        .multiplyScalar(0.55)
        .addScaledVector(rightAxis, slideSign * (0.65 + Math.random() * 0.35))
        .projectOnPlane(nWorld)
        .normalize();

      const slideSpeed = 12.0 + Math.random() * 7.5;
      const slideVel = slideDir.multiplyScalar(slideSpeed);
      const initialVel = slideVel.clone().add(new THREE.Vector3(0, 2.5 + Math.random() * 2.5, 0));

      const tiltAxis = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), slideDir);
      if (tiltAxis.lengthSq() < 0.01) tiltAxis.set(1, 0, 0);
      tiltAxis.normalize();
      const angVel = tiltAxis.multiplyScalar(0.36 + Math.random() * 0.36);
      angVel.y += (Math.random() - 0.5) * 0.22;

      // Enforce high pool cap gracefully if the player dices half the mountain range!
      if (this.chunks.length >= this.maxDynamicChunks) {
        const oldest = this.chunks.shift();
        if (oldest) this.disposeChunk(oldest, obstacles);
      }

      this.chunks.push({
        mesh: upperMesh,
        obs: upperObs,
        cutMat: upperCutMat,
        vel: initialVel,
        slideVel,
        angVel,
        pauseTimer: 0.14 + Math.min(0.46, Math.max(0, forwardDist) * 0.00028 + i * 0.008),
        age: 0,
        hasLanded: false,
        settled: false,
        active: true,
      });

      this.destruction.spawnSkimDebris(cutWorldPoint, slideVel.clone().multiplyScalar(2.4), 1.45, cutWorldPoint.y);
      slicedCount++;
    }

    return { slicedCount, slicePoints };
  }

  private updateMoltenMaterial(mat: THREE.MeshStandardMaterial, age: number): void {
    // Glowing golden-yellow -> molten orange -> cooled solid dark concrete over ~7s!
    const t = THREE.MathUtils.clamp(age / 7.0, 0, 1);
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
        THREE.MathUtils.lerp(0.48, 0.31, k),
        THREE.MathUtils.lerp(0.12, 0.35, k)
      );
      mat.emissive.setRGB(
        THREE.MathUtils.lerp(1.0, 0.03, k),
        THREE.MathUtils.lerp(0.34, 0.02, k),
        0.02
      );
      mat.emissiveIntensity = THREE.MathUtils.lerp(1.35, 0.0, k);
    }
  }

  public setTimeFreezeZone(zone: FreezeTimeZone | null): void {
    this.timeFreezeZone = zone;
  }

  public update(dt: number): void {
    // 1. Cool molten cut glow on standing lower halves
    for (let i = this.activeGlowObstacles.length - 1; i >= 0; i--) {
      const obs = this.activeGlowObstacles[i];
      if (!obs.cutGlowMat) {
        this.activeGlowObstacles.splice(i, 1);
        continue;
      }
      if (isInsideFreezeZone(this.timeFreezeZone, obs.center)) continue;
      obs.cutGlowAge = (obs.cutGlowAge ?? 0) + dt;
      this.updateMoltenMaterial(obs.cutGlowMat, obs.cutGlowAge);
      if (obs.cutGlowAge >= 7.2) {
        this.activeGlowObstacles.splice(i, 1);
      }
    }

    // 2. Simulate solid dynamic sliced chunks — NEVER fade out or turn into ghosts!
    for (let i = this.chunks.length - 1; i >= 0; i--) {
      const c = this.chunks[i];
      if (!c.active) {
        this.chunks.splice(i, 1);
        continue;
      }
      if (isInsideFreezeZone(this.timeFreezeZone, c.mesh.position, c.obs.size.length() * 0.25)) {
        continue;
      }

      c.age += dt;
      if (c.age <= 7.4) {
        this.updateMoltenMaterial(c.cutMat, c.age);
      }

      if (c.settled) {
        continue;
      }

      if (c.pauseTimer > 0) {
        c.pauseTimer -= dt;
        c.mesh.position.addScaledVector(c.slideVel, dt * 0.16);
      } else {
        c.vel.y -= 30 * dt;
        c.mesh.position.addScaledVector(c.vel, dt);
        c.mesh.rotation.x += c.angVel.x * dt;
        c.mesh.rotation.y += c.angVel.y * dt;
        c.mesh.rotation.z += c.angVel.z * dt;
      }

      // Sync exact world bounding box & lift cleanly so the bottom vertex rests ON y=0 (never sinks!)
      c.mesh.updateMatrixWorld(true);
      c.obs.box.setFromObject(c.mesh);

      if (c.obs.box.min.y < 0) {
        const lift = -c.obs.box.min.y;
        c.mesh.position.y += lift;
        c.mesh.updateMatrixWorld(true);
        c.obs.box.setFromObject(c.mesh);

        if (!c.hasLanded && Math.abs(c.vel.y) > 7.5) {
          c.hasLanded = true;
          const crashPt = new THREE.Vector3(c.mesh.position.x, 0.25, c.mesh.position.z);
          const craterRad = THREE.MathUtils.clamp(c.obs.size.length() * 0.16, 4.5, 11.5);
          this.destruction.spawnCrater(crashPt, new THREE.Vector3(0, 1, 0), craterRad);
          this.audio.playBuildingCollapse(0.78);
        }

        c.vel.y = Math.abs(c.vel.y) * 0.14;
        c.boogieCrushArmed = false;
        if (c.vel.y < 1.8) c.vel.y = 0;
        c.vel.x *= Math.exp(-5.4 * dt);
        c.vel.z *= Math.exp(-5.4 * dt);
        c.angVel.multiplyScalar(Math.exp(-6.2 * dt));

        // Once nearly still on the arena floor, freeze physics while staying 100% SOLID & RE-SLICEABLE!
        if (c.vel.lengthSq() < 0.08 && c.angVel.lengthSq() < 0.008 && c.pauseTimer <= 0) {
          c.vel.set(0, 0, 0);
          c.angVel.set(0, 0, 0);
          c.settled = true;
        }
      }

      c.obs.box.getCenter(c.obs.center);
      c.obs.box.getSize(c.obs.size);
    }
  }

  private disposeChunk(chunk: SlicedBuildingChunk, obstacles?: BoxObstacle[]): void {
    chunk.active = false;
    this.scene.remove(chunk.mesh);
    chunk.mesh.geometry.dispose();
    chunk.cutMat.dispose();
    if (obstacles) {
      const idx = obstacles.indexOf(chunk.obs);
      if (idx !== -1) obstacles.splice(idx, 1);
    }
  }

  /** Remove real cover, not just its render mesh. Dynamic slices must also
   * leave the simulation; an original monolith is restored on arena reset. */
  public pulverize(obstacle: BoxObstacle, obstacles: BoxObstacle[]): void {
    if (obstacle.intact === false) return;
    obstacle.intact = false;
    obstacle.mesh.visible = false;
    const glow = this.activeGlowObstacles.indexOf(obstacle);
    if (glow >= 0) this.activeGlowObstacles.splice(glow, 1);
    const index = this.chunks.findIndex(chunk => chunk.obs === obstacle);
    if (index >= 0) {
      this.disposeChunk(this.chunks[index], obstacles);
      this.chunks.splice(index, 1);
    } else {
      this.pulverizedMonoliths.add(obstacle);
    }
  }

  /**
   * Completely erases an obstacle and its existence from the arena (detaches from scene & removes collider).
   */
  public eraseFromArena(obstacle: BoxObstacle, obstacles: BoxObstacle[]): void {
    if (obstacle.intact === false && !obstacles.includes(obstacle)) return;
    obstacle.intact = false;
    const glow = this.activeGlowObstacles.indexOf(obstacle);
    if (glow >= 0) this.activeGlowObstacles.splice(glow, 1);
    const chunkIndex = this.chunks.findIndex(chunk => chunk.obs === obstacle);
    if (chunkIndex >= 0 || obstacle.isSlicedChunk) {
      if (chunkIndex >= 0) {
        this.disposeChunk(this.chunks[chunkIndex], obstacles);
        this.chunks.splice(chunkIndex, 1);
      } else {
        obstacle.mesh.parent?.remove(obstacle.mesh);
        obstacle.mesh.geometry.dispose();
        if (obstacle.cutGlowMat) obstacle.cutGlowMat.dispose();
        const idx = obstacles.indexOf(obstacle);
        if (idx >= 0) obstacles.splice(idx, 1);
      }
      return;
    }
    const parent = obstacle.mesh.parent ?? this.scene;
    obstacle.mesh.removeFromParent();
    const obsIdx = obstacles.indexOf(obstacle);
    if (obsIdx >= 0) obstacles.splice(obsIdx, 1);
    this.erasedObstacles.push({ obstacle, parent });
  }

  /**
   * Restores every monolith back to its original pristine un-sliced geometry and removes all dynamic chunks!
   */
  public reset(obstacles: BoxObstacle[]): void {
    this.timeFreezeZone = null;
    for (let i = 0; i < this.chunks.length; i++) {
      this.disposeChunk(this.chunks[i], obstacles);
    }
    this.chunks = [];
    this.activeGlowObstacles = [];
    for (const obs of this.pulverizedMonoliths) {
      obs.intact = true;
      obs.mesh.visible = true;
    }
    this.pulverizedMonoliths.clear();
    for (const { obstacle, parent } of this.erasedObstacles) {
      obstacle.intact = true;
      obstacle.mesh.visible = true;
      if (obstacle.maxHp !== undefined) obstacle.hp = obstacle.maxHp;
      if (parent && !obstacle.mesh.parent) parent.add(obstacle.mesh);
      if (!obstacles.includes(obstacle)) obstacles.push(obstacle);
    }
    this.erasedObstacles.length = 0;

    for (let i = obstacles.length - 1; i >= 0; i--) {
      const obs = obstacles[i];
      if (obs.isSlicedChunk) {
        this.scene.remove(obs.mesh);
        obs.mesh.geometry.dispose();
        if (obs.cutGlowMat) obs.cutGlowMat.dispose();
        obstacles.splice(i, 1);
        continue;
      }
      if (obs.originalGeo) {
        obs.mesh.geometry.dispose();
        obs.mesh.geometry = obs.originalGeo;
        if (obs.originalMat) obs.mesh.material = obs.originalMat;
        if (obs.cutGlowMat) {
          obs.cutGlowMat.dispose();
          obs.cutGlowMat = undefined;
        }
        if (obs.originalBox) obs.box.copy(obs.originalBox);
        if (obs.originalCenter) obs.center.copy(obs.originalCenter);
        if (obs.originalSize) obs.size.copy(obs.originalSize);
        obs.originalGeo = undefined;
        obs.originalMat = undefined;
        obs.originalBox = undefined;
        obs.originalCenter = undefined;
        obs.originalSize = undefined;
        obs.slicedCount = 0;
        obs.cutGlowAge = 0;
      }
    }
  }

  /** Exposes dynamic sliced monolith chunks (residually imbued with Cursed Energy) for Boogie Woogie swaps! */
  public collectBoogieChunks(): BoogieTargetCandidate[] {
    const out: BoogieTargetCandidate[] = [];
    for (let i = 0; i < this.chunks.length; i++) {
      const c = this.chunks[i];
      if (!c.active || c.obs.intact === false) continue;
      out.push({
        id: `slab_${c.obs.mesh.uuid}`,
        kind: 'rubble',
        label: 'SLICED SLAB',
        pos: c.obs.center.clone(),
        radius: Math.max(1.8, Math.min(c.obs.size.x, c.obs.size.z) * 0.5),
        applySwap: (newPos) => {
          const safeY = Math.max(c.obs.size.y * 0.5, newPos.y);
          c.obs.center.set(newPos.x, safeY, newPos.z);
          c.mesh.position.copy(c.obs.center);
          c.mesh.updateMatrixWorld(true);
          c.obs.box.setFromCenterAndSize(c.obs.center, c.obs.size);
          if (safeY > c.obs.size.y * 0.5 + 1.5) {
            c.settled = false;
            c.hasLanded = false;
            c.pauseTimer = 0.02;
            c.vel.set(0, -BOOGIE_WOOGIE.guillotineSlamSpeed, 0);
            c.boogieCrushArmed = true;
          }
        },
      });
    }
    return out;
  }

  /**
   * 530,000 IQ Monolith Guillotine Crush:
   * When a severed monolith slab is Boogie-swapped above the Boss's head,
   * its cursed downward drop crushes the Boss on contact for massive physical damage & stagger!
   */
  public sweepBossGuillotineCrush(
    bossPos: THREE.Vector3,
    bossRadius: number
  ): { point: THREE.Vector3; damage: number } | null {
    for (let i = 0; i < this.chunks.length; i++) {
      const c = this.chunks[i];
      if (!c.active || !c.boogieCrushArmed || c.settled || c.obs.intact === false) continue;
      if (c.vel.y > -2) continue;
      const expanded = c.obs.box.clone().expandByScalar(bossRadius + 1.15);
      if (expanded.containsPoint(bossPos)) {
        c.boogieCrushArmed = false;
        const massBonus = THREE.MathUtils.clamp(c.obs.size.length() * 0.55, 0, 22);
        const damage = Math.round(BOOGIE_WOOGIE.guillotineBaseDamage + massBonus);
        const hitPt = bossPos.clone().lerp(c.obs.center, 0.45);
        this.destruction.spawnDust(hitPt, new THREE.Vector3(0, 6, 0), 2.5, 9.5, 0.65, 0.55);
        this.audio.playBuildingCollapse(0.92);
        return { point: hitPt, damage };
      }
    }
    return null;
  }
}

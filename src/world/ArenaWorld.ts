import * as THREE from 'three';
import type { BoxObstacle, RayHit } from '../types/game';

export class ArenaWorld {
  public readonly arenaHalfSize = 260;
  public readonly obstacles: BoxObstacle[] = [];
  private skyMesh: THREE.Mesh;
  private skyMat: THREE.ShaderMaterial;

  constructor(scene: THREE.Scene, isMobile = false) {
    // 1. Crisp Daylight Lighting matching reference.mp4 & reference2.mp4
    const hemi = new THREE.HemisphereLight(0xcfe4ff, 0x676f7d, 0.94);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff7ec, 1.6);
    sun.position.set(110, 185, 85);
    sun.castShadow = true;
    const shadowSize = isMobile ? 1024 : 2048;
    sun.shadow.mapSize.set(shadowSize, shadowSize);
    sun.shadow.camera.near = 15;
    sun.shadow.camera.far = 560;
    const d = 220;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0005;
    scene.add(sun);

    scene.fog = new THREE.FogExp2(0x9ab5d4, 0.00125);

    // 2. Large Procedural Anime Cumulus Skybox Dome
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        varying vec3 vWorldDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 5; i++) {
            v += a * noise(p);
            p = rot * p * 2.03 + vec2(13.2, 7.7);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float y = dir.y;

          vec3 seaCol = vec3(0.22, 0.36, 0.54);
          vec3 horizonCol = vec3(0.72, 0.83, 0.95);
          vec3 midSky = vec3(0.29, 0.49, 0.77);
          vec3 zenithCol = vec3(0.17, 0.35, 0.65);

          vec3 sky;
          if (y < 0.032) {
            // Crisp deep blue ocean horizon strip matching reference.mp4 & reference2.mp4!
            sky = mix(seaCol * 0.86, seaCol, smoothstep(-0.22, 0.032, y));
          } else {
            float skyY = (y - 0.032) / 0.968;
            sky = mix(horizonCol, midSky, smoothstep(0.0, 0.24, skyY));
            sky = mix(sky, zenithCol, smoothstep(0.24, 0.85, skyY));

            vec2 cloudUv = dir.xz / (skyY + 0.16) * 0.68 + vec2(uTime * 0.008, uTime * 0.004);
            float n1 = fbm(cloudUv * 1.45);
            float n2 = fbm(cloudUv * 2.9 - vec2(uTime * 0.012, 0.0));
            float cloudShape = n1 * 0.72 + n2 * 0.28;
            float cloudMask = smoothstep(0.48, 0.70, cloudShape) * smoothstep(0.01, 0.12, skyY);

            float shade = smoothstep(0.45, 0.80, n1);
            vec3 cloudCol = mix(vec3(0.72, 0.80, 0.90), vec3(0.99, 0.99, 1.0), shade);
            sky = mix(sky, cloudCol, cloudMask * 0.94);
          }

          vec3 sunDir = normalize(vec3(0.48, 0.76, 0.38));
          float sunDot = max(0.0, dot(dir, sunDir));
          sky += vec3(1.0, 0.96, 0.86) * pow(sunDot, 28.0) * 0.32;

          gl_FragColor = vec4(sky, 1.0);
        }
      `,
    });

    this.skyMesh = new THREE.Mesh(new THREE.SphereGeometry(950, 32, 20), this.skyMat);
    scene.add(this.skyMesh);

    // 3. Expansive 520m x 520m Clean Gridded Arena Floor
    const floorTex = this.createGridTexture();
    const floorGeo = new THREE.PlaneGeometry(this.arenaHalfSize * 2, this.arenaHalfSize * 2);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.88,
      metalness: 0.04,
      color: 0xded9d2,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // 4. Grand-Scale Brutalist Monolith Arena Layout
    this.buildMonoliths(scene);
  }

  private createGridTexture(): THREE.CanvasTexture {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = '#d8d3cb';
    ctx.fillRect(0, 0, size, size);

    ctx.fillStyle = 'rgba(0,0,0,0.018)';
    for (let i = 0; i < 600; i++) {
      ctx.fillRect(Math.random() * size, Math.random() * size, 2, 2);
    }

    ctx.strokeStyle = 'rgba(70, 76, 88, 0.22)';
    ctx.lineWidth = 2;
    const step = size / 4;
    for (let i = 0; i <= 4; i++) {
      const p = i * step;
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(55, 62, 74, 0.34)';
    ctx.lineWidth = 4;
    ctx.strokeRect(0, 0, size, size);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(64, 64);
    tex.anisotropy = 8;
    return tex;
  }

  private buildMonoliths(scene: THREE.Scene): void {
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x454c59,
      roughness: 0.78,
      metalness: 0.08,
    });
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x343b46,
      roughness: 0.82,
      metalness: 0.06,
    });

    const addBox = (
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      mat: THREE.Material = baseMat
    ): THREE.Mesh => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y + h * 0.5, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);

      const box = new THREE.Box3().setFromObject(mesh);
      this.obstacles.push({
        box,
        center: new THREE.Vector3(x, y + h * 0.5, z),
        size: new THREE.Vector3(w, h, d),
        mesh,
      });
      return mesh;
    };

    // Monumental signature towers & cantilevered overhang (matching reference2.mp4 scale!)
    addBox(0, 0, -112, 26, 48, 22, baseMat);
    addBox(-19, 36, -112, 22, 20, 22, darkMat); // Giant cantilevered cube overhang
    addBox(64, 0, -96, 22, 76, 22, baseMat);
    addBox(-68, 0, -84, 24, 62, 24, darkMat);

    // Wide open central combat floor (so player & boss can rocket 80-120m across ground!)
    // Mid-perimeter & outer monumental towers + low stepped platforms
    const specs: [number, number, number, number, number, number, boolean][] = [
      // Mid-flank towers & cover blocks
      [-52, 0, -28, 24, 34, 20, darkMat === darkMat],
      [-52, 0, -10, 24, 9, 16, true], // Low ledge in front of left monolith
      [54, 0, -34, 18, 32, 18, false],
      [34, 0, -64, 15, 14, 15, true],
      [-34, 0, -68, 16, 18, 16, false],
      [36, 0, 12, 16, 12, 16, true],
      [-42, 0, 28, 18, 15, 18, false],
      // Low stepped blocks for dramatic aerial skimming
      [22, 0, -18, 11, 7.5, 11, false],
      [-26, 0, 8, 12, 8, 12, true],
      [18, 0, 44, 14, 10, 14, false],
      // Grand outer skyline monoliths
      [-115, 0, -72, 28, 68, 26, false],
      [-122, 0, 16, 26, 52, 26, true],
      [-98, 0, 92, 30, 64, 28, false],
      [112, 0, -54, 28, 66, 28, true],
      [120, 0, 32, 24, 48, 24, false],
      [94, 0, 104, 28, 72, 26, true],
      [0, 0, 122, 34, 38, 24, false],
      [-48, 0, 108, 22, 28, 22, true],
      [48, 0, 96, 20, 24, 20, false],
      [-86, 0, -135, 32, 54, 26, true],
      [88, 0, -140, 30, 58, 28, false],
    ];

    for (const [x, y, z, w, h, d, isDark] of specs) {
      addBox(x, y, z, w, h, d, isDark ? darkMat : baseMat);
    }

    // Iconic angled/pitched-roof concrete prism monoliths (reference.mp4 f76-f190 silhouette!)
    const gableGeo = new THREE.CylinderGeometry(0, 1, 1, 4);
    const gableSpecs: [number, number, number, number, number][] = [
      [34, 14, -64, 15, 10],
      [-42, 15, 28, 18, 12],
      [48, 24, 96, 20, 14],
      [-74, 0, -48, 20, 16],
      [78, 0, -12, 22, 18],
    ];
    for (const [x, y, z, w, h] of gableSpecs) {
      const roof = new THREE.Mesh(gableGeo, darkMat);
      roof.position.set(x, y + h * 0.5, z);
      roof.rotation.y = Math.PI * 0.25;
      roof.scale.set(w * 0.72, h, w * 0.72);
      roof.castShadow = true;
      roof.receiveShadow = true;
      scene.add(roof);
    }

    // Visual-only giant tilted monoliths on distant horizon (reference.mp4 silhouette)
    const tiltedSpecs: [number, number, number, number, number, number, number][] = [
      [-155, 22, -32, 24, 58, 24, 0.24],
      [158, 26, -86, 24, 68, 24, -0.2],
      [-58, 18, -162, 28, 42, 28, 0.34],
      [62, 20, 152, 26, 48, 26, -0.26],
    ];
    for (const [x, y, z, w, h, d, rz] of tiltedSpecs) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), darkMat);
      m.position.set(x, y, z);
      m.rotation.z = rz;
      m.castShadow = true;
      m.receiveShadow = true;
      scene.add(m);
    }
  }

  public update(dt: number): void {
    this.skyMat.uniforms.uTime.value += dt;
  }

  /**
   * Finds the highest walkable/skiddable horizontal surface (arena floor OR monolith rooftop!)
   * within `maxDrop` meters below `pos`. Enables rooftop skidding & edge rubble cascades (reference2.mp4 f28-f68!).
   */
  public sampleGroundSurfaceHeight(
    pos: THREE.Vector3,
    maxDrop = 5.2
  ): { y: number; onObstacleRoof: boolean } | null {
    let bestY = -1;
    let onRoof = false;

    if (pos.y <= maxDrop) {
      bestY = 0;
    }

    const margin = 1.35;
    for (let i = 0; i < this.obstacles.length; i++) {
      const b = this.obstacles[i].box;
      if (
        pos.x >= b.min.x - margin &&
        pos.x <= b.max.x + margin &&
        pos.z >= b.min.z - margin &&
        pos.z <= b.max.z + margin
      ) {
        const roofY = b.max.y;
        const gap = pos.y - roofY;
        if (gap >= -0.75 && gap <= maxDrop && roofY > bestY) {
          bestY = roofY;
          onRoof = true;
        }
      }
    }

    if (bestY < 0) return null;
    return { y: bestY, onObstacleRoof: onRoof };
  }

  /**
   * Section 2.3A: Finds the nearest vertical monolith wall face within `maxDist` meters of `pos`.
   * Powers responsive Wall-Kick Recovery Dashes off monolith walls!
   */
  public findNearestWall(
    pos: THREE.Vector3,
    maxDist = 4.0
  ): { point: THREE.Vector3; normal: THREE.Vector3; distance: number } | null {
    let bestDist = maxDist;
    let bestPoint: THREE.Vector3 | null = null;
    let bestNormal: THREE.Vector3 | null = null;

    const closest = new THREE.Vector3();
    for (let i = 0; i < this.obstacles.length; i++) {
      const b = this.obstacles[i].box;
      // Only consider vertical walls alongside the player's altitude
      if (pos.y < b.min.y - 0.5 || pos.y > b.max.y + 0.8) continue;

      b.clampPoint(pos, closest);
      const dx = pos.x - closest.x;
      const dz = pos.z - closest.z;
      const horizDist = Math.hypot(dx, dz);
      // Skip if directly above roof or too far
      if (horizDist < 0.001 || horizDist >= bestDist) continue;
      if (Math.abs(pos.y - closest.y) > 1.6) continue;

      // Determine crisp cardinal face normal
      const n = new THREE.Vector3();
      if (Math.abs(dx) >= Math.abs(dz)) {
        n.set(dx > 0 ? 1 : -1, 0, 0);
      } else {
        n.set(0, 0, dz > 0 ? 1 : -1);
      }
      bestDist = horizDist;
      bestPoint = closest.clone();
      bestNormal = n;
    }

    if (!bestPoint || !bestNormal) return null;
    return { point: bestPoint, normal: bestNormal, distance: bestDist };
  }

  public resolveSphereCollision(
    pos: THREE.Vector3,
    vel: THREE.Vector3,
    radius: number,
    outNormal?: THREE.Vector3
  ): boolean {
    let collided = false;
    const hitNormal = new THREE.Vector3();

    if (pos.y < radius) {
      pos.y = radius;
      if (vel.y < 0) vel.y = 0;
      hitNormal.set(0, 1, 0);
      collided = true;
    }

    const maxBound = this.arenaHalfSize - 14;
    if (pos.y > 165) {
      pos.y = 165;
      if (vel.y > 0) vel.y = 0;
    }
    if (pos.x < -maxBound) {
      pos.x = -maxBound;
      if (vel.x < 0) vel.x = 0;
      hitNormal.set(1, 0, 0);
      collided = true;
    } else if (pos.x > maxBound) {
      pos.x = maxBound;
      if (vel.x > 0) vel.x = 0;
      hitNormal.set(-1, 0, 0);
      collided = true;
    }
    if (pos.z < -maxBound) {
      pos.z = -maxBound;
      if (vel.z < 0) vel.z = 0;
      hitNormal.set(0, 0, 1);
      collided = true;
    } else if (pos.z > maxBound) {
      pos.z = maxBound;
      if (vel.z > 0) vel.z = 0;
      hitNormal.set(0, 0, -1);
      collided = true;
    }

    const closest = new THREE.Vector3();
    const diff = new THREE.Vector3();
    for (let i = 0; i < this.obstacles.length; i++) {
      const b = this.obstacles[i].box;
      b.clampPoint(pos, closest);
      diff.subVectors(pos, closest);
      const distSq = diff.lengthSq();
      if (distSq < radius * radius) {
        if (distSq > 1e-6) {
          const dist = Math.sqrt(distSq);
          diff.divideScalar(dist);
          pos.addScaledVector(diff, radius - dist);
          const vn = vel.dot(diff);
          if (vn < 0) {
            vel.addScaledVector(diff, -vn);
          }
          hitNormal.copy(diff);
        } else {
          const dxMin = Math.abs(pos.x - b.min.x);
          const dxMax = Math.abs(b.max.x - pos.x);
          const dyMax = Math.abs(b.max.y - pos.y);
          const dzMin = Math.abs(pos.z - b.min.z);
          const dzMax = Math.abs(b.max.z - pos.z);
          const minPen = Math.min(dxMin, dxMax, dyMax, dzMin, dzMax);
          if (minPen === dyMax) {
            pos.y = b.max.y + radius;
            hitNormal.set(0, 1, 0);
          } else if (minPen === dxMin) {
            pos.x = b.min.x - radius;
            hitNormal.set(-1, 0, 0);
          } else if (minPen === dxMax) {
            pos.x = b.max.x + radius;
            hitNormal.set(1, 0, 0);
          } else if (minPen === dzMin) {
            pos.z = b.min.z - radius;
            hitNormal.set(0, 0, -1);
          } else {
            pos.z = b.max.z + radius;
            hitNormal.set(0, 0, 1);
          }
        }
        collided = true;
      }
    }

    if (collided && outNormal) {
      outNormal.copy(hitNormal);
    }
    return collided;
  }

  public raycast(origin: THREE.Vector3, dir: THREE.Vector3, maxDist: number): RayHit | null {
    let bestDist = maxDist;
    let hitNormal: THREE.Vector3 | null = null;
    let isGround = false;

    if (dir.y < -1e-5 && origin.y >= 0) {
      const t = -origin.y / dir.y;
      if (t >= 0 && t < bestDist) {
        bestDist = t;
        hitNormal = new THREE.Vector3(0, 1, 0);
        isGround = true;
      }
    }

    const invX = Math.abs(dir.x) > 1e-6 ? 1 / dir.x : 1e9;
    const invY = Math.abs(dir.y) > 1e-6 ? 1 / dir.y : 1e9;
    const invZ = Math.abs(dir.z) > 1e-6 ? 1 / dir.z : 1e9;

    for (let i = 0; i < this.obstacles.length; i++) {
      const b = this.obstacles[i].box;
      const t1 = (b.min.x - origin.x) * invX;
      const t2 = (b.max.x - origin.x) * invX;
      const t3 = (b.min.y - origin.y) * invY;
      const t4 = (b.max.y - origin.y) * invY;
      const t5 = (b.min.z - origin.z) * invZ;
      const t6 = (b.max.z - origin.z) * invZ;

      const tminX = Math.min(t1, t2);
      const tmaxX = Math.max(t1, t2);
      const tminY = Math.min(t3, t4);
      const tmaxY = Math.max(t3, t4);
      const tminZ = Math.min(t5, t6);
      const tmaxZ = Math.max(t5, t6);

      const tmin = Math.max(tminX, tminY, tminZ);
      const tmax = Math.min(tmaxX, tmaxY, tmaxZ);

      if (tmax >= 0 && tmin <= tmax && tmin >= 0 && tmin < bestDist) {
        bestDist = tmin;
        isGround = false;
        if (tmin === tminX) {
          hitNormal = new THREE.Vector3(dir.x > 0 ? -1 : 1, 0, 0);
        } else if (tmin === tminY) {
          hitNormal = new THREE.Vector3(0, dir.y > 0 ? -1 : 1, 0);
        } else {
          hitNormal = new THREE.Vector3(0, 0, dir.z > 0 ? -1 : 1);
        }
      }
    }

    if (!hitNormal) return null;
    return {
      point: origin.clone().addScaledVector(dir, bestDist),
      normal: hitNormal,
      distance: bestDist,
      isGround,
    };
  }
}

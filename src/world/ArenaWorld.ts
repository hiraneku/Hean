import * as THREE from 'three';
import type { BoxObstacle, RayHit } from '../types/game';

export class ArenaWorld {
  public readonly arenaHalfSize = 140;
  public readonly obstacles: BoxObstacle[] = [];
  private skyMesh: THREE.Mesh;
  private skyMat: THREE.ShaderMaterial;

  constructor(scene: THREE.Scene, isMobile = false) {
    // 1. Directional Sun + Hemisphere Ambient matching reference crisp daylight
    const hemi = new THREE.HemisphereLight(0xcde2ff, 0x6b7280, 0.92);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff7eb, 1.55);
    sun.position.set(68, 115, 52);
    sun.castShadow = true;
    const shadowSize = isMobile ? 1024 : 2048;
    sun.shadow.mapSize.set(shadowSize, shadowSize);
    sun.shadow.camera.near = 10;
    sun.shadow.camera.far = 320;
    const d = 125;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0005;
    scene.add(sun);

    // Subtle distance atmospheric fog matching anime sky horizon
    scene.fog = new THREE.FogExp2(0x9ab5d4, 0.0021);

    // 2. Procedural Anime Cumulus Cloud Skybox Dome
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

          // Deep ocean-slate band below horizon (exact match to reference2.mp4)
          vec3 seaCol = vec3(0.24, 0.38, 0.54);
          vec3 horizonCol = vec3(0.68, 0.80, 0.93);
          vec3 midSky = vec3(0.28, 0.48, 0.76);
          vec3 zenithCol = vec3(0.16, 0.34, 0.64);

          vec3 sky;
          if (y < 0.0) {
            sky = mix(seaCol * 0.85, seaCol, smoothstep(-0.25, 0.0, y));
          } else {
            sky = mix(horizonCol, midSky, smoothstep(0.0, 0.28, y));
            sky = mix(sky, zenithCol, smoothstep(0.25, 0.85, y));

            // Layered drifting anime cumulus clouds
            vec2 cloudUv = dir.xz / (y + 0.16) * 0.68 + vec2(uTime * 0.008, uTime * 0.004);
            float n1 = fbm(cloudUv * 1.45);
            float n2 = fbm(cloudUv * 2.9 - vec2(uTime * 0.012, 0.0));
            float cloudShape = n1 * 0.72 + n2 * 0.28;
            float cloudMask = smoothstep(0.50, 0.72, cloudShape) * smoothstep(0.02, 0.16, y);

            // Bright sunlit tops, soft blue-grey anime underside shadows
            float shade = smoothstep(0.45, 0.80, n1);
            vec3 cloudCol = mix(vec3(0.70, 0.78, 0.88), vec3(0.98, 0.99, 1.0), shade);
            sky = mix(sky, cloudCol, cloudMask * 0.92);
          }

          // Subtle sun glow
          vec3 sunDir = normalize(vec3(0.48, 0.76, 0.38));
          float sunDot = max(0.0, dot(dir, sunDir));
          sky += vec3(1.0, 0.96, 0.86) * pow(sunDot, 28.0) * 0.32;

          gl_FragColor = vec4(sky, 1.0);
        }
      `,
    });

    this.skyMesh = new THREE.Mesh(new THREE.SphereGeometry(520, 32, 20), this.skyMat);
    scene.add(this.skyMesh);

    // 3. Clean Gridded Arena Floor (matching both reference videos)
    const floorTex = this.createGridTexture();
    const floorGeo = new THREE.PlaneGeometry(this.arenaHalfSize * 2, this.arenaHalfSize * 2);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.88,
      metalness: 0.04,
      color: 0xd8dadd,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // 4. Stylized Dark Slate Monolith Arena Layout
    this.buildMonoliths(scene);
  }

  private createGridTexture(): THREE.CanvasTexture {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = '#cfcfd3';
    ctx.fillRect(0, 0, size, size);

    // Subtle concrete grain
    ctx.fillStyle = 'rgba(0,0,0,0.02)';
    for (let i = 0; i < 600; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      ctx.fillRect(x, y, 2, 2);
    }

    // Crisp sub-grid (4x4 per tile)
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

    // Slightly stronger major border
    ctx.strokeStyle = 'rgba(55, 62, 74, 0.34)';
    ctx.lineWidth = 4;
    ctx.strokeRect(0, 0, size, size);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(36, 36);
    tex.anisotropy = 8;
    return tex;
  }

  private createDiagramTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d')!;

    // Dark monolith slate background
    ctx.fillStyle = '#404754';
    ctx.fillRect(0, 0, 1024, 1024);

    // Hand-drawn black ink homage to reference2.mp4 stickman hex-deflection diagram
    ctx.strokeStyle = '#0d1015';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const drawStickman = (cx: number, cy: number, angry: boolean, staffRight: boolean) => {
      // Head
      ctx.beginPath();
      ctx.arc(cx, cy - 115, 42, 0, Math.PI * 2);
      ctx.stroke();

      // Eyes / eyebrows
      ctx.fillStyle = '#0d1015';
      ctx.beginPath();
      ctx.arc(cx - 14, cy - 120, 5, 0, Math.PI * 2);
      ctx.arc(cx + 14, cy - 120, 5, 0, Math.PI * 2);
      ctx.fill();
      if (angry) {
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx - 26, cy - 138);
        ctx.lineTo(cx - 5, cy - 126);
        ctx.moveTo(cx + 26, cy - 138);
        ctx.lineTo(cx + 5, cy - 126);
        ctx.stroke();
        ctx.lineWidth = 14;
      }

      // Body
      ctx.beginPath();
      ctx.moveTo(cx, cy - 73);
      ctx.lineTo(cx, cy + 55);
      ctx.stroke();

      // Legs
      ctx.beginPath();
      ctx.moveTo(cx, cy + 55);
      ctx.lineTo(cx - 38, cy + 132);
      ctx.moveTo(cx, cy + 55);
      ctx.lineTo(cx + 38, cy + 132);
      ctx.stroke();

      // Arms + Staff
      const sx = staffRight ? cx + 66 : cx - 66;
      ctx.beginPath();
      ctx.moveTo(cx - 42, cy - 22);
      ctx.lineTo(sx, cy - 22);
      ctx.moveTo(sx, cy - 118);
      ctx.lineTo(sx, cy + 95);
      ctx.stroke();
    };

    const drawHex = (hx: number, hy: number, r: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 6;
        const px = hx + Math.cos(a) * r;
        const py = hy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(130, 215, 255, 0.14)';
      ctx.fill();
      ctx.stroke();
    };

    // Defender stickman on left, angry caster on right
    drawStickman(185, 515, false, true);
    drawStickman(845, 515, true, false);

    // 4-cell hexagonal barrier cluster in center
    drawHex(435, 455, 64);
    drawHex(545, 455, 64);
    drawHex(490, 360, 64);
    drawHex(490, 550, 64);

    // Big incoming magic arrow from right
    ctx.beginPath();
    ctx.moveTo(745, 435);
    ctx.lineTo(645, 435);
    ctx.lineTo(645, 405);
    ctx.lineTo(598, 460);
    ctx.lineTo(645, 515);
    ctx.lineTo(645, 485);
    ctx.lineTo(745, 485);
    ctx.closePath();
    ctx.stroke();

    // Deflection bounce arrows spraying off the hex shield
    const drawSmallArrow = (x1: number, y1: number, x2: number, y2: number) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      const ang = Math.atan2(y2 - y1, x2 - x1);
      ctx.lineTo(x2 - Math.cos(ang - 0.55) * 26, y2 - Math.sin(ang - 0.55) * 26);
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - Math.cos(ang + 0.55) * 26, y2 - Math.sin(ang + 0.55) * 26);
      ctx.stroke();
    };
    drawSmallArrow(548, 365, 638, 305);
    drawSmallArrow(548, 565, 638, 640);
    drawSmallArrow(422, 560, 345, 635);

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return tex;
  }

  private buildMonoliths(scene: THREE.Scene): void {
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x454c59,
      roughness: 0.78,
      metalness: 0.08,
    });
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x363d48,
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

    // Diagram Monolith (featured off to the front-left so it's a landmark & cover)
    const diagramTex = this.createDiagramTexture();
    const diagramFaceMat = new THREE.MeshStandardMaterial({
      map: diagramTex,
      roughness: 0.8,
      metalness: 0.05,
    });
    const diagramMats = [baseMat, baseMat, baseMat, baseMat, diagramFaceMat, baseMat];
    addBox(-34, 0, -14, 18, 20, 12, diagramMats as unknown as THREE.Material);
    // Low ledge in front of diagram wall just like reference2.mp4
    addBox(-34, 0, -3, 18, 5.5, 10, darkMat);

    // Tall signature arena monolith towers & cantilevered overhang (inspired by reference2.mp4)
    addBox(36, 0, -48, 13, 38, 13, baseMat);
    addBox(0, 0, -68, 16, 26, 14, baseMat);
    addBox(-11, 20, -68, 14, 12, 14, darkMat); // Cantilevered floating cube overhang!

    // Perimeter & mid-field combat cover towers
    const specs: [number, number, number, number, number, number, boolean][] = [
      // Mid-arena low/medium platforms for skimming & verticality
      [-18, 0, -34, 10, 14, 10, false],
      [22, 0, -24, 9, 18, 9, true],
      [14, 0, -6, 7, 6.5, 7, false],
      [-14, 0, 16, 11, 9, 10, true],
      [24, 0, 18, 12, 16, 12, false],
      // Flanking high monolith clusters
      [-58, 0, -42, 14, 34, 14, false],
      [-46, 0, -56, 18, 19, 14, true],
      [56, 0, -28, 16, 29, 16, true],
      [62, 0, 8, 14, 22, 14, false],
      [-60, 0, 12, 15, 25, 15, true],
      [-52, 0, 48, 18, 32, 16, false],
      [48, 0, 52, 16, 35, 16, true],
      [0, 0, 62, 20, 20, 14, false],
      [-26, 0, 54, 11, 14, 11, true],
      [26, 0, 42, 10, 11, 10, false],
      // Low stepped blocks
      [18, 0, -44, 8, 5, 8, true],
      [-28, 0, -48, 9, 7, 9, false],
      [42, 0, -6, 8, 9, 8, false],
    ];

    for (const [x, y, z, w, h, d, isDark] of specs) {
      addBox(x, y, z, w, h, d, isDark ? darkMat : baseMat);
    }

    // Visual-only tilted monolith prisms on distant flanks for anime dynamism (reference.mp4)
    const tiltedSpecs: [number, number, number, number, number, number, number][] = [
      [-76, 11, -18, 12, 28, 12, 0.22],
      [78, 13, -48, 12, 32, 12, -0.18],
      [-32, 8, -82, 15, 20, 15, 0.35],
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
   * Resolves sphere vs arena floor, walls, and all box monoliths.
   * Returns true if a collision occurred and writes the dominant surface normal.
   */
  public resolveSphereCollision(
    pos: THREE.Vector3,
    vel: THREE.Vector3,
    radius: number,
    outNormal?: THREE.Vector3
  ): boolean {
    let collided = false;
    const hitNormal = new THREE.Vector3();

    // Arena floor
    if (pos.y < radius) {
      pos.y = radius;
      if (vel.y < 0) vel.y = 0;
      hitNormal.set(0, 1, 0);
      collided = true;
    }

    // Arena ceiling & horizontal bounds
    const maxBound = this.arenaHalfSize - 10;
    if (pos.y > 110) {
      pos.y = 110;
      if (vel.y > 0) vel.y = 0;
    }
    if (pos.x < -maxBound) {
      pos.x = -maxBound;
      if (vel.x < 0) vel.x = 0;
    } else if (pos.x > maxBound) {
      pos.x = maxBound;
      if (vel.x > 0) vel.x = 0;
    }
    if (pos.z < -maxBound) {
      pos.z = -maxBound;
      if (vel.z < 0) vel.z = 0;
    } else if (pos.z > maxBound) {
      pos.z = maxBound;
      if (vel.z > 0) vel.z = 0;
    }

    // Monolith AABBs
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
          // Inside box fallback: push out along shallowest axis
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

  /**
   * Fast analytical raycast against floor (y=0) and all monolith AABBs.
   */
  public raycast(origin: THREE.Vector3, dir: THREE.Vector3, maxDist: number): RayHit | null {
    let bestDist = maxDist;
    let hitNormal: THREE.Vector3 | null = null;
    let isGround = false;

    // Ground plane y = 0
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

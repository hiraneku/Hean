import * as THREE from 'three';
import type { ArenaTheme, BoxObstacle, RayHit } from '../types/game';

export class ArenaWorld {
  public readonly arenaHalfSize = 260;
  public readonly obstacles: BoxObstacle[] = [];
  private skyMesh: THREE.Mesh;
  private skyMat: THREE.ShaderMaterial;
  private hemiLight: THREE.HemisphereLight;
  private sunLight: THREE.DirectionalLight;
  private fog: THREE.FogExp2;
  private floorMat: THREE.MeshStandardMaterial;
  // Stage 9 (B3): GPU-animated Theme Ambient Particles (Daylight Motes / Sunset Embers / Eclipse Mana Shards)
  private ambientGeo: THREE.BufferGeometry;
  private ambientMat: THREE.ShaderMaterial;
  private readonly maxAmbientParticles = 240;

  constructor(scene: THREE.Scene, isMobile = false) {
    // 1. Crisp Daylight Lighting matching reference.mp4 & reference2.mp4 (switchable via 4A ArenaTheme!)
    this.hemiLight = new THREE.HemisphereLight(0xcfe4ff, 0x676f7d, 0.94);
    scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff7ec, 1.6);
    this.sunLight.position.set(110, 185, 85);
    this.sunLight.castShadow = true;
    const shadowSize = isMobile ? 1024 : 2048;
    this.sunLight.shadow.mapSize.set(shadowSize, shadowSize);
    this.sunLight.shadow.camera.near = 15;
    this.sunLight.shadow.camera.far = 560;
    const d = 220;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    scene.add(this.sunLight);

    this.fog = new THREE.FogExp2(0x9ab5d4, 0.00125);
    scene.fog = this.fog;

    // 2. Large Procedural Anime Cumulus Skybox Dome (supports Daylight / Sunset / Eclipse Night!)
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
        uSeaCol: { value: new THREE.Color(0.22, 0.36, 0.54) },
        uHorizonCol: { value: new THREE.Color(0.72, 0.83, 0.95) },
        uMidSky: { value: new THREE.Color(0.29, 0.49, 0.77) },
        uZenithCol: { value: new THREE.Color(0.17, 0.35, 0.65) },
        uCloudShade: { value: new THREE.Color(0.72, 0.80, 0.90) },
        uCloudLit: { value: new THREE.Color(0.99, 0.99, 1.0) },
        uSunDir: { value: new THREE.Vector3(0.48, 0.76, 0.38).normalize() },
        uSunCol: { value: new THREE.Color(1.0, 0.96, 0.86) },
        uSunStrength: { value: 0.32 },
        uEclipse: { value: 0.0 },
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
        uniform vec3 uSeaCol;
        uniform vec3 uHorizonCol;
        uniform vec3 uMidSky;
        uniform vec3 uZenithCol;
        uniform vec3 uCloudShade;
        uniform vec3 uCloudLit;
        uniform vec3 uSunDir;
        uniform vec3 uSunCol;
        uniform float uSunStrength;
        uniform float uEclipse;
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

          vec3 sky;
          if (y < 0.032) {
            // Crisp ocean horizon strip
            sky = mix(uSeaCol * 0.84, uSeaCol, smoothstep(-0.22, 0.032, y));
          } else {
            float skyY = (y - 0.032) / 0.968;
            sky = mix(uHorizonCol, uMidSky, smoothstep(0.0, 0.24, skyY));
            sky = mix(sky, uZenithCol, smoothstep(0.24, 0.85, skyY));

            // Subtle crisp stars during Eclipse Night theme
            if (uEclipse > 0.5) {
              vec2 starCell = floor(dir.xz / (skyY + 0.22) * 42.0);
              float st = hash(starCell);
              float twinkle = 0.65 + 0.35 * sin(uTime * 3.5 + st * 40.0);
              sky += vec3(0.75, 0.88, 1.0) * smoothstep(0.985, 0.999, st) * smoothstep(0.08, 0.45, skyY) * twinkle * 0.9;
            }

            vec2 cloudUv = dir.xz / (skyY + 0.16) * 0.68 + vec2(uTime * 0.008, uTime * 0.004);
            float n1 = fbm(cloudUv * 1.45);
            float n2 = fbm(cloudUv * 2.9 - vec2(uTime * 0.012, 0.0));
            float cloudShape = n1 * 0.72 + n2 * 0.28;
            float cloudMask = smoothstep(0.48, 0.70, cloudShape) * smoothstep(0.01, 0.12, skyY);

            float shade = smoothstep(0.45, 0.80, n1);
            vec3 cloudCol = mix(uCloudShade, uCloudLit, shade);
            sky = mix(sky, cloudCol, cloudMask * (uEclipse > 0.5 ? 0.58 : 0.94));
          }

          float sunDot = max(0.0, dot(dir, normalize(uSunDir)));
          if (uEclipse > 0.5) {
            // Iconic anime Solar Eclipse dark disc + radiant violet-gold corona ring!
            float angDist = acos(clamp(sunDot, -1.0, 1.0));
            float corona = exp(-abs(angDist - 0.068) * 52.0) * 1.45 + pow(sunDot, 16.0) * 0.35;
            float darkCore = 1.0 - smoothstep(0.048, 0.064, angDist);
            sky += vec3(0.95, 0.62, 1.0) * corona;
            sky = mix(sky, vec3(0.02, 0.02, 0.06), darkCore);
          } else {
            sky += uSunCol * pow(sunDot, 28.0) * uSunStrength;
          }

          gl_FragColor = vec4(sky, 1.0);
        }
      `,
    });

    this.skyMesh = new THREE.Mesh(new THREE.SphereGeometry(950, 32, 20), this.skyMat);
    scene.add(this.skyMesh);

    // 3. Expansive 520m x 520m Clean Gridded Arena Floor
    const floorTex = this.createGridTexture();
    const floorGeo = new THREE.PlaneGeometry(this.arenaHalfSize * 2, this.arenaHalfSize * 2);
    this.floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.88,
      metalness: 0.04,
      color: 0xded9d2,
    });
    const floor = new THREE.Mesh(floorGeo, this.floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // 4. Grand-Scale Brutalist Monolith Arena Layout
    this.buildMonoliths(scene);

    // 5. Stage 9 (B3): Theme-Driven GPU Ambient Particles (Daylight Motes / Sunset Embers / Eclipse Mana Shards)
    const count = this.maxAmbientParticles;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 340;
      positions[i * 3 + 1] = Math.random() * 96;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 340;
      seeds[i * 3 + 0] = Math.random(); // color mix + twinkle phase
      seeds[i * 3 + 1] = 0.55 + Math.random() * 1.15; // individual size & speed scale
      seeds[i * 3 + 2] = Math.random() * Math.PI * 2; // drift phase
    }
    this.ambientGeo = new THREE.BufferGeometry();
    this.ambientGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.ambientGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));

    this.ambientMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color(0xffffff) },
        uColorB: { value: new THREE.Color(0xfff1c8) },
        uRiseSpeed: { value: 1.1 },
        uDriftAmp: { value: 2.6 },
        uShape: { value: 0.0 },
        uAlpha: { value: 0.48 },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aSeed;
        uniform float uTime;
        uniform float uRiseSpeed;
        uniform float uDriftAmp;
        varying float vMix;
        varying float vTwinkle;
        void main() {
          vec3 p = position;
          float t = uTime * aSeed.y;
          p.y = mod(p.y + t * uRiseSpeed, 96.0) + 1.5;
          p.x += sin(t * 0.65 + aSeed.z) * uDriftAmp;
          p.z += cos(t * 0.55 + aSeed.z * 1.3) * uDriftAmp;
          vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
          float dist = max(10.0, -mvPos.z);
          gl_PointSize = clamp((130.0 * aSeed.y) / dist, 2.0, 14.0);
          vMix = aSeed.x;
          vTwinkle = 0.58 + 0.42 * sin(uTime * (2.2 + aSeed.x * 3.4) + aSeed.z);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        uniform float uShape;
        uniform float uAlpha;
        varying float vMix;
        varying float vTwinkle;
        void main() {
          vec2 p = gl_PointCoord * 2.0 - 1.0;
          float circle = 1.0 - smoothstep(0.18, 1.0, length(p));
          float diamond = 1.0 - smoothstep(0.24, 1.0, abs(p.x) + abs(p.y));
          float mask = mix(circle, diamond, uShape);
          if (mask < 0.02) discard;
          vec3 col = mix(uColorA, uColorB, vMix);
          gl_FragColor = vec4(col, mask * vTwinkle * uAlpha);
        }
      `,
    });
    const ambientPoints = new THREE.Points(this.ambientGeo, this.ambientMat);
    ambientPoints.frustumCulled = false;
    scene.add(ambientPoints);
  }

  public setQualityScale(scale: number): void {
    const drawCount = Math.max(60, Math.round(this.maxAmbientParticles * THREE.MathUtils.clamp(scale, 0.35, 1.0)));
    this.ambientGeo.setDrawRange(0, drawCount);
  }

  /**
   * Section 4A: Switch arena atmosphere & lighting live between Daylight (reference), Sunset Golden, and Eclipse Night!
   */
  public setTheme(theme: ArenaTheme): void {
    const u = this.skyMat.uniforms;
    if (theme === 'sunset') {
      u.uSeaCol.value.setRGB(0.28, 0.16, 0.24);
      u.uHorizonCol.value.setRGB(1.0, 0.56, 0.28);
      u.uMidSky.value.setRGB(0.72, 0.28, 0.38);
      u.uZenithCol.value.setRGB(0.16, 0.14, 0.34);
      u.uCloudShade.value.setRGB(0.46, 0.24, 0.34);
      u.uCloudLit.value.setRGB(1.0, 0.78, 0.46);
      u.uSunDir.value.set(0.68, 0.24, -0.68).normalize();
      u.uSunCol.value.setRGB(1.0, 0.78, 0.42);
      u.uSunStrength.value = 0.85;
      u.uEclipse.value = 0.0;

      this.hemiLight.color.setHex(0xffb882);
      this.hemiLight.groundColor.setHex(0x4a3846);
      this.hemiLight.intensity = 0.92;
      this.sunLight.color.setHex(0xffa056);
      this.sunLight.intensity = 1.85;
      this.sunLight.position.set(165, 68, -145);
      this.fog.color.setHex(0xb8685c);
      this.fog.density = 0.00145;
      this.floorMat.color.setHex(0xc9aba0);
      if (this.ambientMat) {
        this.ambientMat.uniforms.uColorA.value.setHex(0xff8c2b);
        this.ambientMat.uniforms.uColorB.value.setHex(0xffe074);
        this.ambientMat.uniforms.uRiseSpeed.value = 5.4;
        this.ambientMat.uniforms.uDriftAmp.value = 3.2;
        this.ambientMat.uniforms.uShape.value = 0.0; // Glowing embers
        this.ambientMat.uniforms.uAlpha.value = 0.82;
      }
    } else if (theme === 'eclipse') {
      u.uSeaCol.value.setRGB(0.05, 0.06, 0.14);
      u.uHorizonCol.value.setRGB(0.16, 0.12, 0.30);
      u.uMidSky.value.setRGB(0.07, 0.07, 0.20);
      u.uZenithCol.value.setRGB(0.02, 0.02, 0.09);
      u.uCloudShade.value.setRGB(0.08, 0.07, 0.18);
      u.uCloudLit.value.setRGB(0.28, 0.22, 0.46);
      u.uSunDir.value.set(0.08, 0.42, -0.9).normalize();
      u.uSunCol.value.setRGB(0.88, 0.65, 1.0);
      u.uSunStrength.value = 0.45;
      u.uEclipse.value = 1.0;

      this.hemiLight.color.setHex(0x6e78b8);
      this.hemiLight.groundColor.setHex(0x1b1e2c);
      this.hemiLight.intensity = 0.72;
      this.sunLight.color.setHex(0xbfc8ff);
      this.sunLight.intensity = 1.05;
      this.sunLight.position.set(45, 130, -170);
      this.fog.color.setHex(0x1b1834);
      this.fog.density = 0.00165;
      this.floorMat.color.setHex(0x6f7488);
      if (this.ambientMat) {
        this.ambientMat.uniforms.uColorA.value.setHex(0x9d5eff);
        this.ambientMat.uniforms.uColorB.value.setHex(0x66f0ff);
        this.ambientMat.uniforms.uRiseSpeed.value = 2.4;
        this.ambientMat.uniforms.uDriftAmp.value = 4.0;
        this.ambientMat.uniforms.uShape.value = 1.0; // Diamond arcane mana shards
        this.ambientMat.uniforms.uAlpha.value = 0.88;
      }
    } else {
      // Default DAYLIGHT MONOLITH (exact reference.mp4 & reference2.mp4 match!)
      u.uSeaCol.value.setRGB(0.22, 0.36, 0.54);
      u.uHorizonCol.value.setRGB(0.72, 0.83, 0.95);
      u.uMidSky.value.setRGB(0.29, 0.49, 0.77);
      u.uZenithCol.value.setRGB(0.17, 0.35, 0.65);
      u.uCloudShade.value.setRGB(0.72, 0.80, 0.90);
      u.uCloudLit.value.setRGB(0.99, 0.99, 1.0);
      u.uSunDir.value.set(0.48, 0.76, 0.38).normalize();
      u.uSunCol.value.setRGB(1.0, 0.96, 0.86);
      u.uSunStrength.value = 0.32;
      u.uEclipse.value = 0.0;

      this.hemiLight.color.setHex(0xcfe4ff);
      this.hemiLight.groundColor.setHex(0x676f7d);
      this.hemiLight.intensity = 0.94;
      this.sunLight.color.setHex(0xfff7ec);
      this.sunLight.intensity = 1.6;
      this.sunLight.position.set(110, 185, 85);
      this.fog.color.setHex(0x9ab5d4);
      this.fog.density = 0.00125;
      this.floorMat.color.setHex(0xded9d2);
      if (this.ambientMat) {
        this.ambientMat.uniforms.uColorA.value.setHex(0xffffff);
        this.ambientMat.uniforms.uColorB.value.setHex(0xfff1c8);
        this.ambientMat.uniforms.uRiseSpeed.value = 1.1;
        this.ambientMat.uniforms.uDriftAmp.value = 2.6;
        this.ambientMat.uniforms.uShape.value = 0.0; // Soft sunlit motes
        this.ambientMat.uniforms.uAlpha.value = 0.48;
      }
    }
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

    // Section 4B: 6 Tall Breakable Cover Pillars flanking the central combat corridor!
    // Shatter completely into tumbling concrete blocks when hit by Giant Beams, Cataclysm Orbs, or slammed combatants!
    const breakMat = new THREE.MeshStandardMaterial({
      color: 0x575f6e,
      roughness: 0.76,
      metalness: 0.09,
    });
    const bandMat = new THREE.MeshStandardMaterial({
      color: 0x262b34,
      roughness: 0.85,
      metalness: 0.1,
    });
    const breakableSpecs: [number, number, number, number][] = [
      [-18, -2, 5.6, 30],
      [18, -2, 5.6, 32],
      [-26, -34, 6.0, 36],
      [26, -34, 6.0, 34],
      [-21, 28, 5.4, 26],
      [21, 28, 5.4, 28],
    ];
    for (const [x, z, w, h] of breakableSpecs) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), breakMat);
      pillar.position.set(x, h * 0.5, z);
      pillar.castShadow = true;
      pillar.receiveShadow = true;

      // Subtle dark architectural fracture bands so players visually spot breakable pillars!
      const bandGeo = new THREE.BoxGeometry(w + 0.18, 0.55, w + 0.18);
      const b1 = new THREE.Mesh(bandGeo, bandMat);
      b1.position.y = -h * 0.18;
      const b2 = new THREE.Mesh(bandGeo, bandMat);
      b2.position.y = h * 0.18;
      pillar.add(b1, b2);
      scene.add(pillar);

      const box = new THREE.Box3().setFromObject(pillar);
      this.obstacles.push({
        box,
        center: new THREE.Vector3(x, h * 0.5, z),
        size: new THREE.Vector3(w, h, w),
        mesh: pillar,
        breakable: true,
        intact: true,
        hp: 90,
        maxHp: 90,
      });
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
    this.ambientMat.uniforms.uTime.value += dt;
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
      const obs = this.obstacles[i];
      if (obs.intact === false) continue;
      const b = obs.box;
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
      const obs = this.obstacles[i];
      if (obs.intact === false) continue;
      const b = obs.box;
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
      const obs = this.obstacles[i];
      if (obs.intact === false) continue;
      const b = obs.box;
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
      const obs = this.obstacles[i];
      if (obs.intact === false) continue;
      const b = obs.box;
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

  /**
   * Section 4B: Applies impact damage to any intact breakable pillar near `point`,
   * returning every pillar that just shattered completely!
   */
  public damageBreakableNear(
    point: THREE.Vector3,
    radius: number,
    damage: number
  ): BoxObstacle[] {
    const shattered: BoxObstacle[] = [];
    const closest = new THREE.Vector3();
    const rSq = radius * radius;

    for (let i = 0; i < this.obstacles.length; i++) {
      const obs = this.obstacles[i];
      if (!obs.breakable || obs.intact === false) continue;
      obs.box.clampPoint(point, closest);
      if (closest.distanceToSquared(point) <= rSq) {
        obs.hp = (obs.hp ?? 90) - damage;
        if (obs.hp <= 0) {
          obs.intact = false;
          obs.mesh.visible = false;
          shattered.push(obs);
        }
      }
    }
    return shattered;
  }

  /**
   * Section 4B: Restores all breakable cover pillars intact on Reset Arena / Rematch.
   */
  public resetBreakables(): void {
    for (let i = 0; i < this.obstacles.length; i++) {
      const obs = this.obstacles[i];
      if (!obs.breakable) continue;
      obs.intact = true;
      obs.hp = obs.maxHp ?? 90;
      obs.mesh.visible = true;
    }
  }
}

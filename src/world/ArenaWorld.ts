import * as THREE from 'three';
import type { ArenaTheme, BoxObstacle, RayHit } from '../types/game';
import { beamHoleState } from './BeamHoleShader';

interface BeamHoleSegment {
  obstacle: BoxObstacle;
  origin: THREE.Vector3;
  dir: THREE.Vector3;
  radius: number;
  length: number;
}

export class ArenaWorld {
  // Vast 1,120m x 1,120m Titanic Monolith Arena (over 4.6x larger area!)
  public readonly arenaHalfSize = 560;
  public readonly maxAltitude = 320;
  public readonly obstacles: BoxObstacle[] = [];
  private skyMesh: THREE.Mesh;
  private skyMat: THREE.ShaderMaterial;
  private hemiLight: THREE.HemisphereLight;
  private sunLight: THREE.DirectionalLight;
  private readonly fillLight: THREE.DirectionalLight;
  private readonly rockMats: THREE.MeshStandardMaterial[] = [];
  private readonly maxBeamHoles = beamHoleState.max;
  private readonly beamHoleOrigin = beamHoleState.origins;
  private readonly beamHoleDir = beamHoleState.dirs;
  private readonly beamHoleRadius = beamHoleState.radii;
  private readonly beamHoleRange = beamHoleState.ranges;
  private beamHoleCount = 0;
  private beamHoleCursor = 0;
  private beamSleeveGroup: THREE.Group | null = null;
  private readonly beamSleeves: THREE.Mesh[] = [];
  private readonly beamHoleSegments: BeamHoleSegment[] = [];
  private readonly tmpHoleRel = new THREE.Vector3();
  private readonly tmpHolePerp = new THREE.Vector3();
  private beamSleeveMat!: THREE.ShaderMaterial;
  private readonly beamHoleUniforms = beamHoleState.uniforms;
  private sigilMat: THREE.MeshBasicMaterial | null = null;
  private fog: THREE.FogExp2;
  private floorMat: THREE.MeshStandardMaterial;
  // Stage 9 (B3): GPU-animated Theme Ambient Particles (Daylight Motes / Sunset Embers / Eclipse Mana Shards)
  private ambientGeo: THREE.BufferGeometry;
  private ambientMat: THREE.ShaderMaterial;
  private readonly maxAmbientParticles = 320;

  // Reusable scratch math objects for zero-GC OBB & exact convex triangle-mesh collision
  private readonly tmpInvMat = new THREE.Matrix4();
  private readonly tmpLocalPos = new THREE.Vector3();
  private readonly tmpLocalClosest = new THREE.Vector3();
  private readonly tmpLocalDiff = new THREE.Vector3();
  private readonly tmpWorldDiff = new THREE.Vector3();
  private readonly tmpInvQuat = new THREE.Quaternion();
  private readonly tmpRayOriginLocal = new THREE.Vector3();
  private readonly tmpRayDirLocal = new THREE.Vector3();
  private readonly tmpRayNormLocal = new THREE.Vector3();
  private readonly meshRaycaster = new THREE.Raycaster();
  private readonly tmpNormMat = new THREE.Matrix3();
  private readonly tmpTriA = new THREE.Vector3();
  private readonly tmpTriB = new THREE.Vector3();
  private readonly tmpTriC = new THREE.Vector3();
  private readonly tmpTriEdge1 = new THREE.Vector3();
  private readonly tmpTriEdge2 = new THREE.Vector3();
  private readonly tmpTriNormal = new THREE.Vector3();
  private readonly tmpTriClosest = new THREE.Vector3();
  private readonly tmpBestClosest = new THREE.Vector3();
  private readonly tmpBestFaceNormal = new THREE.Vector3();
  private readonly tmpBestInsideNormal = new THREE.Vector3();
  private readonly tmpGeomCenter = new THREE.Vector3();
  private readonly tmpTriObj = new THREE.Triangle();
  private readonly tmpDownOrigin = new THREE.Vector3();
  private readonly tmpDownDir = new THREE.Vector3(0, -1, 0);
  private readonly eaHeading = new THREE.Vector3(0, 0, -1);
  private readonly eaGoal = new THREE.Vector3();
  // Scratch for resolveSphereCollision / raycast / damageBreakableNear hot paths.
  private readonly tmpCollideNormal = new THREE.Vector3();
  private readonly tmpCollideClosest = new THREE.Vector3();
  private readonly tmpCollideDiff = new THREE.Vector3();
  private readonly tmpCollideMeshNorm = new THREE.Vector3();
  private readonly tmpRayHitNormal = new THREE.Vector3();
  private readonly tmpRayCandNormal = new THREE.Vector3();
  private readonly tmpBreakClosest = new THREE.Vector3();
  private readonly tmpGroundNormal = new THREE.Vector3();
  private readonly tmpBestGroundNormal = new THREE.Vector3();
  private readonly tmpWallClosest = new THREE.Vector3();
  private readonly tmpWallNormal = new THREE.Vector3();
  private readonly tmpWallBestPoint = new THREE.Vector3();
  private readonly tmpWallBestNormal = new THREE.Vector3();

  constructor(scene: THREE.Scene, isMobile = false) {
    // 1. Crisp Daylight Lighting scaled for Titanic monoliths & vast horizon
    this.hemiLight = new THREE.HemisphereLight(0xd6e8ff, 0x7c8494, 1.12);
    scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff7ec, 1.65);
    this.sunLight.position.set(240, 410, 185);
    this.sunLight.castShadow = true;
    const shadowSize = isMobile ? 1024 : 2048;
    this.sunLight.shadow.mapSize.set(shadowSize, shadowSize);
    this.sunLight.shadow.camera.near = 25;
    this.sunLight.shadow.camera.far = 1280;
    const d = 440;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    scene.add(this.sunLight);

    // Cool counter-fill keeps monolith faces readable even with shadows off (LITE).
    this.fillLight = new THREE.DirectionalLight(0xa8c4ec, 0.7);
    this.fillLight.position.set(-280, 190, 330);
    scene.add(this.fillLight);

    // Lighter atmospheric haze so distant Titanic spires remain crisp and imposing!
    this.fog = new THREE.FogExp2(0x9fc4e6, 0.0005);
    scene.fog = this.fog;

    // 2. Massive Procedural Anime Cumulus Skybox Dome (2200m radius)
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
        uSeaCol: { value: new THREE.Color(0.16, 0.30, 0.50) },
        uHorizonCol: { value: new THREE.Color(0.60, 0.79, 0.98) },
        uMidSky: { value: new THREE.Color(0.17, 0.41, 0.80) },
        uZenithCol: { value: new THREE.Color(0.07, 0.22, 0.56) },
        uCloudShade: { value: new THREE.Color(0.72, 0.80, 0.90) },
        uCloudLit: { value: new THREE.Color(0.99, 0.99, 1.0) },
        uSunDir: { value: new THREE.Vector3(0.48, 0.76, 0.38).normalize() },
        uSunCol: { value: new THREE.Color(1.0, 0.96, 0.86) },
        uSunStrength: { value: 0.8 },
        uEclipse: { value: 0.0 },
        uEaSky: { value: 0 },
        uEaHeading: { value: this.eaHeading },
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
        uniform float uEclipse, uEaSky;
        uniform vec3 uEaHeading;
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
            sky = mix(uSeaCol * 0.84, uSeaCol, smoothstep(-0.22, 0.032, y));
          } else {
            float skyY = (y - 0.032) / 0.968;
            sky = mix(uHorizonCol, uMidSky, smoothstep(0.0, 0.24, skyY));
            sky = mix(sky, uZenithCol, smoothstep(0.24, 0.85, skyY));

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
            float angDist = acos(clamp(sunDot, -1.0, 1.0));
            float corona = exp(-abs(angDist - 0.068) * 52.0) * 1.45 + pow(sunDot, 16.0) * 0.35;
            float darkCore = 1.0 - smoothstep(0.048, 0.064, angDist);
            sky += vec3(0.95, 0.62, 1.0) * corona;
            sky = mix(sky, vec3(0.02, 0.02, 0.06), darkCore);
          } else {
            sky += uSunCol * (pow(sunDot, 96.0) * 1.9 + pow(sunDot, 12.0) * uSunStrength * 0.14);
          }

          // Warm scarlet cloud shelves and narrow aurora traces rise behind
          // the vault, without drawing over the monolith silhouettes.
          if (uEaSky > .002) {
            float bearing=dot(dir.xz,uEaHeading.xz)/max(.03,length(dir.xz));
            float axis=pow(max(0.0,bearing),3.0);
            float shelf=.40 + .13*sin(dir.x*4.4+dir.z*2.9+uTime*.13);
            float arc=exp(-abs(y-shelf)*6.1)*(.31+.69*axis);
            float strands=exp(-abs(y-shelf+.058)*43.0) + .42*exp(-abs(y-shelf-.092)*31.0);
            float grain=noise(dir.xz*16.8+vec2(y*10.6,uTime*.124));
            float ribbon=smoothstep(.22,.81,grain)*strands*axis;
            vec3 wine=vec3(.072,.019,.068) + sky*vec3(.24,.112,.27);
            wine+= vec3(.67,.075,.056)*arc + vec3(1.03,.29,.11)*ribbon*.80;
            wine+= vec3(.42,.055,.071)*axis*(.23+.77*grain)*exp(-abs(y-.61)*2.5);
            float glint=smoothstep(.987,.999,hash(floor(dir.xz*91.+y*vec2(37.,83.))))*smoothstep(.15,.62,y);
            wine+= vec3(.86,.38,.19)*glint*(.53+.47*grain);
            sky=mix(sky,wine,uEaSky);
          }
          gl_FragColor = vec4(sky, 1.0);
        }
      `,
    });

    this.skyMesh = new THREE.Mesh(new THREE.SphereGeometry(2250, 32, 20), this.skyMat);
    scene.add(this.skyMesh);

    // 3. Expansive 1,120m x 1,120m Clean Gridded Arena Floor
    const floorTex = this.createGridTexture();
    const floorGeo = new THREE.PlaneGeometry(this.arenaHalfSize * 2, this.arenaHalfSize * 2);
    this.floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.88,
      metalness: 0.04,
      color: 0xccd2da,
    });
    const floor = new THREE.Mesh(floorGeo, this.floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // 4. Titanic Brutalist Monolith Arena — 100% SOLID ROCKS, ZERO GHOST BLOCKS!
    this.buildMonoliths(scene);

    // 4b. Ancient arena sigil: a huge inlaid circle that gives the floor scale and ritual weight.
    const sigil = new THREE.Mesh(
      new THREE.PlaneGeometry(430, 430),
      new THREE.MeshBasicMaterial({
        map: this.createArenaSigilTexture(), transparent: true, opacity: .58,
        depthWrite: false, blending: THREE.AdditiveBlending, color: 0x74d4ff,
        polygonOffset: true, polygonOffsetFactor: -2,
      }),
    );
    sigil.rotation.x = -Math.PI / 2;
    sigil.position.y = .06;
    sigil.renderOrder = 2;
    scene.add(sigil);
    this.sigilMat = sigil.material as THREE.MeshBasicMaterial;

    // 5. Theme-Driven GPU Ambient Particles spanning the expanded Titanic canyon
    const count = this.maxAmbientParticles;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 760;
      positions[i * 3 + 1] = Math.random() * 210;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 760;
      seeds[i * 3 + 0] = Math.random();
      seeds[i * 3 + 1] = 0.6 + Math.random() * 1.25;
      seeds[i * 3 + 2] = Math.random() * Math.PI * 2;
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
        uRiseSpeed: { value: 1.4 },
        uDriftAmp: { value: 3.4 },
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
          p.y = mod(p.y + t * uRiseSpeed, 210.0) + 1.5;
          p.x += sin(t * 0.65 + aSeed.z) * uDriftAmp;
          p.z += cos(t * 0.55 + aSeed.z * 1.3) * uDriftAmp;
          vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
          float dist = max(12.0, -mvPos.z);
          gl_PointSize = clamp((155.0 * aSeed.y) / dist, 2.0, 15.0);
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
    const drawCount = Math.max(80, Math.round(this.maxAmbientParticles * THREE.MathUtils.clamp(scale, 0.35, 1.0)));
    this.ambientGeo.setDrawRange(0, drawCount);
  }

  /** Resize the sun shadow map when the graphics preset changes (HP savings). */
  public setShadowMapSize(size: number): void {
    const s = Math.max(256, Math.min(2048, Math.round(size)));
    if (this.sunLight.shadow.mapSize.x === s) return;
    this.sunLight.shadow.mapSize.set(s, s);
    if (this.sunLight.shadow.map) {
      this.sunLight.shadow.map.dispose();
      this.sunLight.shadow.map = null;
    }
  }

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
      this.hemiLight.intensity = 0.94;
      this.sunLight.color.setHex(0xffa056);
      this.sunLight.intensity = 1.9;
      this.sunLight.position.set(340, 155, -310);
      this.fog.color.setHex(0xb8685c);
      this.fog.density = 0.00062;
      this.floorMat.color.setHex(0xc9aba0);
      if (this.ambientMat) {
        this.ambientMat.uniforms.uColorA.value.setHex(0xff8c2b);
        this.ambientMat.uniforms.uColorB.value.setHex(0xffe074);
        this.ambientMat.uniforms.uRiseSpeed.value = 6.2;
        this.ambientMat.uniforms.uDriftAmp.value = 4.0;
        this.ambientMat.uniforms.uShape.value = 0.0;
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
      this.hemiLight.intensity = 0.76;
      this.sunLight.color.setHex(0xbfc8ff);
      this.sunLight.intensity = 1.15;
      this.sunLight.position.set(110, 290, -340);
      this.fog.color.setHex(0x1b1834);
      this.fog.density = 0.00072;
      this.floorMat.color.setHex(0x6f7488);
      if (this.ambientMat) {
        this.ambientMat.uniforms.uColorA.value.setHex(0x9d5eff);
        this.ambientMat.uniforms.uColorB.value.setHex(0x66f0ff);
        this.ambientMat.uniforms.uRiseSpeed.value = 2.8;
        this.ambientMat.uniforms.uDriftAmp.value = 4.6;
        this.ambientMat.uniforms.uShape.value = 1.0;
        this.ambientMat.uniforms.uAlpha.value = 0.88;
      }
    } else {
      u.uSeaCol.value.setRGB(0.16, 0.30, 0.50);
      u.uHorizonCol.value.setRGB(0.60, 0.79, 0.98);
      u.uMidSky.value.setRGB(0.17, 0.41, 0.80);
      u.uZenithCol.value.setRGB(0.07, 0.22, 0.56);
      u.uCloudShade.value.setRGB(0.72, 0.80, 0.90);
      u.uCloudLit.value.setRGB(0.99, 0.99, 1.0);
      u.uSunDir.value.set(0.48, 0.76, 0.38).normalize();
      u.uSunCol.value.setRGB(1.0, 0.96, 0.86);
      u.uSunStrength.value = 0.8;
      u.uEclipse.value = 0.0;

      this.hemiLight.color.setHex(0xcfe4ff);
      this.hemiLight.groundColor.setHex(0x676f7d);
      this.hemiLight.intensity = 1.12;
      this.sunLight.color.setHex(0xfff7ec);
      this.sunLight.intensity = 1.65;
      this.sunLight.position.set(240, 410, 185);
      this.fog.color.setHex(0x9fc4e6);
      this.fog.density = 0.00052;
      this.floorMat.color.setHex(0xccd2da);
      if (this.ambientMat) {
        this.ambientMat.uniforms.uColorA.value.setHex(0xffffff);
        this.ambientMat.uniforms.uColorB.value.setHex(0xfff1c8);
        this.ambientMat.uniforms.uRiseSpeed.value = 1.4;
        this.ambientMat.uniforms.uDriftAmp.value = 3.4;
        this.ambientMat.uniforms.uShape.value = 0.0;
        this.ambientMat.uniforms.uAlpha.value = 0.48;
      }
    }
    if (this.sigilMat) {
      this.sigilMat.color.setHex(theme === 'sunset' ? 0xffc078 : theme === 'eclipse' ? 0xbf8cff : 0x74d4ff);
    }
    this.fillLight.color.setHex(theme === 'sunset' ? 0xffb27a : theme === 'eclipse' ? 0x8f86ff : 0xa8c4ec);
    this.fillLight.intensity = theme === 'sunset' ? .45 : theme === 'eclipse' ? .52 : .7;
  }

  private createRockTexture(): THREE.CanvasTexture {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#c3cbd8';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 26; i++) {
      const y = Math.random() * size;
      const h = 2 + Math.random() * 9;
      ctx.fillStyle = `rgba(${58 + Math.random() * 30}, ${66 + Math.random() * 30}, ${82 + Math.random() * 30}, ${.05 + Math.random() * .1})`;
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= size; x += 16) ctx.lineTo(x, y + Math.sin(x * .05 + i) * 3);
      ctx.lineTo(size, y + h);
      for (let x = size; x >= 0; x -= 16) ctx.lineTo(x, y + h + Math.sin(x * .04 + i) * 3);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(42,50,64,0.22)';
    for (let i = 0; i < 18; i++) {
      ctx.lineWidth = .6 + Math.random() * 1.2;
      let x = Math.random() * size;
      let y = Math.random() * size;
      ctx.beginPath();
      ctx.moveTo(x, y);
      const segs = 3 + Math.floor(Math.random() * 5);
      for (let j = 0; j < segs; j++) {
        x += (Math.random() - .5) * 46;
        y += 10 + Math.random() * 26;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * .12})`;
      ctx.fillRect(Math.random() * size, Math.random() * size, 1.4, 1.4);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 2);
    tex.anisotropy = 4;
    return tex;
  }

  private createArenaSigilTexture(): THREE.CanvasTexture {
    const size = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const c = size / 2;
    ctx.clearRect(0, 0, size, size);
    const glow = ctx.createRadialGradient(c, c, size * .1, c, c, size * .5);
    glow.addColorStop(0, 'rgba(120,210,255,0)');
    glow.addColorStop(.6, 'rgba(120,210,255,0.035)');
    glow.addColorStop(1, 'rgba(120,210,255,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, size, size);

    const ring = (r: number, w: number, alpha: number) => {
      ctx.strokeStyle = `rgba(185,235,255,${alpha})`;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.arc(c, c, r, 0, Math.PI * 2);
      ctx.stroke();
    };
    ring(size * .455, 5, .75);
    ring(size * .442, 1.6, .42);
    ring(size * .352, 2.2, .5);
    ring(size * .335, 9, .10);
    ring(size * .185, 1.8, .46);
    ring(size * .115, 4, .55);

    ctx.save();
    ctx.translate(c, c);
    ctx.strokeStyle = 'rgba(170,228,255,0.5)';
    ctx.lineWidth = 2.2;
    for (let i = 0; i < 96; i++) {
      const a = i / 96 * Math.PI * 2;
      const long = i % 8 === 0 ? 26 : i % 4 === 0 ? 15 : 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a), Math.sin(a));
      const x1 = Math.cos(a) * (size * .455);
      const y1 = Math.sin(a) * (size * .455);
      ctx.moveTo(x1, y1);
      ctx.lineTo(Math.cos(a) * (size * .455 - long), Math.sin(a) * (size * .455 - long));
      ctx.stroke();
    }
    // Runic spokes between the rings.
    ctx.strokeStyle = 'rgba(200,242,255,0.40)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 24; i++) {
      const a = i / 24 * Math.PI * 2 + Math.PI / 48;
      const r0 = size * .185;
      const r1 = size * .335;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
      ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
      ctx.stroke();
      ctx.beginPath();
      const am = a + .04;
      ctx.moveTo(Math.cos(am) * (r0 + 16), Math.sin(am) * (r0 + 16));
      ctx.lineTo(Math.cos(am + .05) * (r0 + 58), Math.sin(am + .05) * (r0 + 58));
      ctx.lineTo(Math.cos(a - .045) * (r0 + 42), Math.sin(a - .045) * (r0 + 42));
      ctx.stroke();
    }
    ctx.restore();

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 8;
    return tex;
  }

  private createGridTexture(): THREE.CanvasTexture {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = '#d4d6da';
    ctx.fillRect(0, 0, size, size);

    ctx.fillStyle = 'rgba(0,0,0,0.018)';
    for (let i = 0; i < 600; i++) {
      ctx.fillRect(Math.random() * size, Math.random() * size, 2, 2);
    }

    ctx.strokeStyle = 'rgba(62, 72, 88, 0.34)';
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

    ctx.strokeStyle = 'rgba(48, 58, 74, 0.5)';
    ctx.lineWidth = 4;
    ctx.strokeRect(0, 0, size, size);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(136, 136);
    tex.anisotropy = 8;
    return tex;
  }

  /** Shared Hollow Purple tunnel shader for all rock materials (single source). */
  private applyRockBeamHole(mat: THREE.Material): void {
    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, this.beamHoleUniforms);
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vBeamHoleWorldPos;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBeamHoleWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb *= 1.0 - holeRim * .55;')
        .replace('#include <common>', `#include <common>
          uniform int uBeamHoleCount;
          uniform vec3 uBeamHoleOrigin[10];
          uniform vec3 uBeamHoleDir[10];
          uniform float uBeamHoleRadius[10];
          uniform float uBeamHoleRange[10];
          varying vec3 vBeamHoleWorldPos;
        `)
        .replace('void main() {', `void main() {
          float holeRim = 0.0;
          for (int i = 0; i < 10; i++) {
            if (i >= uBeamHoleCount) break;
            vec3 holeRel = vBeamHoleWorldPos - uBeamHoleOrigin[i];
            float holeAlong = dot(holeRel, uBeamHoleDir[i]);
            if (holeAlong < -0.4 || holeAlong > uBeamHoleRange[i]) continue;
            vec3 holePerp = holeRel - uBeamHoleDir[i] * holeAlong;
            float holeDist = length(holePerp);
            float holeEdge = 0.90
              + 0.115 * sin(vBeamHoleWorldPos.y * 1.7 + vBeamHoleWorldPos.x * 0.63)
              + 0.065 * sin(vBeamHoleWorldPos.z * 2.4 - vBeamHoleWorldPos.y * 0.8)
              + 0.045 * sin((vBeamHoleWorldPos.x + vBeamHoleWorldPos.z) * 3.1);
            float holeCut = uBeamHoleRadius[i] * holeEdge;
            holeRim = max(holeRim, 1.0 - smoothstep(holeCut, holeCut * 1.22, holeDist));
            if (holeDist < holeCut) discard;
          }
        `);
    };
    mat.customProgramCacheKey = () => 'hean-rock-beam-hole-v1';
  }

  /**
   * Builds a colossal, Titanic brutalist rock & monolith landscape across the 1,120m x 1,120m arena.
   * ZERO GHOST BLOCKS: Every single monolith, slab, overhang, spire, and tilted megalith is
   * registered as a 100% solid, sliceable obstacle in `this.obstacles`!
   */
  private buildMonoliths(scene: THREE.Scene): void {
    const rockTex = this.createRockTexture();
    this.beamSleeveMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: true,
      uniforms: { uRock: { value: rockTex } },
      vertexShader: `
        varying vec2 vTunnelUv;
        varying vec3 vTunnelLocal;
        varying float vTunnelDepth;
        void main() {
          vTunnelUv = uv;
          vTunnelLocal = position;
          vTunnelDepth = position.y + .5;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uRock;
        varying vec2 vTunnelUv;
        varying vec3 vTunnelLocal;
        varying float vTunnelDepth;
        float hash(vec3 p) {
          return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
        }
        void main() {
          vec3 rock = texture2D(uRock, vTunnelUv * vec2(3.0, 14.0)).rgb;
          float deep = smoothstep(0.04, 0.82, vTunnelDepth);
          float grain = .58 + hash(floor(vTunnelLocal * 4.2)) * .42;
          vec3 warm = vec3(.40, .34, .31) * (rock * 1.8 + .06) * grain;
          vec3 cold = vec3(.012, .009, .016);
          vec3 col = mix(warm, cold, deep);
          float a = atan(vTunnelLocal.z, vTunnelLocal.x);
          float shade = max(0.0, dot(vec3(cos(a), 0.0, sin(a)), normalize(vec3(.55, .2, .8))));
          col *= .42 + shade * .58;
          float lip = smoothstep(.06, .0, vTunnelDepth);
          col += vec3(.22, .15, .13) * lip * (.30 + grain * .25);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.beamSleeveGroup = new THREE.Group();
    this.beamSleeveGroup.name = 'beam-hollow-sleeves';
    this.beamSleeveGroup.renderOrder = 4;
    scene.add(this.beamSleeveGroup);
    const makeRockMat = (color: number, emissive: number, roughness: number): THREE.MeshStandardMaterial => {
      const mat = new THREE.MeshStandardMaterial({
        color,
        map: rockTex,
        emissive,
        emissiveIntensity: .55,
        roughness,
        metalness: .05,
        side: THREE.DoubleSide,
      });
      this.applyRockBeamHole(mat);
      this.rockMats.push(mat);
      return mat;
    };
    const baseMat = makeRockMat(0xa8b3c4, 0x152235, .72);
    const darkMat = makeRockMat(0x8792a5, 0x101a2b, .8);
    const paleMat = makeRockMat(0xc3ccda, 0x1a2940, .68);

    const addSolidRock = (
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      mat: THREE.Material = baseMat,
      rotZ = 0,
      rotY = 0,
      eaBedrock = false,
    ): THREE.Mesh => {
      const geo = new THREE.BoxGeometry(w, h, d);
      geo.computeBoundingBox();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y + h * 0.5, z);
      if (rotZ !== 0) mesh.rotation.z = rotZ;
      if (rotY !== 0) mesh.rotation.y = rotY;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.updateMatrixWorld(true);
      scene.add(mesh);

      const box = new THREE.Box3().setFromObject(mesh);
      const center = new THREE.Vector3();
      const size = new THREE.Vector3();
      box.getCenter(center);
      box.getSize(size);
      const isRotated = Math.abs(rotZ) > 0.001 || Math.abs(rotY) > 0.001;

      this.obstacles.push({
        box,
        center,
        size,
        mesh,
        isRotated,
        eaBedrock,
      });
      return mesh;
    };

    // =========================================================================
    // 1. SIGNATURE COLOSSAL TITANIC LANDMARKS (Broad, Thick & Monumental!)
    // =========================================================================
    addSolidRock(0, 0, -210, 96, 142, 72, baseMat); // Colossal Central Monolith Massif
    addSolidRock(-72, 86, -210, 76, 54, 72, darkMat); // Massive Cantilevered Overhang Block (100% solid!)
    addSolidRock(168, 0, -182, 82, 168, 72, baseMat); // Broad East Titanic Spire
    addSolidRock(-172, 0, -168, 86, 152, 74, darkMat); // Broad West Titanic Fortress

    // =========================================================================
    // 2. INNER COMBAT RING (Wide open central duel/running floor radius ~92m,
    //    flanked by broad, thick, parkour-friendly Titanic rock blocks!)
    // =========================================================================
    const innerRocks: [number, number, number, number, number, number, number][] = [
      // [x, y, z, w, h, d, matIdx (0=base,1=dark,2=pale)]
      [-126, 0, -56, 68, 86, 58, 1],
      [-126, 0, 6, 68, 26, 48, 2], // Broad stepped running plateau
      [130, 0, -64, 64, 82, 56, 0],
      [96, 0, -132, 54, 48, 52, 1],
      [-96, 0, -136, 56, 56, 52, 0],
      [108, 0, 48, 58, 44, 54, 1],
      [-114, 0, 74, 62, 52, 56, 0],
      [74, 0, -34, 38, 22, 36, 2], // Wide mid-ground parkour slabs
      [-76, 0, 32, 42, 24, 38, 1],
      [68, 0, 118, 54, 36, 48, 0],
      [-72, 0, 134, 56, 46, 50, 1],
    ];
    const mats = [baseMat, darkMat, paleMat];
    for (const [x, y, z, w, h, d, mIdx] of innerRocks) {
      addSolidRock(x, y, z, w, h, d, mats[mIdx]);
    }

    // =========================================================================
    // 3. 6 TALL & STOUT BREAKABLE SOLID COVER PILLARS (Wider for Titanic scale!)
    // =========================================================================
    const breakMat = new THREE.MeshStandardMaterial({
      color: 0xb2bccc,
      map: this.rockMats[0]?.map ?? null,
      emissive: 0x18243a,
      emissiveIntensity: .45,
      roughness: 0.72,
      metalness: 0.06,
      side: THREE.DoubleSide,
    });
    this.applyRockBeamHole(breakMat);

    const breakableSpecs: [number, number, number, number][] = [
      [-46, -6, 14.0, 52],
      [46, -6, 14.0, 56],
      [-64, -76, 15.0, 62],
      [64, -76, 15.0, 58],
      [-52, 64, 13.5, 48],
      [52, 64, 13.5, 50],
    ];
    for (const [x, z, w, h] of breakableSpecs) {
      const geo = new THREE.BoxGeometry(w, h, w);
      geo.computeBoundingBox();
      const pillar = new THREE.Mesh(geo, breakMat);
      pillar.position.set(x, h * 0.5, z);
      pillar.castShadow = true;
      pillar.receiveShadow = true;
      pillar.updateMatrixWorld(true);
      scene.add(pillar);

      const box = new THREE.Box3().setFromObject(pillar);
      this.obstacles.push({
        box,
        center: new THREE.Vector3(x, h * 0.5, z),
        size: new THREE.Vector3(w, h, w),
        mesh: pillar,
        breakable: true,
        intact: true,
        hp: 120,
        maxHp: 120,
      });
    }

    // =========================================================================
    // 4. MID-RING MEGA-MASSIFS & BROAD TITANIC WALLS (r ~ 220-340m) — ALL SOLID!
    // =========================================================================
    const midTitanic: [number, number, number, number, number, number, number, number, number][] = [
      // [x, y, z, w, h, d, matIdx, rotZ, rotY]
      [-248, 0, -148, 102, 162, 82, 0, 0, 0],
      [-268, 0, 38, 96, 138, 84, 1, 0, 0],
      [-218, 0, 206, 108, 154, 86, 0, 0, 0],
      [246, 0, -124, 98, 168, 84, 1, 0, 0],
      [266, 0, 74, 94, 132, 82, 2, 0, 0],
      [216, 0, 224, 106, 174, 86, 1, 0, 0],
      [0, 0, 258, 138, 112, 76, 0, 0, 0], // Broad Southern Titanic Dam Wall
      [-136, 0, 238, 88, 96, 72, 1, 0, 0],
      [138, 0, 230, 86, 88, 70, 2, 0, 0],
      [-204, 0, -282, 118, 148, 88, 1, 0, 0],
      [208, 0, -288, 114, 156, 88, 0, 0, 0],
      // Colossal Broad Leaning Megaliths — 100% SOLID WITH OBB COLLISION & SLICEABLE!
      [-310, -18, -62, 82, 164, 76, 1, 0.18, 0.12],
      [314, -18, -176, 86, 182, 78, 0, -0.16, -0.08],
      [-142, -16, -328, 94, 142, 80, 1, 0.20, 0.14],
      [148, -16, 326, 92, 148, 78, 1, -0.18, -0.1],
    ];
    for (const [x, y, z, w, h, d, mIdx, rz, ry] of midTitanic) {
      addSolidRock(x, y, z, w, h, d, mats[mIdx], rz, ry);
    }

    // =========================================================================
    // 5. OUTER COLOSSAL MOUNTAIN WALLS (r ~ 380-500m) — MASSIVE, WIDE & SOLID!
    // =========================================================================
    const outerTitanic: [number, number, number, number, number, number, number, number][] = [
      // [x, z, w, h, d, matIdx, rotZ, rotY]
      [0, -445, 188, 258, 118, 1, 0, 0],
      [-245, -405, 148, 228, 108, 0, 0.07, 0.18],
      [255, -410, 154, 244, 112, 1, -0.06, -0.16],
      [-420, -260, 138, 212, 106, 2, 0, 0.24],
      [425, -245, 142, 232, 108, 0, 0, -0.22],
      [-455, 20, 158, 268, 120, 1, 0.05, 0],
      [458, 30, 152, 254, 118, 1, -0.05, 0],
      [-405, 295, 144, 218, 108, 0, 0, -0.22],
      [410, 305, 148, 238, 112, 2, 0, 0.20],
      [-220, 435, 146, 202, 104, 1, -0.08, 0.12],
      [228, 442, 152, 222, 108, 0, 0.07, -0.14],
      [0, 470, 192, 214, 116, 1, 0, 0],
    ];
    for (const [x, z, w, h, d, mIdx, rz, ry] of outerTitanic) {
      addSolidRock(x, -8, z, w, h, d, mats[mIdx], rz, ry, true);
    }
  }

  public setEaSky(amount: number, bearing: THREE.Vector3 | null, dt: number): void {
    const u = this.skyMat.uniforms.uEaSky;
    const blend = dt > 0 ? 1 - Math.exp(-5.1 * dt) : 1;
    u.value = THREE.MathUtils.lerp(u.value, amount, blend);
    if (bearing) {
      this.eaGoal.copy(bearing).setY(0).normalize();
      if (this.eaGoal.lengthSq() > .1) this.eaHeading.lerp(this.eaGoal, blend).normalize();
    }
  }

  public update(dt: number): void {
    this.skyMat.uniforms.uTime.value += dt;
    this.ambientMat.uniforms.uTime.value += dt;
  }

  /**
   * Finds the highest walkable/skiddable surface beneath `pos` — including EXACT sloped faces
   * of diagonally sliced Dismantle chunks and tilted megaliths (ZERO invisible AABB ghost floors!).
   */
  public sampleGroundSurfaceHeight(
    pos: THREE.Vector3,
    maxDrop = 5.2
  ): { y: number; onObstacleRoof: boolean; normal?: THREE.Vector3 } | null {
    let bestY = -1;
    let onRoof = false;
    let bestNormal: THREE.Vector3 | undefined;
    const candidateNormal = this.tmpGroundNormal ?? new THREE.Vector3();
    const bestNormalScratch = this.tmpBestGroundNormal ?? new THREE.Vector3();

    if (pos.y <= maxDrop) {
      bestY = 0;
      bestNormalScratch.set(0, 1, 0);
      bestNormal = bestNormalScratch;
    }

    const margin = 1.35;
    for (let i = 0; i < this.obstacles.length; i++) {
      const obs = this.obstacles[i];
      if (obs.intact === false || !obs.mesh.visible) continue;
      const b = obs.box;
      if (
        pos.x < b.min.x - margin ||
        pos.x > b.max.x + margin ||
        pos.z < b.min.z - margin ||
        pos.z > b.max.z + margin
      ) {
        continue;
      }

      const isSliced = obs.isSlicedChunk || (obs.slicedCount ?? 0) > 0;
      if (isSliced || obs.isRotated) {
        // Exact vertical raycast onto true 3D triangles so sloped/sliced slabs match their visual surface 1:1!
        obs.mesh.updateMatrixWorld();
        const castTopOffset = 1.05;
        this.tmpDownOrigin.set(pos.x, pos.y + castTopOffset, pos.z);
        this.meshRaycaster.set(this.tmpDownOrigin, this.tmpDownDir);
        this.meshRaycaster.near = 0;
        this.meshRaycaster.far = castTopOffset + maxDrop + 0.5;
        const hits = this.meshRaycaster.intersectObject(obs.mesh, false);
        if (hits.length > 0) {
          this.tmpNormMat.getNormalMatrix(obs.mesh.matrixWorld);
          for (let h = 0; h < hits.length; h++) {
            const hit = hits[h];
            const surfY = hit.point.y;
            const gap = pos.y - surfY;
            if (gap < -0.95 || gap > maxDrop || surfY <= bestY) continue;
            let nY = 1;
            let worldN: THREE.Vector3 | undefined;
            if (hit.face) {
              worldN = candidateNormal.copy(hit.face.normal).applyMatrix3(this.tmpNormMat).normalize();
              if (worldN.y < 0) worldN.negate();
              nY = worldN.y;
            }
            // Only treat upward-facing slopes (up to ~68°) as walkable footing
            if (nY >= 0.36) {
              bestY = surfY;
              onRoof = true;
              bestNormalScratch.copy(worldN ?? candidateNormal.set(0, 1, 0));
              bestNormal = bestNormalScratch;
              break;
            }
          }
        }
        continue;
      }

      const roofY = b.max.y;
      const gap = pos.y - roofY;
      if (gap >= -0.75 && gap <= maxDrop && roofY > bestY) {
        bestY = roofY;
        onRoof = true;
        bestNormalScratch.set(0, 1, 0);
        bestNormal = bestNormalScratch;
      }
    }

    if (bestY < 0) return null;
    return { y: bestY, onObstacleRoof: onRoof, normal: bestNormal?.clone() };
  }

  /**
   * Finds the nearest vertical monolith wall face within `maxDist` meters of `pos`.
   * Uses exact triangle faces for sliced/rotated rocks so empty AABB corners never trigger false walls.
   */
  public findNearestWall(
    pos: THREE.Vector3,
    maxDist = 4.4
  ): { point: THREE.Vector3; normal: THREE.Vector3; distance: number } | null {
    let bestDist = maxDist;
    let bestPoint: THREE.Vector3 | null = null;
    let bestNormal: THREE.Vector3 | null = null;

    const closest = this.tmpWallClosest ?? new THREE.Vector3();
    const candidateNormal = this.tmpWallNormal ?? new THREE.Vector3();
    const bestPointScratch = this.tmpWallBestPoint ?? new THREE.Vector3();
    const bestNormalScratch = this.tmpWallBestNormal ?? new THREE.Vector3();
    for (let i = 0; i < this.obstacles.length; i++) {
      const obs = this.obstacles[i];
      if (obs.intact === false || !obs.mesh.visible) continue;
      const b = obs.box;
      if (pos.y < b.min.y - 0.5 || pos.y > b.max.y + 0.8) continue;
      if (
        pos.x + bestDist < b.min.x ||
        pos.x - bestDist > b.max.x ||
        pos.z + bestDist < b.min.z ||
        pos.z - bestDist > b.max.z
      ) {
        continue;
      }

      const isSliced = obs.isSlicedChunk || (obs.slicedCount ?? 0) > 0;
      if (isSliced || obs.isRotated) {
        obs.mesh.updateMatrixWorld();
        const geo = obs.mesh.geometry;
        const posAttr = geo.attributes.position as THREE.BufferAttribute | undefined;
        if (!posAttr) continue;
        if (!geo.boundingBox) geo.computeBoundingBox();
        geo.boundingBox!.getCenter(this.tmpGeomCenter);
        this.tmpInvMat.copy(obs.mesh.matrixWorld).invert();
        this.tmpLocalPos.copy(pos).applyMatrix4(this.tmpInvMat);

        const idx = geo.index;
        const triCount = idx ? Math.floor(idx.count / 3) : Math.floor(posAttr.count / 3);
        for (let t = 0; t < triCount; t++) {
          const i0 = idx ? idx.getX(t * 3) : t * 3;
          const i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
          const i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
          this.tmpTriA.fromBufferAttribute(posAttr, i0);
          this.tmpTriB.fromBufferAttribute(posAttr, i1);
          this.tmpTriC.fromBufferAttribute(posAttr, i2);
          this.tmpTriEdge1.subVectors(this.tmpTriB, this.tmpTriA);
          this.tmpTriEdge2.subVectors(this.tmpTriC, this.tmpTriA);
          this.tmpTriNormal.crossVectors(this.tmpTriEdge1, this.tmpTriEdge2);
          if (this.tmpTriNormal.lengthSq() < 1e-10) continue;
          this.tmpTriNormal.normalize();
          if (this.tmpTriNormal.dot(this.tmpLocalDiff.subVectors(this.tmpTriA, this.tmpGeomCenter)) < 0) {
            this.tmpTriNormal.negate();
          }
          this.tmpWorldDiff.copy(this.tmpTriNormal).applyQuaternion(obs.mesh.quaternion).normalize();
          // Only vertical/steep wall faces
          if (Math.abs(this.tmpWorldDiff.y) > 0.52) continue;

          this.tmpTriObj.set(this.tmpTriA, this.tmpTriB, this.tmpTriC);
          this.tmpTriObj.closestPointToPoint(this.tmpLocalPos, this.tmpTriClosest);
          const d = this.tmpLocalPos.distanceTo(this.tmpTriClosest);
          if (d > 0.001 && d < bestDist) {
            bestDist = d;
            bestPoint = bestPointScratch.copy(this.tmpTriClosest).applyMatrix4(obs.mesh.matrixWorld);
            bestNormal = bestNormalScratch.copy(this.tmpWorldDiff);
          }
        }
        continue;
      }

      b.clampPoint(pos, closest);
      const dx = pos.x - closest.x;
      const dz = pos.z - closest.z;
      const horizDist = Math.hypot(dx, dz);
      if (horizDist < 0.001 || horizDist >= bestDist) continue;
      if (Math.abs(pos.y - closest.y) > 1.8) continue;

      const n = candidateNormal;
      if (Math.abs(dx) >= Math.abs(dz)) {
        n.set(dx > 0 ? 1 : -1, 0, 0);
      } else {
        n.set(0, 0, dz > 0 ? 1 : -1);
      }
      bestDist = horizDist;
      bestPoint = bestPointScratch.copy(closest);
      bestNormal = bestNormalScratch.copy(n);
    }

    if (!bestPoint || !bestNormal) return null;
    return { point: bestPoint.clone(), normal: bestNormal.clone(), distance: bestDist };
  }

  /**
   * Exact Sphere-vs-Convex-Mesh local-space collision for ANY diagonally sliced Dismantle chunk!
   * Follows the true 3D cut planes & sloped faces 1:1 — ZERO invisible ghost-box ledges!
   */
  private resolveSphereVsConvexMesh(
    pos: THREE.Vector3,
    vel: THREE.Vector3,
    radius: number,
    obs: BoxObstacle,
    outNormal: THREE.Vector3
  ): boolean {
    const geo = obs.mesh.geometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute | undefined;
    if (!posAttr || posAttr.count < 3) return false;

    obs.mesh.updateMatrixWorld();
    if (!geo.boundingBox) geo.computeBoundingBox();
    geo.boundingBox!.getCenter(this.tmpGeomCenter);

    this.tmpInvMat.copy(obs.mesh.matrixWorld).invert();
    this.tmpLocalPos.copy(pos).applyMatrix4(this.tmpInvMat);

    const idx = geo.index;
    const triCount = idx ? Math.floor(idx.count / 3) : Math.floor(posAttr.count / 3);
    if (triCount <= 0) return false;

    let insideAll = true;
    let maxInsideSd = -Infinity;
    let minDistSq = Infinity;
    let hasValidTri = false;

    for (let t = 0; t < triCount; t++) {
      const i0 = idx ? idx.getX(t * 3) : t * 3;
      const i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;

      this.tmpTriA.fromBufferAttribute(posAttr, i0);
      this.tmpTriB.fromBufferAttribute(posAttr, i1);
      this.tmpTriC.fromBufferAttribute(posAttr, i2);

      this.tmpTriEdge1.subVectors(this.tmpTriB, this.tmpTriA);
      this.tmpTriEdge2.subVectors(this.tmpTriC, this.tmpTriA);
      this.tmpTriNormal.crossVectors(this.tmpTriEdge1, this.tmpTriEdge2);
      if (this.tmpTriNormal.lengthSq() < 1e-10) continue;
      this.tmpTriNormal.normalize();

      // Orient outward from convex polyhedron center
      if (this.tmpTriNormal.dot(this.tmpLocalDiff.subVectors(this.tmpTriA, this.tmpGeomCenter)) < 0) {
        this.tmpTriNormal.negate();
      }
      hasValidTri = true;

      // Signed distance from sphere center to this face plane
      const sd = this.tmpLocalDiff.subVectors(this.tmpLocalPos, this.tmpTriA).dot(this.tmpTriNormal);
      if (sd > 0.0005) {
        insideAll = false;
      } else if (sd > maxInsideSd) {
        maxInsideSd = sd;
        this.tmpBestInsideNormal.copy(this.tmpTriNormal);
      }

      // Exact closest point on triangle
      this.tmpTriObj.set(this.tmpTriA, this.tmpTriB, this.tmpTriC);
      this.tmpTriObj.closestPointToPoint(this.tmpLocalPos, this.tmpTriClosest);
      const dSq = this.tmpLocalPos.distanceToSquared(this.tmpTriClosest);
      if (dSq < minDistSq) {
        minDistSq = dSq;
        this.tmpBestClosest.copy(this.tmpTriClosest);
        this.tmpBestFaceNormal.copy(this.tmpTriNormal);
      }
    }

    if (!hasValidTri) return false;

    const rSq = radius * radius;
    if (insideAll && maxInsideSd > -Infinity) {
      // Sphere center penetrated inside solid chunk — push straight out along nearest face plane!
      const pushDist = radius - maxInsideSd;
      this.tmpLocalPos.addScaledVector(this.tmpBestInsideNormal, pushDist);
      pos.copy(this.tmpLocalPos).applyMatrix4(obs.mesh.matrixWorld);
      this.tmpWorldDiff.copy(this.tmpBestInsideNormal).applyQuaternion(obs.mesh.quaternion).normalize();
      const vn = vel.dot(this.tmpWorldDiff);
      if (vn < 0) vel.addScaledVector(this.tmpWorldDiff, -vn);
      outNormal.copy(this.tmpWorldDiff);
      return true;
    }

    if (minDistSq < rSq) {
      if (minDistSq > 1e-7) {
        const dist = Math.sqrt(minDistSq);
        this.tmpLocalDiff.subVectors(this.tmpLocalPos, this.tmpBestClosest).divideScalar(dist);
        // Ensure push direction points outward along face normal if nearly tangent
        if (this.tmpLocalDiff.dot(this.tmpBestFaceNormal) < -0.15) {
          this.tmpLocalDiff.copy(this.tmpBestFaceNormal);
        }
        this.tmpLocalPos.addScaledVector(this.tmpLocalDiff, radius - dist);
        this.tmpWorldDiff.copy(this.tmpLocalDiff).applyQuaternion(obs.mesh.quaternion).normalize();
      } else {
        this.tmpLocalPos.addScaledVector(this.tmpBestFaceNormal, radius);
        this.tmpWorldDiff.copy(this.tmpBestFaceNormal).applyQuaternion(obs.mesh.quaternion).normalize();
      }
      pos.copy(this.tmpLocalPos).applyMatrix4(obs.mesh.matrixWorld);
      const vn = vel.dot(this.tmpWorldDiff);
      if (vn < 0) vel.addScaledVector(this.tmpWorldDiff, -vn);
      outNormal.copy(this.tmpWorldDiff);
      return true;
    }

    return false;
  }

  /**
   * Solid Sphere-vs-World collision with exact Convex-Triangle resolution for sliced Dismantle chunks
   * and exact OBB local-space resolution for rotated megaliths — ZERO ghost blocks, ZERO pass-through!
   */
  /** True when a point sits in the open corridor of one carved wall tunnel. */
  private pointInHoleCorridor(point: THREE.Vector3, seg: BeamHoleSegment, pad: number): boolean {
    this.tmpHoleRel.copy(point).sub(seg.origin);
    const along = this.tmpHoleRel.dot(seg.dir);
    if (along < -pad || along > seg.length + pad) return false;
    const radialSq = this.tmpHoleRel.lengthSq() - along * along;
    return radialSq < seg.radius * seg.radius;
  }

  /** Keeps a body inside the cylindrical rock wall of a carved tunnel. */
  private resolveTunnelConstraint(
    pos: THREE.Vector3,
    vel: THREE.Vector3,
    radius: number,
    seg: BeamHoleSegment,
  ): boolean {
    this.tmpHoleRel.copy(pos).sub(seg.origin);
    const along = this.tmpHoleRel.dot(seg.dir);
    if (along < 0 || along > seg.length) return false;
    const radialSq = this.tmpHoleRel.lengthSq() - along * along;
    if (radialSq >= seg.radius * seg.radius) return false;
    const maxRad = Math.max(.001, seg.radius - radius);
    if (radialSq <= maxRad * maxRad - 1e-4) return false;
    this.tmpHolePerp.copy(this.tmpHoleRel).addScaledVector(seg.dir, -along);
    const radial = this.tmpHolePerp.length();
    if (radial < 1e-5) return false;
    this.tmpHolePerp.divideScalar(radial);
    pos.addScaledVector(this.tmpHolePerp, maxRad - radial);
    const vn = vel.dot(this.tmpHolePerp);
    if (vn > 0) vel.addScaledVector(this.tmpHolePerp, -vn);
    return true;
  }

  /** Returns the carved tunnel segment belonging to an obstacle, if any. */
  private holeSegmentFor(obs: BoxObstacle): BeamHoleSegment | null {
    if (!this.beamHoleSegments) return null;
    for (let i = 0; i < this.beamHoleSegments.length; i++) {
      if (this.beamHoleSegments[i].obstacle === obs) return this.beamHoleSegments[i];
    }
    return null;
  }

  public resolveSphereCollision(
    pos: THREE.Vector3,
    vel: THREE.Vector3,
    radius: number,
    outNormal?: THREE.Vector3
  ): boolean {
    let collided = false;
    const hitNormal = this.tmpCollideNormal ?? new THREE.Vector3();

    if (pos.y < radius) {
      pos.y = radius;
      if (vel.y < 0) vel.y = 0;
      hitNormal.set(0, 1, 0);
      collided = true;
    }

    const maxBound = this.arenaHalfSize - 18;
    if (pos.y > this.maxAltitude) {
      pos.y = this.maxAltitude;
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

    const closest = this.tmpCollideClosest ?? new THREE.Vector3();
    const diff = this.tmpCollideDiff ?? new THREE.Vector3();
    const rSq = radius * radius;
    const meshHitNorm = this.tmpCollideMeshNorm ?? new THREE.Vector3();

    for (let i = 0; i < this.obstacles.length; i++) {
      const obs = this.obstacles[i];
      if (obs.intact === false || !obs.mesh.visible) continue;
      const b = obs.box;

      // Fast broadphase AABB reject
      if (
        pos.x + radius < b.min.x ||
        pos.x - radius > b.max.x ||
        pos.y + radius < b.min.y ||
        pos.y - radius > b.max.y ||
        pos.z + radius < b.min.z ||
        pos.z - radius > b.max.z
      ) {
        continue;
      }

      // Carved Hollow Purple tunnels are real empty space: the body is free to
      // walk/lie on the cylindrical rock wall instead of being teleported by
      // the intact AABB that still spans the opening.
      const segment = this.holeSegmentFor(obs);
      if (segment && this.pointInHoleCorridor(pos, segment, radius * .5)) {
        if (this.resolveTunnelConstraint(pos, vel, radius, segment)) {
          hitNormal.copy(this.tmpHolePerp);
          collided = true;
        }
        continue;
      }

      // EXACT 3D Triangle-Mesh Collision for ANY sliced Dismantle rock (lower half OR detached upper slab!)
      // Eliminates invisible AABB ghost-box footing on sloped/diagonal cut slabs!
      const isSliced = obs.isSlicedChunk || (obs.slicedCount ?? 0) > 0;
      if (isSliced) {
        if (this.resolveSphereVsConvexMesh(pos, vel, radius, obs, meshHitNorm)) {
          if (!collided || meshHitNorm.y > hitNormal.y) {
            hitNormal.copy(meshHitNorm);
          }
          collided = true;
        }
        continue;
      }

      // Exact OBB collision in local mesh space for intact rotated monoliths!
      if (obs.isRotated && obs.mesh.geometry.boundingBox) {
        obs.mesh.updateMatrixWorld();
        this.tmpInvMat.copy(obs.mesh.matrixWorld).invert();
        this.tmpLocalPos.copy(pos).applyMatrix4(this.tmpInvMat);
        const lb = obs.mesh.geometry.boundingBox;
        lb.clampPoint(this.tmpLocalPos, this.tmpLocalClosest);
        this.tmpLocalDiff.subVectors(this.tmpLocalPos, this.tmpLocalClosest);
        if (segment) {
          this.tmpWorldDiff.copy(this.tmpLocalClosest).applyMatrix4(obs.mesh.matrixWorld);
          if (this.pointInHoleCorridor(this.tmpWorldDiff, segment, 0)) {
            if (this.resolveTunnelConstraint(pos, vel, radius, segment)) {
              hitNormal.copy(this.tmpHolePerp);
              collided = true;
            }
            continue;
          }
        }
        const dSq = this.tmpLocalDiff.lengthSq();
        if (dSq < rSq) {
          if (dSq > 1e-6) {
            const dist = Math.sqrt(dSq);
            this.tmpLocalDiff.divideScalar(dist);
            this.tmpLocalPos.addScaledVector(this.tmpLocalDiff, radius - dist);
            pos.copy(this.tmpLocalPos).applyMatrix4(obs.mesh.matrixWorld);
            this.tmpWorldDiff.copy(this.tmpLocalDiff).applyQuaternion(obs.mesh.quaternion).normalize();
          } else {
            const dxMin = Math.abs(this.tmpLocalPos.x - lb.min.x);
            const dxMax = Math.abs(lb.max.x - this.tmpLocalPos.x);
            const dyMin = Math.abs(this.tmpLocalPos.y - lb.min.y);
            const dyMax = Math.abs(lb.max.y - this.tmpLocalPos.y);
            const dzMin = Math.abs(this.tmpLocalPos.z - lb.min.z);
            const dzMax = Math.abs(lb.max.z - this.tmpLocalPos.z);
            const minPen = Math.min(dxMin, dxMax, dyMin, dyMax, dzMin, dzMax);
            if (minPen === dyMax) {
              this.tmpLocalPos.y = lb.max.y + radius;
              this.tmpLocalDiff.set(0, 1, 0);
            } else if (minPen === dyMin) {
              this.tmpLocalPos.y = lb.min.y - radius;
              this.tmpLocalDiff.set(0, -1, 0);
            } else if (minPen === dxMin) {
              this.tmpLocalPos.x = lb.min.x - radius;
              this.tmpLocalDiff.set(-1, 0, 0);
            } else if (minPen === dxMax) {
              this.tmpLocalPos.x = lb.max.x + radius;
              this.tmpLocalDiff.set(1, 0, 0);
            } else if (minPen === dzMin) {
              this.tmpLocalPos.z = lb.min.z - radius;
              this.tmpLocalDiff.set(0, 0, -1);
            } else {
              this.tmpLocalPos.z = lb.max.z + radius;
              this.tmpLocalDiff.set(0, 0, 1);
            }
            pos.copy(this.tmpLocalPos).applyMatrix4(obs.mesh.matrixWorld);
            this.tmpWorldDiff.copy(this.tmpLocalDiff).applyQuaternion(obs.mesh.quaternion).normalize();
          }
          const vn = vel.dot(this.tmpWorldDiff);
          if (vn < 0) vel.addScaledVector(this.tmpWorldDiff, -vn);
          hitNormal.copy(this.tmpWorldDiff);
          collided = true;
        }
        continue;
      }

      // Axis-aligned solid box resolution
      b.clampPoint(pos, closest);
      if (segment && this.pointInHoleCorridor(closest, segment, 0)) {
        // This face has been vaporised by the beam; let the body enter the
        // opening, then the cylindrical tunnel wall takes over.
        if (this.resolveTunnelConstraint(pos, vel, radius, segment)) {
          hitNormal.copy(this.tmpHolePerp);
          collided = true;
        }
        continue;
      }
      diff.subVectors(pos, closest);
      const distSq = diff.lengthSq();
      if (distSq < rSq) {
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
          const vn = vel.dot(hitNormal);
          if (vn < 0) vel.addScaledVector(hitNormal, -vn);
        }
        collided = true;
      }
    }

    if (collided && outNormal) {
      outNormal.copy(hitNormal);
    }
    return collided;
  }

  private intersectBoxRay(
    origin: THREE.Vector3,
    dir: THREE.Vector3,
    b: THREE.Box3,
    maxDist: number,
    outNormal: THREE.Vector3
  ): number {
    const invX = Math.abs(dir.x) > 1e-6 ? 1 / dir.x : 1e9;
    const invY = Math.abs(dir.y) > 1e-6 ? 1 / dir.y : 1e9;
    const invZ = Math.abs(dir.z) > 1e-6 ? 1 / dir.z : 1e9;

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

    // Handle BOTH outside entry (tmin >= 0) AND already-inside origin (tmin < 0 <= tmax) so projectiles NEVER tunnel!
    if (tmax >= 0 && tmin <= tmax && tmin < maxDist) {
      if (tmin < 0) {
        outNormal.copy(dir).negate().normalize();
        return 0;
      }
      if (tmin === tminX) {
        outNormal.set(dir.x > 0 ? -1 : 1, 0, 0);
      } else if (tmin === tminY) {
        outNormal.set(0, dir.y > 0 ? -1 : 1, 0);
      } else {
        outNormal.set(0, 0, dir.z > 0 ? -1 : 1);
      }
      return tmin;
    }
    return -1;
  }

  /**
   * Checks whether a projectile sphere overlaps ANY solid obstacle (including rotated & sliced rock chunks!).
   * Guarantees projectiles of any size or speed NEVER pass through solid or sliced rocks!
   */
  public checkSphereHit(pos: THREE.Vector3, radius: number): RayHit | null {
    if (pos.y <= radius) {
      return {
        point: new THREE.Vector3(pos.x, 0, pos.z),
        normal: new THREE.Vector3(0, 1, 0),
        distance: Math.max(0, pos.y),
        isGround: true,
      };
    }

    const rSq = radius * radius;
    const closest = new THREE.Vector3();
    const diff = new THREE.Vector3();

    for (let i = 0; i < this.obstacles.length; i++) {
      const obs = this.obstacles[i];
      if (obs.intact === false || !obs.mesh.visible) continue;
      const b = obs.box;

      if (
        pos.x + radius < b.min.x ||
        pos.x - radius > b.max.x ||
        pos.y + radius < b.min.y ||
        pos.y - radius > b.max.y ||
        pos.z + radius < b.min.z ||
        pos.z - radius > b.max.z
      ) {
        continue;
      }

      // Exact Convex-Mesh Check for ANY sliced rock (standing lower half OR detached falling/landed chunk!)
      // Guarantees 100% solid blocking on true cut faces AND zero false hits in empty cut-away AABB corners!
      const isSliced = obs.isSlicedChunk || (obs.slicedCount ?? 0) > 0;
      if (isSliced) {
        obs.mesh.updateMatrixWorld();
        const toCenter = obs.center.clone().sub(pos);
        const distToCenter = toCenter.length();
        if (distToCenter < 1e-4) {
          return {
            point: pos.clone(),
            normal: new THREE.Vector3(0, 1, 0),
            distance: 0,
            isGround: false,
          };
        }
        const rayDir = toCenter.divideScalar(distToCenter);
        this.meshRaycaster.set(pos, rayDir);
        this.meshRaycaster.near = 0;
        this.meshRaycaster.far = distToCenter;
        const hits = this.meshRaycaster.intersectObject(obs.mesh, false);

        if (hits.length === 0) {
          return {
            point: pos.clone(),
            normal: rayDir.clone().negate(),
            distance: 0,
            isGround: false,
          };
        }
        if (hits[0].distance <= radius) {
          let hitNorm = rayDir.clone().negate();
          if (hits[0].face) {
            this.tmpNormMat.getNormalMatrix(obs.mesh.matrixWorld);
            hitNorm = hits[0].face.normal.clone().applyMatrix3(this.tmpNormMat).normalize();
            if (hitNorm.dot(rayDir) > 0) hitNorm.negate();
          }
          return {
            point: hits[0].point.clone(),
            normal: hitNorm,
            distance: hits[0].distance,
            isGround: false,
          };
        }
        continue;
      }

      if (obs.isRotated && obs.mesh.geometry.boundingBox) {
        obs.mesh.updateMatrixWorld();
        this.tmpInvMat.copy(obs.mesh.matrixWorld).invert();
        this.tmpLocalPos.copy(pos).applyMatrix4(this.tmpInvMat);
        const lb = obs.mesh.geometry.boundingBox;
        lb.clampPoint(this.tmpLocalPos, this.tmpLocalClosest);
        this.tmpLocalDiff.subVectors(this.tmpLocalPos, this.tmpLocalClosest);
        const dSq = this.tmpLocalDiff.lengthSq();
        if (dSq <= rSq) {
          if (dSq > 1e-6) {
            this.tmpWorldDiff.copy(this.tmpLocalDiff).normalize().applyQuaternion(obs.mesh.quaternion).normalize();
          } else {
            this.tmpWorldDiff.set(0, 1, 0);
          }
          const worldPt = this.tmpLocalClosest.clone().applyMatrix4(obs.mesh.matrixWorld);
          return {
            point: worldPt,
            normal: this.tmpWorldDiff.clone(),
            distance: Math.sqrt(dSq),
            isGround: false,
          };
        }
        continue;
      }

      b.clampPoint(pos, closest);
      diff.subVectors(pos, closest);
      const dSq = diff.lengthSq();
      if (dSq <= rSq) {
        const normal = dSq > 1e-6 ? diff.clone().normalize() : new THREE.Vector3(0, 1, 0);
        return {
          point: closest.clone(),
          normal,
          distance: Math.sqrt(dSq),
          isGround: false,
        };
      }
    }
    return null;
  }

  public raycast(origin: THREE.Vector3, dir: THREE.Vector3, maxDist: number): RayHit | null {
    const rayHitNormal = this.tmpRayHitNormal ?? new THREE.Vector3();
    let bestDist = maxDist;
    let hitNormal: THREE.Vector3 | null = null;
    let obstacle: BoxObstacle | undefined;
    let isGround = false;

    if (dir.y < -1e-5 && origin.y >= 0) {
      const t = -origin.y / dir.y;
      if (t >= 0 && t < bestDist) {
        bestDist = t;
        rayHitNormal.set(0, 1, 0);
        hitNormal = rayHitNormal;
        isGround = true;
      }
    }

    const candNormal = this.tmpRayCandNormal ?? new THREE.Vector3();
    for (let i = 0; i < this.obstacles.length; i++) {
      const obs = this.obstacles[i];
      if (obs.intact === false || !obs.mesh.visible) continue;

      // Fast broadphase AABB ray test (now also catches origin-inside-AABB!)
      const broadHit = this.intersectBoxRay(origin, dir, obs.box, bestDist, candNormal);
      if (broadHit < 0) continue;

      // Exact Triangle-Mesh Raycast for ANY sliced rock (both standing lower half AND detached falling/landed chunks!)
      // Guarantees 100% solid blocking matching the exact diagonal cut geometry!
      const isSliced = obs.isSlicedChunk || (obs.slicedCount ?? 0) > 0;
      if (isSliced) {
        obs.mesh.updateMatrixWorld();
        this.meshRaycaster.set(origin, dir);
        this.meshRaycaster.near = 0;
        this.meshRaycaster.far = bestDist;
        const hits = this.meshRaycaster.intersectObject(obs.mesh, false);
        if (hits.length > 0 && hits[0].distance < bestDist) {
          bestDist = hits[0].distance;
          obstacle = obs;
          isGround = false;
          if (hits[0].face) {
            this.tmpNormMat.getNormalMatrix(obs.mesh.matrixWorld);
            const wn = rayHitNormal.copy(hits[0].face.normal).applyMatrix3(this.tmpNormMat).normalize();
            if (wn.dot(dir) > 0) wn.negate();
            hitNormal = wn;
          } else {
            hitNormal = rayHitNormal.copy(dir).negate();
          }
        } else if (broadHit === 0) {
          // Fallback: if origin started deep inside a moving sliced chunk's local bounding box, block immediately!
          this.tmpInvMat.copy(obs.mesh.matrixWorld).invert();
          this.tmpLocalPos.copy(origin).applyMatrix4(this.tmpInvMat);
          if (obs.mesh.geometry.boundingBox?.containsPoint(this.tmpLocalPos)) {
            bestDist = 0;
            obstacle = obs;
            isGround = false;
            hitNormal = rayHitNormal.copy(dir).negate();
          }
        }
        continue;
      }

      if (obs.isRotated && obs.mesh.geometry.boundingBox) {
        obs.mesh.updateMatrixWorld();
        this.tmpInvMat.copy(obs.mesh.matrixWorld).invert();
        this.tmpRayOriginLocal.copy(origin).applyMatrix4(this.tmpInvMat);
        this.tmpInvQuat.copy(obs.mesh.quaternion).invert();
        this.tmpRayDirLocal.copy(dir).applyQuaternion(this.tmpInvQuat).normalize();
        const tLocal = this.intersectBoxRay(
          this.tmpRayOriginLocal,
          this.tmpRayDirLocal,
          obs.mesh.geometry.boundingBox,
          bestDist,
          this.tmpRayNormLocal
        );
        if (tLocal >= 0 && tLocal < bestDist) {
          bestDist = tLocal;
          obstacle = obs;
          isGround = false;
          hitNormal = rayHitNormal.copy(this.tmpRayNormLocal).applyQuaternion(obs.mesh.quaternion).normalize();
        }
      } else if (broadHit < bestDist) {
        bestDist = broadHit;
        obstacle = obs;
        isGround = false;
        hitNormal = rayHitNormal.copy(candNormal);
      }
    }

    if (!hitNormal) return null;
    const finalPoint = origin.clone().addScaledVector(dir, bestDist);
    if (!isGround && this.pointInsideBeamHole(finalPoint)) return null;
    return {
      point: finalPoint,
      // Single allocation for the caller-owned normal (tracker is scratch).
      normal: hitNormal.clone(),
      distance: bestDist,
      isGround,
      ...(obstacle && { obstacle }),
    };
  }

  /** A direct shatter affects this obstacle alone; no radius damage or actor hit. */
  public shatterBreakable(obs: BoxObstacle): boolean {
    if (!obs.breakable || obs.intact === false) return false;
    obs.hp = 0;
    obs.intact = false;
    obs.mesh.visible = false;
    return true;
  }

  public damageBreakableNear(
    point: THREE.Vector3,
    radius: number,
    damage: number
  ): BoxObstacle[] {
    const shattered: BoxObstacle[] = [];
    const closest = this.tmpBreakClosest ?? new THREE.Vector3();
    const rSq = radius * radius;

    for (let i = 0; i < this.obstacles.length; i++) {
      const obs = this.obstacles[i];
      if (!obs.breakable || obs.intact === false) continue;
      obs.box.clampPoint(point, closest);
      if (closest.distanceToSquared(point) <= rSq) {
        obs.hp = (obs.hp ?? 110) - damage;
        if (obs.hp <= 0 && this.shatterBreakable(obs)) shattered.push(obs);
      }
    }
    return shattered;
  }

  /** Carves a real, see-through tunnel through every rock along the beam axis. */
  public carveBeamHole(origin: THREE.Vector3, dir: THREE.Vector3, radius: number, range: number): void {
    const idx = this.beamHoleCursor % this.maxBeamHoles;
    this.beamHoleCursor++;
    this.beamHoleOrigin[idx].copy(origin);
    this.beamHoleDir[idx].copy(dir).normalize();
    this.beamHoleRadius[idx] = Math.max(.5, radius);
    this.beamHoleRange[idx] = Math.max(1, range + 2);
    // Add dark, rocky tunnel walls for every wall thickness the beam crosses.
    // Without these the cut is see-through but reads as a flat black sticker.
    const ray = new THREE.Raycaster(origin, this.beamHoleDir[idx], 0, range + 2);
    for (const obs of this.obstacles) {
      if (!obs.mesh.visible || obs.intact === false) continue;
      const hits = ray.intersectObject(obs.mesh, false);
      if (hits.length < 2) continue;
      let t0 = Infinity, t1 = -Infinity;
      for (const h of hits) {
        const along = h.point.clone().sub(origin).dot(this.beamHoleDir[idx]);
        t0 = Math.min(t0, along);
        t1 = Math.max(t1, along);
      }
      const len = t1 - t0;
      if (!isFinite(len) || len < .35) continue;
      const geo = new THREE.CylinderGeometry(radius * .90, radius * .90, len, 40, 1, true);
      const sleeve = new THREE.Mesh(geo, this.beamSleeveMat);
      sleeve.position.copy(origin).addScaledVector(this.beamHoleDir[idx], (t0 + t1) * .5);
      sleeve.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), this.beamHoleDir[idx]);
      sleeve.renderOrder = 3;
      this.beamSleeveGroup?.add(sleeve);
      this.beamSleeves.push(sleeve);
      this.beamHoleSegments.push({
        obstacle: obs,
        origin: origin.clone().addScaledVector(this.beamHoleDir[idx], t0),
        dir: this.beamHoleDir[idx].clone(),
        radius,
        length: len,
      });
      if (this.beamHoleSegments.length > 32) this.beamHoleSegments.shift();
    }
    while (this.beamSleeves.length > 24) {
      const old = this.beamSleeves.shift();
      if (old) {
        old.removeFromParent();
        old.geometry.dispose();
      }
    }
    this.beamHoleCount = Math.min(this.maxBeamHoles, this.beamHoleCount + 1);
    this.beamHoleUniforms.uBeamHoleCount.value = this.beamHoleCount;
    this.beamHoleUniforms.uBeamHoleOrigin.value = this.beamHoleOrigin;
    this.beamHoleUniforms.uBeamHoleDir.value = this.beamHoleDir;
    this.beamHoleUniforms.uBeamHoleRadius.value = this.beamHoleRadius;
    this.beamHoleUniforms.uBeamHoleRange.value = this.beamHoleRange;
    for (const mat of this.rockMats) mat.needsUpdate = true;
  }

  public clearBeamHoles(): void {
    for (const s of this.beamSleeves ?? []) {
      s.removeFromParent();
      s.geometry.dispose();
    }
    if (this.beamSleeves) this.beamSleeves.length = 0;
    if (this.beamHoleSegments) this.beamHoleSegments.length = 0;
    this.beamHoleCount = 0;
    this.beamHoleCursor = 0;
    this.beamHoleRadius?.fill(0);
    this.beamHoleRange?.fill(0);
    if (this.beamHoleUniforms) this.beamHoleUniforms.uBeamHoleCount.value = 0;
    for (const mat of this.rockMats ?? []) mat.needsUpdate = true;
  }

  public pointInsideBeamHole(point: THREE.Vector3): boolean {
    for (let i = 0; i < this.beamHoleCount; i++) {
      const rel = this.tmpWorldDiff.copy(point).sub(this.beamHoleOrigin[i]);
      const along = rel.dot(this.beamHoleDir[i]);
      if (along < -.4 || along > this.beamHoleRange[i]) continue;
      rel.addScaledVector(this.beamHoleDir[i], -along);
      if (rel.lengthSq() < this.beamHoleRadius[i] * this.beamHoleRadius[i] * .81) return true;
    }
    return false;
  }

  public resetBreakables(): void {
    this.clearBeamHoles();
    for (let i = 0; i < this.obstacles.length; i++) {
      const obs = this.obstacles[i];
      if (!obs.breakable) continue;
      obs.intact = true;
      obs.hp = obs.maxHp ?? 110;
      obs.mesh.visible = true;
    }
  }
}

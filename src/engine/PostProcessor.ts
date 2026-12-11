import * as THREE from 'three';
import type { SpeechLensSample } from '../vfx/CursedSpeechVFX';
import type { GraphicsQuality, ImpactFrameStyle } from '../types/game';
import { DelugeImpactFrames } from './DelugeImpactFrames.ts';
import type { DelugeImpactContact } from './DelugeImpactFrames';

export class PostProcessor {
  private renderer: THREE.WebGLRenderer;
  private sceneRT: THREE.WebGLRenderTarget;
  private bloomRT1: THREE.WebGLRenderTarget;
  private bloomRT2: THREE.WebGLRenderTarget;

  private quadScene: THREE.Scene;
  private quadCamera: THREE.OrthographicCamera;
  private quadMesh: THREE.Mesh;

  private brightPassMat: THREE.ShaderMaterial;
  private blurPassMat: THREE.ShaderMaterial;
  private compositeMat: THREE.ShaderMaterial;
  private readonly speechPass: THREE.ShaderMaterial;
  private speechRT: THREE.WebGLRenderTarget | null = null;

  // Exact 4-stage video-faithful anime Impact Frame state
  // Stage 1: White bg + radially-stippled SOLID BLACK monoliths + dense black radial needle starburst (v1_f22 / v2_f287)
  // Stage 2: Pitch-black center + huge jagged white radial spikes from edges + white trail (v1_f23)
  // Stage 3: Pitch-black bg + ACTUAL scene monoliths INVERTED TO PURE WHITE with jagged radial spike-smear (v1_f24 / v2_f288-289)
  // Stage 4: Crisp white flash + stippled black monolith ghost rapidly dissolving back to daylight (v1_f25-26 / v2_f290-291)
  private impactStyle: ImpactFrameStyle = 'none';
  private impactTimer = 0;
  private impactDuration = 0.16;
  private impactCenter = new THREE.Vector2(0.5, 0.5);
  private impactSeed = 0;
  private speechImpactMix: number | null = null;
  private readonly delugeFrames = new DelugeImpactFrames();
  private chromaStrength = 0;
  private flashStrength = 0;
  private speedLinesStrength = 0;
  private impactDustStrength = 0;
  // Dismantle post-slash Space-Warp Refraction Lens Wave (reference4 f160-f161 & f336-f337!)
  private spaceWarpTimer = 0;
  private readonly spaceWarpDur = 0.36;
  private slashAngle = 0;
  // Arcane Blink Spatial Folding Lens Pull & 2-Frame Void-Violet Inversion Snap!
  private blinkWarpTimer = 0;
  private readonly blinkWarpDur = 0.34;
  private blinkAimActive = 0;
  // World-Cutting Slash Real Screen-Space World Split (UV Reality Shear + Void Seam + Villain Eclipse Aftermath!)
  private worldSplitTimer = 0;
  private readonly worldSplitDur = 0.90;
  private wcsChantActive = 0;
  private wcsAftermathTimer = 0;
  private readonly wcsAftermathDur = 3.8;
  // Black Flash Zone State (120%) & Domain Amplification rim tint + Malevolent Shrine Ritual/Wave/Domain Eclipse
  private zoneAuraTint = 0;
  private domainAmpTint = 0;
  private shrineDomainTint = 0;
  private shrineRitualTint = 0;
  private eaGrade = 0;
  private eaGradeTarget = 0;
  private eaShock = 0;
  private eaShockPower = 0;
  private readonly eaShockCenter = new THREE.Vector2(.5, .5);
  private readonly eaShockSample = new THREE.Vector3();
  private readonly speechLens = new THREE.Vector4(0, 0, 0, 0);
  private readonly speechLensColor = new THREE.Color();
  private readonly speechCenter = new THREE.Vector3();
  private readonly speechRimPoint = new THREE.Vector3();
  private shrineWaveTimer = 0;
  private readonly shrineWaveDur = 0.78;
  private gravityStrength = 0;
  private gravityTarget = 0;
  private readonly gravityCenter = new THREE.Vector2(.5, .5);
  private gravityRadius = .2;
  private readonly gravityColor = new THREE.Color(0x4fc3ff);
  private elapsedTime = 0;
  private bloomScale: number;

  constructor(renderer: THREE.WebGLRenderer, width: number, height: number, isMobile = false) {
    this.renderer = renderer;
    this.bloomScale = isMobile ? 0.32 : 0.42;

    const supportsHalfFloatRT =
      renderer.capabilities.isWebGL2 &&
      (renderer.extensions.has('EXT_color_buffer_float') ||
        renderer.extensions.has('EXT_color_buffer_half_float'));
    const rtType = supportsHalfFloatRT ? THREE.HalfFloatType : THREE.UnsignedByteType;

    const rtOpts: THREE.RenderTargetOptions = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: rtType,
      depthBuffer: true,
    };

    const bloomOpts: THREE.RenderTargetOptions = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: rtType,
      depthBuffer: false,
    };

    this.sceneRT = new THREE.WebGLRenderTarget(width, height, rtOpts);
    const bw = Math.max(2, Math.floor(width * this.bloomScale));
    const bh = Math.max(2, Math.floor(height * this.bloomScale));
    this.bloomRT1 = new THREE.WebGLRenderTarget(bw, bh, bloomOpts);
    this.bloomRT2 = new THREE.WebGLRenderTarget(bw, bh, bloomOpts);

    this.quadScene = new THREE.Scene();
    this.quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const vertexShader = /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `;

    // Tuned bloom bright-pass so cyan hex shields, golden runes & explosions have crisp anime glow!
    this.brightPassMat = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: null },
        uThreshold: { value: 0.72 },
      },
      vertexShader,
      fragmentShader: /* glsl */ `
        uniform sampler2D tDiffuse;
        uniform float uThreshold;
        varying vec2 vUv;
        void main() {
          vec3 col = texture2D(tDiffuse, vUv).rgb;
          float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
          float maxC = max(col.r, max(col.g, col.b));
          float sat = maxC - min(col.r, min(col.g, col.b));
          // Let saturated bright cyan/gold magic & emissives bloom cleanly without blowing out the grey floor
          float metric = max(lum, maxC * 0.88 + sat * 0.25);
          float contrib = smoothstep(uThreshold, uThreshold + 0.30, metric);
          gl_FragColor = vec4(col * contrib, 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false,
    });

    this.blurPassMat = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: null },
        uDirection: { value: new THREE.Vector2(1 / bw, 0) },
      },
      vertexShader,
      fragmentShader: /* glsl */ `
        uniform sampler2D tDiffuse;
        uniform vec2 uDirection;
        varying vec2 vUv;
        void main() {
          vec3 sum = texture2D(tDiffuse, vUv).rgb * 0.227027;
          sum += texture2D(tDiffuse, vUv + uDirection * 1.384615).rgb * 0.316216;
          sum += texture2D(tDiffuse, vUv - uDirection * 1.384615).rgb * 0.316216;
          sum += texture2D(tDiffuse, vUv + uDirection * 3.230769).rgb * 0.070270;
          sum += texture2D(tDiffuse, vUv - uDirection * 3.230769).rgb * 0.070270;
          gl_FragColor = vec4(sum, 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false,
    });

    // Local refraction only runs while the word is visible. Keep the shared
    // impact/composite program and the idle render path unchanged.
    this.speechPass = new THREE.ShaderMaterial({
      uniforms: {
        tInput: { value: this.sceneRT.texture }, uLens: { value: this.speechLens }, uColor: { value: this.speechLensColor },
        uAspect: { value: width / height }, uTime: { value: 0 },
      },
      vertexShader,
      fragmentShader: /* glsl */ `
        uniform sampler2D tInput;
        uniform vec4 uLens;
        uniform vec3 uColor;
        uniform float uTime, uAspect;
        varying vec2 vUv;
        void main() {
          vec2 aspect = vec2(uAspect, 1.0);
          vec2 p = (vUv - uLens.xy) * aspect;
          float d = length(p);
          float a = atan(p.y, p.x + .00001);
          float radius = uLens.z * (.985 + .026 * sin(a*5.0-uTime*34.0) + .012 * cos(a*17.0+uTime*42.0));
          float x = (d - radius) / (.025 + radius*.127);
          float innerX = (x+1.98)*.79;
          float inner = exp(-innerX * innerX);
          float outer = exp(-x*x*.86);
          float buzz = sin(x*4.1-uTime*26.0 + .38*sin(a*9.0));
          vec2 radial = p / max(.001,d);
          float shear = (.056 * outer * buzz + .027 * inner * sin(x*3.6+uTime*17.0)) * uLens.w;
          vec2 tangent = vec2(-radial.y, radial.x);
          vec2 uv = clamp(vUv + (radial * shear + tangent * sin(a*6.0+uTime*19.0) * outer * uLens.w*.013) / aspect,
            vec2(.0005), vec2(.9995));
          float rim = (exp(-abs(x)*4.3)*.23 + inner*.064) * uLens.w;
          float ink = (outer*(.12+.13*buzz) + inner*.075) * uLens.w;
          vec2 fringe = radial / aspect * (rim + outer*.045*uLens.w) * .023;
          vec3 col = vec3(texture2D(tInput, uv + fringe).r, texture2D(tInput, uv).g, texture2D(tInput, uv - fringe).b);
          col = mix(col, col*vec3(.42,.30,.56) + vec3(.027,.011,.042), clamp(ink, 0.0,.37));
          gl_FragColor = vec4(col + uColor * rim, 1.0);
        }
      `,
      depthTest: false, depthWrite: false, toneMapped: false,
    });

    this.compositeMat = new THREE.ShaderMaterial({
      uniforms: {
        tScene: { value: null },
        tBloom: { value: null },
        uResolution: { value: new THREE.Vector2(width, height) },
        uTime: { value: 0 },
        uBloomStrength: { value: 0.78 },
        uChroma: { value: 0 },
        uFlash: { value: 0 },
        uSpeedLines: { value: 0 },
        uImpactDust: { value: 0 },
        uSpaceWarp: { value: 0 },
        uSlashAngle: { value: 0 },
        uBlinkWarp: { value: 0 },
        uBlinkAim: { value: 0 },
        uWorldSplit: { value: 0 },
        uWcsChant: { value: 0 },
        uWcsAftermath: { value: 0 },
        uZoneAura: { value: 0 },
        uDomainAmpTint: { value: 0 },
        uShrineDomain: { value: 0 },
        uShrineRitual: { value: 0 },
        uShrineWave: { value: 0 },
        uEaGrade: { value: 0 },
        uEaShock: { value: 0 },
        uEaShockPower: { value: 0 },
        uEaShockCenter: { value: this.eaShockCenter },
        uGravity: { value: 0 },
        uGravityCenter: { value: this.gravityCenter },
        uGravityRadius: { value: .2 },
        uGravityColor: { value: this.gravityColor },
        uImpactMode: { value: 0 }, // 0=off, 1-4=standard, 11-14=Dismantle, 21-24=WCS, 41-44=Black Flash, 51-55=Shrine, 61=Royal Deluge, 62=Crush
        uImpactFade: { value: 1.0 },
        uImpactMix: { value: 1.0 },
        uImpactCenter: { value: new THREE.Vector2(0.5, 0.5) },
        uImpactSeed: { value: 0 },
      },
      vertexShader,
      fragmentShader: /* glsl */ `
        uniform sampler2D tScene;
        uniform sampler2D tBloom;
        uniform vec2 uResolution;
        uniform float uTime;
        uniform float uBloomStrength;
        uniform float uChroma;
        uniform float uFlash;
        uniform float uSpeedLines;
        uniform float uImpactDust;
        uniform float uSpaceWarp;
        uniform float uSlashAngle;
        uniform float uBlinkWarp;
        uniform float uBlinkAim;
        uniform float uWorldSplit;
        uniform float uWcsChant;
        uniform float uWcsAftermath;
        uniform float uZoneAura;
        uniform float uDomainAmpTint;
        uniform float uShrineDomain;
        uniform float uShrineRitual;
        uniform float uShrineWave;
        uniform float uEaGrade, uEaShock, uEaShockPower;
        uniform vec2 uEaShockCenter;
        uniform float uGravity;
        uniform vec2 uGravityCenter;
        uniform float uGravityRadius;
        uniform vec3 uGravityColor;
        uniform int uImpactMode;
        uniform float uImpactFade;
        uniform float uImpactMix;
        uniform vec2 uImpactCenter;
        uniform float uImpactSeed;
        varying vec2 vUv;

        float hash12(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
        }

        float noise1D(float x) {
          float i = floor(x);
          float f = fract(x);
          float u = f * f * (3.0 - 2.0 * f);
          return mix(hash12(vec2(i, 1.7)), hash12(vec2(i + 1.0, 1.7)), u);
        }

        // Detect dark scene geometry (monolith towers, dark rocks, horizon band, cast shadows)
        // vs bright sky/concrete floor
        float sampleDarkGeo(vec2 p) {
          vec2 cp = clamp(p, vec2(0.001), vec2(0.999));
          vec3 s = texture2D(tScene, cp).rgb;
          float lum = dot(s, vec3(0.299, 0.587, 0.114));
          // Also catch vivid crimson player body / dark blue horizon band cleanly
          float isDark = 1.0 - smoothstep(0.41, 0.50, lum);
          // Exclude super-bright hot emissive fire/beams from dark silhouette
          float hot = step(0.85, s.r) * step(0.28, s.r - s.b);
          return clamp(isDark * (1.0 - hot), 0.0, 1.0);
        }

        // Detect pure-white ribbon trail / bright sparks / hot fiery emissives for Selective Color Pop (v1 f165-f168!)
        void detectEmissives(vec3 s, vec3 b, out float isWhiteTrail, out float isHotFire, out vec3 hotColor) {
          vec3 combined = s + b * 0.75;
          float maxC = max(s.r, max(s.g, s.b));
          float minC = min(s.r, min(s.g, s.b));
          float sat = maxC - minC;
          // Pure blazing white trail or flash core (high luma, very low saturation)
          isWhiteTrail = smoothstep(0.90, 0.97, minC) * (1.0 - smoothstep(0.08, 0.22, sat));

          // Selective Color Pop: fiery orange/red/gold magic (Boss sigil, fireballs, solar beams, hot blast cores!)
          float warmth = combined.r - combined.b;
          isHotFire = smoothstep(0.46, 0.82, combined.r) * smoothstep(0.16, 0.36, warmth);
          float heatCore = smoothstep(0.52, 1.05, combined.g);
          vec3 crimson = vec3(1.0, 0.16, 0.03);
          vec3 emberGold = vec3(1.0, 0.68, 0.12);
          vec3 whiteGold = vec3(1.0, 0.95, 0.56);
          hotColor = mix(crimson, emberGold, heatCore);
          hotColor = mix(hotColor, whiteGold, smoothstep(0.88, 1.35, combined.r + combined.g * 0.5));
        }

        void main() {
          vec2 uv = vUv;
          vec2 aspect = vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
          vec2 fromCenter = (uv - 0.5) * aspect;
          float distCenter = length(fromCenter);

          // WORLD-CUTTING SLASH: REAL SCREEN-SPACE REALITY SPLIT (both halves of the screen shear & separate violently!)
          float wcsSeamMask = 0.0;
          float wcsSeamRim = 0.0;
          float wcsSeamVein = 0.0;
          if (uWorldSplit > 0.001) {
            float csW = cos(uSlashAngle);
            float snW = sin(uSlashAngle);
            vec2 rotW = vec2(fromCenter.x * csW + fromCenter.y * snW, -fromCenter.x * snW + fromCenter.y * csW);
            float splitSide = rotW.y >= 0.0 ? 1.0 : -1.0;
            float jagW = (noise1D(rotW.x * 36.0 + uImpactSeed * 3.1) - 0.5) * 0.0095 * uWorldSplit
                       + (noise1D(rotW.x * 114.0 - uImpactSeed * 7.4) - 0.5) * 0.0035 * uWorldSplit;
            float seamDist = abs(rotW.y + jagW);
            float splitAmt = pow(uWorldSplit, 0.62);
            // Violent tangential reality shear + perpendicular abyssal opening!
            vec2 cutTangent = vec2(csW, snW) / aspect;
            vec2 cutNormal  = vec2(-snW, csW) / aspect;
            uv += cutTangent * splitSide * (0.092 * splitAmt);
            uv -= cutNormal  * splitSide * (0.020 * splitAmt);
            uv = clamp(uv, vec2(0.001), vec2(0.999));

            float halfGap = 0.0035 + 0.026 * splitAmt;
            wcsSeamMask = 1.0 - smoothstep(halfGap * 0.50, halfGap * 1.02, seamDist);
            wcsSeamRim  = (1.0 - smoothstep(halfGap * 0.80, halfGap * 2.45, seamDist)) * (1.0 - wcsSeamMask * 0.85);
            wcsSeamVein = smoothstep(0.62, 0.90, noise1D(rotW.x * 86.0 + uTime * 18.0)) * wcsSeamMask;
          }

          // Dismantle Post-Cut Space-Warp Bubble Refraction Wave (exact reference4 f160-f161 & f336-f337!)
          float warpRingVis = 0.0;
          if (uSpaceWarp > 0.001 && uImpactMode == 0) {
            float prog = 1.0 - uSpaceWarp; // 0 -> 1 expanding outward
            float ringR = mix(0.08, 1.32, prog);
            float bandW = mix(0.16, 0.24, prog);
            float band = 1.0 - smoothstep(0.0, bandW, abs(distCenter - ringR));
            float ripple = sin((distCenter - ringR) * 34.0) * band * uSpaceWarp;
            vec2 warpDir = fromCenter / max(0.001, distCenter);
            uv += warpDir * ripple * 0.036;
            // Secondary subtle shockwave ring line highlight
            float crispRing = 1.0 - smoothstep(0.0, 0.022, abs(distCenter - ringR));
            float innerRing = 1.0 - smoothstep(0.0, 0.016, abs(distCenter - ringR * 0.72));
            warpRingVis = (crispRing * 0.55 + innerRing * 0.35) * uSpaceWarp;
          }

          // Arcane Blink Spatial Folding Lens Pull + Refractive Glass Ripple Ring!
          float blinkRingVis = 0.0;
          if (uBlinkWarp > 0.001 && uImpactMode == 0) {
            float prog = 1.0 - uBlinkWarp; // 0 -> 1
            float pull = sin(clamp(uBlinkWarp * 3.14159, 0.0, 3.14159)) * 0.095;
            float ringR = mix(0.06, 1.38, prog);
            float ringBand = 1.0 - smoothstep(0.0, 0.16, abs(distCenter - ringR));
            float ripple = sin((distCenter - ringR) * 42.0) * ringBand * uBlinkWarp * 0.032;
            vec2 warpDir = fromCenter / max(0.001, distCenter);
            uv -= warpDir * (pull * smoothstep(0.06, 0.85, distCenter) - ripple);
            blinkRingVis = (1.0 - smoothstep(0.0, 0.024, abs(distCenter - ringR))) * uBlinkWarp;
          }

          // LIMITLESS GRAVITY LENS: screen-space spacetime curvature around Blue / Red / Hollow Purple.
          float gravityVis = 0.0;
          if (uGravity > 0.002 && uImpactMode == 0) {
            vec2 rel = (vUv - uGravityCenter) * aspect;
            float gd = length(rel);
            float gr = max(.035, uGravityRadius);
            float inside = 1.0 - smoothstep(gr * .82, gr * 1.62, gd);
            float throat = exp(-gd * gd / max(.0008, gr * gr * .28));
            vec2 pull = rel / max(.001, gd);
            uv -= pull / aspect * uGravity * (inside * inside * .105 + throat * .05);
            float swirl = uGravity * inside * inside * .105;
            float cg = cos(swirl), sg = sin(swirl);
            vec2 rotated = vec2(rel.x * cg - rel.y * sg, rel.x * sg + rel.y * cg);
            uv += (rotated - rel) / aspect * .9;
            float rim = smoothstep(gr * .86, gr * 1.04, gd) * (1.0 - smoothstep(gr * 1.04, gr * 1.9, gd));
            gravityVis = (rim * .65 + throat * .2) * uGravity;
          }

          // MALEVOLENT SHRINE FIRST-SECOND RITUAL: Inward Vacuum Lens Pull (0.00s -> 0.56s!)
          if (uShrineRitual > 0.005 && uImpactMode == 0) {
            vec2 warpDir = fromCenter / max(0.001, distCenter);
            float suck = uShrineRitual * uShrineRitual * 0.068 * smoothstep(0.05, 0.92, distCenter);
            uv += warpDir * suck;
          }

          // MALEVOLENT SHRINE ERUPTION SHOCKWAVE: Violent Outward Triple-Ring Lens Blast + Radial Zoom Blur!
          float shrineWaveVis = 0.0;
          float shrineZoomAmt = 0.0;
          if (uShrineWave > 0.001 && uImpactMode == 0) {
            float progW = 1.0 - uShrineWave;
            float ringR1 = mix(0.03, 1.65, progW);
            float ringR2 = mix(0.01, 1.28, progW);
            float ringR3 = mix(0.00, 0.92, progW);
            float band1 = 1.0 - smoothstep(0.0, 0.24, abs(distCenter - ringR1));
            float band2 = 1.0 - smoothstep(0.0, 0.16, abs(distCenter - ringR2));
            float band3 = 1.0 - smoothstep(0.0, 0.11, abs(distCenter - ringR3));
            float rippleW = (
              sin((distCenter - ringR1) * 36.0) * band1 +
              sin((distCenter - ringR2) * 46.0) * band2 * 0.72 +
              sin((distCenter - ringR3) * 58.0) * band3 * 0.45
            ) * uShrineWave;
            vec2 warpDir = fromCenter / max(0.001, distCenter);
            uv -= warpDir * (rippleW * 0.068 + band1 * uShrineWave * 0.042);
            float rim1 = 1.0 - smoothstep(0.0, 0.036, abs(distCenter - ringR1));
            float rim2 = 1.0 - smoothstep(0.0, 0.024, abs(distCenter - ringR2));
            float rim3 = 1.0 - smoothstep(0.0, 0.016, abs(distCenter - ringR3));
            shrineWaveVis = (rim1 * 1.15 + rim2 * 0.8 + rim3 * 0.55) * uShrineWave;
            shrineZoomAmt = uShrineWave * uShrineWave * 0.055;
          }

          float eaRim = 0.0;
          if (uEaShock > 0.001 && uImpactMode == 0) {
            vec2 rel = (vUv - uEaShockCenter) * aspect;
            float d = length(rel), t = 1.0 - uEaShock;
            float radius = .055 + 1.26 * (1.0 - pow(uEaShock, 1.47));
            float delta = d - radius;
            float band = exp(-delta*delta/(.0037 + .007*t));
            float tail = exp(-abs(delta+.148)*19.0) * smoothstep(.03,.24,t);
            float lens = (sin(delta*38.0)*band + .31*tail) * .034;
            uv -= (rel / max(.001,d)) / aspect * lens * uEaShock * uEaShockPower;
            eaRim = (exp(-abs(delta)*66.0)*.37 + .16*tail) * uEaShock * uEaShockPower;
          }
          vec2 dir = normalize(uv - 0.5 + 1e-5);
          float ca = (uChroma + uSpaceWarp * 0.95 + uBlinkWarp * 2.2 + uShrineWave * 3.4 + uShrineRitual * 1.1 + uGravity * .9) * distCenter * 0.018;
          vec3 col;
          col.r = texture2D(tScene, uv + dir * ca).r;
          col.g = texture2D(tScene, uv).g;
          col.b = texture2D(tScene, uv - dir * ca).b;

          // 6-Tap Directional Radial Zoom Blur right after Impact Frame ends (camera blasted backward by 260m Domain!)
          if (shrineZoomAmt > 0.002 && uImpactMode == 0) {
            vec3 blurAcc = col * 0.34;
            for (int k = 1; k <= 5; k++) {
              float fk = float(k) / 5.0;
              vec2 suv = clamp(uv - fromCenter * (shrineZoomAmt * fk), vec2(0.001), vec2(0.999));
              blurAcc += texture2D(tScene, suv).rgb * (0.66 / 5.0);
            }
            col = mix(col, blurAcc, clamp(uShrineWave * 0.88, 0.0, 0.88));
          }

          vec3 bloom = texture2D(tBloom, uv).rgb;
          if (uEaGrade > .003 && uImpactMode == 0) {
            // Nightfall behind the world-space rite; preserve the hot gold and
            // scarlet glyphs, but cool the sky and keep the arena readable.
            float peak = max(col.r, max(col.g, col.b));
            float hue = max(0.0, col.r - min(col.g, col.b));
            float emissive = max(smoothstep(.87, 1.64, peak), smoothstep(.32, .78, hue) * .85);
            float vigEa = smoothstep(.24, 1.02, distCenter) * .17;
            vec3 twilight = col * vec3(.338, .335, .422) + vec3(.016, .006, .022);
            col = mix(col, twilight * (1.0 - vigEa), uEaGrade * (1.0 - emissive * .96));
          }
          col += bloom * uBloomStrength;
          if (gravityVis > 0.004) {
            col += uGravityColor * gravityVis * .42;
            col = mix(col, uGravityColor, clamp(gravityVis * .16, 0.0, .3));
          }
          col += vec3(1.0, .34, .13) * eaRim;
          if (warpRingVis > 0.005) {
            col = mix(col, vec3(0.88, 0.96, 1.0), clamp(warpRingVis * 0.42, 0.0, 0.42));
          }
          if (shrineWaveVis > 0.005) {
            col += vec3(1.0, 0.10, 0.22) * shrineWaveVis * 1.05;
            col = mix(col, vec3(1.0, 0.95, 0.97), clamp(shrineWaveVis * 0.55, 0.0, 0.55));
          }
          // MALEVOLENT SHRINE RITUAL FIRST-SECOND DREAD: Rapid sky darkening + crimson inward speed-lines!
          if (uShrineRitual > 0.005 && uImpactMode == 0) {
            float vigR = smoothstep(0.18, 1.05, distCenter) * uShrineRitual;
            float angR = atan(fromCenter.y, fromCenter.x);
            float raysR = hash12(vec2(floor(angR * 36.0), floor(uTime * 28.0)));
            float suckLines = smoothstep(0.66, 0.98, raysR) * smoothstep(0.18, 0.90, distCenter) * uShrineRitual;
            float lumR = dot(col, vec3(0.299, 0.587, 0.114));
            col = mix(col, vec3(lumR * 0.45, lumR * 0.12, lumR * 0.15), uShrineRitual * 0.62);
            col = mix(col, vec3(0.02, 0.002, 0.006), vigR * 0.78);
            col += vec3(1.0, 0.10, 0.22) * (suckLines * 0.75 + vigR * 0.22);
            col += vec3(1.0, 0.92, 0.95) * (suckLines * 0.35 * uShrineRitual);
          }
          // Subtle violet-indigo spatial focus vignette while holding Slow-Mo Blink Beacon!
          if (uBlinkAim > 0.01 && uImpactMode == 0) {
            float vig = smoothstep(0.28, 0.96, distCenter) * uBlinkAim;
            col = mix(col, col * vec3(0.72, 0.68, 1.18) + vec3(0.16, 0.05, 0.30), vig * 0.62);
          }
          // KING OF CURSES — Villain Eclipse Pressure during 3-Stage Chant & Post-Bisection Aftermath!
          float dreadLvl = max(uWcsChant, uWcsAftermath * 0.68);
          if (dreadLvl > 0.01 && uImpactMode == 0) {
            float vigW = smoothstep(0.16, 1.05, distCenter) * dreadLvl;
            float lumaW = dot(col, vec3(0.299, 0.587, 0.114));
            // Strip cheerful daylight saturation -> cold obsidian-crimson villain atmosphere!
            vec3 coldDark = mix(col, vec3(lumaW) * vec3(0.76, 0.58, 0.64), dreadLvl * 0.68);
            // Darken bright sky heavily during chant so the world feels eclipsed by cursed pressure!
            float skyCrush = smoothstep(0.45, 0.95, lumaW) * uWcsChant * 0.56;
            coldDark *= (1.0 - skyCrush);
            // Pulsing dark-blood cursed aura creeping in from screen borders
            float edgePulse = 0.82 + 0.18 * sin(uTime * 14.0 + distCenter * 9.0);
            vec3 borderDread = mix(vec3(0.02, 0.004, 0.012), vec3(0.24, 0.012, 0.045), edgePulse * 0.45);
            col = mix(coldDark, borderDread, clamp(vigW * 0.86, 0.0, 0.88));
          }
          // World-Cutting Slash Post-Impact Lingering Void Seam across the split screen!
          if (uWorldSplit > 0.005 && uImpactMode == 0) {
            vec3 rimCol = mix(vec3(1.0, 0.06, 0.20), vec3(1.0, 0.98, 0.99), smoothstep(0.20, 0.82, uWorldSplit));
            col = mix(col, rimCol * 1.65, clamp(wcsSeamRim * uWorldSplit * 1.35, 0.0, 1.0));
            vec3 abyssVoid = vec3(0.006, 0.003, 0.014) + vec3(1.0, 0.08, 0.22) * wcsSeamVein * 1.15;
            col = mix(col, abyssVoid, clamp(wcsSeamMask * smoothstep(0.03, 0.26, uWorldSplit), 0.0, 1.0));
          }
          // 2-Frame Anime Dimensional Snap: brief high-contrast Void-Violet Inversion + Prism Ripple!
          if (uBlinkWarp > 0.01 && uImpactMode == 0) {
            float snapT = smoothstep(0.76, 0.96, uBlinkWarp);
            if (snapT > 0.01) {
              vec3 invCol = vec3(1.0) - col;
              vec3 voidTint = mix(invCol * vec3(0.78, 0.46, 1.15), vec3(0.12, 0.04, 0.26), 0.28);
              col = mix(col, voidTint, snapT * 0.72);
            }
            float edgeFlash = smoothstep(0.24, 0.96, distCenter) * uBlinkWarp;
            col += vec3(0.55, 0.25, 0.98) * edgeFlash * 0.55;
            if (blinkRingVis > 0.005) {
              col = mix(col, vec3(0.78, 0.55, 1.0) * 1.4, clamp(blinkRingVis * 0.65, 0.0, 0.65));
            }
          }

          // Subtle anime radial speed lines during supersonic dashes & knockback flights
          if (uSpeedLines > 0.02 && uImpactMode == 0) {
            float angle = atan(fromCenter.y, fromCenter.x);
            float rays = sin(angle * 46.0 + uTime * 34.0) * sin(angle * 23.0 - uTime * 21.0);
            float streak = smoothstep(0.76, 0.98, rays) * smoothstep(0.32, 0.85, distCenter);
            col = mix(col, vec3(1.0), streak * uSpeedLines * 0.42);
          }

          // =========================================================================
          // EXACT 4-STAGE VIDEO-FAITHFUL IMPACT FRAMES (reference.mp4 & reference2.mp4)
          // =========================================================================
          vec3 sceneColor = col;
          if (uImpactMode > 0) {
            vec2 rawDelta = uv - uImpactCenter;
            vec2 delta = rawDelta * aspect;
            float r = length(delta);
            float ang = atan(delta.y, delta.x);
            vec2 radDir = rawDelta / max(0.001, length(rawDelta));

            vec3 rawScene = texture2D(tScene, uv).rgb;
            float isWhiteTrail, isHotFire;
            vec3 hotColor;
            detectEmissives(rawScene, bloom, isWhiteTrail, isHotFire, hotColor);

            // Pixel-crisp stipple noise along radial rays
            float angBucketFine = floor(ang * 220.0);
            float angBucketMed  = floor(ang * 58.0);
            float angBucketWide = floor(ang * 19.0);
            float rayHashFine   = hash12(vec2(angBucketFine, uImpactSeed));
            float rayHashMed    = hash12(vec2(angBucketMed, uImpactSeed + 4.1));
            float rayHashWide   = hash12(vec2(angBucketWide, uImpactSeed + 9.3));
            float pxHash        = hash12(floor(gl_FragCoord.xy * 0.75) + uImpactSeed * 17.0);

            // -----------------------------------------------------------------------
            // STAGE 1: WHITE BG + RADIALLY-STIPPLED BLACK MONOLITHS + DENSE RADIAL
            // INK NEEDLE/STIPPLE STARBURST (Exact match to v1_f22 & v2_f287!)
            // -----------------------------------------------------------------------
            if (uImpactMode == 1) {
              // Sample actual scene geometry with radial shaggy ink-bristle jitter along rays!
              float jitterLen = (rayHashFine - 0.35) * 0.042 + (pxHash - 0.5) * 0.016;
              float darkMain = sampleDarkGeo(uv - radDir * jitterLen);
              // Second shorter sample thickens & stipples silhouette edges like real ink bristles
              float darkEdge = sampleDarkGeo(uv - radDir * (jitterLen * 1.9 + 0.012));
              float stippleMask = step(0.46, hash12(vec2(angBucketFine, floor(r * 190.0) + uImpactSeed)));
              float silhouette = max(darkMain, darkEdge * stippleMask);

              // Dense radial black ink needle / halftone starburst centered on uImpactCenter!
              // Tiny dark core dot -> brief white inner ring -> dense black grainy radial burst -> feathers out
              float needleFreq1 = sin(ang * 175.0 + uImpactSeed * 5.0);
              float needleFreq2 = sin(ang * 93.0 - uImpactSeed * 3.2);
              float needleVal = (needleFreq1 * 0.5 + 0.5) * 0.65 + (needleFreq2 * 0.5 + 0.5) * 0.35;
              // Radial dash/stipple breakup along each ink ray
              float dashBreak = hash12(vec2(floor(ang * 195.0), floor(r * 160.0 + uImpactSeed * 7.0)));
              float ringEnvelope = smoothstep(0.025, 0.14, r) * (1.0 - smoothstep(0.28, 0.78 + rayHashFine * 0.35, r));
              float innerCoreDot = 1.0 - smoothstep(0.012, 0.022, r);
              float radialInk = step(0.32, needleVal * (0.45 + 0.75 * dashBreak) * ringEnvelope * 1.85);

              // Also add crisp full-screen fine radial anime speed lines like v2_f287!
              float longLines = step(0.84, rayHashFine) * step(0.24, dashBreak) * smoothstep(0.08, 0.25, r);
              float burstMask = clamp(innerCoreDot + radialInk + longLines * 0.85, 0.0, 1.0);

              vec3 outCol = vec3(1.0);
              outCol = mix(outCol, vec3(0.0), clamp(silhouette + burstMask, 0.0, 1.0));

              // Crisp pure-white motion slash lines & white player trail cutting cleanly through black silhouettes!
              float whiteSlash = step(0.965, rayHashMed) * smoothstep(0.05, 0.15, r);
              outCol = mix(outCol, vec3(1.0), clamp(isWhiteTrail + whiteSlash, 0.0, 1.0));

              // Selective Color Pop: Boss sigil & flaming projectiles blaze vividly crimson-gold over stark B&W (v1 f165!)
              if (isHotFire > 0.14) {
                outCol = mix(outCol, hotColor, smoothstep(0.14, 0.55, isHotFire));
              }
              col = outCol;
            }
            // -----------------------------------------------------------------------
            // STAGE 2: PITCH-BLACK CENTER + MASSIVE JAGGED WHITE RADIAL EDGE SPIKES
            // + PURE WHITE TRAIL & SPARKS (Exact match to v1_f23!)
            // -----------------------------------------------------------------------
            else if (uImpactMode == 2) {
              // Huge angular jagged white manga spikes stabbing inward from all screen edges!
              float saw = 1.0 - abs(fract(ang * 7.5 / 3.14159 + uImpactSeed * 0.37) * 2.0 - 1.0);
              float saw2 = 1.0 - abs(fract(ang * 16.0 / 3.14159 - uImpactSeed * 0.61) * 2.0 - 1.0);
              float edgeThresh = 0.32 + saw * 0.34 + saw2 * 0.16 + rayHashWide * 0.12;
              float edgeSpikes = step(edgeThresh, r);

              // Thin razor white speed slashes radiating from impact
              float thinSlash = step(0.955, rayHashMed) * smoothstep(0.06, 0.20, r);

              // Crisp stippled white spark cluster right around impact point
              float hitSparks = (1.0 - smoothstep(0.02, 0.13, r)) * step(0.68, pxHash);

              vec3 outCol = vec3(0.0);
              outCol = mix(outCol, vec3(1.0), clamp(edgeSpikes + thinSlash + hitSparks + isWhiteTrail, 0.0, 1.0));
              if (isHotFire > 0.14) {
                outCol = mix(outCol, hotColor, smoothstep(0.14, 0.50, isHotFire));
              }
              col = outCol;
            }
            // -----------------------------------------------------------------------
            // STAGE 3: 100% PITCH-BLACK BG + ACTUAL SCENE MONOLITHS INVERTED TO PURE
            // WHITE WITH JAGGED RADIAL SPIKE-SMEAR DISPLACEMENT!
            // (Exact match to v1_f24, v1_imp2_f167-168, v2_f288, v2_f289!)
            // -----------------------------------------------------------------------
            else if (uImpactMode == 3) {
              // Jagged spiky displacement along radial rays from impact point so the actual
              // scene monolith towers stretch into dramatic sharp white anime silhouettes!
              float spikeTooth1 = 1.0 - abs(fract(ang * 14.0 / 3.14159 + uImpactSeed * 0.23) * 2.0 - 1.0);
              float spikeTooth2 = 1.0 - abs(fract(ang * 31.0 / 3.14159 - uImpactSeed * 0.51) * 2.0 - 1.0);
              float stretchAmt = (spikeTooth1 * 0.075 + spikeTooth2 * 0.045) * (0.35 + rayHashMed * 0.95);

              // Multi-tap radial smear of the real dark monolith geometry -> crisp jagged white spikes!
              float g0 = sampleDarkGeo(uv);
              float g1 = sampleDarkGeo(uv - radDir * (stretchAmt * 0.45));
              float g2 = sampleDarkGeo(uv - radDir * (stretchAmt * 0.95));
              float g3 = sampleDarkGeo(uv + radDir * (stretchAmt * 0.30));
              float smearedGeo = step(0.45, max(max(g0, g1), max(g2, g3)));

              // Carve sharp black radial slash-cuts right through the stretched white monoliths
              // (gives that exact sliced white-block look in v1_f24 & v2_f288-289!)
              float blackCut = step(0.84, rayHashMed) * step(0.35, spikeTooth2);
              float whiteGeo = smearedGeo * (1.0 - blackCut * 0.92);

              // Razor-thin white motion rays streaking cleanly across the pitch-black void
              float thinRay = step(0.968, rayHashFine) * smoothstep(0.18, 0.35, r);

              // Crisp white hit spark speck burst at center
              float centerSparks = (1.0 - smoothstep(0.015, 0.11, r)) * step(0.74, pxHash);

              vec3 outCol = vec3(0.0);
              outCol = mix(outCol, vec3(1.0), clamp(whiteGeo + isWhiteTrail + thinRay + centerSparks, 0.0, 1.0));

              // Selective Color Pop: blazing orange-red enemy shots & Boss sigil pop fiercely on the pitch-black frame (v1 f168!)
              if (isHotFire > 0.12) {
                outCol = mix(outCol, hotColor, smoothstep(0.12, 0.45, isHotFire));
              }
              col = outCol;
            }
            // -----------------------------------------------------------------------
            // STAGE 4: CRISP WHITE FLASH + RADIALLY-STIPPLED BLACK MONOLITH GHOST
            // RAPIDLY FADING BACK INTO NORMAL DAYLIGHT (Exact match to v1_f25-27 & v2_f290-291!)
            // -----------------------------------------------------------------------
            else if (uImpactMode == 4) {
              float jitterLen = (rayHashFine - 0.4) * 0.030 * uImpactFade;
              float darkMain = sampleDarkGeo(uv - radDir * jitterLen);
              float darkEdge = sampleDarkGeo(uv - radDir * (jitterLen * 2.0 + 0.010));
              float stipple = step(0.48, hash12(vec2(angBucketFine, floor(r * 160.0) + uImpactSeed)));
              float sil = max(darkMain, darkEdge * stipple);

              vec3 ghostCol = mix(vec3(1.0), vec3(0.0), sil);
              ghostCol = mix(ghostCol, vec3(1.0), isWhiteTrail);
              if (isHotFire > 0.16) {
                ghostCol = mix(ghostCol, hotColor, smoothstep(0.16, 0.55, isHotFire));
              }
              // Crisp snap-fade from ghost frame back to full daylight scene
              col = mix(col, ghostCol, uImpactFade);
            }
            else if (uImpactMode == 61) {
              // One gilded ink impression, focused at the point of contact.
              // Preserve the scene's gold highlights and never cut to blank white.
              float phase = 1.0 - uImpactFade;
              float beat = uImpactFade * (.40 + .60 * uImpactFade);
              float ring = .072 + pow(phase, .76) * .77;
              float jag = sin(ang * 17.0 + uImpactSeed) * .008 + sin(ang * 31.0 + uImpactSeed) * .004;
              float dist = abs(r - ring + jag);
              float roll = exp(-dist * dist * 540.0) * beat;
              vec3 tex = texture2D(tScene, uv - radDir * roll * .021).rgb;
              vec3 scenePlate = max(vec3(0.0), tex + bloom * .69);
              scenePlate /= scenePlate + vec3(.82);
              float luma = dot(scenePlate, vec3(.22, .69, .09));
              float grain = (pxHash - .5) * .055;
              float umber = smoothstep(.13, .51, luma + grain);
              float gold = smoothstep(.44, .80, luma - grain);
              vec3 ink = mix(vec3(.026, .012, .027), vec3(.55, .237, .089), umber);
              ink = mix(ink, vec3(1.0, .77, .39), gold * .94);
              // Narrow radial tears across the moving edge, not inside the blade.
              float clearCut = smoothstep(.08, .23, r) * (1.0 - smoothstep(.64, 1.05, r));
              float rays = pow(rayHashFine, 23.0) * clearCut * (.25 + .75 * roll);
              float rim = (1.0 - smoothstep(.002, .014 + r * .005, dist)) * (.54 + .46 * cos(ang * 6.0));
              float snap = exp(-r * r * 360.0) * beat;
              vec3 etched = mix(scenePlate, ink, min(.84, beat * .44 + roll * .35));
              etched = mix(etched, vec3(.99, .77, .40), beat * min(.76, rim * .44 + rays * .69 + snap * .74));
              col = etched;
            }
            else if (uImpactMode == 62) {
              // Crush: one ink plate, weighted down a vertical column and
              // torn open at the surface. Tone and shock ridge decay together.
              float phase = 1.0 - uImpactFade;
              vec2 plane = delta * vec2(1.0, 2.75);
              float floorR = length(plane);
              float ring = .078 + .67 * pow(phase, .82);
              float jag = (rayHashMed - .5) * .039 + sin(ang * 13.0 + uImpactSeed) * .009;
              float edge = 1.0 - smoothstep(.006, .030, abs(floorR - ring + jag));
              vec3 light = rawScene + bloom * .61;
              light /= light + vec3(.70);
              float lum = dot(light, vec3(.22, .69, .09));
              float gray = smoothstep(.12, .61, lum + (pxHash - .5) * .072);
              vec3 paper = mix(vec3(.031, .015, .052), vec3(.78, .70, .89), gray);
              vec2 tap = 2.0 / uResolution;
              float geo = sampleDarkGeo(uv);
              float contour = max(abs(geo - sampleDarkGeo(uv + vec2(tap.x, 0.0))),
                                  abs(geo - sampleDarkGeo(uv + vec2(0.0, tap.y))));
              paper = mix(paper, vec3(.87, .76, .96), contour * .57);
              float streak = step(.78, hash12(vec2(floor(delta.x * 186.0), uImpactSeed)));
              float downstroke = streak * smoothstep(0.0, .095, delta.y) * exp(-abs(delta.x) * 14.0) * .56;
              float scatter = step(.94, rayHashFine) * (1.0 - smoothstep(.11, .52, r)) * smoothstep(.020,.13,r);
              float spark = exp(-dot(plane, plane) * 213.0) * (.47 + .53 * pxHash);
              float tear = clamp(edge * .79 + downstroke + scatter * .48 + spark, 0.0, 1.0);
              col = mix(paper, vec3(1.0, .88, .99), tear);
            }
            // =======================================================================
            // MALEVOLENT SHRINE (伏魔御廚子) 5-STAGE SAKUGA MANGA IMPACT FRAME
            // =======================================================================
            else if (uImpactMode >= 51) {
              vec2 texel = 2.4 / max(uResolution, vec2(1.0));
              float darkGeo = sampleDarkGeo(uv);
              float dL = sampleDarkGeo(uv - vec2(texel.x, 0.0));
              float dR = sampleDarkGeo(uv + vec2(texel.x, 0.0));
              float dU = sampleDarkGeo(uv + vec2(0.0, texel.y));
              float dD = sampleDarkGeo(uv - vec2(0.0, texel.y));
              // Crisp anime ink-outline edge detector of 3D world geometry!
              float edgeOutline = clamp((abs(dL - dR) + abs(dU - dD)) * 2.8, 0.0, 1.0);
              float inkSil = smoothstep(0.28, 0.68, darkGeo);

              vec2 pAsp = (uv - 0.5) * aspect;
              float rAsp = length(pAsp);
              float angS = atan(pAsp.y, pAsp.x);

              // Thick + thin MAPPA radial impact speed-lines!
              float radThick = hash12(vec2(floor(angS * 22.0 + uImpactSeed), floor(uImpactSeed * 2.3)));
              float radFine  = hash12(vec2(floor(angS * 72.0 - uImpactSeed * 1.3), floor(uImpactSeed * 5.7)));
              float speedBurst = max(
                step(0.68, radThick) * smoothstep(0.14, 0.72, rAsp),
                step(0.62, radFine)  * smoothstep(0.24, 0.95, rAsp) * 0.75
              );

              // 3 Colossal Diagonal Cross-Slash Tears ripping right across the viewport!
              float diag1 = abs(pAsp.y - pAsp.x * 0.68 + 0.06);
              float diag2 = abs(pAsp.y + pAsp.x * 0.78 - 0.04);
              float horizEye = abs(pAsp.y) / max(0.12, 1.0 - abs(pAsp.x) * 1.45);
              float slashTear1 = 1.0 - smoothstep(0.004, 0.022, diag1);
              float slashTear2 = 1.0 - smoothstep(0.004, 0.020, diag2);
              float demonSlit  = (1.0 - smoothstep(0.006, 0.028, horizEye)) * (1.0 - smoothstep(0.32, 0.66, abs(pAsp.x)));
              float bigCross   = max(slashTear1, slashTear2);

              // Dense Shibuya Cleave Spiderweb Lattice + Blood Splatter Sparks
              float slA = abs(fract((uv.x * 9.2 + uv.y * 6.4) + uImpactSeed * 0.21) - 0.5) * 2.0;
              float slB = abs(fract((uv.x * 7.4 - uv.y * 8.2) - uImpactSeed * 0.37) - 0.5) * 2.0;
              float cutGrid = max(1.0 - smoothstep(0.010, 0.036, slA), 1.0 - smoothstep(0.010, 0.036, slB));
              float eclipseDisk = 1.0 - smoothstep(0.20, 0.23, rAsp);
              float eclipseHalo = 1.0 - smoothstep(0.006, 0.046, abs(rAsp - 0.23));
              float outerRingS  = 1.0 - smoothstep(0.005, 0.026, abs(rAsp - 0.52));
              float splatter = step(0.84, hash12(floor(uv * 110.0) + uImpactSeed)) * smoothstep(0.12, 0.85, rAsp);

              // STAGE S1 (51): DEAD-SILENT ABYSSAL SNAP — Pitch-Black Void + Piercing Demon Slit & Glowing Silhouette Edges!
              if (uImpactMode == 51) {
                col = vec3(0.004, 0.001, 0.004);
                col += vec3(1.0, 0.04, 0.14) * clamp(edgeOutline * 0.9 + eclipseHalo * 1.2 + demonSlit * 1.5, 0.0, 1.5);
                col = mix(col, vec3(1.0), clamp(demonSlit * 0.95 + pow(eclipseHalo, 2.0) * 0.85, 0.0, 1.0));
              }
              // STAGE S2 (52): STARK PURE-WHITE MANGA FLASH — Blinding White Paper + Brutal Black Ink Tears & Speed-Lines!
              else if (uImpactMode == 52) {
                vec3 paper = mix(vec3(1.0), vec3(0.98, 0.05, 0.16), clamp(outerRingS * 0.9 + bigCross * 0.45, 0.0, 1.0));
                float blackInk = clamp(inkSil * 0.92 + speedBurst * 0.95 + bigCross * 0.95 + splatter * 0.7, 0.0, 1.0);
                col = mix(paper, vec3(0.006, 0.001, 0.005), blackInk);
                col = mix(col, vec3(1.0, 0.08, 0.18), clamp(eclipseHalo * 0.95, 0.0, 1.0));
              }
              // STAGE S3 (53): SHIBUYA BLOOD-MOON WOODBLOCK PANEL — Black Eclipse Sun + Blood Sky + White Cleave Web!
              else if (uImpactMode == 53) {
                vec3 bloodSky = mix(vec3(1.0, 0.05, 0.14), vec3(0.32, 0.006, 0.035), smoothstep(0.14, 0.96, rAsp));
                col = mix(bloodSky, vec3(0.006, 0.001, 0.005), clamp(inkSil * 0.95 + eclipseDisk * 0.98 + splatter * 0.65, 0.0, 1.0));
                col = mix(col, vec3(1.0, 0.95, 0.96), clamp(cutGrid * 0.85 + bigCross * 0.95 + eclipseHalo * 1.0, 0.0, 1.0));
              }
              // STAGE S4 (54): INVERTED VOID STROBE — Pitch-Black + Neon Red-White World Edge Outlines + Double Ring!
              else if (uImpactMode == 54) {
                col = vec3(0.006, 0.001, 0.006);
                col += vec3(1.0, 0.06, 0.18) * clamp(edgeOutline * 1.45 + cutGrid * 1.2 + speedBurst * 0.85 + outerRingS * 1.3, 0.0, 1.6);
                col = mix(col, vec3(1.0), clamp(bigCross * 0.95 + pow(edgeOutline, 2.0) * 0.75 + pow(outerRingS, 2.0) * 0.9, 0.0, 1.0));
              }
              // STAGE S5 (55): SHATTER-DISSOLVE INTO TRIPLE-WAVE LENS SHOCKWAVE & RADIAL ZOOM BLUR!
              else {
                vec3 ghost = mix(vec3(0.88, 0.04, 0.14), vec3(0.008, 0.002, 0.006), inkSil);
                ghost = mix(ghost, vec3(1.0), clamp(bigCross * 0.75 + edgeOutline * 0.5, 0.0, 1.0));
                col = mix(col, ghost, clamp(uImpactFade * 0.90, 0.0, 1.0));
              }
            }
            // =======================================================================
            // BLACK FLASH (黒閃 · KOKUSEN!) 4-STAGE SPATIAL LIGHTNING IMPACT FRAME
            // =======================================================================
            else if (uImpactMode >= 41) {
              vec2 dImpact = (uv - uImpactCenter) * aspect;
              float rImp = length(dImpact);
              float angImp = atan(dImpact.y, dImpact.x);
              // Violent jagged radial Black Flash lightning forks erupting from impact center!
              float boltAng1 = floor((angImp + 3.14159) * 5.2 + uImpactSeed * 1.7);
              float boltJitter = (noise1D(rImp * 26.0 + boltAng1 * 4.3 + uImpactSeed) - 0.5) * 0.24;
              float boltRay = abs(fract((angImp + boltJitter) * 3.8 / 3.14159 + uImpactSeed * 0.13) - 0.5) * 2.0;
              float boltCore = (1.0 - smoothstep(0.012, 0.048, boltRay)) * (1.0 - smoothstep(0.04, 0.92, rImp));
              float boltCrimson = (1.0 - smoothstep(0.032, 0.125, boltRay)) * (1.0 - smoothstep(0.04, 0.98, rImp));
              float shockCircle = 1.0 - smoothstep(0.008, 0.035, abs(rImp - 0.34));
              float darkCoreOrb = 1.0 - smoothstep(0.08, 0.19, rImp);

              // STAGE K1 (41): SPATIAL DISTORTION SNAP — Deep Void Abyss + Searing Blood-Red & Pitch-Black Bolts!
              if (uImpactMode == 41) {
                float darkGeo = sampleDarkGeo(uv);
                vec3 bg = mix(vec3(0.05, 0.006, 0.015), vec3(0.75, 0.03, 0.12), (1.0 - darkGeo) * 0.45);
                col = mix(bg, vec3(1.0, 0.06, 0.18), clamp(boltCrimson * 1.15 + shockCircle * 0.85, 0.0, 1.0));
                col = mix(col, vec3(1.0, 0.94, 0.95), clamp(shockCircle * 0.7, 0.0, 1.0));
                col = mix(col, vec3(0.0), clamp(boltCore * 0.96 + darkCoreOrb * 0.95, 0.0, 1.0));
              }
              // STAGE K2 (42): MANGA BLOOD-WHITE INVERSION — Stark White Flash + Pitch-Black Lightning & Crimson Splatter!
              else if (uImpactMode == 42) {
                float edgeRays = step(0.62, rayHashMed) * smoothstep(0.28, 0.88, rImp);
                vec3 paper = mix(vec3(1.0), vec3(0.96, 0.04, 0.16), clamp(boltCrimson * 0.95 + edgeRays * 0.45, 0.0, 1.0));
                col = mix(paper, vec3(0.01, 0.003, 0.008), clamp(boltCore * 1.0 + darkCoreOrb * 0.92 + shockCircle * 0.75, 0.0, 1.0));
              }
              // STAGE K3 (43): ICONIC JJK KOKUSEN ABYSS — 100% Pitch-Black Sky + Blazing Crimson & White Crackling Forks!
              else if (uImpactMode == 43) {
                float whiteTip = (1.0 - smoothstep(0.006, 0.022, boltRay)) * smoothstep(0.14, 0.65, rImp);
                col = vec3(0.006, 0.002, 0.008);
                col += vec3(1.0, 0.06, 0.18) * clamp(boltCrimson * 1.35 + shockCircle * 1.1, 0.0, 1.4);
                col = mix(col, vec3(1.0, 0.95, 0.96), clamp(whiteTip * 0.82, 0.0, 1.0));
                col = mix(col, vec3(0.0), clamp(darkCoreOrb * 0.92 + boltCore * 0.78, 0.0, 1.0));
              }
              // STAGE K4 (44): CRISP SNAP DISSOLVE BACK INTO ZONE STATE!
              else {
                vec3 ghost = mix(vec3(0.015, 0.004, 0.010), vec3(1.0, 0.08, 0.22), clamp(boltCrimson * 1.1, 0.0, 1.0));
                ghost = mix(ghost, vec3(0.0), clamp(boltCore * 0.9, 0.0, 1.0));
                col = mix(col, ghost, clamp(uImpactFade * 0.86, 0.0, 1.0));
              }
            }
            // =======================================================================
            // KING OF CURSES — WORLD-CUTTING SLASH 4-STAGE VILLAIN MANGA IMPACT FRAME
            // =======================================================================
            else if (uImpactMode >= 21) {
              float cs = cos(uSlashAngle);
              float sn = sin(uSlashAngle);
              vec2 rotP = vec2(fromCenter.x * cs + fromCenter.y * sn, -fromCenter.x * sn + fromCenter.y * cs);
              float jagLine = (noise1D(rotP.x * 46.0 + uImpactSeed * 5.3) - 0.5) * 0.011;
              float lineDist = abs(rotP.y + jagLine);
              float parallelWave = abs(sin(rotP.x * 42.0 + uImpactSeed * 4.1));
              float perpStreaks = step(0.74, hash12(vec2(floor(rotP.x * 110.0), uImpactSeed))) *
                                  (1.0 - smoothstep(0.025, 0.46 + rayHashMed * 0.30, lineDist));

              // STAGE W1 (21): DEAD-SILENCE ABYSS — 100% PITCH-BLACK SCREEN + ONE RAZOR-THIN ABSOLUTE WHITE CUT LINE!
              if (uImpactMode == 21) {
                float razorLine = 1.0 - smoothstep(0.0018, 0.0068, abs(rotP.y));
                float centerFlare = (1.0 - smoothstep(0.0, 0.016, abs(rotP.y))) *
                                    (1.0 - smoothstep(0.06, 0.42, abs(rotP.x)));
                float faintRedEdge = (1.0 - smoothstep(0.005, 0.022, abs(rotP.y))) * 0.55;
                col = vec3(0.005, 0.002, 0.008);
                col += vec3(0.95, 0.04, 0.14) * faintRedEdge;
                col = mix(col, vec3(1.0), clamp(razorLine + centerFlare * 0.9, 0.0, 1.0));
              }
              // STAGE W2 (22): KING OF CURSES BLOOD-CRIMSON & INK SPLIT — Menacing Villain Red-Black Manga Panel!
              else if (uImpactMode == 22) {
                float darkGeo = sampleDarkGeo(uv);
                float inkSil = smoothstep(0.32, 0.72, darkGeo);
                // Blood-crimson sky with pitch-black towering monolith ink silhouettes!
                vec3 bloodSky = mix(vec3(0.74, 0.03, 0.10), vec3(1.0, 0.14, 0.22), smoothstep(0.15, 0.9, r));
                vec3 mangaPanel = mix(bloodSky, vec3(0.012, 0.005, 0.015), inkSil * 0.96);
                // Wide pitch-black severed rift with razor-white & lightning borders
                float voidTear = 1.0 - smoothstep(0.014, 0.030, lineDist);
                float tearEdge = (1.0 - smoothstep(0.024, 0.048, lineDist)) * (1.0 - voidTear);
                float blackBolt = step(0.66, parallelWave) * (1.0 - smoothstep(0.028, 0.18, lineDist));
                col = mix(mangaPanel, vec3(0.01, 0.004, 0.01), clamp(blackBolt * 0.85 + perpStreaks * 0.65, 0.0, 1.0));
                col = mix(col, vec3(1.0), clamp(tearEdge * 1.45, 0.0, 1.0));
                col = mix(col, vec3(0.0), voidTear);
              }
              // STAGE W3 (23): BLINDING WHITE MANGA DOUBLE-SPREAD + ONE BRUTAL BLACK INK-BRUSH TEAR!
              else if (uImpactMode == 23) {
                float inkCut = 1.0 - smoothstep(0.010, 0.032, lineDist);
                float bloodSplatter = (1.0 - smoothstep(0.026, 0.062, lineDist)) * (1.0 - inkCut);
                float inkSpray = perpStreaks * step(0.38, pxHash);
                vec3 paper = mix(vec3(1.0), vec3(0.96, 0.05, 0.16), bloodSplatter * 0.92);
                col = mix(paper, vec3(0.012, 0.005, 0.016), clamp(inkCut + inkSpray * 0.95, 0.0, 1.0));
              }
              // STAGE W4 (24): REALITY STITCH DISSOLVE — Snap back into Villain Eclipse Aftermath while screen stays sheared!
              else {
                float seamDark = (1.0 - smoothstep(0.006, 0.022, lineDist)) * uImpactFade;
                float seamRed = (1.0 - smoothstep(0.016, 0.042, lineDist)) * (1.0 - seamDark) * uImpactFade;
                vec3 ghost = mix(vec3(0.95, 0.92, 0.94), vec3(0.01, 0.004, 0.015), seamDark);
                ghost = mix(ghost, vec3(1.0, 0.08, 0.20), seamRed * 0.85);
                col = mix(col, ghost, clamp(uImpactFade * 0.84, 0.0, 1.0));
              }
            }
            // =======================================================================
            // DISMANTLE 4-STAGE SAKUGA IMPACT FRAME (reference4_Dismantle.mp4 f149-f157 & f324-f333!)
            // =======================================================================
            else if (uImpactMode >= 11) {
              // Signed distance to tilted razor cut line passing through screen center!
              float cs = cos(uSlashAngle);
              float sn = sin(uSlashAngle);
              vec2 rotP = vec2(fromCenter.x * cs + fromCenter.y * sn, -fromCenter.x * sn + fromCenter.y * cs);
              float lineDist = abs(rotP.y);
              float cutCore = 1.0 - smoothstep(0.0025, 0.011, lineDist);
              float cutHalo = 1.0 - smoothstep(0.006, 0.036, lineDist);

              // STAGE D1 (f149-f150 / f324-f325): BLUE-CYAN POSTERIZED + JAGGED WHITE EDGE LIGHTNING + BLAZING CUT LINE!
              if (uImpactMode == 11) {
                float lum = dot(rawScene, vec3(0.299, 0.587, 0.114));
                vec3 deepBlue = vec3(0.14, 0.44, 0.78);
                vec3 midCyan  = vec3(0.42, 0.72, 0.94);
                vec3 paleIce  = vec3(0.76, 0.90, 0.98);
                vec3 poster = lum < 0.36 ? deepBlue : (lum < 0.64 ? midCyan : paleIce);

                // Jagged white lightning corona along top & bottom edges (exact f149 & f324!)
                float jag1 = 1.0 - abs(fract(uv.x * 7.5 + uImpactSeed * 0.27) * 2.0 - 1.0);
                float jag2 = 1.0 - abs(fract(uv.x * 19.0 - uImpactSeed * 0.53) * 2.0 - 1.0);
                float edgeHeight = 0.08 + jag1 * 0.14 + jag2 * 0.05;
                float edgeMask = max(
                  1.0 - smoothstep(edgeHeight - 0.02, edgeHeight + 0.02, uv.y),
                  1.0 - smoothstep(edgeHeight - 0.02, edgeHeight + 0.02, 1.0 - uv.y)
                );
                // Crisp anticipation ring around center
                float focusRing = 1.0 - smoothstep(0.002, 0.008, abs(distCenter - 0.42));

                vec3 outCol = mix(poster, vec3(1.0), clamp(edgeMask * 0.96 + cutCore + cutHalo * 0.55 + focusRing * 0.6, 0.0, 1.0));
                col = outCol;
              }
              // STAGE D2 (f151-f152 / f326-f327): STARK PURE WHITE + DARK RAZOR SLASH LINE + JAGGED FOCUS RING!
              else if (uImpactMode == 12) {
                float darkLine = 1.0 - smoothstep(0.002, 0.009, lineDist);
                float ringNoise = (rayHashMed - 0.5) * 0.03;
                float ring = 1.0 - smoothstep(0.003, 0.012, abs(distCenter - (0.44 + ringNoise)));
                float slashDebris = step(0.84, rayHashMed) * step(0.48, pxHash) * smoothstep(0.14, 0.55, r) * (1.0 - smoothstep(0.55, 0.85, r));
                float ink = clamp(darkLine + ring * 0.85 + slashDebris * 0.85, 0.0, 1.0);
                col = mix(vec3(1.0), vec3(0.03, 0.04, 0.06), ink);
              }
              // STAGE D3 (f153-f155 / f328-f330): PITCH-BLACK 100% VOID + BLAZING WHITE CUT LINE + RADIAL STARBURST!
              else if (uImpactMode == 13) {
                // Intense white starburst spikes radiating outward from the cut center (exact f153-f155!)
                float raySpike1 = step(0.68, sin(ang * 28.0 + uImpactSeed * 3.1) * 0.5 + 0.5);
                float raySpike2 = step(0.74, rayHashMed);
                float burstR = (1.0 - smoothstep(0.08, 0.48 + rayHashWide * 0.36, r)) * smoothstep(0.02, 0.12, r);
                float edgeSpike = step(0.54 + (1.0 - abs(fract(ang * 9.0 / 3.14159 + uImpactSeed * 0.3) * 2.0 - 1.0)) * 0.34, r);
                float razorWhite = 1.0 - smoothstep(0.002, 0.012, lineDist);
                float centerFlare = (1.0 - smoothstep(0.0, 0.025, lineDist)) * (1.0 - smoothstep(0.05, 0.34, abs(rotP.x)));

                float whiteMask = clamp(
                  razorWhite +
                  centerFlare * 0.85 +
                  burstR * max(raySpike1 * 0.65, raySpike2) +
                  edgeSpike * 0.72,
                  0.0,
                  1.0
                );
                col = mix(vec3(0.0), vec3(1.0), whiteMask);
              }
              // STAGE D4 (f156-f157 / f331-f333): SNAP DISSOLVE BACK INTO WORLD!
              else {
                float darkLine = (1.0 - smoothstep(0.002, 0.008, lineDist)) * uImpactFade;
                float ghostWhite = clamp(uImpactFade * 0.88, 0.0, 1.0);
                vec3 ghost = mix(vec3(1.0), vec3(0.05, 0.06, 0.09), darkLine);
                col = mix(col, ghost, ghostWhite);
              }
            }
          }
          if (uImpactMode == 0 || uImpactMix < 1.0) {
            // Normal daylight: Filmic ACES tone mapping + clean anime contrast
            vec3 inkColor = col;
            col = sceneColor;
            col = col / (col + vec3(0.84));
            col = pow(clamp(col, 0.0, 1.0), vec3(0.95));
            col = mix(col, vec3(1.0), clamp(uFlash, 0.0, 0.85));
            float vig = 1.0 - smoothstep(0.56, 1.38, distCenter);
            col *= mix(0.88, 1.0, vig);

            // Stage 9 (A2): Ragdoll Wall/Ground Physical Impact Dust & Concrete Vignette at screen edges!
            if (uImpactDust > 0.01) {
              float edgeZone = smoothstep(0.30, 1.08, distCenter);
              float angD = atan(fromCenter.y, fromCenter.x);
              float grain1 = hash12(floor(uv * vec2(84.0, 48.0)) + floor(uTime * 18.0));
              float grain2 = hash12(vec2(floor(angD * 28.0), floor(distCenter * 34.0 - uTime * 8.0)));
              float dustCloud = smoothstep(0.28, 0.86, grain1 * 0.55 + grain2 * 0.45);
              // Darken outer concussion rim slightly + billow pale concrete dust haze along screen edges!
              col *= 1.0 - edgeZone * uImpactDust * 0.34;
              vec3 dustCol = vec3(0.83, 0.80, 0.76);
              col = mix(col, dustCol, clamp(edgeZone * dustCloud * uImpactDust * 0.62, 0.0, 0.65));
            }

            // Domain Amplification & Black Flash 120% ZONE STATE screen-edge obsidian-crimson lightning aura!
            if (uDomainAmpTint > 0.01 || uZoneAura > 0.01) {
              float edgeMask = smoothstep(0.42, 1.18, distCenter);
              float angZ = atan(fromCenter.y, fromCenter.x);
              float crackleZ = hash12(vec2(floor(angZ * 24.0), floor(uTime * 22.0 + distCenter * 12.0)));
              float sparkRim = smoothstep(0.68, 0.96, crackleZ) * edgeMask;
              if (uDomainAmpTint > 0.01) {
                col = mix(col, vec3(0.04, 0.008, 0.016), edgeMask * uDomainAmpTint * 0.44);
                col += vec3(0.95, 0.06, 0.18) * (edgeMask * 0.24 + sparkRim * 0.45) * uDomainAmpTint;
              }
              if (uZoneAura > 0.01) {
                col = mix(col, vec3(0.03, 0.005, 0.012), edgeMask * uZoneAura * 0.26);
                col += vec3(1.0, 0.08, 0.22) * (edgeMask * 0.18 + sparkRim * 0.58) * uZoneAura;
              }
            }

            // Malevolent Shrine (伏魔御廚子) Shibuya Blood-Eclipse Domain Atmosphere!
            if (uShrineDomain > 0.01) {
              float edgeS = smoothstep(0.24, 1.12, distCenter);
              float lumS = dot(col, vec3(0.299, 0.587, 0.114));
              // Intense Shibuya blood-eclipse cinema grade (high contrast obsidian + blood-crimson highlights!)
              vec3 darkRedInk = vec3(lumS * 0.72, lumS * 0.14, lumS * 0.18);
              vec3 shrineGrade = mix(darkRedInk, col * vec3(1.24, 0.68, 0.72), 0.68);
              col = mix(col, shrineGrade, clamp(uShrineDomain * 0.68, 0.0, 0.72));
              // Dual cross-angled anime Cleave flash glints crackling across the outer screen frame!
              float slRimA = abs(fract((uv.x * 13.0 - uv.y * 9.0) + floor(uTime * 18.0) * 0.31) - 0.5) * 2.0;
              float slRimB = abs(fract((uv.x * 9.0 + uv.y * 12.0) - floor(uTime * 15.0) * 0.27) - 0.5) * 2.0;
              float slashFlicker = max(
                1.0 - smoothstep(0.010, 0.032, slRimA),
                1.0 - smoothstep(0.010, 0.032, slRimB)
              ) * edgeS * 0.52;
              col = mix(col, vec3(0.06, 0.004, 0.012), edgeS * uShrineDomain * 0.44);
              col += vec3(1.0, 0.12, 0.24) * (edgeS * 0.18 + slashFlicker) * uShrineDomain;
              col += vec3(1.0, 0.92, 0.94) * (slashFlicker * 0.38) * uShrineDomain;
            }
            if (uImpactMode > 0) col = mix(col, inkColor, uImpactMix);
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false,
    });

    const quadGeo = new THREE.PlaneGeometry(2, 2);
    this.quadMesh = new THREE.Mesh(quadGeo, this.compositeMat);
    this.quadScene.add(this.quadMesh);
  }

  private beginImpactFrame(style: ImpactFrameStyle, duration: number): void {
    this.impactStyle = style;
    this.impactTimer = this.impactDuration = duration;
    this.impactSeed = Math.random() * 100;
    this.speechImpactMix = null;
  }

  public triggerImpactFrame(
    style: ImpactFrameStyle,
    duration = 0.17,
    worldPos?: THREE.Vector3,
    camera?: THREE.Camera,
  ): void {
    this.beginImpactFrame(style, Math.max(.11, duration));
    if (worldPos && camera) {
      const ndc = worldPos.clone().project(camera);
      this.impactCenter.set(
        THREE.MathUtils.clamp(ndc.x * 0.5 + 0.5, 0.12, 0.88),
        THREE.MathUtils.clamp(ndc.y * 0.5 + 0.5, 0.12, 0.88)
      );
    } else {
      this.impactCenter.set(0.5, 0.5);
    }
    this.chromaStrength = Math.max(this.chromaStrength, 1.35);
  }

  public triggerSpeechImpact(style: 'jugon_crush' | 'halftone' | 'silhouette', duration: number,
    point: THREE.Vector3, camera: THREE.Camera, strength: number): void {
    if (strength <= 0) return;
    camera.updateWorldMatrix(true, false);
    const ndc = point.clone().project(camera);
    if (ndc.z < -1 || ndc.z > 1) return;
    // The slammed target can drop below the view faster than camera lock
    // can track. Pin its ink burst to that edge, never the crosshair.
    const inView = Math.abs(ndc.x) <= 1 && Math.abs(ndc.y) <= 1;
    this.beginImpactFrame(style, duration);
    this.impactCenter.set(THREE.MathUtils.clamp(ndc.x * .5 + .5, .08, .92),
      THREE.MathUtils.clamp(ndc.y * .5 + .5, .08, .92));
    this.speechImpactMix = Math.min(1, strength) * (inView ? 1 : .67);
  }

  public clearSpeechImpact(): void {
    if (this.speechImpactMix === null) return;
    this.speechImpactMix = null;
    this.impactStyle = 'none';
    this.impactTimer = 0;
  }

  public triggerDelugeImpact(contact: DelugeImpactContact, point: THREE.Vector3, camera: THREE.Camera, intensity: number): void {
    if (intensity <= 0) return;
    camera.updateWorldMatrix(true, false);
    const ndc = point.clone().project(camera);
    // The local hit effects still run out of view. Don't cut away from the
    // player's aim or throw up a full-screen frame for an off-camera contact.
    if (ndc.z < -1 || ndc.z > 1 || Math.abs(ndc.x) > 1 || Math.abs(ndc.y) > 1) return;
    this.delugeFrames.strike(contact, new THREE.Vector2(ndc.x * .5 + .5, ndc.y * .5 + .5), intensity);
  }

  public clearDelugeImpact(): void { this.delugeFrames.clear(); }

  public triggerDismantleImpact(slashAngleRad = 0, duration = 0.24): void {
    this.beginImpactFrame('dismantle', Math.max(0.18, duration));
    this.impactCenter.set(0.5, 0.5);
    this.slashAngle = slashAngleRad;
    // Queue Space-Warp Bubble Refraction Wave right as the 4-stage impact frame finishes!
    this.spaceWarpTimer = this.spaceWarpDur + this.impactDuration * 0.82;
    this.chromaStrength = Math.max(this.chromaStrength, 1.85);
  }

  public triggerFugaImpact(worldPos?: THREE.Vector3, camera?: THREE.Camera): void {
    this.triggerImpactFrame('silhouette', 0.19, worldPos, camera);
    this.spaceWarpTimer = this.spaceWarpDur + 0.18;
    this.chromaStrength = Math.max(this.chromaStrength, 1.9);
    this.flashStrength = Math.max(this.flashStrength, 0.34);
  }

  public triggerWorldCuttingSlashImpact(slashAngleRad = 0, duration = 0.34): void {
    this.beginImpactFrame('wcs', Math.max(0.28, duration));
    this.impactCenter.set(0.5, 0.5);
    this.slashAngle = slashAngleRad;
    // Screen halves stay visibly sheared & split through impact + 0.90s stitch-back!
    this.worldSplitTimer = this.worldSplitDur + this.impactDuration * 0.85;
    this.wcsAftermathTimer = this.wcsAftermathDur;
    this.spaceWarpTimer = this.spaceWarpDur + this.impactDuration * 0.9;
    this.chromaStrength = Math.max(this.chromaStrength, 2.0);
  }

  public setWcsChantTint(amount: number): void {
    this.wcsChantActive = THREE.MathUtils.clamp(amount, 0, 1);
  }

  public triggerBlackFlashImpact(worldPos?: THREE.Vector3, camera?: THREE.Camera, duration = 0.28): void {
    this.beginImpactFrame('black_flash', Math.max(0.22, duration));
    if (worldPos && camera) {
      const p = worldPos.clone().project(camera);
      this.impactCenter.set(
        THREE.MathUtils.clamp(p.x * 0.5 + 0.5, 0.18, 0.82),
        THREE.MathUtils.clamp(p.y * 0.5 + 0.5, 0.18, 0.82)
      );
    } else {
      this.impactCenter.set(0.5, 0.5);
    }
    this.spaceWarpTimer = this.spaceWarpDur + this.impactDuration * 0.85;
    this.chromaStrength = Math.max(this.chromaStrength, 2.0);
    this.flashStrength = Math.max(this.flashStrength, 0.28);
  }

  public setZoneAuraTint(amount: number): void {
    this.zoneAuraTint = THREE.MathUtils.clamp(amount, 0, 1);
  }

  public setDomainAmpTint(amount: number): void {
    this.domainAmpTint = THREE.MathUtils.clamp(amount, 0, 1);
  }

  public triggerShrineImpact(duration = 0.32): void {
    this.beginImpactFrame('shrine', Math.max(0.24, duration));
    this.impactCenter.set(0.5, 0.5);
    this.spaceWarpTimer = this.spaceWarpDur + this.impactDuration * 0.85;
    this.shrineWaveTimer = this.shrineWaveDur + this.impactDuration * 0.75;
    this.chromaStrength = Math.max(this.chromaStrength, 2.0);
    this.flashStrength = Math.max(this.flashStrength, 0.55);
  }

  public setEaGrade(amount: number, snap = false): void {
    this.eaGradeTarget = THREE.MathUtils.clamp(amount, 0, 1);
    if (snap) {
      this.eaGrade = this.eaGradeTarget;
      this.eaShock = 0;
    }
  }

  public setSpeechLens(sample: SpeechLensSample | null, camera: THREE.PerspectiveCamera): void {
    this.speechLens.w = 0;
    if (!sample) return;
    camera.updateMatrixWorld();
    const p = this.speechCenter.copy(sample.point).project(camera);
    if (p.z < -1 || p.z > 1) return;
    const edge = this.speechRimPoint.setFromMatrixColumn(camera.matrixWorld, 0)
      .multiplyScalar(sample.radius).add(sample.point).project(camera);
    const radius = THREE.MathUtils.clamp(Math.abs(edge.x - p.x) * .5 * camera.aspect, .016, 1.45);
    if (Math.abs(p.x) * camera.aspect > camera.aspect + radius * 2.3 || Math.abs(p.y) > 1 + radius * 2.3) return;
    this.speechLens.set(p.x * .5 + .5, p.y * .5 + .5, radius, Math.min(1.45, sample.power));
    this.speechLensColor.copy(sample.color);
  }

  public strikeEaLens(at: THREE.Vector3, camera: THREE.Camera, amount: number): void {
    if (amount < .025 || this.eaShock * this.eaShockPower > amount * 1.22) return;
    camera.updateMatrixWorld(true);
    const p = this.eaShockSample.copy(at).project(camera);
    if (p.z < -1 || p.z > 1 || Math.abs(p.x) > 1.65 || Math.abs(p.y) > 1.65) return;
    this.eaShockCenter.set(THREE.MathUtils.clamp(p.x * .5 + .5, .02, .98), THREE.MathUtils.clamp(p.y * .5 + .5, .02, .98));
    this.eaShockPower = Math.min(1.25, amount);
    this.eaShock = 1;
  }

  public setShrineRitualTint(amount: number): void {
    this.shrineRitualTint = THREE.MathUtils.clamp(amount, 0, 1);
  }

  public triggerShrineWavePulse(strength = 0.75): void {
    this.shrineWaveTimer = Math.max(this.shrineWaveTimer, this.shrineWaveDur * strength);
  }

  public setShrineDomainTint(amount: number): void {
    this.shrineDomainTint = THREE.MathUtils.clamp(amount, 0, 1);
  }

  public triggerBlinkWarp(): void {
    this.blinkWarpTimer = this.blinkWarpDur;
    this.chromaStrength = Math.max(this.chromaStrength, 1.35);
    this.flashStrength = Math.max(this.flashStrength, 0.14);
  }

  public setBlinkAimTint(amount: number): void {
    this.blinkAimActive = THREE.MathUtils.clamp(amount, 0, 1);
  }

  public addChromaPunch(amount: number): void {
    this.chromaStrength = Math.min(2.0, Math.max(this.chromaStrength, amount));
  }

  public addFlash(amount: number): void {
    this.flashStrength = Math.min(1.0, Math.max(this.flashStrength, amount));
  }

  public setSpeedLines(amount: number): void {
    this.speedLinesStrength = THREE.MathUtils.clamp(amount, 0, 1);
  }

  public addImpactDust(amount: number): void {
    this.impactDustStrength = Math.min(1.0, Math.max(this.impactDustStrength, amount));
  }

  public setGravityLens(x: number, y: number, radius: number, strength: number, color: number): void {
    this.gravityCenter.set(x, y);
    this.gravityRadius = radius;
    this.gravityTarget = THREE.MathUtils.clamp(strength, 0, 1.6);
    this.gravityColor.setHex(color);
  }

  public clearGravityLens(): void {
    this.gravityTarget = 0;
  }

  public update(dt: number): void {
    this.eaGrade = THREE.MathUtils.lerp(this.eaGrade, this.eaGradeTarget, 1 - Math.exp(-7.7 * dt));
    this.eaShock = Math.max(0, this.eaShock - dt / .55);
    this.delugeFrames.update(dt);
    this.elapsedTime += dt;
    this.gravityStrength = THREE.MathUtils.lerp(this.gravityStrength, this.gravityTarget, 1 - Math.exp(-14 * dt));
    if (this.gravityStrength < .002) this.gravityStrength = 0;
    // Fade out when the simulation stops refreshing the lens each frame (pause/menu).
    this.gravityTarget *= Math.exp(-3 * dt);
    this.chromaStrength = Math.max(0, this.chromaStrength - dt * 5.2);
    this.flashStrength = Math.max(0, this.flashStrength - dt * 6.5);
    this.impactDustStrength = Math.max(0, this.impactDustStrength - dt * 1.75);
    if (this.spaceWarpTimer > 0) {
      this.spaceWarpTimer = Math.max(0, this.spaceWarpTimer - dt);
    }
    if (this.blinkWarpTimer > 0) {
      this.blinkWarpTimer = Math.max(0, this.blinkWarpTimer - dt);
    }
    if (this.worldSplitTimer > 0) {
      this.worldSplitTimer = Math.max(0, this.worldSplitTimer - dt);
    }
    if (this.wcsAftermathTimer > 0) {
      this.wcsAftermathTimer = Math.max(0, this.wcsAftermathTimer - dt);
    }
    if (this.shrineWaveTimer > 0) {
      this.shrineWaveTimer = Math.max(0, this.shrineWaveTimer - dt);
    }
    if (this.impactTimer > 0) {
      this.impactTimer = Math.max(0, this.impactTimer - dt);
      if (this.impactTimer <= 0) {
        this.impactStyle = 'none';
        this.speechImpactMix = null;
      }
    }
  }

  public setQuality(quality: GraphicsQuality, width: number, height: number): void {
    if (quality === 'high') {
      this.bloomScale = 0.44;
      this.compositeMat.uniforms.uBloomStrength.value = 0.8;
    } else if (quality === 'balanced') {
      this.bloomScale = 0.3;
      this.compositeMat.uniforms.uBloomStrength.value = 0.72;
    } else {
      this.bloomScale = 0.2;
      this.compositeMat.uniforms.uBloomStrength.value = 0.56;
    }
    this.resize(width, height);
  }

  public resize(width: number, height: number): void {
    this.sceneRT.setSize(width, height);
    this.speechRT?.setSize(width, height);
    this.speechPass.uniforms.uAspect.value = width / Math.max(1, height);
    const bw = Math.max(2, Math.floor(width * this.bloomScale));
    const bh = Math.max(2, Math.floor(height * this.bloomScale));
    this.bloomRT1.setSize(bw, bh);
    this.bloomRT2.setSize(bw, bh);
    this.compositeMat.uniforms.uResolution.value.set(width, height);
  }

  public render(scene: THREE.Scene, camera: THREE.Camera): void {
    this.renderer.setRenderTarget(this.sceneRT);
    this.renderer.clear();
    this.renderer.render(scene, camera);

    const deluge = this.delugeFrames.sample();
    let sceneColor = this.sceneRT.texture;
    if (this.speechLens.w > .003 && this.impactTimer <= 0 && !deluge) {
      this.speechRT ??= new THREE.WebGLRenderTarget(this.sceneRT.width, this.sceneRT.height, {
        type: this.sceneRT.texture.type, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false,
      });
      this.speechPass.uniforms.uTime.value = this.elapsedTime;
      this.quadMesh.material = this.speechPass;
      this.renderer.setRenderTarget(this.speechRT);
      this.renderer.render(this.quadScene, this.quadCamera);
      sceneColor = this.speechRT.texture;
    }

    this.quadMesh.material = this.brightPassMat;
    this.brightPassMat.uniforms.tDiffuse.value = sceneColor;
    this.renderer.setRenderTarget(this.bloomRT1);
    this.renderer.render(this.quadScene, this.quadCamera);

    const bw = this.bloomRT1.width;
    const bh = this.bloomRT1.height;
    this.quadMesh.material = this.blurPassMat;

    this.blurPassMat.uniforms.tDiffuse.value = this.bloomRT1.texture;
    this.blurPassMat.uniforms.uDirection.value.set(1.6 / bw, 0);
    this.renderer.setRenderTarget(this.bloomRT2);
    this.renderer.render(this.quadScene, this.quadCamera);

    this.blurPassMat.uniforms.tDiffuse.value = this.bloomRT2.texture;
    this.blurPassMat.uniforms.uDirection.value.set(0, 1.6 / bh);
    this.renderer.setRenderTarget(this.bloomRT1);
    this.renderer.render(this.quadScene, this.quadCamera);

    this.quadMesh.material = this.compositeMat;
    const u = this.compositeMat.uniforms;
    u.tScene.value = sceneColor;
    u.tBloom.value = this.bloomRT1.texture;
    u.uTime.value = this.elapsedTime;
    u.uChroma.value = this.chromaStrength;
    u.uFlash.value = this.flashStrength;
    u.uSpeedLines.value = this.speedLinesStrength;
    u.uImpactDust.value = this.impactDustStrength;
    // Space-warp bubble activates right when impact frame ends and expands smoothly over spaceWarpDur!
    const warpActive = this.impactTimer <= 0 && this.spaceWarpTimer > 0
      ? THREE.MathUtils.clamp(this.spaceWarpTimer / this.spaceWarpDur, 0, 1)
      : 0;
    u.uSpaceWarp.value = warpActive;
    u.uSlashAngle.value = this.slashAngle;
    u.uBlinkWarp.value = this.blinkWarpTimer > 0 ? THREE.MathUtils.clamp(this.blinkWarpTimer / this.blinkWarpDur, 0, 1) : 0;
    u.uBlinkAim.value = this.blinkAimActive;
    u.uWorldSplit.value =
      this.worldSplitTimer > 0
        ? THREE.MathUtils.clamp(this.worldSplitTimer / this.worldSplitDur, 0, 1)
        : 0;
    u.uWcsChant.value = this.wcsChantActive;
    u.uWcsAftermath.value =
      this.wcsAftermathTimer > 0
        ? THREE.MathUtils.clamp(this.wcsAftermathTimer / this.wcsAftermathDur, 0, 1)
        : 0;
    u.uZoneAura.value = this.zoneAuraTint;
    u.uDomainAmpTint.value = this.domainAmpTint;
    u.uShrineDomain.value = this.shrineDomainTint;
    u.uShrineRitual.value = this.shrineRitualTint;
    u.uEaGrade.value = this.eaGrade;
    u.uEaShock.value = this.eaShock;
    u.uEaShockPower.value = this.eaShockPower;
    u.uGravity.value = this.gravityStrength;
    u.uGravityCenter.value = this.gravityCenter;
    u.uGravityRadius.value = this.gravityRadius;
    u.uGravityColor.value = this.gravityColor;
    const waveAct =
      this.impactTimer <= 0 && this.shrineWaveTimer > 0
        ? THREE.MathUtils.clamp(this.shrineWaveTimer / this.shrineWaveDur, 0, 1)
        : 0;
    u.uShrineWave.value = waveAct;

    // Exact 4-stage hard-cut anime sakuga Impact Frame choreography!
    let mode = 0;
    let fade = 1.0;
    let frameSeed = this.impactSeed;

    if (this.impactTimer > 0 && this.impactStyle !== 'none') {
      const progress = 1 - this.impactTimer / Math.max(0.001, this.impactDuration);

      if (this.impactStyle === 'jugon_crush') {
        mode = 62;
        fade = 1 - THREE.MathUtils.smoothstep(progress, .16, 1);
      } else if (this.impactStyle === 'shrine') {
        // Malevolent Shrine 5-Stage Sakuga Impact Frame:
        // Dead-Silent Eclipse (51) -> White Manga Inversion (52) -> Blood Woodblock (53) -> Black-Red Strobe (54) -> Dissolve (55)!
        if (progress < 0.18) {
          mode = 51;
        } else if (progress < 0.42) {
          mode = 52;
          frameSeed += 4.3;
        } else if (progress < 0.66) {
          mode = 53;
          frameSeed += 9.1;
        } else if (progress < 0.84) {
          mode = 54;
          frameSeed += 14.8;
        } else {
          mode = 55;
          fade = 1.0 - (progress - 0.84) / 0.16;
        }
      } else if (this.impactStyle === 'black_flash') {
        // Iconic JJK BLACK FLASH (黒閃) 4-Stage Choreography:
        // Spatial Distortion Snap (41) -> Blood-White Manga Flash (42) -> Pitch-Black Lightning Abyss (43) -> Dissolve (44)!
        if (progress < 0.22) {
          mode = 41;
        } else if (progress < 0.46) {
          mode = 42;
          frameSeed += 5.4;
        } else if (progress < 0.80) {
          mode = 43;
          frameSeed += progress > 0.62 ? 13.2 : 8.7;
        } else {
          mode = 44;
          fade = 1.0 - (progress - 0.80) / 0.20;
        }
      } else if (this.impactStyle === 'wcs') {
        // World-Cutting Slash 4-Stage Reality Split:
        // Reality Snap (21) -> Abyssal Void Split (22) -> Severed World Manga Flash (23) -> Stitch Dissolve (24)!
        if (progress < 0.24) {
          mode = 21;
        } else if (progress < 0.56) {
          mode = 22;
          frameSeed += progress > 0.40 ? 9.7 : 3.4;
        } else if (progress < 0.80) {
          mode = 23;
          frameSeed += 14.2;
        } else {
          mode = 24;
          fade = 1.0 - (progress - 0.80) / 0.20;
        }
      } else if (this.impactStyle === 'dismantle') {
        // Exact reference4_Dismantle.mp4 4-Stage Choreography:
        // Blue-Cyan Lightning (f149-150) -> White Slash (f151-152) -> Pitch-Black Starburst (f153-155) -> Dissolve (f156-157)!
        if (progress < 0.25) {
          mode = 11;
        } else if (progress < 0.43) {
          mode = 12;
          frameSeed += 4.2;
        } else if (progress < 0.79) {
          mode = 13;
          frameSeed += progress > 0.62 ? 12.1 : 7.4;
        } else {
          mode = 14;
          fade = 1.0 - (progress - 0.79) / 0.21;
        }
      } else if (this.impactStyle === 'halftone') {
        // Full 4-stage heavy sequence (v1_f22 -> f23 -> f24 -> f25-26 / v2_f287 -> f288-289 -> f290-291):
        if (progress < 0.25) {
          mode = 1; // White + Stippled Black Monoliths + Dense Radial Ink Burst
        } else if (progress < 0.44) {
          mode = 2; // Pitch-Black Center + Huge Jagged White Edge Spikes
          frameSeed += 3.7;
        } else if (progress < 0.78) {
          mode = 3; // Pitch-Black + ACTUAL Monoliths Inverted to Spiky White!
          // Subtle step-jitter mid-hold just like v2_f288 -> v2_f289!
          frameSeed += progress > 0.62 ? 11.4 : 7.1;
        } else {
          mode = 4; // Crisp White Stippled-Black Ghost rapidly clearing to daylight!
          fade = 1.0 - (progress - 0.78) / 0.22;
        }
      } else {
        // Crisp 3-stage punch sequence (Stage 1 -> Stage 3 -> Stage 4) for fast heavy impacts!
        if (progress < 0.34) {
          mode = 1;
        } else if (progress < 0.76) {
          mode = 3;
          frameSeed += 6.3;
        } else {
          mode = 4;
          fade = 1.0 - (progress - 0.76) / 0.24;
        }
      }
    }

    let mix = (this.speechImpactMix ?? 1) * (mode === 62 ? fade * .94 : 1);
    if (deluge) {
      mode = deluge.mode;
      fade = mode === 4 ? 1 : deluge.fade;
      frameSeed = deluge.seed;
      mix = deluge.intensity * (mode === 61 ? THREE.MathUtils.smoothstep(deluge.fade, 0, .8) : mode === 4 ? deluge.fade : 1);
    }
    u.uImpactCenter.value.copy(deluge?.center ?? this.impactCenter);
    u.uImpactMode.value = mode;
    u.uImpactFade.value = THREE.MathUtils.clamp(fade, 0, 1);
    u.uImpactMix.value = mix;
    u.uImpactSeed.value = frameSeed;

    this.renderer.setRenderTarget(null);
    this.renderer.render(this.quadScene, this.quadCamera);
  }

  public dispose(): void {
    this.sceneRT.dispose();
    this.speechRT?.dispose();
    this.speechPass.dispose();
    this.bloomRT1.dispose();
    this.bloomRT2.dispose();
    this.brightPassMat.dispose();
    this.blurPassMat.dispose();
    this.compositeMat.dispose();
  }
}

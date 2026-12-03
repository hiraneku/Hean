import * as THREE from 'three';
import type { ImpactFrameStyle } from '../types/game';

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

  // Impact frame & screen effect state
  private impactStyle: ImpactFrameStyle = 'none';
  private impactTimer = 0;
  private impactDuration = 0.08;
  private impactCenter = new THREE.Vector2(0.5, 0.5);
  private chromaStrength = 0;
  private flashStrength = 0;
  private speedLinesStrength = 0;
  private elapsedTime = 0;

  private bloomScale: number;

  constructor(renderer: THREE.WebGLRenderer, width: number, height: number, isMobile = false) {
    this.renderer = renderer;
    this.bloomScale = isMobile ? 0.3 : 0.4;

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

    // 1. Bright pass extraction (extracts emissives: sigils, hex shields, bolts, explosions, ribbon)
    this.brightPassMat = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: null },
        uThreshold: { value: 0.78 },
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
          float contrib = smoothstep(uThreshold, uThreshold + 0.35, max(lum, maxC * 0.92));
          gl_FragColor = vec4(col * contrib, 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false,
    });

    // 2. Separable 9-tap Gaussian blur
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

    // 3. Final Anime Sakuga Composite Shader (Bloom + Chromatic + Speed Lines + 2 Impact Frame Styles!)
    this.compositeMat = new THREE.ShaderMaterial({
      uniforms: {
        tScene: { value: null },
        tBloom: { value: null },
        uResolution: { value: new THREE.Vector2(width, height) },
        uTime: { value: 0 },
        uBloomStrength: { value: 0.72 },
        uChroma: { value: 0 },
        uFlash: { value: 0 },
        uSpeedLines: { value: 0 },
        uImpactMode: { value: 0 }, // 0 = none, 1 = radial halftone B&W, 2 = black silhouette
        uImpactIntensity: { value: 0 },
        uImpactCenter: { value: new THREE.Vector2(0.5, 0.5) },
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
        uniform int uImpactMode;
        uniform float uImpactIntensity;
        uniform vec2 uImpactCenter;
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

        void main() {
          vec2 uv = vUv;
          vec2 aspect = vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
          vec2 fromCenter = (uv - 0.5) * aspect;
          float distCenter = length(fromCenter);

          // Chromatic aberration & subtle radial punch
          vec2 dir = normalize(uv - 0.5 + 1e-5);
          float ca = uChroma * distCenter * 0.018;
          vec3 col;
          col.r = texture2D(tScene, uv + dir * ca).r;
          col.g = texture2D(tScene, uv).g;
          col.b = texture2D(tScene, uv - dir * ca).b;

          vec3 bloom = texture2D(tBloom, uv).rgb;
          col += bloom * uBloomStrength;

          // Anime white speed lines around screen periphery
          if (uSpeedLines > 0.01) {
            float angle = atan(fromCenter.y, fromCenter.x);
            float rayIdx = floor((angle + 3.14159265) * 42.0);
            float timeStep = floor(uTime * 28.0);
            float rnd = hash12(vec2(rayIdx, timeStep));
            float raySharp = pow(fract((angle + 3.14159265) * 42.0), 0.35);
            float lineMask = step(0.76 - uSpeedLines * 0.25, rnd) * step(0.18, raySharp) * step(raySharp, 0.36);
            float edgeFade = smoothstep(0.32, 0.68, distCenter);
            col = mix(col, vec3(1.0), lineMask * edgeFade * uSpeedLines * 0.72);
          }

          // IMPACT FRAME MODE 1: Radial Halftone B&W Manga Burst (reference.mp4 @ 0.79s)
          if (uImpactMode == 1 && uImpactIntensity > 0.01) {
            vec2 delta = (uv - uImpactCenter) * aspect;
            float r = length(delta);
            float ang = atan(delta.y, delta.x);

            // Sample edge contrast for dramatic ink silhouettes
            vec2 px = 2.0 / uResolution;
            float lC = dot(col, vec3(0.299, 0.587, 0.114));
            float lR = dot(texture2D(tScene, uv + vec2(px.x, 0.0)).rgb, vec3(0.299, 0.587, 0.114));
            float lU = dot(texture2D(tScene, uv + vec2(0.0, px.y)).rgb, vec3(0.299, 0.587, 0.114));
            float edge = abs(lC - lR) + abs(lC - lU);

            // Dense radial ink lines + stipple burst from impact point
            float spokes = noise1D(ang * 95.0 + floor(uTime * 40.0) * 7.0);
            float fineSpokes = hash12(vec2(floor(ang * 240.0), floor(r * 160.0 + uTime * 30.0)));
            float burstRing = smoothstep(0.03, 0.16, r) * (1.0 - smoothstep(0.28, 0.68, r));
            float inkRays = step(0.42, spokes) * step(0.35, fineSpokes) * burstRing;

            // Sky & bright ground snap to stark white, dark structures snap to jet black
            float bw = smoothstep(0.36, 0.54, lC);
            bw *= (1.0 - smoothstep(0.08, 0.22, edge));
            bw = clamp(bw - inkRays * 0.95, 0.0, 1.0);

            // Crisp white radial lightning streaks through the black burst
            float whiteBeam = step(0.955, noise1D(ang * 55.0 + 13.0)) * smoothstep(0.02, 0.08, r);
            bw = max(bw, whiteBeam);

            // Tiny dark core dot right at epicenter
            bw *= smoothstep(0.012, 0.028, r);

            vec3 halftoneCol = vec3(bw * 0.96 + 0.02);
            col = mix(col, halftoneCol, uImpactIntensity);
          }

          // IMPACT FRAME MODE 2: High-Contrast Black Silhouette Flash (reference.mp4 @ 6.02s)
          if (uImpactMode == 2 && uImpactIntensity > 0.01) {
            float lum = dot(col, vec3(0.299, 0.587, 0.114));
            float maxC = max(col.r, max(col.g, col.b));
            float sat = maxC - min(col.r, min(col.g, col.b));

            // Edge outline highlights in crisp white
            vec2 px = 1.5 / uResolution;
            float lR = dot(texture2D(tScene, uv + vec2(px.x, 0.0)).rgb, vec3(0.299, 0.587, 0.114));
            float lU = dot(texture2D(tScene, uv + vec2(0.0, px.y)).rgb, vec3(0.299, 0.587, 0.114));
            float edge = smoothstep(0.14, 0.28, abs(lum - lR) + abs(lum - lU));

            // Keep blazing emissive reds/oranges/cyans and pure whites; crush everything else to ink black!
            vec3 sil = vec3(0.0);
            float emissiveFire = smoothstep(0.45, 0.85, sat) * smoothstep(0.55, 0.95, maxC);
            float pureWhite = smoothstep(0.88, 0.98, lum);

            sil += vec3(1.0, 0.22, 0.04) * emissiveFire * 2.2;
            sil += vec3(1.0) * max(pureWhite, edge * 0.65);

            // Sharp white anime jagged slash streaks along edges
            vec2 delta = (uv - uImpactCenter) * aspect;
            float ang = atan(delta.y, delta.x);
            float streak = step(0.92, hash12(vec2(floor(ang * 48.0), floor(uTime * 35.0))))
                         * smoothstep(0.24, 0.58, length(delta));
            sil += vec3(1.0) * streak * 0.9;

            col = mix(col, clamp(sil, 0.0, 1.0), uImpactIntensity);
          }

          // Impact white flash
          col += vec3(1.0, 0.98, 0.94) * uFlash;

          // Filmic tone curve (gentle highlight rolloff while preserving vibrant anime colors)
          col = col / (1.0 + col * 0.28);
          col = pow(max(col, 0.0), vec3(1.0 / 1.04));

          gl_FragColor = vec4(col, 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false,
    });

    this.quadMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.compositeMat);
    this.quadScene.add(this.quadMesh);
  }

  public triggerImpactFrame(
    style: ImpactFrameStyle,
    duration: number,
    worldPos?: THREE.Vector3,
    camera?: THREE.Camera
  ): void {
    if (style === 'none') return;
    this.impactStyle = style;
    this.impactDuration = duration;
    this.impactTimer = duration;
    this.chromaStrength = Math.max(this.chromaStrength, 1.35);

    if (worldPos && camera) {
      const proj = worldPos.clone().project(camera);
      this.impactCenter.set(
        THREE.MathUtils.clamp(proj.x * 0.5 + 0.5, 0.1, 0.9),
        THREE.MathUtils.clamp(proj.y * 0.5 + 0.5, 0.1, 0.9)
      );
    } else {
      this.impactCenter.set(0.5, 0.5);
    }
  }

  public addChromaPunch(amount: number): void {
    this.chromaStrength = Math.min(2.2, this.chromaStrength + amount);
  }

  public addFlash(amount: number): void {
    this.flashStrength = Math.min(0.85, this.flashStrength + amount);
  }

  public setSpeedLines(amount: number): void {
    this.speedLinesStrength = THREE.MathUtils.clamp(amount, 0, 1);
  }

  public update(realDt: number): void {
    this.elapsedTime += realDt;
    if (this.impactTimer > 0) {
      this.impactTimer = Math.max(0, this.impactTimer - realDt);
      if (this.impactTimer <= 0) {
        this.impactStyle = 'none';
      }
    }
    this.chromaStrength = Math.max(0, this.chromaStrength - realDt * 4.5);
    this.flashStrength = Math.max(0, this.flashStrength - realDt * 6.5);
  }

  public resize(width: number, height: number): void {
    const w = Math.max(2, width);
    const h = Math.max(2, height);
    this.sceneRT.setSize(w, h);
    const bw = Math.max(2, Math.floor(w * this.bloomScale));
    const bh = Math.max(2, Math.floor(h * this.bloomScale));
    this.bloomRT1.setSize(bw, bh);
    this.bloomRT2.setSize(bw, bh);
    this.compositeMat.uniforms.uResolution.value.set(w, h);
  }

  public render(scene: THREE.Scene, camera: THREE.Camera): void {
    // 1. Render main 3D scene into offscreen HDR target
    this.renderer.setRenderTarget(this.sceneRT);
    this.renderer.clear();
    this.renderer.render(scene, camera);

    // 2. Bright pass
    this.brightPassMat.uniforms.tDiffuse.value = this.sceneRT.texture;
    this.quadMesh.material = this.brightPassMat;
    this.renderer.setRenderTarget(this.bloomRT1);
    this.renderer.render(this.quadScene, this.quadCamera);

    // 3. Horizontal blur
    this.blurPassMat.uniforms.tDiffuse.value = this.bloomRT1.texture;
    this.blurPassMat.uniforms.uDirection.value.set(1.6 / this.bloomRT1.width, 0);
    this.quadMesh.material = this.blurPassMat;
    this.renderer.setRenderTarget(this.bloomRT2);
    this.renderer.render(this.quadScene, this.quadCamera);

    // 4. Vertical blur
    this.blurPassMat.uniforms.tDiffuse.value = this.bloomRT2.texture;
    this.blurPassMat.uniforms.uDirection.value.set(0, 1.6 / this.bloomRT2.height);
    this.quadMesh.material = this.blurPassMat;
    this.renderer.setRenderTarget(this.bloomRT1);
    this.renderer.render(this.quadScene, this.quadCamera);

    // 5. Final composite to screen
    const modeInt = this.impactStyle === 'halftone' ? 1 : this.impactStyle === 'silhouette' ? 2 : 0;
    const impactAlpha = this.impactTimer > 0 ? Math.min(1, (this.impactTimer / this.impactDuration) * 2.4) : 0;

    this.compositeMat.uniforms.tScene.value = this.sceneRT.texture;
    this.compositeMat.uniforms.tBloom.value = this.bloomRT1.texture;
    this.compositeMat.uniforms.uTime.value = this.elapsedTime;
    this.compositeMat.uniforms.uChroma.value = this.chromaStrength;
    this.compositeMat.uniforms.uFlash.value = this.flashStrength;
    this.compositeMat.uniforms.uSpeedLines.value = this.speedLinesStrength;
    this.compositeMat.uniforms.uImpactMode.value = modeInt;
    this.compositeMat.uniforms.uImpactIntensity.value = impactAlpha;
    this.compositeMat.uniforms.uImpactCenter.value.copy(this.impactCenter);

    this.quadMesh.material = this.compositeMat;
    this.renderer.setRenderTarget(null);
    this.renderer.render(this.quadScene, this.quadCamera);
  }

  public dispose(): void {
    this.sceneRT.dispose();
    this.bloomRT1.dispose();
    this.bloomRT2.dispose();
    this.brightPassMat.dispose();
    this.blurPassMat.dispose();
    this.compositeMat.dispose();
  }
}

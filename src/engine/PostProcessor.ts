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

  // Hard-cut 2-stage anime impact frame state
  private impactStyle: ImpactFrameStyle = 'none';
  private impactTimer = 0;
  private impactDuration = 0.12;
  private impactCenter = new THREE.Vector2(0.5, 0.5);
  private impactSeed = 0;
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

    // Final Anime Sakuga Composite Shader with exact hard-cut Reference Impact Frames!
    this.compositeMat = new THREE.ShaderMaterial({
      uniforms: {
        tScene: { value: null },
        tBloom: { value: null },
        uResolution: { value: new THREE.Vector2(width, height) },
        uTime: { value: 0 },
        uBloomStrength: { value: 0.7 },
        uChroma: { value: 0 },
        uFlash: { value: 0 },
        uSpeedLines: { value: 0 },
        uImpactMode: { value: 0 }, // 0 = off, 1 = Reference White/Black Radial Ink Burst, 2 = Reference Pitch-Black + Huge Jagged White Spikes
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
        uniform int uImpactMode;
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

        // Sharp angular anime jagged spike-crown silhouette (matches reference.mp4 @ 0.87s/6.02s & reference2.mp4 @ 10.60s!)
        float jaggedSpikeCrown(vec2 uv, float seed) {
          // Horizontal spiky shockwave band across upper-mid horizon (reference2.mp4 @ 10.60s)
          float xWarp = uv.x * 16.0 + seed * 3.1;
          float colIdx = floor(xWarp);
          float colF = fract(xWarp);
          float r1 = hash12(vec2(colIdx, seed + 1.3));
          float r2 = hash12(vec2(colIdx + 7.0, seed + 4.9));

          // Sawtooth triangular spike tips jutting sharply upward & diagonally
          float skew = (uv.y - 0.42) * (r2 > 0.5 ? 1.8 : -1.8);
          float tooth = 1.0 - abs(fract(xWarp + skew) * 2.0 - 1.0);
          float spikeH = 0.08 + r1 * 0.34;
          float bandBase = 0.43 + (r2 - 0.5) * 0.06;
          float crown = step(bandBase, uv.y) * step(uv.y, bandBase + tooth * spikeH) * step(0.18, r1);

          // Bold diagonal jagged anime flash blades tearing from top-left / bottom-left edges (reference.mp4 @ 6.02s)
          vec2 pL = vec2(uv.x, uv.y);
          float diag = pL.x * 1.35 + pL.y * 0.55;
          float bladeTooth = 1.0 - abs(fract(pL.y * 9.5 + pL.x * 4.5 + seed) * 2.0 - 1.0);
          float leftSlash = step(diag, 0.28 + bladeTooth * 0.24) * step(0.42, uv.y);

          return clamp(crown + leftSlash, 0.0, 1.0);
        }

        void main() {
          vec2 uv = vUv;
          vec2 aspect = vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
          vec2 fromCenter = (uv - 0.5) * aspect;
          float distCenter = length(fromCenter);

          vec2 dir = normalize(uv - 0.5 + 1e-5);
          float ca = uChroma * distCenter * 0.018;
          vec3 col;
          col.r = texture2D(tScene, uv + dir * ca).r;
          col.g = texture2D(tScene, uv).g;
          col.b = texture2D(tScene, uv - dir * ca).b;

          vec3 bloom = texture2D(tBloom, uv).rgb;
          col += bloom * uBloomStrength;

          // Anime white peripheral speed lines
          if (uSpeedLines > 0.01) {
            float angle = atan(fromCenter.y, fromCenter.x);
            float rayIdx = floor((angle + 3.14159265) * 44.0);
            float timeStep = floor(uTime * 30.0);
            float rnd = hash12(vec2(rayIdx, timeStep));
            float raySharp = pow(fract((angle + 3.14159265) * 44.0), 0.35);
            float lineMask = step(0.74 - uSpeedLines * 0.26, rnd) * step(0.16, raySharp) * step(raySharp, 0.34);
            float edgeFade = smoothstep(0.30, 0.66, distCenter);
            col = mix(col, vec3(1.0), lineMask * edgeFade * uSpeedLines * 0.78);
          }

          // =========================================================================
          // HARD-CUT IMPACT FRAME STAGE 1: Stark White + Jet-Black Radial Ink Burst
          // Exact match to reference.mp4 @ 0.79s!
          // =========================================================================
          if (uImpactMode == 1) {
            vec2 delta = (uv - uImpactCenter) * aspect;
            float r = length(delta);
            float ang = atan(delta.y, delta.x);

            // Sample raw scene luminance -> dark monoliths turn pure ink black, sky/ground pure white
            vec3 raw = texture2D(tScene, uv).rgb;
            float lum = dot(raw, vec3(0.299, 0.587, 0.114));

            // Gritty ink-spray scatter along silhouette edges (like upper monoliths in reference.mp4 @ 0.79s)
            float edgeNoise = hash12(floor(uv * uResolution * 0.5) + uImpactSeed);
            vec2 jitterUv = uv + (vec2(edgeNoise, hash12(uv * 310.0 + uImpactSeed)) - 0.5) * 0.022;
            float lumJ = dot(texture2D(tScene, jitterUv).rgb, vec3(0.299, 0.587, 0.114));
            float silhouette = step(0.38, lum) * step(0.34, mix(lum, lumJ, 0.65));

            // Dense radial black ink needles radiating outward from epicenter
            float denseNeedles = hash12(vec2(floor((ang + 3.14159) * 180.0), uImpactSeed));
            float radialStipple = hash12(vec2(floor((ang + 3.14159) * 320.0), floor(r * 220.0)));
            float burstFalloff = smoothstep(0.015, 0.08, r) * (1.0 - smoothstep(0.26, 0.62, r));
            float blackBurst = step(0.28, denseNeedles) * step(0.24 + r * 0.85, radialStipple) * burstFalloff;

            // Thick dark radial manga spokes near core
            float boldSpokes = step(0.58, noise1D(ang * 90.0 + uImpactSeed * 9.0)) * smoothstep(0.02, 0.10, r) * (1.0 - smoothstep(0.20, 0.52, r));

            float bw = silhouette;
            bw = min(bw, 1.0 - max(blackBurst, boldSpokes));

            // Tiny solid black dot right at center of burst
            bw *= step(0.016, r);

            // 3 razor-sharp pure white laser/crack lines slicing cleanly across the black & white frame
            float slash1 = 1.0 - smoothstep(0.002, 0.006, abs(dot(delta, normalize(vec2(0.45, 0.89)))));
            float slash2 = 1.0 - smoothstep(0.0015, 0.0045, abs(dot(delta - vec2(0.0, 0.24), normalize(vec2(-0.32, 0.94)))));
            bw = max(bw, max(slash1, slash2));

            gl_FragColor = vec4(vec3(bw * 0.95 + 0.02), 1.0);
            return;
          }

          // =========================================================================
          // HARD-CUT IMPACT FRAME STAGE 2: Pitch-Black + Huge Jagged White Crown & Emissives
          // Exact match to reference.mp4 @ 0.87s, 6.02s & reference2.mp4 @ 10.60s!
          // =========================================================================
          if (uImpactMode == 2) {
            vec3 raw = texture2D(tScene, uv).rgb;
            float lum = dot(raw, vec3(0.299, 0.587, 0.114));
            float maxC = max(raw.r, max(raw.g, raw.b));
            float sat = maxC - min(raw.r, min(raw.g, raw.b));

            // Start with 100% pure pitch black!
            vec3 sil = vec3(0.0);

            // Preserve pure-white ribbon trails & bright white flash cores
            float pureWhiteTrail = step(0.92, lum);
            sil = max(sil, vec3(pureWhiteTrail));

            // Preserve vivid glowing red/orange magic bolts & explosion cores (reference.mp4 @ 6.02s!)
            float hotEmissive = step(0.46, sat) * step(0.62, maxC);
            sil += vec3(1.0, 0.24, 0.04) * hotEmissive * 1.8;

            // Huge bold angular white jagged anime impact crown/slashes!
            float crown = jaggedSpikeCrown(uv, uImpactSeed);
            sil = max(sil, vec3(crown));

            // Razor-thin scattered white speed-scratch lines on black void
            vec2 delta = (uv - uImpactCenter) * aspect;
            float ang = atan(delta.y, delta.x);
            float scratch = step(0.955, hash12(vec2(floor((ang + 3.14159) * 85.0), uImpactSeed + 2.0)))
                          * step(0.22, length(delta));
            sil = max(sil, vec3(scratch * 0.95));

            gl_FragColor = vec4(clamp(sil, 0.0, 1.0), 1.0);
            return;
          }

          col += vec3(1.0, 0.98, 0.94) * uFlash;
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
    this.impactDuration = Math.max(0.08, duration);
    this.impactTimer = this.impactDuration;
    this.impactSeed = Math.floor(Math.random() * 1000);
    this.chromaStrength = Math.max(this.chromaStrength, 1.45);

    if (worldPos && camera) {
      const proj = worldPos.clone().project(camera);
      this.impactCenter.set(
        THREE.MathUtils.clamp(proj.x * 0.5 + 0.5, 0.12, 0.88),
        THREE.MathUtils.clamp(proj.y * 0.5 + 0.5, 0.12, 0.88)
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
    this.renderer.setRenderTarget(this.sceneRT);
    this.renderer.clear();
    this.renderer.render(scene, camera);

    this.brightPassMat.uniforms.tDiffuse.value = this.sceneRT.texture;
    this.quadMesh.material = this.brightPassMat;
    this.renderer.setRenderTarget(this.bloomRT1);
    this.renderer.render(this.quadScene, this.quadCamera);

    this.blurPassMat.uniforms.tDiffuse.value = this.bloomRT1.texture;
    this.blurPassMat.uniforms.uDirection.value.set(1.6 / this.bloomRT1.width, 0);
    this.quadMesh.material = this.blurPassMat;
    this.renderer.setRenderTarget(this.bloomRT2);
    this.renderer.render(this.quadScene, this.quadCamera);

    this.blurPassMat.uniforms.tDiffuse.value = this.bloomRT2.texture;
    this.blurPassMat.uniforms.uDirection.value.set(0, 1.6 / this.bloomRT2.height);
    this.quadMesh.material = this.blurPassMat;
    this.renderer.setRenderTarget(this.bloomRT1);
    this.renderer.render(this.quadScene, this.quadCamera);

    // Hard-cut 2-stage sequencing (halftone -> immediately snaps to pitch-black jagged crown -> snaps back to daylight!)
    let modeInt = 0;
    if (this.impactTimer > 0) {
      const progress = 1 - this.impactTimer / this.impactDuration;
      if (this.impactStyle === 'halftone') {
        modeInt = progress < 0.48 ? 1 : 2;
      } else if (this.impactStyle === 'silhouette') {
        modeInt = 2;
      }
    }

    this.compositeMat.uniforms.tScene.value = this.sceneRT.texture;
    this.compositeMat.uniforms.tBloom.value = this.bloomRT1.texture;
    this.compositeMat.uniforms.uTime.value = this.elapsedTime;
    this.compositeMat.uniforms.uChroma.value = this.chromaStrength;
    this.compositeMat.uniforms.uFlash.value = this.flashStrength;
    this.compositeMat.uniforms.uSpeedLines.value = this.speedLinesStrength;
    this.compositeMat.uniforms.uImpactMode.value = modeInt;
    this.compositeMat.uniforms.uImpactCenter.value.copy(this.impactCenter);
    this.compositeMat.uniforms.uImpactSeed.value = this.impactSeed;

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

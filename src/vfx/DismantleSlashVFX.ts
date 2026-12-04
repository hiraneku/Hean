import * as THREE from 'three';

interface ActiveSlashWave {
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  origin: THREE.Vector3;
  dir: THREE.Vector3;
  age: number;
  maxAge: number;
}

interface ActiveShockRing {
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  age: number;
  delay: number;
  maxAge: number;
  startScale: number;
  endScale: number;
}

interface ActiveCutMark {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  age: number;
  maxAge: number;
}

/**
 * Dismantle Spatial Severance VFX System:
 * 1. Charge Anticipation: Razor-sharp Silver-Crimson Spatial Cut Line + Geometric Focus Ring
 *    + Cyan Electric Sweep right before full charge (reference4_Dismantle.mp4 f146-f148, adapted to Hean's arcane aesthetic!).
 * 2. Release: World-slicing Spatial Slash Sheet + Triple Concentric Shockwave Rings (f159, f334-f335)
 *    + Glowing Severance Marks across sliced buildings & Boss!
 */
export class DismantleSlashVFX {
  private scene: THREE.Scene;

  // Live charge preview meshes (reused cleanly every frame while holding Dismantle)
  private chargeGroup: THREE.Group;
  private chargeLineMesh: THREE.Mesh;
  private chargeLineMat: THREE.ShaderMaterial;
  private chargeRingMesh: THREE.Mesh;
  private chargeRingMat: THREE.ShaderMaterial;

  // Pooled active release waves, triple rings, and severance cut marks
  private waves: ActiveSlashWave[] = [];
  private rings: ActiveShockRing[] = [];
  private cutMarks: ActiveCutMark[] = [];

  private slashWaveGeo: THREE.PlaneGeometry;
  private shockRingGeo: THREE.PlaneGeometry;
  private cutMarkGeo: THREE.PlaneGeometry;
  private elapsed = 0;

  constructor(scene: THREE.Scene) {
    this.scene = scene;

    // 1. Charge Spatial Severance Line + Focus Ring (Silver-White Core + Deep Crimson/Cyan Arcane Aura — NOT black ink!)
    this.chargeGroup = new THREE.Group();
    this.chargeGroup.visible = false;

    const lineGeo = new THREE.PlaneGeometry(16, 0.56);
    this.chargeLineMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uCharge: { value: 0 },
        uOvercharge: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uCharge;
        uniform float uOvercharge;
        varying vec2 vUv;

        void main() {
          float x = abs(vUv.x * 2.0 - 1.0);
          float y = abs(vUv.y * 2.0 - 1.0);

          // Razor-sharp horizontal severance blade taper towards tips
          float lengthMask = 1.0 - smoothstep(0.18, 0.98, x / max(0.25, 0.35 + uCharge * 0.65));
          float coreThickness = mix(0.06, 0.14, uCharge);
          float core = 1.0 - smoothstep(0.0, coreThickness, y);
          float halo = (1.0 - smoothstep(0.04, 0.72, y)) * (0.45 + 0.55 * uCharge);

          // Reference4 f147-f148: Electrifying cyan surge racing along the cut line near full charge!
          float readyT = smoothstep(0.58, 0.96, uCharge);
          float wave = sin(vUv.x * 34.0 - uTime * 38.0) * 0.5 + 0.5;
          float crackle = sin(vUv.x * 86.0 + uTime * 52.0) * 0.5 + 0.5;
          float cyanArc = readyT * (1.0 - smoothstep(0.04, 0.42 + wave * 0.25, y)) * (0.55 + 0.45 * crackle);

          vec3 crimsonEdge = mix(vec3(1.0, 0.16, 0.34), vec3(1.0, 0.76, 0.22), uOvercharge);
          vec3 cyanSurge = vec3(0.24, 0.88, 1.0);
          vec3 col = crimsonEdge * halo * 1.15;
          col = mix(col, cyanSurge * 1.45, clamp(cyanArc * 0.85, 0.0, 1.0));
          col += vec3(1.0, 0.98, 0.98) * core * 1.65;

          float alpha = clamp((core + halo * 0.78 + cyanArc * 0.9) * lengthMask, 0.0, 1.0);
          if (alpha < 0.015) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    this.chargeLineMesh = new THREE.Mesh(lineGeo, this.chargeLineMat);
    this.chargeLineMesh.renderOrder = 18;
    this.chargeGroup.add(this.chargeLineMesh);

    const ringGeo = new THREE.PlaneGeometry(5.8, 5.8);
    this.chargeRingMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uCharge: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uCharge;
        varying vec2 vUv;

        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          float ang = atan(p.y, p.x);

          // Crisp geometric convergence ring (matches reference4 f146-f148 anticipation circle!)
          float targetR = mix(0.92, 0.62, uCharge);
          float ring = 1.0 - smoothstep(0.012, 0.036, abs(r - targetR));
          float innerTick = (1.0 - smoothstep(0.008, 0.022, abs(r - targetR * 0.84)))
            * step(0.45, sin(ang * 12.0 + uTime * 6.0));
          float readyGlow = smoothstep(0.62, 1.0, uCharge);

          vec3 col = mix(vec3(0.95, 0.25, 0.45), vec3(0.32, 0.92, 1.0), readyGlow);
          col = mix(col, vec3(1.0), ring * 0.55);

          float alpha = (ring * 0.85 + innerTick * 0.48) * smoothstep(0.08, 0.32, uCharge);
          if (alpha < 0.015) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    this.chargeRingMesh = new THREE.Mesh(ringGeo, this.chargeRingMat);
    this.chargeRingMesh.renderOrder = 17;
    this.chargeGroup.add(this.chargeRingMesh);

    scene.add(this.chargeGroup);

    // 2. Shared geometries scaled for Titanic canyon slicing
    this.slashWaveGeo = new THREE.PlaneGeometry(126, 58);
    this.shockRingGeo = new THREE.PlaneGeometry(2.0, 2.0);
    this.cutMarkGeo = new THREE.PlaneGeometry(26, 1.15);
  }

  /**
   * Positions & animates the Spatial Severance Charge Preview aligned directly to the exact 3D cut plane!
   */
  public setChargePreview(
    visible: boolean,
    anchorPos: THREE.Vector3,
    forwardDir: THREE.Vector3,
    planeNormal: THREE.Vector3,
    charge: number,
    isOvercharge: boolean
  ): void {
    this.chargeGroup.visible = visible;
    if (!visible) return;

    const fwd = forwardDir.clone().normalize();
    const up = planeNormal.clone().normalize();
    const right = new THREE.Vector3().crossVectors(fwd, up).normalize();
    const orthoUp = new THREE.Vector3().crossVectors(right, fwd).normalize();

    const rotMat = new THREE.Matrix4().makeBasis(right, orthoUp, fwd.clone().negate());
    this.chargeGroup.position.copy(anchorPos);
    this.chargeGroup.quaternion.setFromRotationMatrix(rotMat);

    this.chargeLineMat.uniforms.uCharge.value = charge;
    this.chargeLineMat.uniforms.uOvercharge.value = isOvercharge ? 1.0 : 0.0;
    this.chargeRingMat.uniforms.uCharge.value = charge;
  }

  /**
   * Fires the world-slicing Dismantle visual burst:
   * - Colossal razor-thin Spatial Slash Crescent shooting forward across the skyline!
   * - Triple concentric horizontal shockwave rings (reference4 f159 & f334-f335)!
   */
  public spawnReleaseSlash(
    origin: THREE.Vector3,
    direction: THREE.Vector3,
    planeNormal: THREE.Vector3,
    slicePoints: THREE.Vector3[]
  ): void {
    const dir = direction.clone().normalize();
    const up = planeNormal.clone().normalize();
    const right = new THREE.Vector3().crossVectors(dir, up).normalize();
    const orthoUp = new THREE.Vector3().crossVectors(right, dir).normalize();

    // 1. Giant Spatial Slash Crescent Sheet lying flat inside the exact cut plane!
    const waveMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uProgress: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uProgress;
        varying vec2 vUv;

        void main() {
          vec2 p = vUv * 2.0 - 1.0; // x: width (-1..1), y: forward (-1..1)
          // Sharp swept anime crescent arc leading edge!
          float arcFront = 0.72 - p.x * p.x * 0.78;
          float distBehind = arcFront - p.y;
          float widthFade = 1.0 - smoothstep(0.65, 1.0, abs(p.x));

          float leadingEdge = (1.0 - smoothstep(0.0, 0.14, abs(distBehind))) * widthFade;
          float trailBody = smoothstep(-0.02, 0.08, distBehind) * (1.0 - smoothstep(0.08, 0.85, distBehind)) * widthFade;

          float fade = 1.0 - smoothstep(0.25, 1.0, uProgress);
          vec3 crimson = vec3(1.0, 0.2, 0.36);
          vec3 cyan = vec3(0.32, 0.92, 1.0);
          vec3 col = mix(crimson, cyan, smoothstep(0.05, 0.55, 1.0 - distBehind));
          col = mix(col, vec3(1.0, 1.0, 1.0), clamp(leadingEdge * 1.1, 0.0, 1.0));

          float alpha = clamp((leadingEdge * 1.25 + trailBody * 0.65) * fade, 0.0, 1.0);
          if (alpha < 0.015) discard;
          gl_FragColor = vec4(col * 1.35, alpha);
        }
      `,
    });

    const waveMesh = new THREE.Mesh(this.slashWaveGeo, waveMat);
    // Plane lies in (right, dir) so normal is orthoUp!
    const waveBasis = new THREE.Matrix4().makeBasis(right, dir, orthoUp);
    waveMesh.quaternion.setFromRotationMatrix(waveBasis);
    waveMesh.position.copy(origin).addScaledVector(dir, 14);
    this.scene.add(waveMesh);

    this.waves.push({
      mesh: waveMesh,
      mat: waveMat,
      origin: origin.clone(),
      dir,
      age: 0,
      maxAge: 0.44,
    });

    // 2. Triple Concentric Shockwave Rings lying flat in the cut plane (reference4 f159 & f334-f335!)
    const ringOrigin = origin.clone().addScaledVector(dir, 16);
    const ringBasis = new THREE.Matrix4().makeBasis(right, dir, orthoUp);
    for (let i = 0; i < 3; i++) {
      const ringMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uProgress: { value: 0 },
          uTint: { value: new THREE.Color(i === 0 ? 0xffffff : i === 1 ? 0x62e8ff : 0xff5a72) },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uProgress;
          uniform vec3 uTint;
          varying vec2 vUv;

          void main() {
            vec2 p = vUv * 2.0 - 1.0;
            float r = length(p);
            float ringW = mix(0.065, 0.02, uProgress);
            float band = 1.0 - smoothstep(0.0, ringW, abs(r - 0.86));
            float inner = (1.0 - smoothstep(0.0, ringW * 0.7, abs(r - 0.74))) * 0.45;
            float fade = (1.0 - smoothstep(0.18, 1.0, uProgress)) * smoothstep(0.0, 0.08, uProgress);
            float alpha = (band + inner) * fade * 0.92;
            if (alpha < 0.015) discard;
            gl_FragColor = vec4(uTint * 1.25, alpha);
          }
        `,
      });

      const ringMesh = new THREE.Mesh(this.shockRingGeo, ringMat);
      ringMesh.position.copy(ringOrigin).addScaledVector(orthoUp, (i - 1) * 0.75);
      ringMesh.quaternion.setFromRotationMatrix(ringBasis);
      ringMesh.visible = false;
      this.scene.add(ringMesh);

      this.rings.push({
        mesh: ringMesh,
        mat: ringMat,
        age: 0,
        delay: i * 0.045,
        maxAge: 0.46 + i * 0.06,
        startScale: 5.5 + i * 2.5,
        endScale: 128 + i * 32,
      });
    }

    // 3. Sharp blazing severance flash lines across every sliced monolith seam!
    for (let i = 0; i < slicePoints.length; i++) {
      this.spawnSeveranceFlash(slicePoints[i], right, orthoUp, 1.2);
    }
  }

  public spawnSeveranceFlash(
    worldPos: THREE.Vector3,
    cutRight: THREE.Vector3,
    cutUp: THREE.Vector3,
    scale = 1.0
  ): void {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffe885,
      transparent: true,
      opacity: 1.0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(this.cutMarkGeo, mat);
    const fwd = new THREE.Vector3().crossVectors(cutRight, cutUp).normalize();
    const basis = new THREE.Matrix4().makeBasis(cutRight, cutUp, fwd);
    mesh.quaternion.setFromRotationMatrix(basis);
    mesh.position.copy(worldPos);
    mesh.scale.set(scale * 1.4, scale, 1);
    this.scene.add(mesh);

    this.cutMarks.push({
      mesh,
      mat,
      age: 0,
      maxAge: 0.34,
    });
  }

  public update(dt: number): void {
    this.elapsed += dt;
    this.chargeLineMat.uniforms.uTime.value = this.elapsed;
    this.chargeRingMat.uniforms.uTime.value = this.elapsed;

    // 1. Update traveling spatial slash sheets
    for (let i = this.waves.length - 1; i >= 0; i--) {
      const w = this.waves[i];
      w.age += dt;
      const t = THREE.MathUtils.clamp(w.age / w.maxAge, 0, 1);
      // Blistering forward travel across the 400m Titanic canyon!
      const travel = 16 + t * 380;
      w.mesh.position.copy(w.origin).addScaledVector(w.dir, travel);
      w.mesh.scale.set(1.0 + t * 1.15, 1.0 + t * 0.55, 1.0);
      w.mat.uniforms.uProgress.value = t;

      if (w.age >= w.maxAge) {
        this.scene.remove(w.mesh);
        w.mat.dispose();
        this.waves.splice(i, 1);
      }
    }

    // 2. Update Triple Concentric Horizontal Shockwave Rings
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      if (r.delay > 0) {
        r.delay -= dt;
        continue;
      }
      r.mesh.visible = true;
      r.age += dt;
      const t = THREE.MathUtils.clamp(r.age / r.maxAge, 0, 1);
      const easeOut = 1 - Math.pow(1 - t, 3);
      const s = THREE.MathUtils.lerp(r.startScale, r.endScale, easeOut);
      r.mesh.scale.setScalar(s);
      r.mat.uniforms.uProgress.value = t;

      if (r.age >= r.maxAge) {
        this.scene.remove(r.mesh);
        r.mat.dispose();
        this.rings.splice(i, 1);
      }
    }

    // 3. Update blazing severance flash lines
    for (let i = this.cutMarks.length - 1; i >= 0; i--) {
      const m = this.cutMarks[i];
      m.age += dt;
      const t = THREE.MathUtils.clamp(m.age / m.maxAge, 0, 1);
      m.mat.opacity = 1 - t;
      m.mesh.scale.x *= 1 + dt * 3.8;
      m.mesh.scale.y = Math.max(0.08, (1 - t) * 1.2);

      if (m.age >= m.maxAge) {
        this.scene.remove(m.mesh);
        m.mat.dispose();
        this.cutMarks.splice(i, 1);
      }
    }
  }

  public reset(): void {
    this.chargeGroup.visible = false;
    for (const w of this.waves) {
      this.scene.remove(w.mesh);
      w.mat.dispose();
    }
    this.waves = [];
    for (const r of this.rings) {
      this.scene.remove(r.mesh);
      r.mat.dispose();
    }
    this.rings = [];
    for (const m of this.cutMarks) {
      this.scene.remove(m.mesh);
      m.mat.dispose();
    }
    this.cutMarks = [];
  }
}

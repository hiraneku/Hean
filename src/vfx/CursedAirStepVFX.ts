import * as THREE from 'three';

// =============================================================================
// SHADER 1: SONIC AIR-FOOTHOLD SHOCK DISC (空中跳躍)
// Explosive compressed-air impact ring kicked off empty sky — white supersonic
// shock rim + obsidian dark pressure inner ring + crimson cursed flare!
// =============================================================================
const SHOCK_DISC_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SHOCK_DISC_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uProgress;
  uniform float uTime;

  float hash(float n) {
    return fract(sin(n) * 43758.5453123);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float ang = atan(p.y, p.x);

    // Jagged sonic-boom shockwave ridges radiating outward from the air-kick point
    float spoke = abs(sin(ang * 14.0 + uTime * 6.0));
    float jitter = (hash(floor(ang * 22.0)) - 0.5) * 0.06;
    float ringPos = mix(0.24, 0.88, 1.0 - pow(1.0 - uProgress, 2.4)) + jitter;

    float outerWhite = exp(-pow((r - ringPos) * 14.0, 2.0));
    float innerDark = exp(-pow((r - (ringPos - 0.08)) * 18.0, 2.0));
    float crimsonRim = exp(-pow((r - (ringPos - 0.03)) * 11.0, 2.0)) * (0.55 + 0.45 * spoke);
    float rayBurst = pow(spoke, 5.0) * smoothstep(0.18, 0.45, r) * (1.0 - smoothstep(0.55, 0.96, r)) * (1.0 - uProgress);

    vec3 col = vec3(0.02, 0.005, 0.012);
    col = mix(col, vec3(1.0, 0.14, 0.28), clamp(crimsonRim * 1.2 + rayBurst * 0.85, 0.0, 1.0));
    col = mix(col, vec3(1.0, 0.96, 0.97), clamp(outerWhite * 1.15 + rayBurst * 0.55, 0.0, 1.0));
    col = mix(col, vec3(0.01, 0.003, 0.008), clamp(innerDark * 0.82, 0.0, 0.85));

    float fade = (1.0 - smoothstep(0.32, 1.0, uProgress));
    float alpha = clamp((outerWhite + innerDark * 0.85 + crimsonRim * 0.7 + rayBurst * 0.65) * fade, 0.0, 0.96);
    if (alpha < 0.02) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

// =============================================================================
// SHADER 2: DISMANTLE CHAINSAW MICRO-SLASH SHELL (解の鎖鋸)
// Hundreds of high-speed overlapping micro-Dismantle razor streaks orbiting
// tightly around the user like an invisible cursed chainsaw shroud!
// =============================================================================
const CHAINSAW_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const CHAINSAW_FRAG = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  uniform float uTime;
  uniform float uOpacity;
  uniform float uOverdrive;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  void main() {
    float ndv = abs(dot(normalize(vNormalW), normalize(vViewDir)));
    float fresnel = pow(clamp(1.0 - ndv, 0.0, 1.0), 1.45);

    // Three counter-rotating layers of ultra-fast diagonal razor slash streaks!
    vec2 uv1 = vec2(vUv.x * 16.0 + uTime * 11.5, vUv.y * 8.0 - uTime * 4.2);
    vec2 uv2 = vec2(vUv.x * 14.0 - uTime * 13.0, vUv.y * 9.0 + uTime * 5.0);
    float band1 = abs(fract(uv1.x + uv1.y * 0.45) - 0.5) * 2.0;
    float band2 = abs(fract(uv2.x - uv2.y * 0.52) - 0.5) * 2.0;

    float cell1 = hash21(floor(vec2(uv1.x * 0.6, uv1.y * 1.4)));
    float cell2 = hash21(floor(vec2(uv2.x * 0.6, uv2.y * 1.4)));

    float slash1 = (1.0 - smoothstep(0.03, 0.14, band1)) * step(0.32, cell1);
    float slash2 = (1.0 - smoothstep(0.03, 0.15, band2)) * step(0.36, cell2);
    float darkCut = (1.0 - smoothstep(0.015, 0.065, band1)) * step(0.55, cell1);

    float combined = clamp(slash1 + slash2, 0.0, 1.0);

    vec3 crimson = vec3(1.0, 0.12, 0.26);
    vec3 razorWhite = vec3(1.0, 0.96, 0.98);
    vec3 col = mix(crimson, razorWhite, clamp(slash2 * 0.72 + uOverdrive * 0.28, 0.0, 1.0));
    col = mix(col, vec3(0.015, 0.004, 0.01), clamp(darkCut * 0.85, 0.0, 0.85));

    // Rim-weighted so 1st-person center stays crystal clear while edges roar with razor slashes!
    float alpha = clamp((combined * (0.45 + fresnel * 0.78) + fresnel * 0.34) * uOpacity, 0.0, 0.92);
    if (alpha < 0.02) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

interface ShockExplosion {
  group: THREE.Group;
  discMesh: THREE.Mesh;
  discMat: THREE.ShaderMaterial;
  coneMesh: THREE.Mesh;
  coneMat: THREE.MeshBasicMaterial;
  needleMeshes: Array<{ mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial }>;
  age: number;
  maxAge: number;
  maxDiscScale: number;
}

interface BlitzAfterimage {
  group: THREE.Group;
  mats: THREE.MeshBasicMaterial[];
  age: number;
  maxAge: number;
}

interface ShredBurst {
  group: THREE.Group;
  blades: Array<{ mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; dir: THREE.Vector3; rotSpeed: number }>;
  age: number;
  maxAge: number;
}

/**
 * Full 3D VFX Suite for Sukuna's Utility #2:
 * - Cursed Air-Step (空中跳躍): Concussive sonic footholds kicked off empty sky + Mach cones + dark crimson speed-blitz afterimages!
 * - Dismantle Chainsaw (解の鎖鋸): Swirling 3-tier orbital micro-Dismantle razor cage around the player + shred slash impacts!
 */
export class CursedAirStepVFX {
  private readonly scene: THREE.Scene;
  private globalTime = 0;

  // Shared geometries
  private readonly discGeo: THREE.PlaneGeometry;
  private readonly coneGeo: THREE.ConeGeometry;
  private readonly needleGeo: THREE.BoxGeometry;
  private readonly arcBladeGeo: THREE.TorusGeometry;
  private readonly ghostBodyGeo: THREE.BoxGeometry;
  private readonly shredBladeGeo: THREE.BoxGeometry;

  // Dismantle Chainsaw 3-Tier Orbital Razor Cage attached to player
  private readonly chainsawGroup = new THREE.Group();
  private readonly chainsawShell: THREE.Mesh;
  private readonly chainsawShellMat: THREE.ShaderMaterial;
  private readonly chainsawRings: Array<{
    pivot: THREE.Group;
    speedX: number;
    speedY: number;
    speedZ: number;
    mats: THREE.MeshBasicMaterial[];
  }> = [];
  private readonly chainsawLight: THREE.PointLight;
  private chainsawOpacity = 0;
  private chainsawShredFlash = 0;

  // Active transient effects
  private readonly shockExplosions: ShockExplosion[] = [];
  private readonly afterimages: BlitzAfterimage[] = [];
  private readonly shredBursts: ShredBurst[] = [];

  constructor(scene: THREE.Scene) {
    this.scene = scene;

    this.discGeo = new THREE.PlaneGeometry(1, 1);
    this.coneGeo = new THREE.ConeGeometry(1.0, 2.8, 18, 1, true);
    this.coneGeo.rotateX(Math.PI * 0.5); // Tip points +Z!
    this.needleGeo = new THREE.BoxGeometry(0.11, 0.11, 1.0);
    this.arcBladeGeo = new THREE.TorusGeometry(1.0, 0.042, 4, 16, Math.PI * 0.42);
    this.ghostBodyGeo = new THREE.BoxGeometry(1.25, 2.55, 0.78);
    this.shredBladeGeo = new THREE.BoxGeometry(0.14, 0.04, 1.0);

    // Build Dismantle Chainsaw Micro-Slash Aura Shell
    const shellGeo = new THREE.IcosahedronGeometry(3.2, 2);
    this.chainsawShellMat = new THREE.ShaderMaterial({
      vertexShader: CHAINSAW_VERT,
      fragmentShader: CHAINSAW_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.NormalBlending,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uOverdrive: { value: 0 },
      },
    });
    this.chainsawShell = new THREE.Mesh(shellGeo, this.chainsawShellMat);
    this.chainsawShell.renderOrder = 15;
    this.chainsawGroup.add(this.chainsawShell);

    // Build 3 tilted counter-rotating rings of razor-thin micro-Dismantle crescent blades!
    const ringSpecs = [
      { radius: 2.75, count: 8, tiltX: 0.28, tiltZ: 0.14, sx: 1.8, sy: 18.5, sz: 2.2 },
      { radius: 3.15, count: 10, tiltX: -0.78, tiltZ: 0.45, sx: -2.4, sy: -21.0, sz: 3.2 },
      { radius: 2.45, count: 7, tiltX: 1.05, tiltZ: -0.62, sx: 3.1, sy: 24.5, sz: -2.8 },
    ];
    for (const rs of ringSpecs) {
      const pivot = new THREE.Group();
      pivot.rotation.set(rs.tiltX, 0, rs.tiltZ);
      const mats: THREE.MeshBasicMaterial[] = [];

      for (let i = 0; i < rs.count; i++) {
        const ang = (i / rs.count) * Math.PI * 2;
        const isDark = i % 3 === 0;
        const isWhite = i % 3 === 1;
        const mat = new THREE.MeshBasicMaterial({
          color: isDark ? 0x090208 : isWhite ? 0xfff4f6 : 0xff1c3c,
          transparent: true,
          opacity: 0,
          depthWrite: false,
          blending: isDark ? THREE.NormalBlending : THREE.AdditiveBlending,
          fog: false,
        });
        const blade = new THREE.Mesh(this.arcBladeGeo, mat);
        blade.scale.setScalar(rs.radius);
        blade.rotation.z = ang;
        blade.position.y = (Math.random() - 0.5) * 0.9;
        blade.renderOrder = isDark ? 17 : 16;
        pivot.add(blade);
        mats.push(mat);
      }

      this.chainsawGroup.add(pivot);
      this.chainsawRings.push({
        pivot,
        speedX: rs.sx,
        speedY: rs.sy,
        speedZ: rs.sz,
        mats,
      });
    }

    this.chainsawLight = new THREE.PointLight(0xff2244, 0, 20, 1.5);
    this.chainsawGroup.add(this.chainsawLight);
    this.chainsawGroup.visible = false;
    this.scene.add(this.chainsawGroup);
  }

  /**
   * Updates the swirling Dismantle Chainsaw micro-blade shroud around the player.
   */
  public setChainsawState(
    active: boolean,
    anchorPos: THREE.Vector3,
    isFirstPerson: boolean,
    overdrive: boolean,
    dt: number
  ): void {
    const targetOp = active ? (isFirstPerson ? 0.44 : 0.94) : 0;
    this.chainsawOpacity = THREE.MathUtils.lerp(
      this.chainsawOpacity,
      targetOp,
      1 - Math.exp(-(active ? 22 : 12) * dt)
    );
    this.chainsawShredFlash = Math.max(0, this.chainsawShredFlash - dt * 5.0);

    if (this.chainsawOpacity <= 0.015) {
      this.chainsawGroup.visible = false;
      this.chainsawLight.intensity = 0;
      return;
    }

    this.chainsawGroup.visible = true;
    this.chainsawGroup.position.copy(anchorPos);
    const scale = isFirstPerson ? 1.38 : 1.0 + this.chainsawShredFlash * 0.22;
    this.chainsawGroup.scale.setScalar(scale);

    this.chainsawShellMat.uniforms.uTime.value = this.globalTime;
    this.chainsawShellMat.uniforms.uOpacity.value = this.chainsawOpacity;
    this.chainsawShellMat.uniforms.uOverdrive.value = overdrive || this.chainsawShredFlash > 0.1 ? 1.0 : 0.0;

    const spinBoost = 1.0 + (overdrive ? 0.55 : 0) + this.chainsawShredFlash * 1.1;
    for (const r of this.chainsawRings) {
      r.pivot.rotation.x += r.speedX * spinBoost * dt;
      r.pivot.rotation.y += r.speedY * spinBoost * dt;
      r.pivot.rotation.z += r.speedZ * spinBoost * dt;
      for (const m of r.mats) {
        m.opacity = this.chainsawOpacity * (0.82 + this.chainsawShredFlash * 0.18);
      }
    }
    this.chainsawLight.intensity = this.chainsawOpacity * (5.2 + this.chainsawShredFlash * 9.0);
  }

  /**
   * Spawns Sukuna's iconic sonic air-foothold shock explosion at the kick-off point
   * plus dark obsidian-crimson speed-blitz afterimages along the launch vector!
   */
  public spawnAirStepBurst(
    origin: THREE.Vector3,
    launchDir: THREE.Vector3,
    playerYaw: number,
    isBossChase: boolean
  ): void {
    const dir = launchDir.clone().normalize();

    // 1. Sonic Air-Foothold Explosion Group oriented along launchDir
    const group = new THREE.Group();
    group.position.copy(origin);
    group.lookAt(origin.clone().add(dir));

    // Expanding concussive air-shock disc perpendicular to blitz direction
    const discMat = new THREE.ShaderMaterial({
      vertexShader: SHOCK_DISC_VERT,
      fragmentShader: SHOCK_DISC_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: this.globalTime },
      },
    });
    const discMesh = new THREE.Mesh(this.discGeo, discMat);
    discMesh.scale.setScalar(2.4);
    discMesh.renderOrder = 16;
    group.add(discMesh);

    // Forward-pointed translucent white-crimson Mach vapor cone!
    const coneMat = new THREE.MeshBasicMaterial({
      color: isBossChase ? 0xff405a : 0xffeef0,
      transparent: true,
      opacity: 0.74,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    const coneMesh = new THREE.Mesh(this.coneGeo, coneMat);
    coneMesh.position.z = 2.6;
    coneMesh.scale.set(2.4, 2.4, 3.2);
    coneMesh.renderOrder = 15;
    group.add(coneMesh);

    // 12 radial ink-wind shock needles exploding off the air-kick foothold
    const needleMeshes: ShockExplosion['needleMeshes'] = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + Math.random() * 0.25;
      const isDark = i % 3 === 0;
      const nMat = new THREE.MeshBasicMaterial({
        color: isDark ? 0x0a0208 : i % 2 === 0 ? 0xffffff : 0xff2244,
        transparent: true,
        opacity: 0.94,
        depthWrite: false,
        blending: isDark ? THREE.NormalBlending : THREE.AdditiveBlending,
        fog: false,
      });
      const nMesh = new THREE.Mesh(this.needleGeo, nMat);
      nMesh.position.set(Math.cos(a) * 1.4, Math.sin(a) * 1.4, -0.2);
      nMesh.rotation.set(0, 0, a);
      // Point radially outward from center in local XY plane
      nMesh.lookAt(origin.clone().add(dir));
      nMesh.position.set(Math.cos(a) * 1.8, Math.sin(a) * 1.8, 0);
      nMesh.rotation.set(Math.PI * 0.5, 0, a + Math.PI * 0.5);
      nMesh.scale.set(1.0, 1.0, 3.8 + Math.random() * 3.2);
      nMesh.renderOrder = 16;
      group.add(nMesh);
      needleMeshes.push({ mesh: nMesh, mat: nMat });
    }

    this.scene.add(group);
    this.shockExplosions.push({
      group,
      discMesh,
      discMat,
      coneMesh,
      coneMat,
      needleMeshes,
      age: 0,
      maxAge: 0.44,
      maxDiscScale: isBossChase ? 24.0 : 18.5,
    });

    // 2. Five Dark-Crimson Speed-Blitz Silhouette Afterimages trailing behind the launch!
    for (let g = 0; g < 5; g++) {
      const ghostGroup = new THREE.Group();
      const offsetDist = g * 3.4;
      ghostGroup.position.copy(origin).addScaledVector(dir, offsetDist);
      ghostGroup.rotation.y = playerYaw;

      const mats: THREE.MeshBasicMaterial[] = [];
      // Pitch-black shadow silhouette
      const darkMat = new THREE.MeshBasicMaterial({
        color: 0x0b0209,
        transparent: true,
        opacity: 0.72 * (1 - g * 0.14),
        depthWrite: false,
        fog: false,
      });
      const body = new THREE.Mesh(this.ghostBodyGeo, darkMat);
      body.scale.set(1.05, 1.0, 1.25);
      body.renderOrder = 13;
      ghostGroup.add(body);
      mats.push(darkMat);

      // Blazing crimson rim-streak shell
      const rimMat = new THREE.MeshBasicMaterial({
        color: isBossChase ? 0xff1638 : 0xff3c58,
        transparent: true,
        opacity: 0.62 * (1 - g * 0.12),
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        wireframe: true,
        fog: false,
      });
      const rim = new THREE.Mesh(this.ghostBodyGeo, rimMat);
      rim.scale.set(1.22, 1.08, 1.42);
      rim.renderOrder = 14;
      ghostGroup.add(rim);
      mats.push(rimMat);

      this.scene.add(ghostGroup);
      this.afterimages.push({
        group: ghostGroup,
        mats,
        age: g * 0.025,
        maxAge: 0.36 + g * 0.03,
      });
    }
  }

  /**
   * Spawns a crisp 3D multi-slash Dismantle Chainsaw shred burst whenever a projectile or Boss is sliced!
   */
  public spawnChainsawShred(point: THREE.Vector3, major = false): void {
    this.chainsawShredFlash = 1.0;

    const group = new THREE.Group();
    group.position.copy(point);
    const blades: ShredBurst['blades'] = [];
    const count = major ? 9 : 5;

    for (let i = 0; i < count; i++) {
      const isDark = i % 3 === 0;
      const mat = new THREE.MeshBasicMaterial({
        color: isDark ? 0x090208 : i % 2 === 0 ? 0xffffff : 0xff1e40,
        transparent: true,
        opacity: 0.96,
        depthWrite: false,
        blending: isDark ? THREE.NormalBlending : THREE.AdditiveBlending,
        fog: false,
      });
      const mesh = new THREE.Mesh(this.shredBladeGeo, mat);
      const len = (major ? 14.5 : 8.5) + Math.random() * 5.0;
      mesh.scale.set(major ? 1.5 : 1.0, 1.0, len);
      mesh.rotation.set(
        (Math.random() - 0.5) * Math.PI,
        (Math.random() - 0.5) * Math.PI,
        (Math.random() - 0.5) * Math.PI
      );
      mesh.renderOrder = isDark ? 18 : 17;
      group.add(mesh);

      const dir = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      blades.push({
        mesh,
        mat,
        dir: dir.multiplyScalar(major ? 16 : 9),
        rotSpeed: (Math.random() - 0.5) * 14,
      });
    }

    this.scene.add(group);
    this.shredBursts.push({
      group,
      blades,
      age: 0,
      maxAge: major ? 0.36 : 0.24,
    });
  }

  public update(dt: number): void {
    this.globalTime += dt;

    // 1. Sonic Air-Foothold Explosions
    for (let i = this.shockExplosions.length - 1; i >= 0; i--) {
      const ex = this.shockExplosions[i];
      ex.age += dt;
      const t = ex.age / ex.maxAge;
      if (t >= 1) {
        this.scene.remove(ex.group);
        ex.discMat.dispose();
        ex.coneMat.dispose();
        for (const n of ex.needleMeshes) n.mat.dispose();
        this.shockExplosions.splice(i, 1);
        continue;
      }
      ex.discMat.uniforms.uProgress.value = t;
      ex.discMat.uniforms.uTime.value = this.globalTime;
      const discSc = THREE.MathUtils.lerp(2.4, ex.maxDiscScale, 1 - Math.pow(1 - t, 3.0));
      ex.discMesh.scale.setScalar(discSc);

      const coneSc = THREE.MathUtils.lerp(1.0, 3.8, 1 - Math.pow(1 - t, 2.2));
      ex.coneMesh.scale.set(coneSc * 1.4, coneSc * 1.4, coneSc * 2.2);
      ex.coneMesh.position.z = 2.6 + t * 9.5;
      ex.coneMat.opacity = Math.max(0, (1 - t) * (1 - t) * 0.72);

      for (const n of ex.needleMeshes) {
        n.mesh.position.multiplyScalar(1 + dt * 5.2);
        n.mat.opacity = Math.max(0, (1 - t) * 0.92);
      }
    }

    // 2. Speed-Blitz Afterimages
    for (let i = this.afterimages.length - 1; i >= 0; i--) {
      const g = this.afterimages[i];
      g.age += dt;
      const t = g.age / g.maxAge;
      if (t >= 1) {
        this.scene.remove(g.group);
        for (const m of g.mats) m.dispose();
        this.afterimages.splice(i, 1);
        continue;
      }
      const fade = Math.max(0, 1 - t * t);
      g.group.scale.set(1 + t * 0.22, 1 + t * 0.14, 1 + t * 0.45);
      for (const m of g.mats) {
        m.opacity *= Math.exp(-5.8 * dt);
        if (fade < 0.12) m.opacity = fade;
      }
    }

    // 3. Chainsaw Shred Slash Bursts
    for (let i = this.shredBursts.length - 1; i >= 0; i--) {
      const sb = this.shredBursts[i];
      sb.age += dt;
      const t = sb.age / sb.maxAge;
      if (t >= 1) {
        this.scene.remove(sb.group);
        for (const b of sb.blades) b.mat.dispose();
        this.shredBursts.splice(i, 1);
        continue;
      }
      const fade = Math.max(0, 1 - t);
      for (const b of sb.blades) {
        b.mesh.position.addScaledVector(b.dir, dt);
        b.mesh.rotation.z += b.rotSpeed * dt;
        b.mat.opacity = fade * 0.96;
      }
    }
  }

  public reset(): void {
    this.chainsawOpacity = 0;
    this.chainsawShredFlash = 0;
    this.chainsawGroup.visible = false;
    this.chainsawLight.intensity = 0;

    for (const ex of this.shockExplosions) {
      this.scene.remove(ex.group);
      ex.discMat.dispose();
      ex.coneMat.dispose();
      for (const n of ex.needleMeshes) n.mat.dispose();
    }
    this.shockExplosions.length = 0;

    for (const g of this.afterimages) {
      this.scene.remove(g.group);
      for (const m of g.mats) m.dispose();
    }
    this.afterimages.length = 0;

    for (const sb of this.shredBursts) {
      this.scene.remove(sb.group);
      for (const b of sb.blades) b.mat.dispose();
    }
    this.shredBursts.length = 0;
  }
}

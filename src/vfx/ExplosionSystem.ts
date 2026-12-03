import * as THREE from 'three';

export type ExplosionStyle = 'classic' | 'energy_clash';

interface CelExplosion {
  group: THREE.Group;
  style: ExplosionStyle;
  coreMat: THREE.ShaderMaterial;
  coreGroup: THREE.Group;
  starburstMesh: THREE.Mesh | null;
  starburstMat: THREE.ShaderMaterial | null;
  ringMesh: THREE.Mesh;
  ringMat: THREE.MeshBasicMaterial;
  spikesMesh: THREE.Group;
  smokeGroup: THREE.Group;
  smokeMat: THREE.ShaderMaterial;
  age: number;
  maxAge: number;
  scale: number;
}

const CEL_EXPLOSION_VERT = /* glsl */ `
  uniform float uProgress;
  uniform float uSeed;
  uniform float uEnergyStyle;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying float vDisp;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    float n = noise(position * 2.1 + vec3(uSeed, uProgress * 3.8, uSeed * 0.5));
    vDisp = n;
    // Energy clash core stays crisply spherical (v1 f12-f18); classic fireball billows chunky (v2 f276-f282)
    float dispScale = mix(0.48 + uProgress * 0.32, 0.14 + uProgress * 0.12, uEnergyStyle);
    vec3 displaced = position + normal * (n - 0.35) * dispScale;
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

// Cel-shaded anime explosion shader:
// uEnergyStyle = 0 ('classic', v2 f276-f282): white-cream -> fiery orange -> dark comic ink outline!
// uEnergyStyle = 1 ('energy_clash', v1 f10-f18): blazing pale-yellow energy sphere -> magenta-violet rim!
const CEL_EXPLOSION_FRAG = /* glsl */ `
  uniform float uProgress;
  uniform float uEnergyStyle;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying float vDisp;

  void main() {
    vec3 V = normalize(vViewPos);
    vec3 N = normalize(vNormalView);
    float ndotv = clamp(dot(N, V), 0.0, 1.0);

    float dissolve = vDisp + (1.0 - uProgress) * 0.92;
    if (dissolve < 0.42) discard;

    vec3 col;
    if (uEnergyStyle > 0.5) {
      // Section B5: Blazing pale-yellow spherical energy core (reference.mp4 f12-f18!)
      vec3 hotCore = vec3(1.82, 1.78, 1.15);
      vec3 warmRim = vec3(1.45, 0.72, 0.48);
      vec3 violetEdge = vec3(0.48, 0.22, 0.58);
      if (ndotv < 0.20) {
        col = violetEdge;
      } else if (ndotv > 0.38) {
        col = hotCore;
      } else {
        col = warmRim;
      }
    } else {
      // Classic billowing cel explosion (reference2.mp4 f276-f282!)
      vec3 whiteCore = vec3(1.68, 1.62, 1.24);
      vec3 orangeMid = vec3(1.32, 0.36, 0.05);
      vec3 darkRim = vec3(0.10, 0.04, 0.06);

      float heat = ndotv * 0.78 + vDisp * 0.44 - uProgress * 0.42;
      if (ndotv < 0.22) {
        col = darkRim;
      } else if (heat > 0.46) {
        col = whiteCore;
      } else if (heat > 0.24) {
        col = orangeMid;
      } else {
        col = vec3(0.36, 0.20, 0.34);
      }
    }

    float alpha = smoothstep(0.42, 0.50, dissolve) * (1.0 - smoothstep(0.76, 1.0, uProgress));
    gl_FragColor = vec4(col, alpha);
  }
`;

// Cel-shaded stylized violet-indigo cartoon smoke puffs with crisp dark-purple comic outline (v1 f10-f18!)
const CEL_SMOKE_VERT = /* glsl */ `
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const CEL_SMOKE_FRAG = /* glsl */ `
  uniform float uOpacity;
  uniform vec3 uBaseCol;
  uniform vec3 uRimCol;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  void main() {
    float ndv = clamp(dot(normalize(vNormalView), normalize(vViewPos)), 0.0, 1.0);
    vec3 col = ndv < 0.30 ? uRimCol : mix(uBaseCol * 0.82, uBaseCol * 1.18, smoothstep(0.30, 0.85, ndv));
    if (uOpacity < 0.015) discard;
    gl_FragColor = vec4(col, uOpacity);
  }
`;

// Section B3: Blinding 1-2 Frame Anime Radial Starburst Pre-Flash BEFORE the cel cloud billows (reference2.mp4 f274!)
const STARBURST_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const STARBURST_FRAG = /* glsl */ `
  uniform float uProgress;
  uniform float uSeed;
  uniform vec3 uTint;
  varying vec2 vUv;

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = atan(p.y, p.x);

    // 26 razor-sharp irregular blinding anime starburst rays shooting outward (v2 f274!)
    float sector = (ang + 3.14159265) / 6.2831853 * 26.0;
    float idx = floor(sector);
    float localA = abs(fract(sector) - 0.5) * 2.0;
    float rnd = hash11(idx + uSeed * 19.3);
    float rayLen = 0.42 + rnd * 0.58;
    float rayWidth = mix(0.46, 0.025, clamp(r / max(0.05, rayLen), 0.0, 1.0));
    float ray = (1.0 - smoothstep(rayWidth * 0.35, rayWidth, localA)) * (1.0 - smoothstep(rayLen * 0.72, rayLen, r));

    // Secondary bright cardinal flare cross
    float crossRay = (1.0 - smoothstep(0.0, 0.045, abs(p.x))) * (1.0 - smoothstep(0.0, 0.95, abs(p.y)))
                   + (1.0 - smoothstep(0.0, 0.045, abs(p.y))) * (1.0 - smoothstep(0.0, 0.95, abs(p.x)));

    float core = 1.0 - smoothstep(0.0, 0.38, r);
    float fade = (1.0 - smoothstep(0.12, 1.0, uProgress));
    float mask = clamp(core * 1.15 + ray * 0.95 + crossRay * 0.65, 0.0, 1.0) * fade;
    if (mask < 0.015) discard;

    vec3 col = mix(uTint * 1.45, vec3(2.1, 2.08, 1.98), clamp(core + ray * 0.55, 0.0, 1.0));
    gl_FragColor = vec4(col, mask);
  }
`;

export class ExplosionSystem {
  private scene: THREE.Scene;
  private explosions: CelExplosion[] = [];

  private sphereGeo: THREE.IcosahedronGeometry;
  private ringGeo: THREE.RingGeometry;
  private spikeGeo: THREE.ConeGeometry;
  private smokeGeo: THREE.IcosahedronGeometry;
  private quadGeo: THREE.PlaneGeometry;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.sphereGeo = new THREE.IcosahedronGeometry(1, 2);
    this.ringGeo = new THREE.RingGeometry(0.76, 1.0, 28);
    // Razor-thin long anime speed-needle rays (exact match to reference2.mp4 f276 & f280!)
    this.spikeGeo = new THREE.ConeGeometry(0.055, 1.0, 4);
    this.spikeGeo.translate(0, 0.5, 0);
    this.smokeGeo = new THREE.IcosahedronGeometry(0.72, 1);
    this.quadGeo = new THREE.PlaneGeometry(2, 2);
  }

  public spawn(
    position: THREE.Vector3,
    scale = 4.5,
    duration = 0.72,
    style: ExplosionStyle = 'classic'
  ): void {
    const isEnergy = style === 'energy_clash';
    const group = new THREE.Group();
    group.position.copy(position);

    const coreMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: true,
      uniforms: {
        uProgress: { value: 0 },
        uSeed: { value: Math.random() * 50 },
        uEnergyStyle: { value: isEnergy ? 1.0 : 0.0 },
      },
      vertexShader: CEL_EXPLOSION_VERT,
      fragmentShader: CEL_EXPLOSION_FRAG,
    });

    const coreGroup = new THREE.Group();
    const centerLobe = new THREE.Mesh(this.sphereGeo, coreMat);
    centerLobe.scale.setScalar(isEnergy ? 1.18 : 1.05);
    coreGroup.add(centerLobe);

    if (!isEnergy) {
      // Classic multi-lobe chunky cartoon explosion cloud (v2 f276-f282!)
      const lobeOffsets: [number, number, number, number][] = [
        [0.65, 0.35, 0.2, 0.78],
        [-0.62, 0.28, -0.25, 0.74],
        [0.18, 0.75, -0.35, 0.72],
        [-0.25, -0.32, 0.58, 0.66],
        [0.2, 0.15, -0.62, 0.64],
      ];
      for (const [ox, oy, oz, s] of lobeOffsets) {
        const m = new THREE.Mesh(this.sphereGeo, coreMat);
        m.position.set(ox, oy, oz);
        m.scale.setScalar(s);
        coreGroup.add(m);
      }
    }
    group.add(coreGroup);

    // Section B3: Blinding 1-2 Frame Anime Starburst Pre-Flash (v2 f274!) on medium/heavy blasts!
    let starburstMesh: THREE.Mesh | null = null;
    let starburstMat: THREE.ShaderMaterial | null = null;
    if (scale >= 3.2) {
      starburstMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uProgress: { value: 0 },
          uSeed: { value: Math.random() * 50 },
          uTint: { value: new THREE.Color(isEnergy ? 0xd2b8ff : 0xffd27a) },
        },
        vertexShader: STARBURST_VERT,
        fragmentShader: STARBURST_FRAG,
      });
      starburstMesh = new THREE.Mesh(this.quadGeo, starburstMat);
      starburstMesh.scale.setScalar(4.4);
      starburstMesh.renderOrder = 16;
      group.add(starburstMesh);
    }

    // Expanding incandescent shockwave ring
    const ringMat = new THREE.MeshBasicMaterial({
      color: isEnergy ? 0xe8d4ff : 0xffe49e,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ringMesh = new THREE.Mesh(this.ringGeo, ringMat);
    ringMesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    group.add(ringMesh);

    // Razor-thin dramatic white-gold / lavender radial blast needles + flying droplet sparks
    const spikesMesh = new THREE.Group();
    const spikeMat = new THREE.MeshBasicMaterial({
      color: isEnergy ? 0xf2e8ff : 0xfffce0,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const spikeCount = isEnergy ? 26 : 22;
    for (let i = 0; i < spikeCount; i++) {
      const spike = new THREE.Mesh(this.spikeGeo, spikeMat);
      const dir = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      spike.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      const isLongNeedle = i < (isEnergy ? 18 : 12);
      if (isLongNeedle) {
        spike.scale.set(0.6 + Math.random() * 0.45, (isEnergy ? 3.8 : 3.2) + Math.random() * 3.0, 0.6);
      } else {
        spike.position.copy(dir).multiplyScalar(1.3 + Math.random() * 1.1);
        spike.scale.set(1.45, 0.65 + Math.random() * 0.55, 1.45);
      }
      spikesMesh.add(spike);
    }
    group.add(spikesMesh);

    // Section B5: Bold cel-shaded violet-indigo cartoon smoke crown with crisp dark-purple outline (v1 f10-f18!)
    const smokeGroup = new THREE.Group();
    const smokeMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uOpacity: { value: isEnergy ? 0.92 : 0.76 },
        uBaseCol: { value: new THREE.Color(isEnergy ? 0x6b4598 : 0x5c4272) },
        uRimCol: { value: new THREE.Color(isEnergy ? 0x220f3b : 0x1e1329) },
      },
      vertexShader: CEL_SMOKE_VERT,
      fragmentShader: CEL_SMOKE_FRAG,
    });
    const smokeCount = isEnergy ? 16 : 12;
    for (let i = 0; i < smokeCount; i++) {
      const puff = new THREE.Mesh(this.smokeGeo, smokeMat);
      const a = (i / smokeCount) * Math.PI * 2 + Math.random() * 0.4;
      const el = (Math.random() - 0.25) * 1.15;
      const rad = isEnergy ? 1.28 : 1.15;
      puff.position.set(Math.cos(a) * Math.cos(el) * rad, Math.sin(el) * 1.0, Math.sin(a) * Math.cos(el) * rad);
      puff.scale.setScalar((isEnergy ? 0.64 : 0.52) + Math.random() * 0.55);
      smokeGroup.add(puff);
    }
    group.add(smokeGroup);

    group.scale.setScalar(scale * 0.25);
    this.scene.add(group);

    this.explosions.push({
      group,
      style,
      coreMat,
      coreGroup,
      starburstMesh,
      starburstMat,
      ringMesh,
      ringMat,
      spikesMesh,
      smokeGroup,
      smokeMat,
      age: 0,
      maxAge: duration,
      scale,
    });
  }

  public update(dt: number, cameraPos?: THREE.Vector3): void {
    for (let i = this.explosions.length - 1; i >= 0; i--) {
      const e = this.explosions[i];
      e.age += dt;
      if (e.age >= e.maxAge) {
        this.scene.remove(e.group);
        e.coreMat.dispose();
        e.ringMat.dispose();
        e.smokeMat.dispose();
        e.starburstMat?.dispose();
        const firstSpike = e.spikesMesh.children[0] as THREE.Mesh | undefined;
        if (firstSpike) (firstSpike.material as THREE.Material).dispose();
        this.explosions.splice(i, 1);
        continue;
      }

      const t = e.age / e.maxAge;
      const easeOut = 1 - Math.pow(1 - Math.min(1, t * 1.6), 4);
      e.group.scale.setScalar(e.scale * (0.28 + easeOut * 0.95));
      e.coreMat.uniforms.uProgress.value = t;

      // Section B3: Blinding Starburst Pre-Flash fires in the first ~22% of the blast, facing camera head-on!
      if (e.starburstMesh && e.starburstMat) {
        const sbT = Math.min(1, t / 0.24);
        e.starburstMesh.visible = sbT < 0.99;
        if (e.starburstMesh.visible) {
          if (cameraPos) e.starburstMesh.lookAt(cameraPos);
          e.starburstMesh.scale.setScalar(3.2 + sbT * 3.8);
          e.starburstMat.uniforms.uProgress.value = sbT;
        }
      }

      // Shockwave expands quickly & fades
      e.ringMesh.scale.setScalar(1.0 + t * 3.6);
      e.ringMat.opacity = Math.max(0, (1 - t * 1.55) * 0.9);

      // Flash spikes burst fast in first 42% of explosion
      const spikeT = Math.min(1, t * 2.45);
      e.spikesMesh.scale.setScalar(0.5 + spikeT * 1.75);
      e.spikesMesh.visible = spikeT < 0.98;
      const spikeMat = (e.spikesMesh.children[0] as THREE.Mesh).material as THREE.MeshBasicMaterial;
      spikeMat.opacity = Math.max(0, 1 - spikeT);

      // Cel-shaded violet smoke crown billows cleanly outward
      e.smokeGroup.scale.setScalar(0.85 + t * (e.style === 'energy_clash' ? 1.35 : 1.15));
      e.smokeGroup.position.y = t * 0.85;
      e.smokeMat.uniforms.uOpacity.value = Math.max(0, (1 - t) * (e.style === 'energy_clash' ? 0.92 : 0.72));
    }
  }

  public reset(): void {
    for (const e of this.explosions) {
      this.scene.remove(e.group);
      e.coreMat.dispose();
      e.ringMat.dispose();
      e.smokeMat.dispose();
      e.starburstMat?.dispose();
      const firstSpike = e.spikesMesh.children[0] as THREE.Mesh | undefined;
      if (firstSpike) (firstSpike.material as THREE.Material).dispose();
    }
    this.explosions.length = 0;
  }
}

import * as THREE from 'three';

interface CelExplosion {
  group: THREE.Group;
  coreMat: THREE.ShaderMaterial;
  ringMesh: THREE.Mesh;
  ringMat: THREE.MeshBasicMaterial;
  spikesMesh: THREE.Group;
  smokeGroup: THREE.Group;
  smokeMat: THREE.MeshBasicMaterial;
  age: number;
  maxAge: number;
  scale: number;
}

const CEL_EXPLOSION_VERT = /* glsl */ `
  uniform float uProgress;
  uniform float uSeed;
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
    vec3 displaced = position + normal * (n - 0.35) * (0.48 + uProgress * 0.32);
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

// Cel-shaded anime explosion shader (white-yellow core -> blazing orange -> crisp dark comic outline!)
const CEL_EXPLOSION_FRAG = /* glsl */ `
  uniform float uProgress;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying float vDisp;

  void main() {
    vec3 V = normalize(vViewPos);
    vec3 N = normalize(vNormalView);
    float ndotv = clamp(dot(N, V), 0.0, 1.0);

    // Dissolve holes as explosion ages
    float dissolve = vDisp + (1.0 - uProgress) * 0.92;
    if (dissolve < 0.42) discard;

    // Stepped anime cel bands matching reference.mp4 (f16-f18) & reference2.mp4 (f276-f282)!
    vec3 whiteCore = vec3(1.65, 1.60, 1.24);
    vec3 orangeMid = vec3(1.28, 0.36, 0.05);
    vec3 darkRim = vec3(0.10, 0.04, 0.06);

    float heat = ndotv * 0.78 + vDisp * 0.44 - uProgress * 0.42;
    vec3 col;
    if (ndotv < 0.22) {
      // Sharp dark cel comic ink outline!
      col = darkRim;
    } else if (heat > 0.46) {
      col = whiteCore;
    } else if (heat > 0.24) {
      col = orangeMid;
    } else {
      col = vec3(0.36, 0.20, 0.34);
    }

    float alpha = smoothstep(0.42, 0.50, dissolve) * (1.0 - smoothstep(0.76, 1.0, uProgress));
    gl_FragColor = vec4(col, alpha);
  }
`;

export class ExplosionSystem {
  private scene: THREE.Scene;
  private explosions: CelExplosion[] = [];

  private sphereGeo: THREE.IcosahedronGeometry;
  private ringGeo: THREE.RingGeometry;
  private spikeGeo: THREE.ConeGeometry;
  private smokeGeo: THREE.IcosahedronGeometry;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.sphereGeo = new THREE.IcosahedronGeometry(1, 2);
    this.ringGeo = new THREE.RingGeometry(0.76, 1.0, 28);
    // Razor-thin long anime speed-needle rays (exact match to reference2.mp4 f276 & f280!)
    this.spikeGeo = new THREE.ConeGeometry(0.055, 1.0, 4);
    this.spikeGeo.translate(0, 0.5, 0);
    this.smokeGeo = new THREE.IcosahedronGeometry(0.7, 1);
  }

  public spawn(position: THREE.Vector3, scale = 4.5, duration = 0.72): void {
    const group = new THREE.Group();
    group.position.copy(position);

    const coreMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: true,
      uniforms: {
        uProgress: { value: 0 },
        uSeed: { value: Math.random() * 50 },
      },
      vertexShader: CEL_EXPLOSION_VERT,
      fragmentShader: CEL_EXPLOSION_FRAG,
    });

    // Multi-lobe chunky cartoon explosion cloud (5 overlapping billowing spheres)
    const centerLobe = new THREE.Mesh(this.sphereGeo, coreMat);
    centerLobe.scale.setScalar(1.05);
    group.add(centerLobe);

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
      group.add(m);
    }

    // Expanding incandescent shockwave ring
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffe49e,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ringMesh = new THREE.Mesh(this.ringGeo, ringMat);
    ringMesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    group.add(ringMesh);

    // Razor-thin dramatic white-gold radial blast needles + flying golden teardrop sparks (reference2.mp4 f14, f276-f280!)
    const spikesMesh = new THREE.Group();
    const spikeMat = new THREE.MeshBasicMaterial({
      color: 0xfffce0,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const spikeCount = 22;
    for (let i = 0; i < spikeCount; i++) {
      const spike = new THREE.Mesh(this.spikeGeo, spikeMat);
      const dir = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      spike.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      const isLongNeedle = i < 12;
      if (isLongNeedle) {
        spike.scale.set(0.65 + Math.random() * 0.45, 3.2 + Math.random() * 3.0, 0.65);
      } else {
        // Detached golden droplet sparks shooting off the outer shell (reference2.mp4 f14, f16, f280!)
        spike.position.copy(dir).multiplyScalar(1.3 + Math.random() * 1.1);
        spike.scale.set(1.45, 0.65 + Math.random() * 0.55, 1.45);
      }
      spikesMesh.add(spike);
    }
    group.add(spikesMesh);

    // Stylized violet-indigo cel-shaded cartoon smoke clouds popping around the blast (reference.mp4 f10-f18!)
    const smokeGroup = new THREE.Group();
    const smokeMat = new THREE.MeshBasicMaterial({
      color: 0x62447d,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });
    for (let i = 0; i < 12; i++) {
      const puff = new THREE.Mesh(this.smokeGeo, smokeMat);
      const a = (i / 12) * Math.PI * 2 + Math.random() * 0.4;
      const el = (Math.random() - 0.25) * 1.15;
      puff.position.set(Math.cos(a) * Math.cos(el) * 1.15, Math.sin(el) * 1.0, Math.sin(a) * Math.cos(el) * 1.15);
      puff.scale.setScalar(0.52 + Math.random() * 0.5);
      smokeGroup.add(puff);
    }
    group.add(smokeGroup);

    group.scale.setScalar(scale * 0.25);
    this.scene.add(group);

    this.explosions.push({
      group,
      coreMat,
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

  public update(dt: number): void {
    for (let i = this.explosions.length - 1; i >= 0; i--) {
      const e = this.explosions[i];
      e.age += dt;
      if (e.age >= e.maxAge) {
        this.scene.remove(e.group);
        e.coreMat.dispose();
        e.ringMat.dispose();
        e.smokeMat.dispose();
        const firstSpike = e.spikesMesh.children[0] as THREE.Mesh | undefined;
        if (firstSpike) (firstSpike.material as THREE.Material).dispose();
        this.explosions.splice(i, 1);
        continue;
      }

      const t = e.age / e.maxAge;
      // Snappy anime pop-out expansion curve
      const easeOut = 1 - Math.pow(1 - Math.min(1, t * 1.6), 4);
      e.group.scale.setScalar(e.scale * (0.28 + easeOut * 0.95));
      e.coreMat.uniforms.uProgress.value = t;

      // Shockwave expands quickly & fades
      e.ringMesh.scale.setScalar(1.0 + t * 3.4);
      e.ringMat.opacity = Math.max(0, (1 - t * 1.55) * 0.9);

      // Flash spikes burst fast in first 40% of explosion
      const spikeT = Math.min(1, t * 2.6);
      e.spikesMesh.scale.setScalar(0.5 + spikeT * 1.65);
      e.spikesMesh.visible = spikeT < 0.98;
      const spikeMat = (e.spikesMesh.children[0] as THREE.Mesh).material as THREE.MeshBasicMaterial;
      spikeMat.opacity = Math.max(0, 1 - spikeT);

      // Smoke puffs billow outward & drift up
      e.smokeGroup.scale.setScalar(0.85 + t * 1.15);
      e.smokeGroup.position.y = t * 0.85;
      e.smokeMat.opacity = Math.max(0, (1 - t) * 0.72);
    }
  }

  public reset(): void {
    for (const e of this.explosions) {
      this.scene.remove(e.group);
      e.coreMat.dispose();
      e.ringMat.dispose();
      e.smokeMat.dispose();
      const firstSpike = e.spikesMesh.children[0] as THREE.Mesh | undefined;
      if (firstSpike) (firstSpike.material as THREE.Material).dispose();
    }
    this.explosions.length = 0;
  }
}

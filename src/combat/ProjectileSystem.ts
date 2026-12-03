import * as THREE from 'three';
import type { Team } from '../types/game';
import type { ArenaWorld } from '../world/ArenaWorld';
import type { DestructionSystem } from '../world/DestructionSystem';
import type { ExplosionSystem } from '../vfx/ExplosionSystem';
import type { AudioSystem } from '../engine/AudioSystem';
import { RibbonTrail } from '../vfx/RibbonTrail';

export interface MagicBolt {
  active: boolean;
  id: number;
  team: Team;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  speed: number;
  damage: number;
  knockbackForce: number;
  radius: number;
  age: number;
  maxAge: number;
  homingStrength: number;
  dispersed: boolean;
  piercesDefense: boolean;
  heavyOrb: boolean;
  explosiveScale: number;
  mesh: THREE.Group;
  materials: THREE.Material[];
  shaderMats: THREE.ShaderMaterial[];
  trail: RibbonTrail | null;
}

export interface MagicBeam {
  active: boolean;
  team: Team;
  origin: THREE.Vector3;
  dir: THREE.Vector3;
  length: number;
  radius: number;
  damagePerSecond: number;
  knockbackForce: number;
  age: number;
  maxAge: number;
  massive: boolean;
  group: THREE.Group;
  coreMesh: THREE.Mesh;
  outerMesh: THREE.Mesh;
  flareMesh: THREE.Mesh;
  coreMat: THREE.MeshBasicMaterial;
  outerMat: THREE.ShaderMaterial;
  flareMat: THREE.MeshBasicMaterial;
  endPoint: THREE.Vector3;
  hitGroundOrWall: boolean;
  hasTriggeredImpact: boolean;
}

export interface BoltSpawnOptions {
  team: Team;
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  speed?: number;
  damage?: number;
  knockbackForce?: number;
  radius?: number;
  homingStrength?: number;
  piercesDefense?: boolean;
  heavyOrb?: boolean;
  explosiveScale?: number;
  withTrail?: boolean;
  colorCore?: number;
  colorGlow?: number;
}

export interface BeamSpawnOptions {
  team: Team;
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  maxLength?: number;
  radius?: number;
  duration?: number;
  damagePerSecond?: number;
  knockbackForce?: number;
  massive?: boolean;
  colorCore?: number;
  colorOuter?: number;
}

export interface BeamHitCallback {
  onExplosion: (pos: THREE.Vector3, normal: THREE.Vector3, scale: number, massive: boolean) => void;
}

// 1. High-Quality Scrolling Helical Plasma Beam Shader (100% mobile-safe GLSL!)
const BEAM_OUTER_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const BEAM_OUTER_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uColor;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    float fresnel = pow(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.65);
    float spiral1 = sin(vUv.y * 42.0 - uTime * 38.0 + vUv.x * 12.566);
    float spiral2 = sin(vUv.y * 22.0 - uTime * 26.0 - vUv.x * 18.849);
    float bands = smoothstep(0.15, 0.92, spiral1 * 0.6 + spiral2 * 0.4);

    vec3 col = mix(uColor * 1.15, vec3(1.6, 1.7, 1.85), bands * 0.58 + fresnel * 0.32);
    float alpha = (0.38 + bands * 0.52) * fresnel * uOpacity;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

// 2. High-Quality Animated Arcane / Plasma Projectile Envelope Shader (Player & Boss bolts!)
const BOLT_PLASMA_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  void main() {
    vUv = uv;
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const BOLT_PLASMA_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uCoreColor;
  uniform vec3 uOuterColor;
  uniform float uSpeed;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    float ndv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float fresnel = pow(1.0 - ndv, 1.55);

    // Scrolling turbulent plasma / helical energy ripples rushing back along the projectile
    float w1 = sin(vLocalPos.z * 7.5 + uTime * uSpeed + atan(vLocalPos.y, vLocalPos.x) * 3.0);
    float w2 = cos(vLocalPos.z * 13.0 + uTime * (uSpeed * 1.45) - atan(vLocalPos.y, vLocalPos.x) * 2.0);
    float plasma = smoothstep(-0.35, 0.85, w1 * 0.55 + w2 * 0.45);

    // Bright front nose fading cleanly into fiery/electric plasma tail
    float noseBoost = smoothstep(-1.8, 1.2, vLocalPos.z);

    vec3 col = mix(uOuterColor * 1.35, uCoreColor * 1.65, clamp(ndv * 0.72 + plasma * 0.35 + noseBoost * 0.25, 0.0, 1.0));
    col += uOuterColor * fresnel * 0.9;

    float alpha = clamp((0.46 + plasma * 0.42 + fresnel * 0.32) * (0.35 + noseBoost * 0.65), 0.0, 0.96);
    gl_FragColor = vec4(col, alpha);
  }
`;

// 3. High-Quality Cataclysm Orb Swirling Solar-Magma Core + Fresnel Pink-Magenta Shell!
const ORB_CORE_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    float ndv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float swirl = sin(vLocalPos.x * 6.0 + uTime * 9.0) * cos(vLocalPos.y * 6.0 - uTime * 7.5) * sin(vLocalPos.z * 6.0 + uTime * 8.0);
    float hot = clamp(ndv * 0.78 + swirl * 0.28 + 0.22, 0.0, 1.0);
    vec3 rimCol = vec3(1.35, 0.42, 0.08);
    vec3 midCol = vec3(1.55, 1.05, 0.25);
    vec3 coreCol = vec3(1.85, 1.80, 1.45);
    vec3 col = mix(rimCol, midCol, smoothstep(0.05, 0.55, hot));
    col = mix(col, coreCol, smoothstep(0.48, 0.92, hot));
    gl_FragColor = vec4(col, 1.0);
  }
`;

const ORB_SHELL_FRAG = /* glsl */ `
  uniform vec3 uRimColor;
  uniform float uTime;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  void main() {
    float ndv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float rim = pow(1.0 - ndv, 2.1);
    float pulse = 0.88 + 0.12 * sin(uTime * 34.0);
    vec3 col = mix(uRimColor * 0.88, vec3(1.55, 0.98, 1.3), rim) * pulse;
    float alpha = clamp(0.18 + rim * 0.78, 0.0, 0.92);
    gl_FragColor = vec4(col, alpha);
  }
`;

export class ProjectileSystem {
  private scene: THREE.Scene;
  private world: ArenaWorld;
  private destruction: DestructionSystem;
  private explosions: ExplosionSystem;
  private audio: AudioSystem;

  public bolts: MagicBolt[] = [];
  public beams: MagicBeam[] = [];
  private nextId = 1;

  private coreGeo: THREE.BufferGeometry;
  private plasmaSheathGeo: THREE.BufferGeometry;
  private wakeConeGeo: THREE.BufferGeometry;
  private lanceRingGeo: THREE.TorusGeometry;
  private orbCoreGeo: THREE.SphereGeometry;
  private orbShellGeo: THREE.SphereGeometry;
  private beamCylGeo: THREE.CylinderGeometry;
  private flareGeo: THREE.SphereGeometry;

  private onBeamImpact?: BeamHitCallback['onExplosion'];

  constructor(
    scene: THREE.Scene,
    world: ArenaWorld,
    destruction: DestructionSystem,
    explosions: ExplosionSystem,
    audio: AudioSystem,
    onBeamImpact?: BeamHitCallback['onExplosion']
  ) {
    this.scene = scene;
    this.world = world;
    this.destruction = destruction;
    this.explosions = explosions;
    this.audio = audio;
    this.onBeamImpact = onBeamImpact;

    // Sleek incandescent core teardrop elongated cleanly along +Z
    this.coreGeo = new THREE.SphereGeometry(0.42, 14, 10);
    this.coreGeo.scale(0.58, 0.58, 2.75);

    // Outer volumetric animated plasma/fire sheath wrapping the teardrop
    this.plasmaSheathGeo = new THREE.SphereGeometry(0.76, 16, 12);
    this.plasmaSheathGeo.scale(0.84, 0.84, 3.65);

    // Tapered glowing energy wake tail cone trailing smoothly behind every bolt
    this.wakeConeGeo = new THREE.ConeGeometry(0.62, 4.2, 10, 1, true);
    this.wakeConeGeo.rotateX(-Math.PI / 2);
    this.wakeConeGeo.translate(0, 0, -1.65);

    // Subtle crisp spinning energy collar around player Zoltraak lances
    this.lanceRingGeo = new THREE.TorusGeometry(0.62, 0.06, 8, 20);

    // High-detail Cataclysm Orb
    this.orbCoreGeo = new THREE.SphereGeometry(1.0, 22, 16);
    this.orbShellGeo = new THREE.SphereGeometry(1.56, 22, 16);

    this.beamCylGeo = new THREE.CylinderGeometry(1, 1, 1, 18, 1, true);
    this.beamCylGeo.rotateX(Math.PI / 2);
    this.beamCylGeo.translate(0, 0, 0.5);

    this.flareGeo = new THREE.SphereGeometry(1, 14, 10);
  }

  public spawnBolt(opts: BoltSpawnOptions): MagicBolt {
    const dir = opts.direction.clone().normalize();
    const speed = opts.speed ?? 96;
    const radius = opts.radius ?? 0.68;
    const heavyOrb = !!opts.heavyOrb;

    const defaultCore = heavyOrb ? 0xfffee8 : opts.team === 'player' ? 0xf5feff : 0xfffce0;
    const defaultGlow = heavyOrb ? 0xff9b36 : opts.team === 'player' ? 0x26ceff : 0xff5a1f;

    const coreHex = opts.colorCore ?? defaultCore;
    const glowHex = opts.colorGlow ?? defaultGlow;

    const materials: THREE.Material[] = [];
    const shaderMats: THREE.ShaderMaterial[] = [];
    const group = new THREE.Group();

    if (heavyOrb) {
      // High-quality swirling solar-magma Cataclysm Orb + Fresnel pink-magenta shockwave shell (reference2.mp4!)
      const coreShader = new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: BOLT_PLASMA_VERT,
        fragmentShader: ORB_CORE_FRAG,
      });
      const shellShader = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.FrontSide,
        uniforms: {
          uRimColor: { value: new THREE.Color(0xff5fa8) },
          uTime: { value: 0 },
        },
        vertexShader: BOLT_PLASMA_VERT,
        fragmentShader: ORB_SHELL_FRAG,
      });
      group.add(new THREE.Mesh(this.orbCoreGeo, coreShader));
      group.add(new THREE.Mesh(this.orbShellGeo, shellShader));
      materials.push(coreShader, shellShader);
      shaderMats.push(coreShader, shellShader);
    } else {
      // High-Quality Custom-Shader Magic Bolt (for BOTH Player Zoltraak Lances & Boss Plasma Fireballs!)
      const coreMat = new THREE.MeshBasicMaterial({ color: coreHex });
      const sheathMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.FrontSide,
        uniforms: {
          uTime: { value: Math.random() * 10 },
          uCoreColor: { value: new THREE.Color(coreHex) },
          uOuterColor: { value: new THREE.Color(glowHex) },
          uSpeed: { value: opts.team === 'player' ? 28.0 : 22.0 },
        },
        vertexShader: BOLT_PLASMA_VERT,
        fragmentShader: BOLT_PLASMA_FRAG,
      });
      const wakeMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uTime: { value: Math.random() * 10 },
          uCoreColor: { value: new THREE.Color(coreHex) },
          uOuterColor: { value: new THREE.Color(glowHex) },
          uSpeed: { value: 32.0 },
        },
        vertexShader: BOLT_PLASMA_VERT,
        fragmentShader: BOLT_PLASMA_FRAG,
      });

      group.add(new THREE.Mesh(this.coreGeo, coreMat));
      group.add(new THREE.Mesh(this.plasmaSheathGeo, sheathMat));
      group.add(new THREE.Mesh(this.wakeConeGeo, wakeMat));
      materials.push(coreMat, sheathMat, wakeMat);
      shaderMats.push(sheathMat, wakeMat);

      if (opts.team === 'player') {
        // Crisp glowing arcane energy collar ring around player Zoltraak lances
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0xa8f8ff,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const ring = new THREE.Mesh(this.lanceRingGeo, ringMat);
        ring.position.z = 0.25;
        group.add(ring);
        materials.push(ringMat);
      }
    }

    group.position.copy(opts.origin);
    group.scale.setScalar(heavyOrb ? radius : radius / 0.65);
    group.lookAt(opts.origin.clone().add(dir));
    this.scene.add(group);

    let trail: RibbonTrail | null = null;
    if (opts.withTrail) {
      trail = new RibbonTrail(this.scene, {
        maxPoints: heavyOrb ? 34 : 24,
        width: heavyOrb ? radius * 0.78 : radius * 0.52,
        maxAge: heavyOrb ? 0.48 : 0.28,
        color: heavyOrb ? 0xffd266 : glowHex,
        minSpacing: heavyOrb ? 0.85 : 0.55,
      });
      trail.addPoint(opts.origin);
    }

    const bolt: MagicBolt = {
      active: true,
      id: this.nextId++,
      team: opts.team,
      pos: opts.origin.clone(),
      vel: dir.multiplyScalar(speed),
      speed,
      damage: opts.damage ?? (heavyOrb ? 26 : 8),
      knockbackForce: opts.knockbackForce ?? (heavyOrb ? 195 : 118),
      radius,
      age: 0,
      // Long projectile lifetime so shots persist across the entire arena until hitting something!
      maxAge: 18.0,
      homingStrength: opts.homingStrength ?? 0,
      dispersed: false,
      piercesDefense: !!opts.piercesDefense || heavyOrb,
      heavyOrb,
      explosiveScale: opts.explosiveScale ?? (heavyOrb ? 13.0 : 1.75),
      mesh: group,
      materials,
      shaderMats,
      trail,
    };

    if (this.bolts.length > 180) {
      this.removeBoltAt(0);
    }
    this.bolts.push(bolt);
    return bolt;
  }

  public spawnBeam(opts: BeamSpawnOptions): MagicBeam {
    const dir = opts.direction.clone().normalize();
    const maxLen = opts.maxLength ?? 380;
    const hit = this.world.raycast(opts.origin, dir, maxLen);
    const length = hit ? hit.distance : maxLen;
    const endPoint = opts.origin.clone().addScaledVector(dir, length);

    const radius = opts.radius ?? (opts.massive ? 2.8 : 1.3);
    const duration = opts.duration ?? (opts.massive ? 0.88 : 0.54);

    const coreColor = opts.colorCore ?? (opts.team === 'player' ? 0xffffff : 0xfff8dc);
    const outerColor = opts.colorOuter ?? (opts.team === 'player' ? 0x2cd8ff : 0xff6218);

    const coreMat = new THREE.MeshBasicMaterial({
      color: coreColor,
      transparent: true,
      opacity: 0.99,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const outerMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0.92 },
        uColor: { value: new THREE.Color(outerColor) },
      },
      vertexShader: BEAM_OUTER_VERT,
      fragmentShader: BEAM_OUTER_FRAG,
    });
    const flareMat = new THREE.MeshBasicMaterial({
      color: coreColor,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const group = new THREE.Group();
    const coreMesh = new THREE.Mesh(this.beamCylGeo, coreMat);
    const outerMesh = new THREE.Mesh(this.beamCylGeo, outerMat);
    const flareMesh = new THREE.Mesh(this.flareGeo, flareMat);
    coreMesh.scale.set(radius * 0.52, radius * 0.52, length);
    outerMesh.scale.set(radius * 1.6, radius * 1.6, length);
    flareMesh.scale.setScalar(radius * 1.9);
    group.add(coreMesh);
    group.add(outerMesh);
    group.add(flareMesh);
    group.position.copy(opts.origin);
    group.lookAt(endPoint);
    group.renderOrder = 11;
    this.scene.add(group);

    this.audio.playBeamFire(opts.massive);

    if (hit) {
      const expScale = opts.massive ? 12.5 : 5.4;
      this.explosions.spawn(hit.point, expScale, opts.massive ? 0.98 : 0.62);
      this.destruction.spawnCrater(hit.point, hit.normal, opts.massive ? 9.5 : 4.6);
      this.audio.playExplosion(opts.massive ? 1.7 : 0.9);
      this.onBeamImpact?.(hit.point, hit.normal, expScale, !!opts.massive);
    }

    const beam: MagicBeam = {
      active: true,
      team: opts.team,
      origin: opts.origin.clone(),
      dir,
      length,
      radius,
      damagePerSecond: opts.damagePerSecond ?? (opts.massive ? 56 : 32),
      knockbackForce: opts.knockbackForce ?? (opts.massive ? 195 : 140),
      age: 0,
      maxAge: duration,
      massive: !!opts.massive,
      group,
      coreMesh,
      outerMesh,
      flareMesh,
      coreMat,
      outerMat,
      flareMat,
      endPoint,
      hitGroundOrWall: !!hit,
      hasTriggeredImpact: false,
    };

    this.beams.push(beam);
    return beam;
  }

  public absorbBoltOnShield(
    bolt: MagicBolt,
    shieldPos: THREE.Vector3,
    shieldNormal: THREE.Vector3
  ): void {
    bolt.dispersed = true;
    this.destruction.spawnDust(
      shieldPos.clone().addScaledVector(shieldNormal, 0.35),
      shieldNormal.clone().multiplyScalar(2.4),
      0.8,
      2.2,
      0.4,
      0.32,
      false,
      0x5a5d66
    );
    this.removeBoltByRef(bolt);
  }

  public update(
    dt: number,
    cameraPos: THREE.Vector3,
    playerPos: THREE.Vector3,
    bossPos: THREE.Vector3
  ): void {
    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i];
      if (!b.active) {
        this.removeBoltAt(i);
        continue;
      }

      b.age += dt;
      // Only despawn when maxAge (18s) expires OR bolt flies completely outside the 750m sky dome!
      if (b.age >= b.maxAge || b.pos.lengthSq() > 750 * 750) {
        this.removeBoltAt(i);
        continue;
      }

      if (b.homingStrength > 0 && !b.dispersed) {
        const target = b.team === 'boss' ? playerPos : bossPos;
        const desired = target.clone().sub(b.pos).normalize();
        const curDir = b.vel.clone().normalize();
        curDir.lerp(desired, Math.min(1, b.homingStrength * dt)).normalize();
        b.vel.copy(curDir).multiplyScalar(b.speed);
      }

      const stepDist = b.vel.length() * dt;
      const moveDir = b.vel.clone().normalize();

      const envHit = this.world.raycast(b.pos, moveDir, stepDist + b.radius * 0.6);
      if (envHit) {
        this.explosions.spawn(envHit.point, b.explosiveScale, b.heavyOrb ? 1.0 : 0.38);
        if (b.heavyOrb) {
          this.destruction.spawnCrater(envHit.point, envHit.normal, 10.2);
          this.audio.playExplosion(1.85);
          this.onBeamImpact?.(envHit.point, envHit.normal, b.explosiveScale, true);
        } else if (b.explosiveScale >= 1.8) {
          this.destruction.spawnCrater(envHit.point, envHit.normal, b.explosiveScale * 1.45);
          this.audio.playExplosion(0.5);
        } else {
          this.destruction.spawnDust(
            envHit.point.clone().addScaledVector(envHit.normal, 0.5),
            envHit.normal.clone().multiplyScalar(4.0),
            1.4,
            4.2,
            0.65
          );
        }
        this.removeBoltAt(i);
        continue;
      }

      b.pos.addScaledVector(b.vel, dt);
      b.mesh.position.copy(b.pos);

      for (const sm of b.shaderMats) {
        if (sm.uniforms.uTime) {
          sm.uniforms.uTime.value += dt;
        }
      }

      if (!b.heavyOrb) {
        b.mesh.lookAt(b.pos.clone().add(b.vel));
      } else {
        const pulse = 1 + Math.sin(b.age * 38) * 0.08;
        b.mesh.scale.setScalar(b.radius * pulse);
      }

      if (b.trail) {
        b.trail.addPoint(b.pos);
        b.trail.update(dt, cameraPos);
      }
    }

    for (let i = this.beams.length - 1; i >= 0; i--) {
      const bm = this.beams[i];
      bm.age += dt;
      if (bm.age >= bm.maxAge) {
        this.scene.remove(bm.group);
        bm.coreMat.dispose();
        bm.outerMat.dispose();
        bm.flareMat.dispose();
        this.beams.splice(i, 1);
        continue;
      }

      const t = bm.age / bm.maxAge;
      const punch = t < 0.12 ? 0.55 + (t / 0.12) * 0.95 : 1.5 - (t - 0.12) * 1.55;
      const pulse = 1 + Math.sin(bm.age * 78) * 0.11;
      const rScale = Math.max(0.02, punch * pulse);

      bm.coreMesh.scale.set(bm.radius * 0.54 * rScale, bm.radius * 0.54 * rScale, bm.length);
      bm.outerMesh.scale.set(bm.radius * 1.65 * rScale, bm.radius * 1.65 * rScale, bm.length);
      bm.flareMesh.scale.setScalar(bm.radius * 1.95 * rScale);

      bm.coreMat.opacity = Math.max(0, 1 - Math.pow(t, 2.2));
      bm.flareMat.opacity = Math.max(0, (1 - t) * 0.92);
      bm.outerMat.uniforms.uTime.value = bm.age;
      bm.outerMat.uniforms.uOpacity.value = Math.max(0, (1 - t) * 0.92);
    }
  }

  public removeBoltAt(index: number): void {
    const b = this.bolts[index];
    if (!b) return;
    this.scene.remove(b.mesh);
    for (const m of b.materials) {
      m.dispose();
    }
    if (b.trail) {
      b.trail.dispose(this.scene);
    }
    this.bolts.splice(index, 1);
  }

  public removeBoltByRef(bolt: MagicBolt): void {
    const idx = this.bolts.indexOf(bolt);
    if (idx !== -1) this.removeBoltAt(idx);
  }

  public reset(): void {
    while (this.bolts.length > 0) {
      this.removeBoltAt(0);
    }
    for (const bm of this.beams) {
      this.scene.remove(bm.group);
      bm.coreMat.dispose();
      bm.outerMat.dispose();
      bm.flareMat.dispose();
    }
    this.beams.length = 0;
  }
}

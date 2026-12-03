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

// High-Quality Scrolling Helical Plasma Beam Shader (reference.mp4 f20 & f92!)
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
    // Scroll helical lightning/plasma ribbons fiercely along beam axis
    float fresnel = pow(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.65);
    float spiral1 = sin(vUv.y * 42.0 - uTime * 38.0 + vUv.x * 12.566);
    float spiral2 = sin(vUv.y * 22.0 - uTime * 26.0 - vUv.x * 18.849);
    float bands = smoothstep(0.15, 0.92, spiral1 * 0.6 + spiral2 * 0.4);

    // Hot luminous inner sheath + electric helical streaks
    vec3 col = mix(uColor * 1.15, vec3(1.6, 1.7, 1.85), bands * 0.58 + fresnel * 0.32);
    float alpha = (0.38 + bands * 0.52) * fresnel * uOpacity;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

// High-Quality Cataclysm Orb Fresnel Pink-Magenta Energy Shell (reference2.mp4 @ 10.01s f273!)
const ORB_SHELL_VERT = /* glsl */ `
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const ORB_SHELL_FRAG = /* glsl */ `
  uniform vec3 uRimColor;
  uniform float uTime;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  void main() {
    float ndv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
    float rim = pow(1.0 - ndv, 2.2);
    float pulse = 0.88 + 0.12 * sin(uTime * 34.0);
    vec3 col = mix(uRimColor * 0.85, vec3(1.5, 0.95, 1.25), rim) * pulse;
    float alpha = clamp(0.16 + rim * 0.78, 0.0, 0.92);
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
  private glowGeo: THREE.BufferGeometry;
  private finGeo: THREE.BufferGeometry;
  private orbCoreGeo: THREE.SphereGeometry;
  private orbHaloGeo: THREE.SphereGeometry;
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

    // Stylized fiery teardrop bolt elongated cleanly along +Z (reference2.mp4 f159-f179!)
    this.coreGeo = new THREE.SphereGeometry(0.45, 12, 10);
    this.coreGeo.scale(0.62, 0.62, 2.65);

    this.glowGeo = new THREE.SphereGeometry(0.74, 12, 10);
    this.glowGeo.scale(0.84, 0.84, 3.25);

    // Sleek arcane lance energy tail cone for high-quality player shots
    this.finGeo = new THREE.ConeGeometry(0.42, 3.2, 6, 1, true);
    this.finGeo.rotateX(-Math.PI / 2);
    this.finGeo.translate(0, 0, -1.2);

    // Colossal glowing golden Cataclysm energy sphere + iconic pink-magenta outer shell (reference2.mp4 f273!)
    this.orbCoreGeo = new THREE.SphereGeometry(1.0, 20, 16);
    this.orbHaloGeo = new THREE.SphereGeometry(1.24, 18, 14);
    this.orbShellGeo = new THREE.SphereGeometry(1.58, 20, 16);

    this.beamCylGeo = new THREE.CylinderGeometry(1, 1, 1, 18, 1, true);
    this.beamCylGeo.rotateX(Math.PI / 2);
    this.beamCylGeo.translate(0, 0, 0.5);

    this.flareGeo = new THREE.SphereGeometry(1, 14, 10);
  }

  public spawnBolt(opts: BoltSpawnOptions): MagicBolt {
    const dir = opts.direction.clone().normalize();
    const speed = opts.speed ?? 92;
    const radius = opts.radius ?? 0.65;
    const heavyOrb = !!opts.heavyOrb;

    const defaultCore = heavyOrb ? 0xfffde6 : opts.team === 'player' ? 0xf2feff : 0xfffce2;
    const defaultGlow = heavyOrb ? 0xff9b36 : opts.team === 'player' ? 0x2ec8ff : 0xff6224;

    const materials: THREE.Material[] = [];
    const coreMat = new THREE.MeshBasicMaterial({
      color: opts.colorCore ?? defaultCore,
    });
    const glowMat = new THREE.MeshBasicMaterial({
      color: opts.colorGlow ?? defaultGlow,
      transparent: true,
      opacity: heavyOrb ? 0.56 : 0.76,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    materials.push(coreMat, glowMat);

    const group = new THREE.Group();
    const core = new THREE.Mesh(heavyOrb ? this.orbCoreGeo : this.coreGeo, coreMat);
    const glow = new THREE.Mesh(heavyOrb ? this.orbHaloGeo : this.glowGeo, glowMat);
    group.add(core);
    group.add(glow);

    if (heavyOrb) {
      // Iconic glowing translucent pink-magenta shockwave shell around Cataclysm Orb (reference2.mp4 f273!)
      const shellMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.FrontSide,
        uniforms: {
          uRimColor: { value: new THREE.Color(0xff5fa8) },
          uTime: { value: 0 },
        },
        vertexShader: ORB_SHELL_VERT,
        fragmentShader: ORB_SHELL_FRAG,
      });
      const shell = new THREE.Mesh(this.orbShellGeo, shellMat);
      group.add(shell);
      materials.push(shellMat);
    } else if (opts.team === 'player') {
      // Crisp arcane tail shroud on player Zoltraak bolts
      const finMat = new THREE.MeshBasicMaterial({
        color: opts.colorGlow ?? defaultGlow,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const fin = new THREE.Mesh(this.finGeo, finMat);
      group.add(fin);
      materials.push(finMat);
    }

    group.position.copy(opts.origin);
    group.scale.setScalar(heavyOrb ? radius : radius / 0.65);
    group.lookAt(opts.origin.clone().add(dir));
    this.scene.add(group);

    let trail: RibbonTrail | null = null;
    if (opts.withTrail) {
      trail = new RibbonTrail(this.scene, {
        maxPoints: heavyOrb ? 30 : 20,
        width: heavyOrb ? radius * 0.72 : radius * 0.44,
        maxAge: heavyOrb ? 0.42 : 0.24,
        color: heavyOrb ? 0xffd266 : (opts.colorGlow ?? defaultGlow),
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
      maxAge: heavyOrb ? 5.0 : 3.8,
      homingStrength: opts.homingStrength ?? 0,
      dispersed: false,
      piercesDefense: !!opts.piercesDefense || heavyOrb,
      heavyOrb,
      explosiveScale: opts.explosiveScale ?? (heavyOrb ? 13.0 : 1.7),
      mesh: group,
      materials,
      trail,
    };

    if (this.bolts.length > 90) {
      this.removeBoltAt(0);
    }
    this.bolts.push(bolt);
    return bolt;
  }

  public spawnBeam(opts: BeamSpawnOptions): MagicBeam {
    const dir = opts.direction.clone().normalize();
    const maxLen = opts.maxLength ?? 360;
    const hit = this.world.raycast(opts.origin, dir, maxLen);
    const length = hit ? hit.distance : maxLen;
    const endPoint = opts.origin.clone().addScaledVector(dir, length);

    const radius = opts.radius ?? (opts.massive ? 2.8 : 1.3);
    const duration = opts.duration ?? (opts.massive ? 0.85 : 0.52);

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
        uOpacity: { value: 0.9 },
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

  /**
   * 100% ABSORB / DISINTEGRATE ON HEX SHIELD HIT (ZERO BOUNCE, ZERO FIREBALL EXPLOSION!).
   */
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
      if (b.age >= b.maxAge) {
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
      if (!b.heavyOrb) {
        b.mesh.lookAt(b.pos.clone().add(b.vel));
      } else {
        const pulse = 1 + Math.sin(b.age * 38) * 0.08;
        b.mesh.scale.setScalar(b.radius * pulse);
        for (const m of b.materials) {
          if ((m as THREE.ShaderMaterial).uniforms?.uTime) {
            (m as THREE.ShaderMaterial).uniforms.uTime.value = b.age;
          }
        }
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

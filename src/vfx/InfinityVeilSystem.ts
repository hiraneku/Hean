import * as THREE from 'three';
import { DEFENSE_CATALOG, type InfinityVeilDefinition } from '../defense/DefenseCatalog.ts';

export interface InfinityVeilHit {
  point: THREE.Vector3;
  normal: THREE.Vector3;
  /** Distance from the ray/segment origin to the bubble contact. */
  distance: number;
}

interface InfinityBurst {
  mesh: THREE.Mesh;
  material: THREE.MeshBasicMaterial;
  age: number;
  duration: number;
}

interface InfinityRing {
  mesh: THREE.Mesh;
  material: THREE.MeshBasicMaterial;
  speed: THREE.Vector3;
}

const INFINITY_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const INFINITY_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uAccent;
  uniform float uTime;
  uniform float uPulse;
  uniform float uOpacity;
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 p = normalize(vPosition);
    float facing = abs(dot(n, vec3(0.0, 0.0, 1.0)));
    float fresnel = pow(1.0 - facing, 2.1);
    float longitude = sin(atan(p.z, p.x) * 12.0 - uTime * 0.85);
    float latitude = sin(p.y * 22.0 + uTime * 1.25);
    float lattice = smoothstep(0.88, 1.0, max(longitude, latitude));
    float scan = 0.5 + 0.5 * sin(p.y * 9.0 - uTime * 2.2);
    vec3 color = mix(uColor, uAccent, clamp(fresnel * 0.72 + lattice * 0.32, 0.0, 1.0));
    float alpha = (0.045 + fresnel * 0.24 + lattice * 0.16 + scan * 0.018) * uOpacity;
    alpha += uPulse * (0.055 + fresnel * 0.08);
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.72));
  }
`;

/**
 * Original Infinity-inspired defense: a toggleable, cooldown-free bubble that
 * nullifies hostile attacks while it is active. Geometry and shaders are owned
 * by this system so Hex Aegis remains an independent defense.
 */
export class InfinityVeilSystem {
  public active = false;
  public readonly radius: number;

  private readonly scene: THREE.Scene;
  private readonly config: InfinityVeilDefinition;
  private readonly group = new THREE.Group();
  private readonly center = new THREE.Vector3();
  private readonly bubbleMaterial: THREE.ShaderMaterial;
  private readonly latticeMaterial: THREE.MeshBasicMaterial;
  private readonly rings: InfinityRing[] = [];
  private readonly bursts: InfinityBurst[] = [];
  private readonly burstGeometry = new THREE.RingGeometry(0.28, 0.38, 32);
  private time = 0;
  private pulse = 0;
  private lastPulseAt = -Infinity;
  private onNullify?: (point: THREE.Vector3, normal: THREE.Vector3) => void;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.config = DEFENSE_CATALOG.infinity_veil;
    this.radius = this.config.radius;
    this.group.name = 'InfinityVeil';
    this.group.visible = false;
    scene.add(this.group);

    this.bubbleMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color(this.config.color) },
        uAccent: { value: new THREE.Color(this.config.accentColor) },
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uOpacity: { value: 1 },
      },
      vertexShader: INFINITY_VERT,
      fragmentShader: INFINITY_FRAG,
    });
    const bubble = new THREE.Mesh(new THREE.SphereGeometry(this.radius, 32, 20), this.bubbleMaterial);
    bubble.renderOrder = 20;
    this.group.add(bubble);

    this.latticeMaterial = new THREE.MeshBasicMaterial({
      color: this.config.accentColor,
      wireframe: true,
      transparent: true,
      opacity: 0.075,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const lattice = new THREE.Mesh(new THREE.IcosahedronGeometry(this.radius * 1.008, 2), this.latticeMaterial);
    lattice.renderOrder = 21;
    this.group.add(lattice);

    for (let i = 0; i < 3; i++) {
      const material = new THREE.MeshBasicMaterial({
        color: i === 1 ? this.config.accentColor : this.config.color,
        transparent: true,
        opacity: 0.34 - i * 0.055,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(this.radius * (0.97 + i * 0.025), 0.018 + i * 0.005, 6, 96),
        material,
      );
      mesh.rotation.set(i === 0 ? Math.PI / 2 : i * 0.72, i * 0.81, i * 0.43);
      mesh.renderOrder = 22;
      this.group.add(mesh);
      this.rings.push({
        mesh,
        material,
        speed: new THREE.Vector3(0.22 + i * 0.09, 0.16 - i * 0.04, 0.28 + i * 0.06),
      });
    }

    for (let i = 0; i < 12; i++) {
      const material = new THREE.MeshBasicMaterial({
        color: this.config.accentColor,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(this.burstGeometry, material);
      mesh.visible = false;
      mesh.renderOrder = 23;
      scene.add(mesh);
      this.bursts.push({ mesh, material, age: 0, duration: 0.28 });
    }
  }

  public setOnNullify(callback?: (point: THREE.Vector3, normal: THREE.Vector3) => void): void {
    this.onNullify = callback;
  }

  /** Toggle immediately; there is deliberately no cooldown or activation cost. */
  public setActive(active: boolean): void {
    const changed = this.active !== active;
    this.active = active;
    this.group.visible = active;
    if (active && changed) this.lastPulseAt = -Infinity;
    else if (!active) {
      this.pulse = 0;
      this.hideBursts();
    }
  }

  public toggle(): boolean {
    this.setActive(!this.active);
    return this.active;
  }

  public sync(center: THREE.Vector3): void {
    this.center.copy(center);
    this.group.position.copy(center);
  }

  public update(dt: number): void {
    this.time += dt;
    this.pulse = Math.max(0, this.pulse - dt * 3.8);
    this.bubbleMaterial.uniforms.uTime.value = this.time;
    this.bubbleMaterial.uniforms.uPulse.value = this.pulse;
    this.latticeMaterial.opacity = 0.065 + this.pulse * 0.09;

    if (this.active) {
      for (const ring of this.rings) {
        ring.mesh.rotation.x += ring.speed.x * dt;
        ring.mesh.rotation.y += ring.speed.y * dt;
        ring.mesh.rotation.z += ring.speed.z * dt;
        const scale = 1 + this.pulse * 0.035;
        ring.mesh.scale.setScalar(scale);
        ring.material.opacity = (0.29 + this.pulse * 0.22) * (ring === this.rings[1] ? 1.08 : 1);
      }
    }
    this.updateBursts(dt);
  }

  public reset(): void {
    this.setActive(false);
    this.time = 0;
    this.pulse = 0;
    this.lastPulseAt = -Infinity;
    this.center.set(0, 0, 0);
    this.group.position.copy(this.center);
  }

  /** A direct damage gate for hostile launch/damage paths that bypass projectiles. */
  public nullifyAt(point: THREE.Vector3, normal = new THREE.Vector3(0, 1, 0)): void {
    if (!this.active) return;
    this.pulse = 1;
    this.spawnBurst(point, normal);
    this.onNullify?.(point.clone(), normal.clone());
  }

  /** True when an attack's swept radius touches the active bubble. */
  public contains(point: THREE.Vector3, attackRadius = 0): boolean {
    if (!this.active) return false;
    const radius = this.radius + Math.max(0, attackRadius);
    return point.distanceToSquared(this.center) <= radius * radius;
  }

  /** Swept sphere test used by fast bolts and other moving attacks. */
  public interceptSegment(
    start: THREE.Vector3,
    end: THREE.Vector3,
    attackRadius = 0,
    maxDistance = Infinity,
  ): InfinityVeilHit | null {
    if (!this.active || maxDistance < 0) return null;
    const segment = end.clone().sub(start);
    const segmentLength = segment.length();
    const allowedLength = Math.min(segmentLength, maxDistance);

    // A spawned bolt/beam can begin inside the veil. Treat that as an immediate
    // contact instead of letting it escape through the first simulation step.
    // This also covers zero-length rays and a wall hit at the spawn point.
    if (segmentLength < 1e-7 || allowedLength <= 1e-7) {
      if (!this.contains(start, attackRadius)) return null;
      return this.makeHit(start, start.clone().sub(this.center), 0);
    }

    const direction = segment.clone().divideScalar(segmentLength);
    const limitedEnd = start.clone().addScaledVector(direction, allowedLength);
    const radius = this.radius + Math.max(0, attackRadius);
    const offset = start.clone().sub(this.center);
    const c = offset.lengthSq() - radius * radius;
    let distance = 0;

    if (c > 1e-8) {
      // Solve in segment-fraction space so fast, high-radius attacks cannot
      // tunnel through the bubble between two simulation frames.
      const delta = limitedEnd.clone().sub(start);
      const a = delta.lengthSq();
      if (a < 1e-12) return null;
      const b = 2 * offset.dot(delta);
      const discriminant = b * b - 4 * a * c;
      if (discriminant < 0) return null;
      const root = Math.sqrt(discriminant);
      const entry = (-b - root) / (2 * a);
      const exit = (-b + root) / (2 * a);
      if (entry >= 0 && entry <= 1) distance = allowedLength * entry;
      else if (exit >= 0 && exit <= 1) distance = allowedLength * exit;
      else return null;
    }

    const point = start.clone().addScaledVector(direction, distance);
    return this.makeHit(point, point.clone().sub(this.center), distance);
  }

  /** Ray/sphere test used by beams, including zero-length and inside-spawn beams. */
  public interceptRay(
    origin: THREE.Vector3,
    direction: THREE.Vector3,
    maxDistance: number,
    attackRadius = 0,
  ): InfinityVeilHit | null {
    if (!this.active || maxDistance < 0) return null;
    if (maxDistance <= 1e-7 || direction.lengthSq() < 1e-12) {
      if (!this.contains(origin, attackRadius)) return null;
      return this.makeHit(origin, origin.clone().sub(this.center), 0);
    }
    const dir = direction.clone().normalize();
    const end = origin.clone().addScaledVector(dir, maxDistance);
    return this.interceptSegment(origin, end, attackRadius, maxDistance);
  }

  /**
   * Area-contact counterpart used by hostile explosions and other AoE effects.
   * The attack sphere only needs to touch the veil; it does not have to center
   * on the player or pass through the bubble center.
   */
  public interceptArea(center: THREE.Vector3, attackRadius = 0): InfinityVeilHit | null {
    if (!this.active) return null;
    const offset = center.clone().sub(this.center);
    const distance = offset.length();
    const radius = this.radius + Math.max(0, attackRadius);
    if (distance > radius) return null;

    let point: THREE.Vector3;
    let normal: THREE.Vector3;
    if (distance < 1e-6) {
      point = center.clone();
      normal = new THREE.Vector3(0, 1, 0);
    } else {
      normal = offset.clone().divideScalar(distance);
      point = distance < this.radius ? center.clone() : this.center.clone().addScaledVector(normal, this.radius);
    }
    return this.makeHit(point, normal, 0);
  }

  private makeHit(point: THREE.Vector3, normal: THREE.Vector3, distance: number): InfinityVeilHit {
    const n = normal.clone();
    if (n.lengthSq() < 1e-8) n.set(0, 1, 0);
    else n.normalize();
    const hit = { point: point.clone(), normal: n, distance };
    this.registerHit(hit.point, hit.normal);
    return hit;
  }

  public dispose(): void {
    this.group.removeFromParent();
    this.group.traverse(object => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        for (const material of materials) material.dispose();
      }
    });
    for (const burst of this.bursts) {
      burst.mesh.removeFromParent();
      burst.material.dispose();
    }
    this.burstGeometry.dispose();
    this.scene.remove(this.group);
  }

  private registerHit(point: THREE.Vector3, normal: THREE.Vector3): void {
    if (this.time - this.lastPulseAt < 0.055) return;
    this.lastPulseAt = this.time;
    this.nullifyAt(point, normal);
  }

  private spawnBurst(point: THREE.Vector3, normal: THREE.Vector3): void {
    let burst = this.bursts.find(candidate => !candidate.mesh.visible);
    if (!burst) burst = this.bursts.reduce((oldest, candidate) => candidate.age > oldest.age ? candidate : oldest, this.bursts[0]);
    burst.age = 0;
    burst.duration = 0.28;
    burst.mesh.visible = true;
    burst.mesh.position.copy(point);
    const burstNormal = normal.clone();
    if (burstNormal.lengthSq() < 1e-8) burstNormal.set(0, 1, 0);
    else burstNormal.normalize();
    burst.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), burstNormal);
    burst.mesh.scale.setScalar(0.65);
    burst.material.opacity = 0.82;
  }

  private updateBursts(dt: number): void {
    for (const burst of this.bursts) {
      if (!burst.mesh.visible) continue;
      burst.age += dt;
      const t = Math.min(1, burst.age / Math.max(0.01, burst.duration));
      burst.mesh.scale.setScalar(0.65 + t * 5.2);
      burst.material.opacity = (1 - t) * 0.82;
      if (t >= 1) burst.mesh.visible = false;
    }
  }

  private hideBursts(): void {
    for (const burst of this.bursts) {
      burst.mesh.visible = false;
      burst.material.opacity = 0;
    }
  }
}

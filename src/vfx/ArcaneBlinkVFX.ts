import * as THREE from 'three';

export type BlinkWarpMode = 'warp' | 'phase' | 'rooftop' | 'ambush';

interface ActiveRift {
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  age: number;
  maxAge: number;
  baseScale: number;
}

interface ActiveThread {
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  age: number;
  maxAge: number;
}

interface ShatterShard {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  angVel: THREE.Vector3;
  age: number;
  maxAge: number;
}

/**
 * Bespoke Spatial Folding VFX System for ARCANE BLINK:
 * 1. Dimensional Rift Portals (departure & arrival space tears — NOT sonic booms!)
 * 2. Spatial Snap Thread connecting origin -> destination
 * 3. Live 3D Slow-Mo Portal Beacon with mode tinting (Violet=Warp, Cyan=Phase-Through, Gold-Crimson=Boss Ambush)
 * 4. Tactical Astral Afterimage Decoy that baits Boss homing projectiles & shatters into glass shards on hit!
 */
export class ArcaneBlinkVFX {
  private scene: THREE.Scene;
  private elapsed = 0;

  private rifts: ActiveRift[] = [];
  private threads: ActiveThread[] = [];
  private shards: ShatterShard[] = [];

  private riftGeo: THREE.PlaneGeometry;
  private threadGeo: THREE.CylinderGeometry;
  private shardGeo: THREE.OctahedronGeometry;
  private shardMat: THREE.MeshBasicMaterial;

  // Live 3D Portal Beacon for Hold Slow-Mo Spatial Aim
  private beaconGroup: THREE.Group;
  private beaconRingMat: THREE.ShaderMaterial;
  private beaconPillarMat: THREE.MeshBasicMaterial;
  private beaconLineMesh: THREE.Mesh;
  private beaconLineMat: THREE.MeshBasicMaterial;

  // Active Tactical Astral Afterimage Decoy
  private decoyGroup: THREE.Group;
  private decoyMat: THREE.ShaderMaterial;
  private decoyRingMat: THREE.ShaderMaterial;
  private decoyActive = false;
  private decoyTimer = 0;
  private readonly decoyMaxLife = 2.4;
  public readonly decoyPos = new THREE.Vector3();

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.riftGeo = new THREE.PlaneGeometry(8.8, 12.6);
    this.threadGeo = new THREE.CylinderGeometry(0.18, 0.18, 1.0, 8, 1, true);
    this.threadGeo.rotateX(Math.PI * 0.5); // Align along +Z for lookAt!
    this.shardGeo = new THREE.OctahedronGeometry(0.45, 0);
    this.shardMat = new THREE.MeshBasicMaterial({
      color: 0xd4a8ff,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    // 1. Live Slow-Mo 3D Spatial Portal Beacon
    this.beaconGroup = new THREE.Group();
    this.beaconGroup.visible = false;

    const bRingGeo = new THREE.PlaneGeometry(9.6, 9.6);
    this.beaconRingMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color(0xb875ff) },
        uColorB: { value: new THREE.Color(0x5eeeff) },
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
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying vec2 vUv;

        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          float ang = atan(p.y, p.x);

          float outer = 1.0 - smoothstep(0.015, 0.055, abs(r - 0.82));
          float ticks = (1.0 - smoothstep(0.01, 0.04, abs(r - 0.66))) * smoothstep(0.2, 0.85, sin(ang * 8.0 - uTime * 7.5) * 0.5 + 0.5);
          float inner = 1.0 - smoothstep(0.01, 0.045, abs(r - 0.42));
          float core = (1.0 - smoothstep(0.0, 0.34, r)) * 0.55;
          float crossHair = (1.0 - smoothstep(0.0, 0.025, min(abs(p.x), abs(p.y)))) * (1.0 - smoothstep(0.2, 0.88, r)) * 0.5;

          vec3 col = mix(uColorA, uColorB, 0.5 + 0.5 * sin(ang * 2.0 + uTime * 5.0));
          col = mix(col, vec3(1.0), clamp(outer * 0.55 + inner * 0.65, 0.0, 1.0));
          float alpha = clamp(outer * 0.95 + ticks * 0.8 + inner * 0.9 + core + crossHair, 0.0, 1.0);
          if (alpha < 0.02) discard;
          gl_FragColor = vec4(col * 1.35, alpha);
        }
      `,
    });
    const beaconRing = new THREE.Mesh(bRingGeo, this.beaconRingMat);
    beaconRing.renderOrder = 20;
    this.beaconGroup.add(beaconRing);

    const bRingHoriz = new THREE.Mesh(bRingGeo, this.beaconRingMat);
    bRingHoriz.rotation.x = Math.PI * 0.5;
    bRingHoriz.scale.setScalar(0.88);
    bRingHoriz.renderOrder = 20;
    this.beaconGroup.add(bRingHoriz);

    const pillarGeo = new THREE.CylinderGeometry(0.18, 0.42, 16, 10, 1, true);
    this.beaconPillarMat = new THREE.MeshBasicMaterial({
      color: 0xb875ff,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    });
    const pillar = new THREE.Mesh(pillarGeo, this.beaconPillarMat);
    pillar.renderOrder = 19;
    this.beaconGroup.add(pillar);
    scene.add(this.beaconGroup);

    // Subtle spatial tether thread while holding Slow-Mo Aim
    this.beaconLineMat = new THREE.MeshBasicMaterial({
      color: 0xb875ff,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    });
    this.beaconLineMesh = new THREE.Mesh(this.threadGeo, this.beaconLineMat);
    this.beaconLineMesh.visible = false;
    this.beaconLineMesh.renderOrder = 18;
    scene.add(this.beaconLineMesh);

    // 2. Tactical Astral Afterimage Decoy (holographic arcane silhouette left behind on blink!)
    this.decoyGroup = new THREE.Group();
    this.decoyGroup.visible = false;

    this.decoyMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uFade: { value: 1.0 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        varying float vY;
        void main() {
          vY = position.y;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uFade;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        varying float vY;

        void main() {
          float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 1.75);
          float scan = 0.72 + 0.28 * sin(vY * 14.0 - uTime * 16.0);
          vec3 violet = vec3(0.72, 0.38, 1.0);
          vec3 cyan = vec3(0.36, 0.94, 1.0);
          vec3 col = mix(violet, cyan, clamp(fresnel * 0.9, 0.0, 1.0)) + vec3(0.45) * pow(fresnel, 3.0);
          float alpha = clamp((0.28 + fresnel * 0.85) * scan * uFade, 0.0, 0.92);
          if (alpha < 0.02) discard;
          gl_FragColor = vec4(col * 1.25, alpha);
        }
      `,
    });

    // Stylized floating mage robe + torso + hooded head silhouette
    const robe = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.35, 10, 1, true), this.decoyMat);
    robe.position.y = -0.35;
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.44, 0.9, 4, 8), this.decoyMat);
    torso.position.y = 0.25;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), this.decoyMat);
    head.position.y = 1.15;
    this.decoyGroup.add(robe, torso, head);

    this.decoyRingMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uFade: { value: 1.0 },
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
        uniform float uFade;
        varying vec2 vUv;
        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          float ang = atan(p.y, p.x);
          float ring = 1.0 - smoothstep(0.015, 0.055, abs(r - 0.8));
          float seg = smoothstep(0.2, 0.85, sin(ang * 6.0 + uTime * 5.0) * 0.5 + 0.5);
          float alpha = ring * (0.45 + 0.55 * seg) * uFade * 0.9;
          if (alpha < 0.02) discard;
          gl_FragColor = vec4(vec3(0.76, 0.52, 1.0) * 1.4, alpha);
        }
      `,
    });
    const decoyHalo = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.8), this.decoyRingMat);
    decoyHalo.rotation.x = Math.PI * 0.5;
    decoyHalo.position.y = -1.2;
    this.decoyGroup.add(decoyHalo);
    scene.add(this.decoyGroup);
  }

  public setBeaconPreview(
    visible: boolean,
    originPos: THREE.Vector3,
    targetPos: THREE.Vector3,
    mode: BlinkWarpMode,
    cameraPos: THREE.Vector3
  ): void {
    this.beaconGroup.visible = visible;
    this.beaconLineMesh.visible = visible;
    if (!visible) return;

    this.beaconGroup.position.copy(targetPos);
    const ringChild = this.beaconGroup.children[0];
    if (ringChild) {
      ringChild.lookAt(cameraPos);
    }

    // Color-code the 3D Portal Beacon by spatial maneuver!
    if (mode === 'ambush') {
      this.beaconRingMat.uniforms.uColorA.value.setHex(0xff3864);
      this.beaconRingMat.uniforms.uColorB.value.setHex(0xffd04a);
      this.beaconPillarMat.color.setHex(0xff4a6e);
      this.beaconLineMat.color.setHex(0xff6b84);
    } else if (mode === 'phase') {
      this.beaconRingMat.uniforms.uColorA.value.setHex(0x30ecff);
      this.beaconRingMat.uniforms.uColorB.value.setHex(0xc98aff);
      this.beaconPillarMat.color.setHex(0x46f0ff);
      this.beaconLineMat.color.setHex(0x52f2ff);
    } else {
      this.beaconRingMat.uniforms.uColorA.value.setHex(0xb875ff);
      this.beaconRingMat.uniforms.uColorB.value.setHex(0x5eeeff);
      this.beaconPillarMat.color.setHex(0xb875ff);
      this.beaconLineMat.color.setHex(0xb875ff);
    }

    const pulse = 1.0 + Math.sin(this.elapsed * 14.0) * 0.08;
    this.beaconGroup.scale.setScalar(pulse);

    // Connect origin -> beacon with crisp spatial fold line
    const dist = originPos.distanceTo(targetPos);
    if (dist > 1.5) {
      this.beaconLineMesh.position.copy(originPos).lerp(targetPos, 0.5);
      this.beaconLineMesh.lookAt(targetPos);
      this.beaconLineMesh.scale.set(0.65, 0.65, dist);
    } else {
      this.beaconLineMesh.visible = false;
    }
  }

  /**
   * Triggers the complete Dimensional Rift Warp VFX:
   * - Departure Rift tearing open at origin
   * - Arrival Rift tearing open at destination
   * - Spatial Snap Thread connecting both points
   * - Astral Afterimage Decoy left behind at origin to bait Boss homing attacks!
   */
  public spawnWarp(
    originPos: THREE.Vector3,
    destPos: THREE.Vector3,
    playerYaw: number,
    mode: BlinkWarpMode
  ): void {
    const colA = mode === 'ambush' ? 0xff3b68 : mode === 'phase' ? 0x35ecff : 0xb26bff;
    const colB = mode === 'ambush' ? 0xffd24a : 0x62f4ff;

    // 1. Departure & Arrival Dimensional Rift Portals
    this.spawnRift(originPos, colA, colB, 1.05);
    this.spawnRift(destPos, colB, colA, 1.22);

    // 2. Spatial Snap Thread linking origin -> destination
    const dist = originPos.distanceTo(destPos);
    if (dist > 1.5) {
      const tMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uProgress: { value: 0 },
          uColorA: { value: new THREE.Color(colA) },
          uColorB: { value: new THREE.Color(colB) },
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
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          varying vec2 vUv;

          void main() {
            float endFade = smoothstep(0.0, 0.14, vUv.y) * (1.0 - smoothstep(0.86, 1.0, vUv.y));
            float fade = 1.0 - smoothstep(0.15, 1.0, uProgress);
            vec3 col = mix(uColorA, uColorB, vUv.y);
            col = mix(col, vec3(1.0), 0.55);
            float alpha = endFade * fade * 0.92;
            if (alpha < 0.015) discard;
            gl_FragColor = vec4(col * 1.45, alpha);
          }
        `,
      });
      const tMesh = new THREE.Mesh(this.threadGeo, tMat);
      tMesh.position.copy(originPos).lerp(destPos, 0.5);
      tMesh.lookAt(destPos);
      tMesh.scale.set(2.4, 2.4, dist);
      this.scene.add(tMesh);
      this.threads.push({ mesh: tMesh, mat: tMat, age: 0, maxAge: 0.28 });
    }

    // 3. Spawn Tactical Astral Afterimage Decoy right at departure point!
    this.decoyActive = true;
    this.decoyTimer = this.decoyMaxLife;
    this.decoyPos.copy(originPos);
    this.decoyGroup.position.copy(originPos);
    this.decoyGroup.rotation.set(0, playerYaw, 0);
    this.decoyGroup.scale.setScalar(1.0);
    this.decoyGroup.visible = true;
    this.decoyMat.uniforms.uFade.value = 1.0;
    this.decoyRingMat.uniforms.uFade.value = 1.0;
  }

  private spawnRift(pos: THREE.Vector3, colAHex: number, colBHex: number, scale: number): void {
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color(colAHex) },
        uColorB: { value: new THREE.Color(colBHex) },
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
        uniform float uTime;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying vec2 vUv;

        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          // Sharp vertical dimensional tear opening wide then snapping shut!
          float openW = sin(clamp(uProgress * 3.14159, 0.0, 3.14159));
          float tearX = abs(p.x) / max(0.04, 0.14 + openW * 0.42);
          float tearY = abs(p.y);
          float tearShape = sqrt(tearX * tearX + tearY * tearY * 1.15);

          float coreTear = 1.0 - smoothstep(0.12, 0.52, tearShape);
          float rimTear = (1.0 - smoothstep(0.0, 0.18, abs(tearShape - 0.62))) * (1.0 - smoothstep(0.5, 1.0, tearY));

          // Secondary expanding spatial ring
          float r = length(p * vec2(1.0, 1.35));
          float ang = atan(p.y, p.x);
          float ringR = mix(0.22, 0.94, uProgress);
          float ring = (1.0 - smoothstep(0.0, 0.055, abs(r - ringR))) * (0.65 + 0.35 * sin(ang * 10.0 - uTime * 14.0));

          float fade = 1.0 - smoothstep(0.35, 1.0, uProgress);
          vec3 col = mix(uColorA, uColorB, clamp(tearY * 0.8 + 0.2, 0.0, 1.0));
          col = mix(col, vec3(1.0, 0.98, 1.0), clamp(coreTear * 1.15, 0.0, 1.0));

          float alpha = clamp((coreTear * 1.15 + rimTear * 0.95 + ring * 0.85) * fade, 0.0, 1.0);
          if (alpha < 0.015) discard;
          gl_FragColor = vec4(col * 1.4, alpha);
        }
      `,
    });

    const mesh = new THREE.Mesh(this.riftGeo, mat);
    mesh.position.copy(pos);
    mesh.scale.setScalar(scale);
    mesh.renderOrder = 16;
    this.scene.add(mesh);

    this.rifts.push({
      mesh,
      mat,
      age: 0,
      maxAge: 0.54,
      baseScale: scale,
    });
  }

  public getActiveDecoyPosition(): THREE.Vector3 | null {
    return this.decoyActive ? this.decoyPos : null;
  }

  /**
   * Called when an enemy homing bolt/fireball gets baited into hitting our Astral Afterimage Decoy!
   * Shatters the decoy into sparkling crystalline glass shards!
   */
  public shatterDecoy(): void {
    if (!this.decoyActive) return;
    const center = this.decoyPos.clone();
    this.decoyActive = false;
    this.decoyTimer = 0;
    this.decoyGroup.visible = false;

    this.spawnRift(center, 0xd49eff, 0x64f4ff, 0.95);

    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(this.shardGeo, this.shardMat);
      m.position.copy(center).add(
        new THREE.Vector3(
          (Math.random() - 0.5) * 1.6,
          (Math.random() - 0.5) * 2.2,
          (Math.random() - 0.5) * 1.6
        )
      );
      const s = 0.5 + Math.random() * 0.95;
      m.scale.set(s * 0.5, s * 1.5, s * 0.35);
      this.scene.add(m);

      const outDir = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() * 0.8 + 0.1,
        Math.random() - 0.5
      ).normalize();
      this.shards.push({
        mesh: m,
        vel: outDir.multiplyScalar(14 + Math.random() * 18),
        angVel: new THREE.Vector3(
          (Math.random() - 0.5) * 12,
          (Math.random() - 0.5) * 12,
          (Math.random() - 0.5) * 12
        ),
        age: 0,
        maxAge: 0.52 + Math.random() * 0.28,
      });
    }
  }

  public update(dt: number, cameraPos: THREE.Vector3): void {
    this.elapsed += dt;
    this.beaconRingMat.uniforms.uTime.value = this.elapsed;

    // 1. Update Dimensional Rift portals (billboard cleanly toward camera)
    for (let i = this.rifts.length - 1; i >= 0; i--) {
      const r = this.rifts[i];
      r.age += dt;
      const t = THREE.MathUtils.clamp(r.age / r.maxAge, 0, 1);
      r.mesh.lookAt(cameraPos);
      r.mat.uniforms.uProgress.value = t;
      r.mat.uniforms.uTime.value = this.elapsed;
      r.mesh.scale.setScalar(r.baseScale * (0.75 + Math.sin(t * Math.PI) * 0.45));

      if (r.age >= r.maxAge) {
        this.scene.remove(r.mesh);
        r.mat.dispose();
        this.rifts.splice(i, 1);
      }
    }

    // 2. Update Spatial Snap Threads
    for (let i = this.threads.length - 1; i >= 0; i--) {
      const th = this.threads[i];
      th.age += dt;
      const t = THREE.MathUtils.clamp(th.age / th.maxAge, 0, 1);
      th.mat.uniforms.uProgress.value = t;
      const pinch = Math.max(0.05, 1.0 - t * 0.92);
      th.mesh.scale.x = 2.4 * pinch;
      th.mesh.scale.y = 2.4 * pinch;

      if (th.age >= th.maxAge) {
        this.scene.remove(th.mesh);
        th.mat.dispose();
        this.threads.splice(i, 1);
      }
    }

    // 3. Update Astral Afterimage Decoy
    if (this.decoyActive) {
      this.decoyTimer -= dt;
      const fade = THREE.MathUtils.clamp(this.decoyTimer / 0.55, 0, 1);
      this.decoyMat.uniforms.uTime.value = this.elapsed;
      this.decoyMat.uniforms.uFade.value = fade;
      this.decoyRingMat.uniforms.uTime.value = this.elapsed;
      this.decoyRingMat.uniforms.uFade.value = fade;
      this.decoyGroup.position.y = this.decoyPos.y + Math.sin(this.elapsed * 5.0) * 0.16;

      if (this.decoyTimer <= 0) {
        this.decoyActive = false;
        this.decoyGroup.visible = false;
      }
    }

    // 4. Update Shatter Crystal Shards
    for (let i = this.shards.length - 1; i >= 0; i--) {
      const sh = this.shards[i];
      sh.age += dt;
      const t = THREE.MathUtils.clamp(sh.age / sh.maxAge, 0, 1);
      sh.mesh.position.addScaledVector(sh.vel, dt);
      sh.vel.multiplyScalar(Math.exp(-3.4 * dt));
      sh.mesh.rotation.x += sh.angVel.x * dt;
      sh.mesh.rotation.y += sh.angVel.y * dt;
      sh.mesh.rotation.z += sh.angVel.z * dt;
      sh.mesh.scale.multiplyScalar(1 - dt * 1.4);

      if (t >= 1) {
        this.scene.remove(sh.mesh);
        this.shards.splice(i, 1);
      }
    }
  }

  public reset(): void {
    this.beaconGroup.visible = false;
    this.beaconLineMesh.visible = false;
    this.decoyActive = false;
    this.decoyTimer = 0;
    this.decoyGroup.visible = false;

    for (const r of this.rifts) {
      this.scene.remove(r.mesh);
      r.mat.dispose();
    }
    this.rifts = [];
    for (const th of this.threads) {
      this.scene.remove(th.mesh);
      th.mat.dispose();
    }
    this.threads = [];
    for (const sh of this.shards) {
      this.scene.remove(sh.mesh);
    }
    this.shards = [];
  }
}

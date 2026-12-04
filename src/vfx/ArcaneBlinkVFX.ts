import * as THREE from 'three';

export type BlinkWarpMode = 'warp' | 'phase' | 'rooftop' | 'ambush';

interface ActiveRift {
  group: THREE.Group;
  coreMesh: THREE.Mesh;
  coreMat: THREE.ShaderMaterial;
  ringMesh: THREE.Mesh;
  ringMat: THREE.ShaderMaterial;
  age: number;
  maxAge: number;
  baseScale: number;
}

interface ActiveLightningThread {
  line: THREE.Line;
  mat: THREE.LineBasicMaterial;
  age: number;
  maxAge: number;
}

interface AfterimageGhost {
  group: THREE.Group;
  mat: THREE.ShaderMaterial;
  delay: number;
  age: number;
  maxAge: number;
}

interface WarpSpark {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  angVel: THREE.Vector3;
  age: number;
  maxAge: number;
  startScale: number;
}

/**
 * High-Craft Anime Dimensional Folding VFX for ARCANE BLINK:
 * 1. Colossal Reality Fracture Portals (18m-24m lightning-rimmed dimensional tears + expanding distortion rings)
 * 2. 5-Ghost High-Speed Astral Afterimage Chain trailing along the exact warp flight path!
 * 3. Triple Jagged Spatial Lightning Ribbons + 32 Crystalline Space Shards bursting along the fold!
 * 4. Tactical Astral Afterimage Decoy with orbiting arcane halo that baits & shatters Boss homing attacks!
 * 5. Mode-tinted 3D Slow-Mo Spatial Portal Beacon (Violet=Warp, Cyan=Phase-Through, Crimson-Gold=Boss Ambush)
 */
export class ArcaneBlinkVFX {
  private scene: THREE.Scene;
  private elapsed = 0;

  private rifts: ActiveRift[] = [];
  private threads: ActiveLightningThread[] = [];
  private ghosts: AfterimageGhost[] = [];
  private sparks: WarpSpark[] = [];

  private riftPlaneGeo: THREE.PlaneGeometry;
  private ringPlaneGeo: THREE.PlaneGeometry;
  private shardGeo: THREE.OctahedronGeometry;
  private shardMatViolet: THREE.MeshBasicMaterial;
  private shardMatCyan: THREE.MeshBasicMaterial;
  private ghostRobeGeo: THREE.ConeGeometry;
  private ghostTorsoGeo: THREE.CapsuleGeometry;
  private ghostHeadGeo: THREE.SphereGeometry;

  // Live 3D Slow-Mo Portal Beacon
  private beaconGroup: THREE.Group;
  private beaconRingMat: THREE.ShaderMaterial;
  private beaconPillarMat: THREE.MeshBasicMaterial;
  private beaconLineMesh: THREE.Mesh;
  private beaconLineMat: THREE.MeshBasicMaterial;

  // Active Tactical Astral Afterimage Decoy (at departure point!)
  private decoyGroup: THREE.Group;
  private decoyMat: THREE.ShaderMaterial;
  private decoyRingMat: THREE.ShaderMaterial;
  private decoyActive = false;
  private decoyTimer = 0;
  private readonly decoyMaxLife = 2.8;
  public readonly decoyPos = new THREE.Vector3();

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.riftPlaneGeo = new THREE.PlaneGeometry(18, 26);
    this.ringPlaneGeo = new THREE.PlaneGeometry(34, 34);
    this.shardGeo = new THREE.OctahedronGeometry(0.55, 0);
    this.shardMatViolet = new THREE.MeshBasicMaterial({
      color: 0xd9a6ff,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.shardMatCyan = new THREE.MeshBasicMaterial({
      color: 0x72f6ff,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    // Shared stylized flying mage silhouette parts for the 5-Ghost Afterimage Chain & Decoy
    this.ghostRobeGeo = new THREE.ConeGeometry(1.05, 2.55, 10, 1, true);
    this.ghostTorsoGeo = new THREE.CapsuleGeometry(0.46, 0.95, 4, 8);
    this.ghostHeadGeo = new THREE.SphereGeometry(0.36, 10, 8);

    // 1. Live Slow-Mo 3D Spatial Portal Beacon
    this.beaconGroup = new THREE.Group();
    this.beaconGroup.visible = false;

    const bRingGeo = new THREE.PlaneGeometry(14, 14);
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

          float outer = 1.0 - smoothstep(0.014, 0.055, abs(r - 0.84));
          float ticks = (1.0 - smoothstep(0.01, 0.04, abs(r - 0.68))) * smoothstep(0.2, 0.85, sin(ang * 10.0 - uTime * 9.0) * 0.5 + 0.5);
          float inner = 1.0 - smoothstep(0.01, 0.045, abs(r - 0.42));
          float diamond = 1.0 - smoothstep(0.01, 0.038, abs((abs(p.x) + abs(p.y)) - 0.58));
          float core = (1.0 - smoothstep(0.0, 0.3, r)) * 0.62;

          vec3 col = mix(uColorA, uColorB, 0.5 + 0.5 * sin(ang * 3.0 + uTime * 6.0));
          col = mix(col, vec3(1.0), clamp(outer * 0.6 + inner * 0.7 + diamond * 0.45, 0.0, 1.0));
          float alpha = clamp(outer + ticks * 0.85 + inner * 0.9 + diamond * 0.65 + core, 0.0, 1.0);
          if (alpha < 0.02) discard;
          gl_FragColor = vec4(col * 1.45, alpha);
        }
      `,
    });
    const beaconRing = new THREE.Mesh(bRingGeo, this.beaconRingMat);
    beaconRing.renderOrder = 21;
    this.beaconGroup.add(beaconRing);

    const bRingHoriz = new THREE.Mesh(bRingGeo, this.beaconRingMat);
    bRingHoriz.rotation.x = Math.PI * 0.5;
    bRingHoriz.scale.setScalar(0.92);
    bRingHoriz.renderOrder = 21;
    this.beaconGroup.add(bRingHoriz);

    const pillarGeo = new THREE.CylinderGeometry(0.22, 0.55, 24, 10, 1, true);
    this.beaconPillarMat = new THREE.MeshBasicMaterial({
      color: 0xb875ff,
      transparent: true,
      opacity: 0.48,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    });
    const pillar = new THREE.Mesh(pillarGeo, this.beaconPillarMat);
    pillar.renderOrder = 20;
    this.beaconGroup.add(pillar);
    scene.add(this.beaconGroup);

    const tetherGeo = new THREE.CylinderGeometry(0.22, 0.22, 1.0, 8, 1, true);
    tetherGeo.rotateX(Math.PI * 0.5);
    this.beaconLineMat = new THREE.MeshBasicMaterial({
      color: 0xb875ff,
      transparent: true,
      opacity: 0.44,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    });
    this.beaconLineMesh = new THREE.Mesh(tetherGeo, this.beaconLineMat);
    this.beaconLineMesh.visible = false;
    this.beaconLineMesh.renderOrder = 19;
    scene.add(this.beaconLineMesh);

    // 2. Tactical Astral Afterimage Decoy
    this.decoyGroup = new THREE.Group();
    this.decoyGroup.visible = false;
    this.decoyMat = this.createHologramMat(0xb66bff, 0x52f2ff);
    const robe = new THREE.Mesh(this.ghostRobeGeo, this.decoyMat);
    robe.position.y = -0.35;
    const torso = new THREE.Mesh(this.ghostTorsoGeo, this.decoyMat);
    torso.position.y = 0.28;
    const head = new THREE.Mesh(this.ghostHeadGeo, this.decoyMat);
    head.position.y = 1.22;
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
          float r1 = 1.0 - smoothstep(0.012, 0.052, abs(r - 0.84));
          float r2 = 1.0 - smoothstep(0.01, 0.04, abs(r - 0.56));
          float seg = smoothstep(0.18, 0.86, sin(ang * 8.0 + uTime * 7.5) * 0.5 + 0.5);
          float alpha = (r1 * (0.5 + 0.5 * seg) + r2 * 0.65) * uFade * 0.95;
          if (alpha < 0.02) discard;
          vec3 col = mix(vec3(0.76, 0.45, 1.0), vec3(0.42, 0.96, 1.0), seg);
          gl_FragColor = vec4(col * 1.5, alpha);
        }
      `,
    });
    const decoyHalo = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 5.6), this.decoyRingMat);
    decoyHalo.rotation.x = Math.PI * 0.5;
    decoyHalo.position.y = -1.25;
    this.decoyGroup.add(decoyHalo);
    scene.add(this.decoyGroup);
  }

  private createHologramMat(colAHex: number, colBHex: number): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uFade: { value: 1.0 },
        uColorA: { value: new THREE.Color(colAHex) },
        uColorB: { value: new THREE.Color(colBHex) },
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
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        varying float vY;

        void main() {
          float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 1.55);
          float scan = 0.72 + 0.28 * sin(vY * 16.0 - uTime * 22.0);
          vec3 col = mix(uColorA, uColorB, clamp(fresnel * 0.95, 0.0, 1.0)) + vec3(0.65) * pow(fresnel, 2.6);
          float alpha = clamp((0.32 + fresnel * 0.9) * scan * uFade, 0.0, 0.96);
          if (alpha < 0.02) discard;
          gl_FragColor = vec4(col * 1.45, alpha);
        }
      `,
    });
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

    if (mode === 'ambush') {
      this.beaconRingMat.uniforms.uColorA.value.setHex(0xff3060);
      this.beaconRingMat.uniforms.uColorB.value.setHex(0xffd64a);
      this.beaconPillarMat.color.setHex(0xff426a);
      this.beaconLineMat.color.setHex(0xff6b88);
    } else if (mode === 'phase') {
      this.beaconRingMat.uniforms.uColorA.value.setHex(0x28f2ff);
      this.beaconRingMat.uniforms.uColorB.value.setHex(0xd08aff);
      this.beaconPillarMat.color.setHex(0x46f4ff);
      this.beaconLineMat.color.setHex(0x52f2ff);
    } else {
      this.beaconRingMat.uniforms.uColorA.value.setHex(0xc078ff);
      this.beaconRingMat.uniforms.uColorB.value.setHex(0x5eeeff);
      this.beaconPillarMat.color.setHex(0xc078ff);
      this.beaconLineMat.color.setHex(0xc078ff);
    }

    const pulse = 1.0 + Math.sin(this.elapsed * 16.0) * 0.1;
    this.beaconGroup.scale.setScalar(pulse);

    const dist = originPos.distanceTo(targetPos);
    if (dist > 1.5) {
      this.beaconLineMesh.position.copy(originPos).lerp(targetPos, 0.5);
      this.beaconLineMesh.lookAt(targetPos);
      this.beaconLineMesh.scale.set(0.85, 0.85, dist);
    } else {
      this.beaconLineMesh.visible = false;
    }
  }

  /**
   * Fires the full high-craft Dimensional Collapse Blink VFX:
   * - Colossal Reality Fracture Portals at origin & destination
   * - 5-Ghost Afterimage Chain leaning along exact warp direction!
   * - 3 Jagged Spatial Lightning Threads spanning the entire warp!
   * - 32 Crystalline Space Shards bursting at departure & arrival!
   * - Persistent Tactical Astral Decoy at origin!
   */
  public spawnWarp(
    originPos: THREE.Vector3,
    destPos: THREE.Vector3,
    playerYaw: number,
    mode: BlinkWarpMode
  ): void {
    const colA = mode === 'ambush' ? 0xff2e62 : mode === 'phase' ? 0x26f0ff : 0xb462ff;
    const colB = mode === 'ambush' ? 0xffd24a : 0x62f4ff;
    const travelVec = destPos.clone().sub(originPos);
    const travelDist = travelVec.length();
    const travelDir = travelDist > 0.1 ? travelVec.clone().divideScalar(travelDist) : new THREE.Vector3(0, 0, -1);

    // 1. Colossal Reality Fracture Portals at Origin & Arrival
    this.spawnFracturePortal(originPos, colA, colB, 1.05);
    this.spawnFracturePortal(destPos, colB, colA, mode === 'ambush' ? 1.4 : 1.25);

    // 2. Triple Jagged Dimensional Lightning Ribbons spanning origin -> dest!
    if (travelDist > 2.0) {
      const rightAxis = new THREE.Vector3().crossVectors(travelDir, new THREE.Vector3(0, 1, 0));
      if (rightAxis.lengthSq() < 0.01) rightAxis.set(1, 0, 0);
      rightAxis.normalize();
      const upAxis = new THREE.Vector3().crossVectors(rightAxis, travelDir).normalize();

      const ribbonColors = [0xffffff, colA, colB];
      for (let r = 0; r < 3; r++) {
        const segs = 14;
        const pts: THREE.Vector3[] = [];
        for (let s = 0; s <= segs; s++) {
          const t = s / segs;
          const p = originPos.clone().lerp(destPos, t);
          if (s > 0 && s < segs) {
            const amp = (r === 0 ? 1.1 : 2.8) * Math.sin(t * Math.PI);
            p.addScaledVector(rightAxis, (Math.random() - 0.5) * 2 * amp);
            p.addScaledVector(upAxis, (Math.random() - 0.5) * 2 * amp);
          }
          pts.push(p);
        }
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        const mat = new THREE.LineBasicMaterial({
          color: ribbonColors[r],
          transparent: true,
          opacity: r === 0 ? 1.0 : 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const line = new THREE.Line(geo, mat);
        line.renderOrder = 17;
        this.scene.add(line);
        this.threads.push({ line, mat, age: 0, maxAge: 0.34 + r * 0.07 });
      }
    }

    // 3. 5-Ghost High-Speed Astral Afterimage Chain along the warp path!
    if (travelDist > 8.0) {
      const ghostFractions = [0.18, 0.36, 0.54, 0.72, 0.88];
      const tiltQuat = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(travelDir.x * 0.35, 1, travelDir.z * 0.35).normalize()
      );
      for (let i = 0; i < ghostFractions.length; i++) {
        const gMat = this.createHologramMat(colA, colB);
        const grp = new THREE.Group();
        const rM = new THREE.Mesh(this.ghostRobeGeo, gMat);
        rM.position.y = -0.35;
        const tM = new THREE.Mesh(this.ghostTorsoGeo, gMat);
        tM.position.y = 0.28;
        const hM = new THREE.Mesh(this.ghostHeadGeo, gMat);
        hM.position.y = 1.22;
        grp.add(rM, tM, hM);
        grp.position.copy(originPos).lerp(destPos, ghostFractions[i]);
        grp.quaternion.copy(tiltQuat);
        grp.rotateY(playerYaw);
        grp.scale.setScalar(1.05 + i * 0.04);
        grp.visible = false;
        this.scene.add(grp);
        this.ghosts.push({
          group: grp,
          mat: gMat,
          delay: i * 0.022,
          age: 0,
          maxAge: 0.42 + i * 0.04,
        });
      }
    }

    // 4. 32 Crystalline Space Shards bursting at Departure & Arrival!
    this.spawnSpaceShardBurst(originPos, travelDir, 14, colA);
    this.spawnSpaceShardBurst(destPos, travelDir.clone().negate(), 18, colB);

    // 5. Persistent Tactical Astral Afterimage Decoy at Departure Point!
    this.decoyActive = true;
    this.decoyTimer = this.decoyMaxLife;
    this.decoyPos.copy(originPos);
    this.decoyGroup.position.copy(originPos);
    this.decoyGroup.rotation.set(0, playerYaw, 0);
    this.decoyGroup.scale.setScalar(1.12);
    this.decoyGroup.visible = true;
    this.decoyMat.uniforms.uColorA.value.setHex(colA);
    this.decoyMat.uniforms.uColorB.value.setHex(colB);
    this.decoyMat.uniforms.uFade.value = 1.0;
    this.decoyRingMat.uniforms.uFade.value = 1.0;
  }

  private spawnFracturePortal(pos: THREE.Vector3, colAHex: number, colBHex: number, scale: number): void {
    const group = new THREE.Group();
    group.position.copy(pos);

    // Layer A: Vertical Jagged Reality Tear with Void Core & Electric Rim
    const coreMat = new THREE.ShaderMaterial({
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
          // Rapidly rip open wide then pinch violently shut like shattered reality!
          float openW = sin(clamp(pow(uProgress, 0.72) * 3.14159, 0.0, 3.14159));
          float jag = sin(p.y * 26.0 + uTime * 28.0) * 0.055 + sin(p.y * 54.0 - uTime * 36.0) * 0.028;
          float tearX = abs(p.x + jag) / max(0.035, 0.1 + openW * 0.48);
          float tearY = abs(p.y);
          float shape = sqrt(tearX * tearX + tearY * tearY * 1.08);

          float coreBlaze = 1.0 - smoothstep(0.05, 0.42, shape);
          float elecRim = (1.0 - smoothstep(0.0, 0.22, abs(shape - 0.56))) * (1.0 - smoothstep(0.55, 1.0, tearY));
          float halo = (1.0 - smoothstep(0.2, 0.98, shape)) * 0.65;

          // Starburst flare rays at center of the tear
          float ang = atan(p.y, p.x);
          float rays = pow(max(0.0, sin(ang * 6.0 + uTime * 8.0) * 0.5 + 0.5), 4.0) * (1.0 - smoothstep(0.1, 0.92, length(p)));

          float fade = 1.0 - smoothstep(0.45, 1.0, uProgress);
          vec3 col = mix(uColorA, uColorB, clamp(tearY * 0.75 + 0.25, 0.0, 1.0));
          col = mix(col, vec3(1.0, 0.98, 1.0), clamp(coreBlaze * 1.2 + elecRim * 0.55, 0.0, 1.0));

          float alpha = clamp((coreBlaze * 1.25 + elecRim * 1.05 + halo + rays * 0.75) * fade, 0.0, 1.0);
          if (alpha < 0.015) discard;
          gl_FragColor = vec4(col * 1.6, alpha);
        }
      `,
    });
    const coreMesh = new THREE.Mesh(this.riftPlaneGeo, coreMat);
    coreMesh.renderOrder = 18;
    group.add(coreMesh);

    // Layer B: Expanding Dimensional Shock-Ripple Ring (34m!)
    const ringMat = new THREE.ShaderMaterial({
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
          float r = length(p);
          float ang = atan(p.y, p.x);

          float expR = mix(0.12, 0.94, 1.0 - pow(1.0 - uProgress, 2.5));
          float ring1 = 1.0 - smoothstep(0.0, mix(0.06, 0.022, uProgress), abs(r - expR));
          float ring2 = (1.0 - smoothstep(0.0, 0.028, abs(r - expR * 0.76))) * 0.6;
          float shardArc = smoothstep(0.25, 0.9, sin(ang * 12.0 - uTime * 16.0) * 0.5 + 0.5);

          float fade = (1.0 - smoothstep(0.22, 1.0, uProgress)) * smoothstep(0.0, 0.08, uProgress);
          vec3 col = mix(uColorA, uColorB, shardArc);
          col = mix(col, vec3(1.0), ring1 * 0.45);
          float alpha = clamp((ring1 * (0.65 + 0.35 * shardArc) + ring2) * fade, 0.0, 1.0);
          if (alpha < 0.015) discard;
          gl_FragColor = vec4(col * 1.45, alpha);
        }
      `,
    });
    const ringMesh = new THREE.Mesh(this.ringPlaneGeo, ringMat);
    ringMesh.renderOrder = 17;
    group.add(ringMesh);

    this.scene.add(group);
    this.rifts.push({
      group,
      coreMesh,
      coreMat,
      ringMesh,
      ringMat,
      age: 0,
      maxAge: 0.62,
      baseScale: scale,
    });
  }

  private spawnSpaceShardBurst(center: THREE.Vector3, biasDir: THREE.Vector3, count: number, colorHex: number): void {
    const useCyan = (colorHex & 0xff) > 0xe0 && ((colorHex >> 8) & 0xff) > 0xb0;
    const mat = useCyan ? this.shardMatCyan : this.shardMatViolet;

    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(this.shardGeo, mat);
      m.position.copy(center).add(
        new THREE.Vector3(
          (Math.random() - 0.5) * 4.2,
          (Math.random() - 0.5) * 5.2,
          (Math.random() - 0.5) * 4.2
        )
      );
      const s = 0.55 + Math.random() * 1.25;
      m.scale.set(s * 0.42, s * 1.85, s * 0.32);
      this.scene.add(m);

      const dir = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5
      )
        .normalize()
        .addScaledVector(biasDir, 0.55)
        .normalize();

      this.sparks.push({
        mesh: m,
        vel: dir.multiplyScalar(18 + Math.random() * 28),
        angVel: new THREE.Vector3(
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 15
        ),
        age: 0,
        maxAge: 0.48 + Math.random() * 0.34,
        startScale: s,
      });
    }
  }

  public getActiveDecoyPosition(): THREE.Vector3 | null {
    return this.decoyActive ? this.decoyPos : null;
  }

  public shatterDecoy(): void {
    if (!this.decoyActive) return;
    const center = this.decoyPos.clone();
    this.decoyActive = false;
    this.decoyTimer = 0;
    this.decoyGroup.visible = false;

    this.spawnFracturePortal(center, 0xd49eff, 0x64f4ff, 0.9);
    this.spawnSpaceShardBurst(center, new THREE.Vector3(0, 1, 0), 22, 0xd49eff);
  }

  public update(dt: number, cameraPos: THREE.Vector3): void {
    this.elapsed += dt;
    this.beaconRingMat.uniforms.uTime.value = this.elapsed;

    // 1. Update Reality Fracture Portals
    for (let i = this.rifts.length - 1; i >= 0; i--) {
      const r = this.rifts[i];
      r.age += dt;
      const t = THREE.MathUtils.clamp(r.age / r.maxAge, 0, 1);
      r.group.lookAt(cameraPos);
      r.coreMat.uniforms.uProgress.value = t;
      r.coreMat.uniforms.uTime.value = this.elapsed;
      r.ringMat.uniforms.uProgress.value = t;
      r.ringMat.uniforms.uTime.value = this.elapsed;
      r.group.scale.setScalar(r.baseScale * (0.85 + Math.sin(t * Math.PI) * 0.38));

      if (r.age >= r.maxAge) {
        this.scene.remove(r.group);
        r.coreMat.dispose();
        r.ringMat.dispose();
        this.rifts.splice(i, 1);
      }
    }

    // 2. Update Jagged Lightning Ribbons
    for (let i = this.threads.length - 1; i >= 0; i--) {
      const th = this.threads[i];
      th.age += dt;
      const t = THREE.MathUtils.clamp(th.age / th.maxAge, 0, 1);
      th.mat.opacity = (1 - t) * (0.65 + 0.35 * Math.sin(this.elapsed * 90 + i * 3));
      if (th.age >= th.maxAge) {
        this.scene.remove(th.line);
        th.line.geometry.dispose();
        th.mat.dispose();
        this.threads.splice(i, 1);
      }
    }

    // 3. Update 5-Ghost Astral Afterimage Chain
    for (let i = this.ghosts.length - 1; i >= 0; i--) {
      const g = this.ghosts[i];
      if (g.delay > 0) {
        g.delay -= dt;
        continue;
      }
      g.group.visible = true;
      g.age += dt;
      const t = THREE.MathUtils.clamp(g.age / g.maxAge, 0, 1);
      g.mat.uniforms.uTime.value = this.elapsed;
      g.mat.uniforms.uFade.value = Math.pow(1 - t, 1.35);
      g.group.position.y += dt * 1.4;
      if (t >= 1) {
        this.scene.remove(g.group);
        g.mat.dispose();
        this.ghosts.splice(i, 1);
      }
    }

    // 4. Update Tactical Astral Decoy
    if (this.decoyActive) {
      this.decoyTimer -= dt;
      const fade = THREE.MathUtils.clamp(this.decoyTimer / 0.65, 0, 1);
      this.decoyMat.uniforms.uTime.value = this.elapsed;
      this.decoyMat.uniforms.uFade.value = fade;
      this.decoyRingMat.uniforms.uTime.value = this.elapsed;
      this.decoyRingMat.uniforms.uFade.value = fade;
      this.decoyGroup.position.y = this.decoyPos.y + Math.sin(this.elapsed * 5.4) * 0.2;
      if (this.decoyTimer <= 0) {
        this.decoyActive = false;
        this.decoyGroup.visible = false;
      }
    }

    // 5. Update Crystalline Space Shards
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const sp = this.sparks[i];
      sp.age += dt;
      const t = THREE.MathUtils.clamp(sp.age / sp.maxAge, 0, 1);
      sp.mesh.position.addScaledVector(sp.vel, dt);
      sp.vel.multiplyScalar(Math.exp(-3.8 * dt));
      sp.mesh.rotation.x += sp.angVel.x * dt;
      sp.mesh.rotation.y += sp.angVel.y * dt;
      sp.mesh.rotation.z += sp.angVel.z * dt;
      const s = sp.startScale * (1 - t * 0.88);
      sp.mesh.scale.set(s * 0.42, s * 1.85, s * 0.32);

      if (t >= 1) {
        this.scene.remove(sp.mesh);
        this.sparks.splice(i, 1);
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
      this.scene.remove(r.group);
      r.coreMat.dispose();
      r.ringMat.dispose();
    }
    this.rifts = [];
    for (const th of this.threads) {
      this.scene.remove(th.line);
      th.line.geometry.dispose();
      th.mat.dispose();
    }
    this.threads = [];
    for (const g of this.ghosts) {
      this.scene.remove(g.group);
      g.mat.dispose();
    }
    this.ghosts = [];
    for (const sp of this.sparks) {
      this.scene.remove(sp.mesh);
    }
    this.sparks = [];
  }
}

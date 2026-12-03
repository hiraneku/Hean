import * as THREE from 'three';

export type SigilPalette = 'gold' | 'cyan' | 'crimson';

const PALETTE_COLORS: Record<SigilPalette, { primary: number; secondary: number }> = {
  gold: { primary: 0xffc64b, secondary: 0xff5a1f },
  cyan: { primary: 0x7ef2ff, secondary: 0x268cff },
  crimson: { primary: 0xff5238, secondary: 0xffd166 },
};

export class ArcaneSigil {
  public readonly mesh: THREE.Mesh;
  private material: THREE.ShaderMaterial;
  private time = 0;

  constructor(palette: SigilPalette = 'gold', initialRadius = 4.5) {
    const colors = PALETTE_COLORS[palette];

    this.material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 1.0 },
        uCharge: { value: 0.0 },
        uPrimary: { value: new THREE.Color(colors.primary) },
        uSecondary: { value: new THREE.Color(colors.secondary) },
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
        uniform float uOpacity;
        uniform float uCharge;
        uniform vec3 uPrimary;
        uniform vec3 uSecondary;
        varying vec2 vUv;

        const float PI = 3.14159265359;

        mat2 rot2(float a) {
          float s = sin(a), c = cos(a);
          return mat2(c, -s, s, c);
        }

        float ring(float r, float radius, float width) {
          return smoothstep(width, 0.0, abs(r - radius));
        }

        float polygonDist(vec2 p, int n) {
          float a = atan(p.y, p.x) + PI;
          float seg = 2.0 * PI / float(n);
          return cos(floor(0.5 + a / seg) * seg - a) * length(p);
        }

        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r > 1.0) discard;

          float spin = uTime * (1.1 + uCharge * 2.4);
          vec2 p1 = rot2(spin) * p;
          vec2 p2 = rot2(-spin * 0.72) * p;

          float ang1 = atan(p1.y, p1.x);
          float ang2 = atan(p2.y, p2.x);

          // Outer double arcane rings
          float pattern = 0.0;
          pattern += ring(r, 0.90, 0.028) * 1.25;
          pattern += ring(r, 0.81, 0.018) * 0.95;
          pattern += ring(r, 0.62, 0.022) * 1.1;
          pattern += ring(r, 0.42, 0.018) * 0.9;

          // Ornate rune glyphs band between r=0.63 and r=0.80
          float runeBand = smoothstep(0.63, 0.65, r) * (1.0 - smoothstep(0.78, 0.80, r));
          float runeSector = fract((ang1 + PI) / (2.0 * PI) * 24.0);
          float runeStroke = smoothstep(0.22, 0.32, runeSector) * (1.0 - smoothstep(0.68, 0.78, runeSector));
          float runeBars = step(0.45, sin(ang1 * 48.0) * cos(r * 75.0));
          pattern += runeBand * (runeStroke * 0.65 + runeBars * 0.55);

          // Rotating interlocking hexagram (2 triangles)
          float tri1 = smoothstep(0.024, 0.0, abs(polygonDist(p1, 3) - 0.36));
          float tri2 = smoothstep(0.024, 0.0, abs(polygonDist(rot2(PI) * p1, 3) - 0.36));
          pattern += (tri1 + tri2) * 0.85 * step(r, 0.82);

          // Inner octagon
          float oct = smoothstep(0.02, 0.0, abs(polygonDist(p2, 8) - 0.56));
          pattern += oct * 0.7;

          // Radial ticks along outer ring
          float ticks = smoothstep(0.82, 0.84, r) * (1.0 - smoothstep(0.89, 0.90, r));
          float tickSpokes = smoothstep(0.75, 0.92, abs(cos(ang2 * 16.0)));
          pattern += ticks * tickSpokes * 1.1;

          // Blazing arcane core charge glow
          float coreGlow = exp(-r * (5.2 - uCharge * 2.5)) * (0.55 + uCharge * 1.75);
          float halo = exp(-abs(r - 0.72) * 8.0) * 0.35;

          vec3 col = mix(uSecondary, uPrimary, clamp(pattern * 0.8 + coreGlow * 0.5, 0.0, 1.0));
          col += vec3(1.0, 0.98, 0.9) * (coreGlow * 0.95 + smoothstep(1.2, 2.2, pattern) * 0.7);

          float intensity = (1.15 + uCharge * 1.35);
          float alpha = clamp((pattern + coreGlow + halo) * uOpacity, 0.0, 1.0);
          alpha *= (1.0 - smoothstep(0.92, 1.0, r));

          gl_FragColor = vec4(col * intensity, alpha);
        }
      `,
    });

    const geo = new THREE.PlaneGeometry(initialRadius * 2, initialRadius * 2);
    this.mesh = new THREE.Mesh(geo, this.material);
    this.mesh.renderOrder = 8;
  }

  public setPalette(palette: SigilPalette): void {
    const colors = PALETTE_COLORS[palette];
    this.material.uniforms.uPrimary.value.setHex(colors.primary);
    this.material.uniforms.uSecondary.value.setHex(colors.secondary);
  }

  public setCharge(charge: number): void {
    this.material.uniforms.uCharge.value = THREE.MathUtils.clamp(charge, 0, 1);
  }

  public setOpacity(opacity: number): void {
    this.material.uniforms.uOpacity.value = THREE.MathUtils.clamp(opacity, 0, 1);
    this.mesh.visible = opacity > 0.01;
  }

  public update(dt: number): void {
    this.time += dt;
    this.material.uniforms.uTime.value = this.time;
  }

  public dispose(): void {
    this.mesh.geometry.dispose();
    this.material.dispose();
  }
}

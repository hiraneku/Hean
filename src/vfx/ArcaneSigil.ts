import * as THREE from 'three';

export type SigilPalette = 'gold' | 'cyan' | 'crimson' | 'violet';

const PALETTE_COLORS: Record<SigilPalette, { primary: number; secondary: number; accent: number }> = {
  gold: { primary: 0xffe48a, secondary: 0xff621a, accent: 0xff5fa8 },
  cyan: { primary: 0x9cf7ff, secondary: 0x1e96ff, accent: 0xffffff },
  crimson: { primary: 0xff6e42, secondary: 0xffc84a, accent: 0xff3c8a },
  violet: { primary: 0xd59cff, secondary: 0x6b38ff, accent: 0x8ef5ff },
};

const SIGIL_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * High-Definition Ornate Multi-Layer Anime Magic Circle Shader
 * (Matches reference2.mp4 f240-f273 & reference.mp4 f88-f156!)
 * - Crisp calligraphic rune glyphs in two counter-rotating bands
 * - Interlocking hexagram + 12-point celestial star + 6 orbiting vertex sub-circles
 * - Luminous HDR bloom core + magenta-gold charge compression halo!
 */
const SIGIL_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uCharge;
  uniform vec2 uCoreWindow;
  uniform vec3 uPrimary;
  uniform vec3 uSecondary;
  uniform vec3 uAccent;
  varying vec2 vUv;

  const float PI = 3.14159265359;
  const float TAU = 6.28318530718;

  mat2 rot2(float a) {
    float s = sin(a), c = cos(a);
    return mat2(c, -s, s, c);
  }

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  float ring(float r, float radius, float width) {
    return 1.0 - smoothstep(width * 0.15, width, abs(r - radius));
  }

  float polygonDist(vec2 p, int n) {
    float a = atan(p.y, p.x) + PI;
    float seg = TAU / float(n);
    return cos(floor(0.5 + a / seg) * seg - a) * length(p);
  }

  // Crisp procedural calligraphic rune glyph inside each angular cell (mobile-safe smoothstep!)
  float runeGlyph(vec2 cellUv, float id) {
    float h1 = hash11(id * 1.37 + 3.1);
    float h2 = hash11(id * 2.91 + 7.7);
    float h3 = hash11(id * 5.13 + 1.9);

    vec2 c = cellUv * 2.0 - 1.0; // -1..1
    float g = 0.0;
    // Vertical spine stroke
    g = max(g, (1.0 - smoothstep(0.05, 0.16, abs(c.x - (h1 - 0.5) * 0.5))) * step(abs(c.y), 0.78));
    // Diagonal slash
    float d1 = abs((c.x * (h2 > 0.5 ? 1.0 : -1.0)) + c.y * 0.85 - (h3 - 0.5) * 0.45);
    g = max(g, (1.0 - smoothstep(0.05, 0.16, d1)) * step(length(c), 0.84));
    // Horizontal cross-bar or serif
    float barY = (h2 - 0.5) * 0.9;
    g = max(g, (1.0 - smoothstep(0.05, 0.15, abs(c.y - barY))) * step(abs(c.x), 0.65));
    // Secondary arc/dot accent
    if (h3 > 0.45) {
      g = max(g, 1.0 - smoothstep(0.06, 0.18, abs(length(c - vec2(0.0, (h1 - 0.5) * 0.6)) - 0.34)));
    }
    return g;
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float coreView = mix(1.0, smoothstep(uCoreWindow.x * .84, uCoreWindow.x * 1.18, r), uCoreWindow.y);
    if (coreView < .006) discard;

    float spin = uTime * (0.95 + uCharge * 2.6);
    vec2 p1 = rot2(spin) * p;
    vec2 p2 = rot2(-spin * 0.68) * p;
    vec2 p3 = rot2(spin * 1.45) * p;

    float ang1 = atan(p1.y, p1.x);
    float ang2 = atan(p2.y, p2.x);

    // 1. Crisp multi-ring concentric arcane frame
    float frame = 0.0;
    frame += ring(r, 0.92, 0.018) * 1.35;
    frame += ring(r, 0.86, 0.011) * 0.95;
    frame += ring(r, 0.69, 0.016) * 1.25;
    frame += ring(r, 0.63, 0.010) * 0.85;
    frame += ring(r, 0.41, 0.014) * 1.15;
    frame += ring(r, 0.24, 0.010) * 0.9;

    // 2. Outer ornate calligraphic rune band (r: 0.71..0.84, 24 distinct runes!)
    float outerBand = smoothstep(0.70, 0.72, r) * (1.0 - smoothstep(0.83, 0.85, r));
    if (outerBand > 0.01) {
      float normA = (ang1 + PI) / TAU * 24.0;
      float id = floor(normA);
      vec2 cell = vec2(fract(normA), (r - 0.71) / 0.13);
      frame += outerBand * runeGlyph(cell, id) * 1.15;
    }

    // 3. Inner counter-rotating arcane glyph band (r: 0.44..0.59, 12 runes!)
    float innerBand = smoothstep(0.43, 0.45, r) * (1.0 - smoothstep(0.58, 0.60, r));
    if (innerBand > 0.01) {
      float normA2 = (ang2 + PI) / TAU * 12.0;
      float id2 = floor(normA2) + 40.0;
      vec2 cell2 = vec2(fract(normA2), (r - 0.44) / 0.15);
      frame += innerBand * runeGlyph(cell2, id2) * 0.85;
    }

    // 4. Interlocking Double Hexagram + 12-point Celestial Star (mobile-safe ascending smoothsteps!)
    float tri1 = 1.0 - smoothstep(0.003, 0.016, abs(polygonDist(p1, 3) - 0.34));
    float tri2 = 1.0 - smoothstep(0.003, 0.016, abs(polygonDist(rot2(PI) * p1, 3) - 0.34));
    float sq1  = 1.0 - smoothstep(0.003, 0.013, abs(polygonDist(p2, 4) - 0.47));
    float sq2  = 1.0 - smoothstep(0.003, 0.013, abs(polygonDist(rot2(PI * 0.25) * p2, 4) - 0.47));
    float hex  = 1.0 - smoothstep(0.003, 0.014, abs(polygonDist(p3, 6) - 0.56));
    frame += (tri1 + tri2) * 1.1 * step(r, 0.70);
    frame += (sq1 + sq2) * 0.75 * step(r, 0.68);
    frame += hex * 0.65 * step(r, 0.68);

    // 5. Six glowing orbiting vertex mini-sigil nodes along r=0.66!
    float nodeSector = floor((ang2 + PI) / TAU * 6.0 + 0.5);
    float nodeAngle = nodeSector * (TAU / 6.0) - PI;
    vec2 nodeCenter = vec2(cos(nodeAngle), sin(nodeAngle)) * 0.66;
    float dNode = length(p2 - nodeCenter);
    float miniRing = 1.0 - smoothstep(0.003, 0.014, abs(dNode - 0.055));
    float miniDot = 1.0 - smoothstep(0.005, 0.028, dNode);
    frame += (miniRing * 1.2 + miniDot * 1.4);

    // 6. Outer compass degree ticks (r: 0.87..0.91)
    float tickBand = smoothstep(0.865, 0.875, r) * (1.0 - smoothstep(0.905, 0.915, r));
    float tickSpokes = smoothstep(0.78, 0.96, abs(cos(ang2 * 24.0)));
    frame += tickBand * tickSpokes * 1.1;

    // 7. Blazing luminous arcane core + radial charge energy rays + compression pulse ring!
    float pulse = 1.0 + sin(uTime * 16.0) * 0.08 * (0.4 + uCharge);
    float coreGlow = exp(-r * (5.6 - uCharge * 2.8)) * (0.55 + uCharge * 2.0) * pulse;
    float softHalo = exp(-abs(r - 0.76) * 9.5) * 0.42;

    // Compression shock ring closing inward during high charge (matches reference2.mp4 f267-f273!)
    float compR = mix(0.96, 0.35, fract(uTime * 1.8));
    float compRing = ring(r, compR, 0.025) * smoothstep(0.45, 0.95, uCharge) * 1.1;

    vec3 col = mix(uSecondary, uPrimary, clamp(frame * 0.72 + coreGlow * 0.55, 0.0, 1.0));
    col += uAccent * compRing * 1.2;
    col += vec3(1.0, 0.99, 0.94) * (coreGlow * 1.05 + smoothstep(1.1, 2.2, frame) * 0.85);

    float intensity = 1.25 + uCharge * 1.45;
    float alpha = clamp((frame + coreGlow + softHalo + compRing) * uOpacity, 0.0, 1.0);
    alpha *= (1.0 - smoothstep(0.93, 1.0, r)) * coreView;

    gl_FragColor = vec4(col * intensity, alpha);
  }
`;

export class ArcaneSigil {
  public readonly mesh: THREE.Group;
  private frontMesh: THREE.Mesh;
  private backMesh: THREE.Mesh;
  private frontMat: THREE.ShaderMaterial;
  private backMat: THREE.ShaderMaterial;
  private time = 0;
  private readonly radius: number;

  constructor(palette: SigilPalette = 'gold', initialRadius = 4.5) {
    const colors = PALETTE_COLORS[palette];
    this.radius = initialRadius;

    this.frontMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 1.0 },
        uCharge: { value: 0.0 },
        uCoreWindow: { value: new THREE.Vector2(.1, 0) },
        uPrimary: { value: new THREE.Color(colors.primary) },
        uSecondary: { value: new THREE.Color(colors.secondary) },
        uAccent: { value: new THREE.Color(colors.accent) },
      },
      vertexShader: SIGIL_VERT,
      fragmentShader: SIGIL_FRAG,
    });

    // Subtle recessed parallax back-sigil rotated slightly for true 3D magic circle depth!
    this.backMat = this.frontMat.clone();
    this.backMat.uniforms = {
      uTime: { value: 0 },
      uOpacity: { value: 0.45 },
      uCharge: { value: 0.0 },
      uCoreWindow: { value: new THREE.Vector2(.1, 0) },
      uPrimary: { value: new THREE.Color(colors.secondary) },
      uSecondary: { value: new THREE.Color(colors.accent) },
      uAccent: { value: new THREE.Color(colors.primary) },
    };

    const geo = new THREE.PlaneGeometry(initialRadius * 2, initialRadius * 2);
    this.frontMesh = new THREE.Mesh(geo, this.frontMat);
    this.frontMesh.renderOrder = 9;

    this.backMesh = new THREE.Mesh(geo, this.backMat);
    this.backMesh.position.z = -0.35;
    this.backMesh.scale.setScalar(1.16);
    this.backMesh.renderOrder = 8;

    this.mesh = new THREE.Group();
    this.mesh.add(this.backMesh);
    this.mesh.add(this.frontMesh);
  }

  public setPalette(palette: SigilPalette): void {
    const colors = PALETTE_COLORS[palette];
    this.frontMat.uniforms.uPrimary.value.setHex(colors.primary);
    this.frontMat.uniforms.uSecondary.value.setHex(colors.secondary);
    this.frontMat.uniforms.uAccent.value.setHex(colors.accent);
    this.backMat.uniforms.uPrimary.value.setHex(colors.secondary);
    this.backMat.uniforms.uSecondary.value.setHex(colors.accent);
    this.backMat.uniforms.uAccent.value.setHex(colors.primary);
  }

  public setCharge(charge: number): void {
    const c = THREE.MathUtils.clamp(charge, 0, 1);
    this.frontMat.uniforms.uCharge.value = c;
    this.backMat.uniforms.uCharge.value = c;
    this.backMesh.position.z = -0.35 - c * 0.55;
  }

  /** Open a local view of the body without replacing charge or rim runes. */
  public setCoreWindow(worldRadius: number, openness: number): void {
    const r = worldRadius / (this.radius * this.mesh.scale.x);
    this.frontMat.uniforms.uCoreWindow.value.set(r, openness);
    this.backMat.uniforms.uCoreWindow.value.set(r / this.backMesh.scale.x, openness);
  }

  public setOpacity(opacity: number): void {
    const o = THREE.MathUtils.clamp(opacity, 0, 1);
    this.frontMat.uniforms.uOpacity.value = o;
    this.backMat.uniforms.uOpacity.value = o * 0.42;
    this.mesh.visible = o > 0.01;
  }

  public getOpacity(): number {
    return this.frontMat.uniforms.uOpacity.value as number;
  }

  public update(dt: number): void {
    this.time += dt;
    this.frontMat.uniforms.uTime.value = this.time;
    this.backMat.uniforms.uTime.value = -this.time * 0.65;
  }

  public dispose(): void {
    this.frontMesh.geometry.dispose();
    this.frontMat.dispose();
    this.backMat.dispose();
  }
}

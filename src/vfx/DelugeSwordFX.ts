import * as THREE from 'three';
import { DELUGE_FINALE as SWORD } from '../spells/gateOfBabylon/RoyalDelugePlan.ts';
import type { DelugeDropWorld, DelugeSwordFall, DelugeSwordSurface } from '../combat/DelugeSwordFall';
import type { GraphicsQuality } from '../types/game';
import { forgeDelugeSword } from './RoyalRelicForge.ts';
import { DelugePierceScars } from './DelugePierceScars.ts';
import type { DelugePierceScar } from './DelugePierceScars';

const FORWARD = new THREE.Vector3(0, 0, 1);
const UP = new THREE.Vector3(0, 1, 0);
const DOWN = new THREE.Vector3(0, -1, 0);
const FACE_DOWN = Math.PI / 2; // Local +Z on both the aperture and sword points along world -Y.
const THROAT_RADIUS = SWORD.swordLength * .31;
const THROAT_DEPTH = 48;
const DETAIL = { high: 1, balanced: .65, lite: .25 };
const SPARKS = { high: 196, balanced: 128, lite: 76 };
const WAVE_SCALE = SWORD.waveReach / .96;
const { smoothstep, clamp } = THREE.MathUtils;

const QUAD = /* glsl */ `
  varying vec2 vP;
  void main() {
    vP = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RADIAL = /* glsl */ `
  varying vec2 vP;
  uniform float uAge;
  uniform float uWeight;
  uniform float uDetail;
  uniform float uGlare;
  const float TAU = 6.2831853;
  float line(float d, float width, float aa) {
    return 1.0 - smoothstep(max(0.0, width - aa), width + aa, abs(d));
  }
  float aaAt(float r) { return clamp(fwidth(r) * .65, .001, .028); }
  float sector(float a, float count) { return fract(a * count / TAU + .5) - .5; }
`;

// This is the sky aperture itself, not an enlarged barrage lens. The dark
// interior and broad gilded rim read at a grazing angle from the arena floor.
const SKY_GATE = RADIAL + /* glsl */ `
  uniform float uMouth;
  uniform float uCorePulse;
  uniform float uIris;
  void main() {
    float r = length(vP);
    if (r > 1.0) discard;
    float a = atan(vP.y, vP.x + .00001);
    float aa = aaAt(r);
    float spin = a - uAge * .23;
    float spiral = spin + .49 * sin(r * 9.0 - uAge * .9) - r * 2.4;
    float current = .5 + .5 * cos(spiral * 7.0 + sin(a * 5.0 + uAge * 1.6) * 1.45);
    float swell = .5 + .5 * sin(r * 29.0 - spiral * 5.0 + uAge * 2.2);
    float streak = pow(.5 + .5 * cos(spiral * 14.0 + r * 12.0), 6.0) * (.38 + .62 * swell);
    float rain = pow(.5 + .5 * cos(r * 74.0 - current * 2.6 + uAge * 5.2), 5.0);
    float iris = 1.0 - smoothstep(.824, .885, r);
    float strata = clamp(current * .57 + swell * .27 + current * rain * .30, 0.0, 1.0);
    vec3 col = mix(vec3(.077, .022, .016), vec3(.86, .33, .086), strata * strata);
    col += vec3(1.28, .55, .136) * iris * streak * (.32 + .19 * uDetail);

    // Rows of luminous gold inlay separated by dark metal and stamped crests.
    float belly = smoothstep(.819, .842, r) * (1.0 - smoothstep(.986, 1.0, r));
    col = mix(col, vec3(.20, .066, .016) + vec3(.21, .075, .02) * swell, belly);
    float rim = line(r - .987, .010, aa) * 1.22 + line(r - .958, .006, aa) * .60;
    rim += line(r - .829, .012, aa) + line(r - .862, .004, aa) * .75;
    float pin = sector(a, 16.0);
    float sigil = abs(pin) * .58 + abs(r - .905);
    float crests = line(sigil - .043, .005, aa * 1.6) + (1.0 - smoothstep(.010, .021, sigil)) * .86;
    float slot = sector(a + .031 * uAge, 84.0);
    float glyph = line(r - .897, .016, aa) * line(slot + (r - .898) * 9.0, .075, .10);
    glyph += line(r - .915, .017, aa) * line(slot - (r - .915) * 7.0, .044, .11);
    glyph *= smoothstep(.17, .29, abs(pin));
    float cuts = line(r - .943, .008, aa) * line(sector(a, 128.0), .085, .11);
    float bezel = rim + crests * .88 + cuts * .49 + glyph * (.44 + .50 * uDetail);
    col += vec3(2.55, 1.46, .54) * bezel;

    // The sword emerges from the illuminated throat in the centre of that
    // same disc; this remains world-sized even when the rim extends off-map.
    float throat = r / uMouth;
    float inlet = 1.0 - smoothstep(.34, .83, throat);
    float flow = .5 + .5 * sin(throat * 22.0 + a * 5.0 - uAge * 10.0);
    float throatEdge = line(r - uMouth, .008, aa) + line(r - uMouth * .76, .004, aa) * .51;
    col = mix(col, col * .17 + vec3(.070, .020, .010), inlet * .94);
    col += vec3(2.90, 1.66, .60) * (throatEdge * .53 + flow * (.24 + .36 * uCorePulse) * line(throat - .72, .35, aa));
    float alpha = min(.98, iris * (.82 + strata * .09) + belly * .89 + bezel * .38);
    // A narrow seam travels outwards as the petalled iris unseals.
    float irisCut = mix(.14, 1.035, uIris) + .026 * (1.0 - uIris) * cos(a * 12.0 + uAge * 3.7);
    float filled = 1.0 - smoothstep(irisCut - .018, irisCut + .014, r);
    float seam = line(r - irisCut, .009, aa) * (1.0 - smoothstep(.80, 1.0, uIris));
    col += vec3(2.47, 1.43, .54) * seam;
    gl_FragColor = vec4(col, min(.99, alpha * filled + seam * .90) * uWeight);
  }
`;

const SKY_HALO = RADIAL + /* glsl */ `
  uniform float uTrace;
  void main() {
    float r = length(vP);
    float a = atan(vP.y, vP.x + .00001);
    float aa = aaAt(r);
    float arc = abs(sector(a - uAge * .19, 10.0));
    float rail = line(r - 1.007, .005, aa) * smoothstep(.065, .19, arc);
    float echo = line(r - .915, .007, aa) * (1.0 - smoothstep(.15, .33, arc));
    float bosses = line(arc * .77 + abs(r - .982) - .033, .006, aa * 1.5);
    float haze = line(r - .980, .041, aa) * (.47 + .53 * cos(a * 10.0 + uAge * 3.15));
    float scribe = fract(a * 4.0 / TAU - uAge * .37);
    float etched = 1.0 - smoothstep(uTrace - .035, uTrace + .014, scribe);
    float hot = line(scribe - uTrace, .030, .018) * (1.0 - smoothstep(.82, 1.0, uTrace));
    vec3 foil = mix(vec3(1.81, .79, .22), vec3(2.90, 1.79, .77), hot);
    gl_FragColor = vec4(foil, ((rail * .77 + echo * .64 + bosses * .86 + haze * .30) * etched + rail * hot) * uWeight);
  }
`;

// A short, open throat projects from the underside of the same portal. Its
// filaments shed downwards to show the exit before any metal clears the lip.
const THROAT_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const THROAT = /* glsl */ `
  varying vec2 vUv;
  uniform float uAge;
  uniform float uWeight;
  void main() {
    float drop = 1.0 - vUv.y;
    float angle = vUv.x * 6.2831853;
    float ribs = pow(.5 + .5 * cos(angle * 24.0 + drop * 1.2), 8.0);
    float flow = pow(.5 + .5 * cos(drop * 16.0 - uAge * 17.0 + sin(angle * 9.0) * 2.1), 5.0);
    float falloff = 1.0 - smoothstep(.12, 1.0, drop);
    float lip = exp(-drop * 14.0);
    vec3 gold = mix(vec3(.84, .26, .055), vec3(2.48, 1.49, .49), max(lip, flow * ribs));
    float alpha = (.19 * lip + ribs * (.24 + .58 * flow)) * falloff;
    gl_FragColor = vec4(gold, alpha * uWeight);
  }
`;

// Air peels upwards from the emerging metal. The wake stops at the throat;
// it never fills the sky with a duplicate sword or obscures its silhouette.
const BLADE_WAKE = /* glsl */ `
  varying vec2 vUv;
  uniform float uAge;
  uniform float uWeight;
  void main() {
    float y = vUv.y;
    float a = vUv.x * 6.2831853;
    float threads = pow(.5 + .5 * cos(a * 19.0 + .61 * sin(y * 9.0 + uAge * 4.2)), 13.0);
    float strips = pow(.5 + .5 * cos(y * 18.0 - uAge * 10.0 + sin(a * 9.0) * 2.7), 3.5);
    float hot = pow(.5 + .5 * cos(y * 13.0 - uAge * 5.6 + a * 3.0), 8.0);
    float falloff = smoothstep(.04, .19, y) * (1.0 - smoothstep(.64, 1.0, y));
    vec3 gold = mix(vec3(1.27, .47, .102), vec3(2.64, 1.62, .61), hot);
    gl_FragColor = vec4(gold, falloff * threads * (.10 + .66 * strips) * uWeight);
  }
`;

const SEAL = RADIAL + /* glsl */ `
  void main() {
    float r = length(vP);
    if (r > 1.0) discard;
    float a = atan(vP.y, vP.x + .00001);
    float aa = aaAt(r);
    float t = smoothstep(.16, 1.12, uAge);
    float cardinal = abs(sector(a, 8.0));
    float edge = line(r - .915, .01, aa) * (.42 + .58 * smoothstep(.055, .145, cardinal));
    float ticks = line(r - .878, .016, aa) * line(sector(a, 48.0), .101, min(.17, aa * 4.0));
    float brackets = line(cardinal * 3.9 + abs(r - .876) * 10.5 - .42, .07, aa * 7.0);
    float converge = line(r - mix(.70, .17, t), .005, aa) * line(sector(a, 8.0), .162, aa * 2.0);
    float rose = line(r - .139, .007, aa) + line(r - .090, .010, aa) * smoothstep(.075, .15, cardinal);
    float centre = 1.0 - smoothstep(.010, .032, abs(vP.x) + abs(vP.y));
    float lines = edge * .71 + ticks * .57 + brackets * .71 + converge * (1.0 - t) + rose * .71 + centre;
    // Ink under the gold keeps the thin tell visible on pale stone.
    float engraving = max(line(r - .915, .017, aa), line(r - .139, .015, aa));
    vec3 ink = mix(vec3(.15, .066, .032), vec3(1.59, .77, .20), min(1.0, lines * 1.2));
    float pool = (1.0 - smoothstep(0.05, .68, r)) * (.08 + .10 * t);
    ink += vec3(.27, .125, .022) * pool;
    gl_FragColor = vec4(ink, min(.87, lines * .77 + engraving * .37 + pool) * uWeight);
  }
`;

// One travelling radius for the heated surface and its trailing dust crest.
const WAVE_PATH = /* glsl */ `
  float strikeFront(float t) { return .048 + .912 * (1.0 - exp(-max(0.0, t) * 2.7)); }
  float strikeShear(float a, float t) {
    return (.010 * sin(a * 9.0 - t * 8.1) + .008 * sin(a * 16.0 + t * 5.2)) * smoothstep(.02, .43, t);
  }
`;

const PRESSURE_VERT = WAVE_PATH + /* glsl */ `
  uniform float uAge;
  varying vec2 vP;
  void main() {
    vP = position.xy;
    float r = length(vP);
    float a = atan(vP.y, vP.x + .00001);
    float ridge = r - strikeFront(uAge) - strikeShear(a, uAge);
    float crest = exp(-ridge * ridge * 720.0) * (.56 + .44 * cos(a * 13.0 - uAge * 9.0));
    float rise = crest * .035 * smoothstep(.014, .19, uAge) * (1.0 - smoothstep(.38, 1.14, uAge));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy, rise, 1.0);
  }
`;

const PRESSURE = RADIAL + WAVE_PATH + /* glsl */ `
  void main() {
    float r = length(vP);
    if (r >= 1.0) discard;
    float a = atan(vP.y, vP.x + .00001);
    float aa = aaAt(r);
    float t = uAge;
    float loss = 1.0 - smoothstep(.44, 1.58, t);
    float front = strikeFront(t);
    float rimDist = r - front - strikeShear(a, t);
    float rebound = strikeFront(t - .19) * .88;
    float lobes = .63 + .37 * cos(a * 7.0 - t * 12.0);
    float foil = line(rimDist, .007 + .006 * lobes, aa);
    float pressure = line(rimDist + .020, .036, aa) * (.39 + .61 * lobes);
    float rail = line(r - rebound + .009 * sin(a * 21.0 + r * 62.0), .007, aa) * smoothstep(.19, .27, t);
    float blaze = line(rimDist + .031, .055, aa) * pow(.5 + .5 * sin(a * 37.0 + r * 47.0 - t * 18.0), 5.0);

    float branch = a + .098 * sin(r * 54.0 + floor(a * 3.1) * 3.0) + .039 * sin(r * 119.0);
    float crack = line(sector(branch, 16.0), .029, clamp(aa / max(.04, r), .014, .093));
    float root = 1.0 - smoothstep(.053, .335 + .048 * sin(a * 7.0), r);
    float fault = crack * root * (1.0 - smoothstep(.50, 2.2, t)) * smoothstep(r - .017, r + .015, front);
    float pin = exp(-r * r * 830.0) * (1.0 - smoothstep(.04, .24, t));
    float light = foil * .97 + rail * .56 + pressure * .52 + blaze * .67;
    vec3 cool = vec3(1.67, .40, .052);
    vec3 sun = vec3(2.81, 1.58, .51);
    vec3 color = mix(cool, sun, min(1.0, foil * .78 + rail * .29 + pin));
    float alpha = light * loss * (.76 + .24 * uGlare) + fault * .55 + pin * (.30 + uGlare * .42);
    gl_FragColor = vec4(color, min(.96, alpha) * uWeight);
  }
`;

const DUST_CREST_VERT = WAVE_PATH + /* glsl */ `
  uniform float uAge;
  varying vec2 vRim;
  varying float vHeight;
  void main() {
    vRim = position.xz;
    vHeight = position.y + .5;
    float a = atan(vRim.y, vRim.x + .00001);
    float t = uAge - .036;
    float crown = .56 + .27 * sin(a * 11.0 + t * 9.0) + .17 * cos(a * 19.0 - t * 5.1);
    float bank = .176 * (.52 + .48 * crown) * smoothstep(.01, .22, t) * (1.0 - smoothstep(.59, 1.56, t));
    float billow = vHeight * vHeight * .035 + .013 * sin(vHeight * 7.1 + a * 8.0 + t * 9.0) * vHeight;
    float radius = max(.026, strikeFront(t) + strikeShear(a, t) - .033 + billow);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(vRim.x * radius, vHeight * bank, vRim.y * radius, 1.0);
  }
`;

const DUST_CREST = /* glsl */ `
  uniform float uAge;
  uniform float uWeight;
  varying vec2 vRim;
  varying float vHeight;
  void main() {
    float t = uAge;
    float h = vHeight;
    float a = atan(vRim.y, vRim.x + .00001);
    float lobe = .5 + .5 * cos(a * 15.0 + t * 7.7 - 2.6 * h + sin(a * 6.0));
    float deeper = .5 + .5 * sin(a * 28.0 + h * 11.6 - 3.2 * t);
    float grit = .5 + .5 * sin(a * 62.0 + sin(a * 19.0 - t * 2.1) * 1.5 + h * 29.0);
    float cloud = smoothstep(.17, .83, lobe * .55 + deeper * .32 + grit * .13);
    float crown = .40 + .60 * (.66 * lobe + .34 * deeper);
    float top = 1.0 - smoothstep(crown - .28, crown, h);
    float falloff = smoothstep(.007, .19, t) * (1.0 - smoothstep(.60, 1.51, t));
    float alpha = top * falloff * (.19 + cloud * .50) * smoothstep(.00, .061, h) * uWeight;
    vec3 shadow = vec3(.23, .132, .082);
    vec3 lit = vec3(.82, .60, .40);
    float shade = .27 + .38 * h + .34 * cloud;
    gl_FragColor = vec4(mix(shadow, lit, shade), alpha);
  }
`;

const DOME_VERT = /* glsl */ `
  uniform float uAge;
  varying vec3 vP;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    vP = position;
    vN = normalize(normalMatrix * normal);
    float a = atan(position.z, position.x + .00001);
    float lobe = .54 + .31 * sin(a * 7.0 + 1.7) + .15 * cos(a * 13.0 - uAge * 16.0);
    vec3 roll = position;
    roll.xz *= .88 + lobe * .19;
    roll.y *= .59 + lobe * .70;
    vec4 p = modelViewMatrix * vec4(roll, 1.0);
    vView = -p.xyz;
    gl_Position = projectionMatrix * p;
  }
`;

const DOME = /* glsl */ `
  varying vec3 vP;
  varying vec3 vN;
  varying vec3 vView;
  uniform float uAge;
  uniform float uDetail;
  uniform float uGlare;
  void main() {
    float a = atan(vP.z, vP.x + .0001);
    float lobes = .5 + .5 * sin(a * 11.0 + sin(a * 4.0 + 1.0) * .81);
    float edge = pow(max(0.0, 1.0 - abs(dot(normalize(vView), normalize(vN)))), 2.2);
    float ring = .048 + .108 * lobes + .136 * sin(uAge * 6.9);
    float bulb = exp(-abs(vP.y - ring) * 11.4) * (.36 + .64 * lobes);
    float teeth = .5 + .5 * cos(a * 14.0 + vP.y * 3.8 + sin(a * 6.0));
    float taper = mix(.27, .91, teeth * teeth);
    float shred = pow(.5 + .5 * cos(a * 23.0 - vP.y * 6.1), 8.5);
    float jet = (teeth * teeth * .35 + shred * .65) * (1.0 - smoothstep(taper - .17, taper, vP.y));
    jet *= smoothstep(.06, .22, vP.y) * (.77 + .23 * uDetail);
    float envelope = (1.0 - smoothstep(.18, .72, uAge)) * smoothstep(.0, .065, vP.y);
    float seams = pow(.5 + .5 * cos(a * 29.0 + vP.y * 18.0 - uAge * 9.1), 6.0) * jet;
    float alpha = envelope * (edge * (.07 + .19 * lobes) * (1.0 - smoothstep(.28, .63, vP.y)) + bulb * .52 + jet * .65 + seams * .29) * (.66 + .34 * uGlare);
    vec3 copper = vec3(1.73, .42, .055);
    vec3 foil = vec3(3.0, 1.71, .61);
    gl_FragColor = vec4(mix(copper, foil, min(1.0, bulb + edge * .55)), alpha);
  }
`;

const GLINT_VERT = /* glsl */ `
  varying vec2 vP;
  void main() {
    vP = position.xy;
    vec4 p = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    float size = length(modelMatrix[0].xyz);
    gl_Position = projectionMatrix * (p + vec4(vP * size, 0.0, 0.0));
  }
`;

const GLINT = RADIAL + /* glsl */ `
  void main() {
    vec2 p = mat2(.97, -.24, .24, .97) * vP;
    float r = length(p);
    if (r >= 1.0) discard;
    float a = atan(p.y, p.x + .00001);
    float streak = exp(-abs(p.y) * 53.0) * pow(max(0.0, 1.0 - abs(p.x)), 1.52);
    float cross = exp(-abs(p.x) * 38.0) * pow(max(0.0, 1.0 - abs(p.y) * 1.33), 2.06);
    float spikes = pow(.5 + .5 * cos(a * 11.0 + 1.4), 18.0) * pow(1.0 - r, 2.4);
    float pin = exp(-r * r * 65.0);
    float fade = 1.0 - smoothstep(.021, .20, uAge);
    vec3 color = mix(vec3(2.12, .60, .11), vec3(3.18, 2.06, .86), min(1.0, pin + streak));
    gl_FragColor = vec4(color, (pin * .75 + streak * .65 + cross * .56 + spikes * .51) * fade * (.57 + .43 * uGlare) * uWeight);
  }
`;

const SPARK_VERT = /* glsl */ `
  attribute vec4 aSeed;
  uniform float uAge;
  uniform float uWeight;
  uniform float uLanded;
  uniform float uTip;
  uniform float uBladeLength;
  varying vec2 vHeat;
  void main() {
    float impact = uLanded;
    float a = aSeed.x * 6.2831853;
    vec3 radial = vec3(cos(a), 0.0, sin(a));
    float t = impact > .5 ? uAge - aSeed.y * .131 : fract(uAge * .93 + aSeed.y * 1.7);
    float life = impact > .5 ? .38 + aSeed.w * 1.29 : 1.0;
    if (t <= 0.0 || t >= life) {
      gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
      return;
    }
    vec3 centre;
    vec3 speed;
    float size;
    float extra;
    if (impact < .5) {
      float exposed = clamp(-uTip, 0.0, uBladeLength);
      float along = mix(.04, .98, t);
      float radius = uBladeLength * mix(.052, .215, pow(aSeed.w, 1.48));
      radius *= mix(.38, 1.0, along);
      radial = vec3(cos(a + along * 2.6), 0.0, sin(a + along * 2.6));
      centre = radial * radius + vec3(0.0, uTip + exposed * along, 0.0);
      speed = vec3(-radial.z * 7.8, -44.0 - exposed, radial.x * 7.8);
      size = .12 + .29 * aSeed.z;
      extra = smoothstep(2.0, 23.0, exposed) * smoothstep(.0, .08, t);
    } else {
      float velocity = 74.0 + 178.0 * aSeed.z;
      float rise = 30.0 + 106.0 * (1.0 - aSeed.z) * aSeed.w;
      centre = radial * (4.3 + velocity * t / (1.0 + t * .84));
      centre.y = 1.2 + rise * t - 47.0 * t * t;
      speed = radial * velocity / pow(1.0 + t * .84, 2.0) + vec3(0.0, rise - 94.0 * t, 0.0);
      size = .23 + aSeed.y * .57;
      extra = smoothstep(-.1, .61, centre.y);
    }
    if (extra < .009) {
      gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
      return;
    }
    vec3 y = normalize(speed + vec3(.0001));
    vec3 x = normalize(cross(y, vec3(.124, .224, .934)));
    vec3 z = cross(x, y);
    float tail = mix(2.1, 6.8, aSeed.z) * (1.0 + impact * .52 * (1.0 - t / life));
    vec3 shard = centre + size * (x * position.x + y * position.y * tail + z * position.z);
    vHeat = vec2(uWeight * extra * (1.0 - smoothstep(.28, 1.0, t / life)), aSeed.z);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(shard, 1.0);
  }
`;
const SPARK_FRAG = /* glsl */ `
  varying vec2 vHeat;
  void main() {
    gl_FragColor = vec4(mix(vec3(1.29, .46, .081), vec3(3.16, 1.77, .567), vHeat.y), vHeat.x);
  }
`;

function material(frag: string, vertex = QUAD, additive = true): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    vertexShader: vertex, fragmentShader: frag,
    uniforms: { uAge: { value: 0 }, uWeight: { value: 0 }, uDetail: { value: 1 }, uGlare: { value: 1 } },
  });
}

type Plate = THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;

/** An arena-scale sky gate, a forged blade, and a reusable contact rig. All
 * visuals follow the same clock and locked column as the terrain contact. */
export class DelugeSwordFX {
  private readonly root = new THREE.Group();
  private readonly plane = new THREE.PlaneGeometry(2, 2);
  private readonly portal = this.plate('royal-deluge-sky-gate', SKY_GATE, QUAD, false, 2);
  private readonly halo = new THREE.Mesh(new THREE.RingGeometry(.842, 1.049, 128), material(SKY_HALO));
  private readonly throat = new THREE.Mesh(new THREE.CylinderGeometry(1, .73, 1, 96, 1, true), material(THROAT, THROAT_VERT));
  private readonly wake = new THREE.Mesh(new THREE.CylinderGeometry(1, .49, 1, 48, 1, true), material(BLADE_WAKE, THROAT_VERT));
  private readonly seal = this.plate('royal-deluge-drop-seal', SEAL, QUAD, false, 2);
  private readonly front = new THREE.Mesh(new THREE.RingGeometry(0, 1, 112, 44), material(PRESSURE, PRESSURE_VERT));
  private readonly dustCrest = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 112, 8, true), material(DUST_CREST, DUST_CREST_VERT, false));
  private readonly glint = this.plate('royal-deluge-contact-star', GLINT, GLINT_VERT, true, 8);
  private readonly airGlint = this.plate('royal-deluge-blade-hit', GLINT, GLINT_VERT, true, 8);
  private readonly dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 14, 0, Math.PI * 2, 0, Math.PI * .50), material(DOME, DOME_VERT));
  private readonly model = forgeDelugeSword(SWORD.swordLength);
  private readonly seatClip = new THREE.Plane(UP.clone(), 1e5);
  private readonly scars: DelugePierceScars;
  private landingMark: DelugePierceScar | null = null;
  private seat: DelugeSwordSurface | null = null;
  private embedStartY = 0;
  private embedStartAge = 0;
  private readonly light = new THREE.PointLight(0xffa74e, 0, 170, 2);
  private readonly sparks: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;
  private gateAge = 0;
  private gateRadius = 0;
  private airAge = Infinity;
  private descentLight = 0;
  private phase: 'idle' | 'fall' | 'landed' = 'idle';
  private age = 0;
  private flashScale = 1;
  private quality: GraphicsQuality = 'high';

  constructor(scene: THREE.Scene, world: DelugeDropWorld) {
    this.scars = new DelugePierceScars(scene, world);
    this.model.mesh.material.clippingPlanes = [this.model.clip, this.seatClip];
    const shard = new THREE.OctahedronGeometry(1);
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setAttribute('position', shard.getAttribute('position'));
    const seeds = new Float32Array(SPARKS.high * 4);
    let seed = 614359;
    for (let i = 0; i < seeds.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      seeds[i] = seed / 4294967296;
    }
    geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 4));
    geometry.instanceCount = SPARKS.high;
    const sparkMaterial = material(SPARK_FRAG, SPARK_VERT);
    sparkMaterial.uniforms.uLanded = { value: 0 };
    sparkMaterial.uniforms.uTip = { value: 0 };
    sparkMaterial.uniforms.uBladeLength = { value: SWORD.swordLength };
    this.sparks = new THREE.Mesh(geometry, sparkMaterial);
    this.sparks.frustumCulled = false;
    this.sparks.name = 'royal-deluge-sword-sparks';
    this.sparks.renderOrder = 7;
    this.front.name = 'royal-deluge-ground-front';
    this.front.renderOrder = 4;
    this.dome.name = 'royal-deluge-burst-dome';
    this.dome.renderOrder = 5;
    this.dustCrest.name = 'royal-deluge-dust-crest';
    this.dustCrest.renderOrder = 6;
    this.portal.material.uniforms.uMouth = { value: .13 };
    this.portal.material.uniforms.uCorePulse = { value: 0 };
    this.portal.material.uniforms.uIris = { value: 0 };
    this.halo.material.uniforms.uTrace = { value: 0 };
    this.halo.name = 'royal-deluge-sky-halo';
    this.halo.renderOrder = 3;
    this.throat.name = 'royal-deluge-sky-throat';
    this.throat.renderOrder = 3;
    this.wake.name = 'royal-deluge-blade-wake';
    this.wake.renderOrder = 3;
    this.front.scale.setScalar(WAVE_SCALE);
    this.dustCrest.scale.setScalar(WAVE_SCALE);
    this.seal.scale.setScalar(SWORD.radius / .915);
    this.portal.rotation.x = this.halo.rotation.x = FACE_DOWN;
    this.portal.material.side = this.halo.material.side = THREE.FrontSide;
    this.root.name = 'royal-deluge-finale';
    this.root.add(this.halo, this.throat, this.wake, this.front, this.dome, this.dustCrest, this.model.mesh, this.sparks, this.light);
    scene.add(this.root);
    this.clear();
  }

  private plate(name: string, frag: string, vertex: string, additive: boolean, order: number): Plate {
    const mesh = new THREE.Mesh(this.plane, material(frag, vertex, additive));
    mesh.name = name;
    mesh.renderOrder = order;
    this.root.add(mesh);
    return mesh;
  }

  public get hasAftermath(): boolean { return this.phase === 'landed'; }
  public get bladeProfile() { return this.model.bladeProfile; }

  public open(fall: DelugeSwordFall): void {
    this.phase = 'fall';
    this.root.visible = true;
    this.gateRadius = fall.gateRadius;
    this.portal.position.copy(fall.gate);
    this.portal.material.uniforms.uMouth.value = THROAT_RADIUS / this.gateRadius;
    this.halo.position.copy(fall.gate).addScaledVector(DOWN, 1.6);
    this.throat.position.copy(fall.gate).addScaledVector(DOWN, THROAT_DEPTH * .5);
    this.model.clip.setFromNormalAndCoplanarPoint(DOWN, fall.gate);
    this.seatClip.constant = 1e5;
    this.model.mesh.material.uniforms.uForgeBurn.value = 2;
    this.sparks.position.copy(fall.gate);
    this.sparks.quaternion.identity();
    this.sparks.material.uniforms.uLanded.value = 0;
    this.sampleDescent(fall, 0, fall.gate.y);
  }

  public sampleDescent(fall: DelugeSwordFall, gateAge: number, tipY: number): void {
    this.gateAge = gateAge;
    const open = smoothstep(gateAge, 0, SWORD.gateOpenSeconds);
    const iris = smoothstep(gateAge, .12, SWORD.gateOpenSeconds);
    const trace = smoothstep(gateAge, 0, SWORD.gateOpenSeconds * .83);
    const exposed = fall.gate.y - tipY;
    const draw = smoothstep(gateAge, SWORD.gateLead - .37, SWORD.gateLead + .16);
    const throat = draw * (1 - smoothstep(exposed, SWORD.swordLength * .89, SWORD.swordLength + 32));
    this.portal.material.uniforms.uIris.value = iris;
    this.halo.material.uniforms.uTrace.value = trace;
    this.sampleGate(.16 + .84 * open, smoothstep(gateAge, 0, .14), throat, gateAge);

    this.alignPlate(this.seal, fall.surface, .13);
    this.seal.scale.setScalar(SWORD.radius / .915 * (.48 + .52 * open));
    this.sample(this.seal, gateAge, smoothstep(gateAge, 0, .54));
    const sword = this.model.mesh;
    sword.visible = exposed > .05;
    sword.position.copy(fall.gate).setY(tipY);
    sword.rotation.set(FACE_DOWN, fall.yaw, 0, 'YXZ');
    const p = clamp(exposed / fall.dropDistance, 0, 1);
    sword.material.uniforms.uForgeHeat.value = .24 + .39 * p * p;
    sword.material.uniforms.uForgeSweep.value = .96 - 1.02 * smoothstep(p, 0, .94);

    const length = clamp(exposed, 1, SWORD.swordLength);
    this.wake.position.copy(sword.position).y += length * .5;
    this.wake.scale.set(47 + 9 * p, length, 41 + 9 * p);
    this.wake.rotation.y = -.52 * gateAge;
    this.sample(this.wake, gateAge, smoothstep(exposed, 13, 66) * (.29 + .38 * p));
    this.sparks.material.uniforms.uTip.value = -exposed;
    this.sample(this.sparks, gateAge, .90 * smoothstep(exposed, 1, 45));
    this.light.position.copy(sword.position).y += 14;
    this.descentLight = 19500 * smoothstep(exposed, 2, 96) * (.54 + .46 * p);
    this.updateLight();
  }

  public strikeAir(point: THREE.Vector3): void {
    this.airAge = 0;
    this.airGlint.position.copy(point);
    this.sampleAirGlint();
  }

  private sampleAirGlint(): void {
    this.airGlint.scale.setScalar(13 + Math.min(1, this.airAge / .12) * 9);
    this.sample(this.airGlint, this.airAge, this.airAge < .20 ? .84 : 0);
  }

  public land(surface: DelugeSwordSurface): void {
    this.phase = 'landed';
    this.age = 0;
    this.model.mesh.position.copy(surface.point);
    this.seatAgainst(surface);
    this.seal.visible = this.wake.visible = false;
    this.alignPlate(this.front, surface, .105);
    this.glint.position.copy(surface.point).addScaledVector(surface.normal, 1.85);
    this.dome.position.copy(surface.point).addScaledVector(surface.normal, .16);
    this.dome.quaternion.setFromUnitVectors(UP, surface.normal);
    this.dustCrest.position.copy(this.dome.position);
    this.dustCrest.quaternion.copy(this.dome.quaternion);
    this.sparks.position.copy(this.dome.position);
    this.sparks.quaternion.copy(this.dome.quaternion);
    this.sparks.material.uniforms.uLanded.value = 1;
    this.light.position.copy(surface.point).addScaledVector(surface.normal, 16);
    this.sampleAftermath();
  }

  /** Called after the terrain damage. If the touched roof broke, only the
   * planted pose and mark sink to solid ground; the contact happens once. */
  public leaveScar(fall: DelugeSwordFall): void {
    this.landingMark = this.scars.add(fall);
    if (this.landingMark.surface !== this.seat) this.seatAgainst(this.landingMark.surface);
  }

  private seatAgainst(surface: DelugeSwordSurface): void {
    this.seat = surface;
    this.embedStartY = this.model.mesh.position.y;
    this.embedStartAge = this.age;
    this.seatClip.setFromNormalAndCoplanarPoint(surface.normal, surface.point);
  }

  public updateAftermath(dt: number): void {
    this.scars.update(dt);
    if (this.airAge < .20) {
      this.airAge += dt;
      this.sampleAirGlint();
    }
    if (!this.hasAftermath) return;
    if (this.landingMark && this.landingMark.surface !== this.seat) this.seatAgainst(this.landingMark.surface);
    this.age += dt;
    if (this.age >= SWORD.aftermathSeconds) this.clear();
    else this.sampleAftermath();
  }

  private sampleAftermath(): void {
    const t = this.age;
    const close = smoothstep(t, .08, .89);
    this.portal.material.uniforms.uIris.value = 1 - close;
    this.halo.material.uniforms.uTrace.value = 1 - close * .83;
    this.sampleGate(1 - close * .69, 1 - close, 0, this.gateAge + t);
    if (this.seat) {
      const target = this.seat.point.y - SWORD.embedDepth;
      const duration = Math.abs(this.embedStartY - target) > SWORD.embedDepth * 2 ? .58 : .24;
      const progress = clamp((t - this.embedStartAge) / duration, 0, 1);
      this.model.mesh.position.y = THREE.MathUtils.lerp(this.embedStartY, target, 1 - (1 - progress) ** 3);
    }
    this.model.mesh.material.uniforms.uForgeHeat.value = .24 + .86 * Math.exp(-t * 6.4);
    this.model.mesh.material.uniforms.uForgeSweep.value = 1.03 - smoothstep(t, .014, .91);
    this.model.mesh.material.uniforms.uForgeBurn.value = 1.04 - smoothstep(t, SWORD.bladeDissolveAt, SWORD.bladeGoneAt) * 1.12;
    this.model.mesh.visible = t < SWORD.bladeGoneAt;
    this.sample(this.front, t, 1 - smoothstep(t, 2.10, SWORD.aftermathSeconds));
    this.sample(this.dustCrest, t, t < 1.51 ? 1 : 0);
    const spread = 1 - Math.exp(-t * 6.2);
    const domeWidth = SWORD.radius * (.19 + spread * 1.17);
    this.dome.scale.set(domeWidth, SWORD.height * (.18 + spread * .93), domeWidth);
    this.sample(this.dome, t, t < .72 ? 1 : 0);
    this.glint.scale.setScalar(39.0 + spread * 23.8);
    this.sample(this.glint, t, t < .20 ? 1 : 0);
    this.sample(this.sparks, t, 1 - smoothstep(t, 1.25, 1.82));
    this.updateLight();
  }

  private sampleGate(aperture: number, opacity: number, corePulse: number, age: number): void {
    const extent = this.gateRadius * aperture;
    this.portal.scale.setScalar(extent);
    this.halo.scale.setScalar(extent * (1.0 + .05 * (1 - this.halo.material.uniforms.uTrace.value)));
    const throatRadius = THROAT_RADIUS * aperture;
    this.throat.scale.set(throatRadius, THROAT_DEPTH, throatRadius);
    this.throat.rotation.y = -.094 * age;
    this.portal.rotation.z = .094 * age;
    this.halo.rotation.z = -.17 * age;
    this.portal.material.uniforms.uCorePulse.value = corePulse;
    this.sample(this.portal, age, opacity);
    this.sample(this.halo, age, opacity * .88);
    this.sample(this.throat, age, opacity * corePulse);
  }

  private alignPlate(plate: THREE.Mesh, surface: DelugeSwordSurface, offset: number): void {
    plate.position.copy(surface.point).addScaledVector(surface.normal, offset);
    plate.quaternion.setFromUnitVectors(FORWARD, surface.normal);
  }

  private sample(mesh: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>, age: number, weight: number): void {
    mesh.visible = weight > .005;
    mesh.material.uniforms.uAge.value = age;
    mesh.material.uniforms.uWeight.value = weight;
  }

  private updateLight(): void {
    const amount = this.phase === 'landed' ? 72000 * (1 - smoothstep(this.age, .03, .56)) ** 2 :
      this.phase === 'fall' ? this.descentLight : 0;
    this.light.intensity = this.quality !== 'lite' ? this.flashScale * amount : 0;
    this.light.visible = this.light.intensity > .001;
  }

  public setFlashScale(scale: number): void {
    this.flashScale = clamp(scale, 0, 1);
    this.scars.setFlashScale(this.flashScale);
    for (const mesh of [this.front, this.dome, this.glint, this.airGlint]) mesh.material.uniforms.uGlare.value = this.flashScale;
    this.updateLight();
  }

  public setQuality(quality: GraphicsQuality): void {
    this.quality = quality;
    this.sparks.geometry.instanceCount = SPARKS[quality];
    this.dome.material.uniforms.uDetail.value = DETAIL[quality];
    this.portal.material.uniforms.uDetail.value = DETAIL[quality];
    this.updateLight();
  }

  public clear(): void {
    this.root.visible = false;
    this.phase = 'idle';
    this.seat = null;
    this.landingMark = null;
    this.airAge = Infinity;
    for (const mesh of [this.portal, this.halo, this.throat, this.wake, this.seal, this.model.mesh, this.front, this.glint, this.airGlint, this.dome, this.dustCrest, this.sparks]) mesh.visible = false;
    this.updateLight();
  }

  public resetScars(): void { this.scars.reset(); }

  public dispose(): void {
    this.scars.dispose();
    this.root.removeFromParent();
    this.plane.dispose();
    this.halo.geometry.dispose();
    this.throat.geometry.dispose();
    this.wake.geometry.dispose();
    for (const mesh of [this.portal, this.halo, this.throat, this.wake, this.seal, this.front, this.glint, this.airGlint, this.dome, this.dustCrest, this.model.mesh, this.sparks]) mesh.material.dispose();
    this.model.mesh.geometry.dispose();
    this.front.geometry.dispose();
    this.dome.geometry.dispose();
    this.dustCrest.geometry.dispose();
    this.sparks.geometry.dispose();
  }
}

export const EA_PLANE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const NOISE = /* glsl */ `
  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * .1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f *= f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
  }
  const float TAU = 6.2831853;
`;

export const EA_SEAL_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime, uLife;
  ${NOISE}
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p), a = atan(p.y, p.x);
    float wave = .75 + .026 * sin(12.0*a + uTime*7.0);
    float rings = (1.0 - smoothstep(.009, .027, abs(r-wave))) * .92;
    rings += (1.0 - smoothstep(.007, .02, abs(r-.91))) * (.45 + .55*pow(abs(cos(a*3.0 + uTime)), 6.0));
    float marks = step(.57, fract(a / TAU * 32.0)) * smoothstep(.58, .61, r) * (1.0 - smoothstep(.65,.68,r));
    float water = pow(.5 + .5*cos(r * 63.0 - uTime*23.0 + .8*sin(a*7.0)), 3.0);
    float iris = exp(-r*r*5.5) * (1.0-smoothstep(.66,.86,r));
    float gold = clamp(rings + marks + iris * water * .52, 0.0, 1.0);
    float alpha = max(gold, iris * .42) * uLife;
    if (alpha < .015) discard;
    gl_FragColor = vec4(mix(vec3(.07,.017,.016),vec3(1.45,.66,.16),gold), alpha);
  }
`;

// A set of world-space sheets wound in alternating directions. Charge packets
// flow toward the throat; the release advects in the opposite direction.
export const EA_WIND_VERT = /* glsl */ `
  uniform float uTime, uBack, uFront, uBaseRadius, uSpread, uStrength, uIntake;
  varying float vAcross, vAlong, vLane;
  void main() {
    float w = position.x, t = position.y, seed = position.z;
    float sense = mod(seed, 2.0) < .5 ? 1.0 : -1.0;
    float s = fract(seed * .61803399);
    float z = mix(uBack, uFront, t);
    float charge = uStrength * uIntake;
    float angle = seed * 2.39996 + sense * (t*(5.65+s*3.5) + uTime * (mix(7.3, 4.8, uIntake) + s*2.5 + charge*6.5));
    angle += sin(t * 10.0 + seed + uTime*9.5) * (.14 + .11*s);
    float width = (.17 + s*.45) * (.28 + .72*pow(sin(t*3.14159), .63));
    angle += w * width;
    float radial = (uBaseRadius + uSpread * z) * (.39 + s*.73 + .15*sin(t*8.0 + seed)) * (1.0+w*.16);
    if (uIntake > .5) radial = uBaseRadius * (.038 + pow(t, .88) * (.70+s*.35)) * (1.0 + w*.27);
    radial *= 1.0 + .06*sin(uTime*11.0 + t*16.0 + seed);
    vAcross = w;
    vAlong = t;
    vLane = seed;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(cos(angle)*radial, sin(angle)*radial, z, 1.0);
  }
`;

export const EA_WIND_FRAG = /* glsl */ `
  uniform float uTime, uStrength, uIntake, uLight;
  varying float vAcross, vAlong, vLane;
  ${NOISE}
  void main() {
    float flow = vAlong * (uIntake > .5 ? 7.0 : 13.5) + (uIntake > .5 ? 7.2 : -9.5)*uTime;
    float n = noise(vec2(flow + vLane*5.12, vAcross * 2.6 + vLane*.83));
    float grain = noise(vec2(flow*2.74 + vLane*1.6, vAcross*8.0));
    float streak = abs(vAcross + (n-.48)*.72);
    float bite = smoothstep(.19,.56,n + .23*grain);
    float body = (1.0 - smoothstep(.61 + .27*n, .97 + .20*n, streak)) * bite;
    float edge = exp(-abs(streak - .66 - .11*grain)*27.0) * smoothstep(.26,.7,n+.30*grain);
    float filaments = pow(.5 + .5*sin(vAcross*21.5 + n*4.2), 9.0) * smoothstep(.37,.76,n + .23*grain) * body;
    float tracer = pow(.5 + .5*cos(flow*3.3 + .7*n), 12.0) * exp(-abs(vAcross)*6.5);
    float ends = smoothstep(.0,.095,vAlong) * (1.0 - smoothstep(.83,1.0,vAlong));
    float alpha = (body*.79 + edge*.32 + tracer*.83) * ends * uStrength;
    if (alpha < .022) discard;
    vec3 ink = mix(vec3(.017,.002,.013), vec3(.19,.003,.035), n*n);
    vec3 blood = mix(vec3(1.25,.027,.092), vec3(2.30,.23,.32), grain);
    float heat = clamp(edge*1.07 + filaments*.97 + tracer*.97,0.0,1.0);
    gl_FragColor = vec4(mix(ink,blood*uLight,heat) + vec3(.43,.12,.16)*tracer, clamp(alpha,0.0,1.0));
  }
`;

export const EA_FACE_FRAG = /* glsl */ `
  uniform float uTime, uLife, uLight;
  varying vec2 vUv;
  ${NOISE}
  void main() {
    vec2 p = vUv*2.0 - 1.0;
    float r = length(p), a = atan(p.y,p.x);
    float n = noise(p*9.0 + vec2(2.0*uTime,-1.3*uTime));
    float grain = noise(p*23.0 - vec2(5.0*uTime,3.3*uTime));
    float arms = .50+.50*sin(5.0*a - 17.8*r + 12.0*uTime + 2.1*n);
    float sheets = .50+.50*sin(3.0*a + 21.0*r - 8.8*uTime - 2.0*n);
    float serration = .91 + .065*sin(a*9.0+uTime*12.5) + (n-.50)*.12;
    float footprint = 1.0 - smoothstep(serration-.19, serration+.03, r);
    float soot = smoothstep(.08,.66, .44*arms + .16*sheets + .52*n);
    float lip = exp(-abs(r - (serration-.07))*62.0) * smoothstep(.18,.68,arms*.52+n*.61);
    float curl = pow(arms, 13.0)*soot * smoothstep(.16,.64,r);
    float shear = pow(sheets,22.0)*smoothstep(.50,.89,n*.46+grain*.62) * smoothstep(.10,.62,r);
    float eye = exp(-r*r*13.0);
    float hot = clamp(.23*eye*grain+1.22*lip+1.12*curl+.62*shear, 0.0, 1.0);
    float alpha = max(footprint*(.16+.72*soot+.68*eye),lip*.92) * uLife;
    if (alpha < .022) discard;
    vec3 voidColor = mix(vec3(.013,.002,.013),vec3(.19,.004,.052),n*.74 + arms*.25);
    vec3 corona = mix(vec3(1.24,.014,.063),vec3(2.50,.35,.38), grain);
    gl_FragColor = vec4(mix(voidColor, corona*uLight, hot),clamp(alpha,0.0,1.0));
  }
`;

// Rolled, torn ribbons at a sharp compression boundary: not a constant
// circular muzzle ring. The asymmetric tongues wrap in opposite directions.
export const EA_SHOCK_FRAG = /* glsl */ `
  uniform float uTime, uLife, uLight, uSpin;
  varying vec2 vUv;
  ${NOISE}
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p), a = atan(p.y, p.x) + uSpin*uTime*6.2;
    float teeth = sin(a*6.0 - r*16.0) * .58 + sin(a*13.0+r*31.0)*.28;
    float shell = .79 + teeth*.14;
    float n = noise(vec2(cos(a),sin(a))*10.2 + r*2.0);
    float d = r - shell;
    float fold = exp(-abs(d)*61.0) * (.22 + .78*smoothstep(.19,.72,n));
    float wake = exp(-abs(d+.024)*22.0) * smoothstep(.14,.68,n) * .66;
    float lick = pow(.5 + .5*sin(8.0*a+r*23.0),14.0) * exp(-abs(d-.045)*22.0) * .64;
    float alpha = max(wake,fold + lick*.41) * uLife;
    if (alpha < .022) discard;
    vec3 soot = vec3(.05,.002,.024);
    vec3 plasma = mix(vec3(1.52,.025,.10),vec3(2.14,.37,.45),n);
    gl_FragColor = vec4(mix(soot,plasma*uLight,clamp(fold*1.25+lick*.85,0.0,1.0)),clamp(alpha,0.0,1.0));
  }
`;

export const EA_RIFT_FRAG = /* glsl */ `
  uniform float uLife, uSeed, uTime, uLight;
  varying vec2 vUv;
  ${NOISE}
  float jag(float x, float salt) {
    float segment = floor(x);
    return mix(hash(vec2(segment,salt)), hash(vec2(segment+1.0,salt)), fract(x)) - .50;
  }
  void main() {
    vec2 p = vUv*2.0 - 1.0;
    float x = p.x, y = p.y;
    float split = .21*jag(x*8.3,uSeed) + .17*jag(x*15.0,uSeed+3.3) + x*.14;
    float taper = pow(max(0.0,1.0-abs(x)), .58);
    float width = (.036 + .26 * uLife) * taper * (.60 + 1.14*hash(vec2(floor(x*9.),uSeed+1.0)));
    float d = abs(y - split);
    float well = (1.0 - smoothstep(width*.83,width*1.07+.012,d)) * smoothstep(.0,.07,taper);
    float lip = exp(-abs(d-width)*76.) * (.62 + .35*noise(vec2(x*21.0,uSeed)));
    float forks = 0.0;
    for (int i=0; i<4; i++) {
      float k = float(i), anchor = -.73 + k*.42;
      float b = x-anchor, side = mod(k,2.0) < .5 ? 1.0 : -1.0;
      float arch = side*(b*.86 + .18 + jag(b*15.6,uSeed+k)*.26);
      float mask = smoothstep(-.02,.16,b) * (1.0-smoothstep(.38,.64,b));
      forks += exp(-abs(y-split-arch)*(85.0+b*60.0)) * mask;
    }
    float nebula = noise(vec2(x*15.0 + uTime*1.28,(y-split)*22.0-uTime*2.8));
    float stars = step(.981,hash(floor(vec2(x*73.,y*36.)) + uSeed)) * well * nebula;
    float seam = clamp(lip + forks*.83,0.0,1.0);
    float life = smoothstep(.0,.37,uLife);
    float alpha = max(well*.92, max(forks*.74,lip*.88)*taper) * life;
    if (alpha < .025) discard;
    vec3 dark = mix(vec3(.008,.002,.018),vec3(.23,.009,.059),pow(nebula,3.5));
    vec3 heat = mix(vec3(1.12,.026,.096),vec3(2.60,.43,.50),nebula);
    gl_FragColor = vec4(mix(dark,heat*uLight,seam) + stars*vec3(.89,.28,.41),alpha);
  }
`;

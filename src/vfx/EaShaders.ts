import * as THREE from 'three';

export const EA_PLANE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const EA_NOISE = /* glsl */ `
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

export function eaShader(fragmentShader: string, values: Record<string, number>, vertexShader = EA_PLANE_VERT,
  blending: THREE.Blending = THREE.NormalBlending, side: THREE.Side = THREE.DoubleSide): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({ vertexShader, fragmentShader,
    uniforms: Object.fromEntries(Object.entries(values).map(([k, value]) => [k, { value }])),
    side, blending, transparent: true, forceSinglePass: true, depthWrite: false, toneMapped: false });
}

export const EA_PORTAL_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime, uLife;
  ${EA_NOISE}
  float ring(float r, float d, float w) { return exp(-abs(r-d)/w); }
  void main() {
    vec2 p = vUv*2.0-1.0;
    float r = length(p), a = atan(p.y,p.x);
    vec2 az = vec2(cos(a),sin(a));
    float n = noise(az*7.0 + r*6.0 - uTime*1.4);
    float ed = .694+.026*sin(a*8.0+uTime*2.2)+.016*sin(a*17.0-uTime*4.0);
    float well = (1.0-smoothstep(ed-.04,ed+.07,r));
    float folds = pow(.5+.5*sin(a*9.0 + r*34.0 - uTime*5.0 + n*3.6),4.0) * exp(-abs(r-.61)*10.0);
    float rim = ring(r,ed,.013)*(.70+.3*n) + ring(r,.86,.006)*.73 + ring(r,.906,.006)*.59 + ring(r,.887,.018)*.24;
    float ticks = step(.79,fract(a/TAU*46.0))*(smoothstep(.78,.791,r)-smoothstep(.83,.84,r));
    float facets = ring(r,.79,.013) * pow(abs(sin(a*4.0)),18.0);
    float stamp = fract(a/TAU*24.0+.02*sin(uTime));
    float socket = step(.14,stamp)*(1.0-step(.78,stamp));
    float marks = socket * ring(r,.883+.009*cos(stamp*12.56),.005);
    float current = ring(r,.42+.07*cos(a*6.0-uTime*2.4),.14)*n;
    float gold = rim + folds*.68 + facets*1.65 + ticks*.68 + marks*.81 + current*.49;
    float veil = ring(r,ed+.022,.086) * (.38+.62*n) * .59;
    float alpha = max(well * (.78+.19*n), clamp(gold*.95 + veil,0.0,1.0))*uLife;
    if (alpha < .012) discard;
    vec3 dark = vec3(.023,.006,.024) + vec3(.34,.083,.017) * n * folds;
    vec3 bronze = mix(vec3(1.62,.38,.025),vec3(3.2,1.80,.32),n);
    gl_FragColor = vec4(mix(dark, bronze, min(gold+.24*veil,1.0)), alpha);
  }
`;

/** Fine concentric seals, one per orbiting caustic plane. */
export const EA_SEAL_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime, uLife, uGold;
  ${EA_NOISE}
  float edge(float d,float w) { return exp(-abs(d)/w); }
  void main() {
    vec2 p=vUv*2.0-1.0;
    float a=atan(p.y,p.x), r=length(p);
    float dial=fract(a/TAU*36.0);
    float dash=step(.16,dial)*(1.0-step(.79,dial));
    float region=mod(a+TAU*.5, TAU/8.0)-TAU/16.0;
    float oct=r*cos(region);
    float jog=exp(-abs(dial-.49)*10.0);
    float glyph=edge(r-.82,.006)*dash + edge(r-.854,.009)*jog + edge(r-.79,.007)*jog;
    float inlay=edge(oct-.60,.005)*(.34+.66*pow(abs(cos(a*4.0+uTime*.73)),3.0));
    float hair=edge(r-.91,.004)+edge(r-.736,.003)*.81;
    float wash=edge(r-.82,.089)*.12;
    float signal=pow(.5+.5*cos(a*3.0-uTime*1.45),12.0);
    float spoke=pow(abs(sin(a*4.0)),42.0)*edge(r-.64,.059);
    float alpha=(glyph*.70 + hair*.62 + inlay*.87 + wash + spoke*.61)*uLife*(.68+.32*signal);
    if(alpha<.010) discard;
    vec3 col=mix(vec3(1.93,.069,.16),vec3(2.70,1.12,.27),uGold);
    gl_FragColor=vec4(mix(col,vec3(3.97,2.65,1.29),min(1.0,(spoke+hair)*.28)),min(alpha,1.0));
  }
`;

// Local, asymmetrical arcane haze. The opaque world still occludes the grade,
// embers and all effects in front of a monolith.
export const EA_HAZE_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime, uLife, uGold;
  ${EA_NOISE}
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    vec2 q = p * 4.8 + vec2(.17, -.34)*uTime;
    float n = .58*noise(q)+.29*noise(q*2.28+vec2(uTime*.17,.85))+.13*noise(q*5.1);
    float thread = noise(q+vec2(n*3.0,0.0));
    float wisps = smoothstep(.25,.8,n*.62 + thread*.52);
    float alpha = (1.0-smoothstep(.18,1.0,r))*wisps*uLife;
    vec3 crimson = mix(vec3(.15,.003,.017),vec3(.78,.052,.032),thread*n);
    vec3 gold = mix(vec3(.61,.034,.012),vec3(1.24,.56,.095),thread);
    gl_FragColor = vec4(mix(crimson,gold,uGold), alpha);
  }
`;

// Animated core, hotter than its red atmosphere, with a shaped corona
// rather than a single blown-out circle. Charge glint never changes aim.
export const EA_NOVA_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime, uLife, uGold, uHot, uOrb;
  ${EA_NOISE}
  void main() {
    vec2 p = vUv*2.0-1.0;
    float r = length(p), a = atan(p.y,p.x);
    if (uOrb > .5) {
      // The centre is a rolling sphere of plasma, with a separate feathered
      // corona: high luminance without turning the whole orb into white UI.
      float gust = noise(vec2(cos(a),sin(a))*3.3 + vec2(uTime*.71,-uTime*.62));
      float rim = .287 + (gust-.5)*.045;
      vec2 d = p / rim;
      float lip = sqrt(max(0.0,1.0-dot(d,d)));
      vec2 flow = d*4.4 + vec2(lip*1.42 - uTime*.93,lip*2.05 + uTime*1.75);
      float scorch = noise(flow + vec2(0.0,noise(flow*.53)*1.8));
      float cells = noise(flow*1.86 + vec2(uTime*.38,scorch*2.37));
      float lace = exp(-abs(scorch + .22*cells - .59)*12.0);
      float disc = (1.0-smoothstep(rim-.020,rim+.013,r));
      float knot = (1.0-smoothstep(.0,.207,length(p-vec2(-.051,.041)))) * (.69+.31*cells);
      float skin = exp(-abs(r-rim)*47.0);
      float twists = pow(.5+.5*cos(8.0*a - r*26.0 + uTime*5.6+gust*4.9),3.0);
      float flames = max(.0,exp(-abs(r-rim-.055-gust*.09)*12.4)*(.22+.78*twists));
      float aureole = exp(-r*r*6.15)*(1.0-smoothstep(.77,1.0,r));
      vec3 licks = mix(vec3(2.58,.083,.021),vec3(3.42,.60,.062),uGold*.62);
      vec3 coal = mix(vec3(1.31,.072,.014),vec3(2.85,.79,.096),smoothstep(.17,.84,scorch));
      vec3 core = mix(coal,vec3(4.4,2.85,1.45),clamp(.82*knot+.40*lace+.47*skin,0.0,1.0));
      float halo = (.33*flames+.27*aureole+.31*skin)*(1.0-disc);
      float coverage = clamp(disc+halo,0.0,1.0)*uLife;
      if (coverage<.012) discard;
      gl_FragColor = vec4(mix(licks+skin*vec3(.47,.62,.20),core,disc)*uHot,coverage);
      return;
    }
    float n = noise(p*6.1 + vec2(uTime*1.9,-uTime*2.97));
    float rag = .213 + .027*sin(5.0*a+uTime*10.0) + .056*(n-.45);
    float inner = 1.0 - smoothstep(rag-.065,rag+.045,r);
    float hotEdge = exp(-abs(r-rag)*27.0)*.78;
    float glare = exp(-r*r*5.17) * (1.0 - smoothstep(.57,1.0,r));
    float licking = pow(.5+.5*cos(7.0*a - 12.6*r + uTime*6.1 + n*2.1),4.0);
    float turbulent = exp(-abs(r-.38-.08*n)*9.6)*smoothstep(.17,.85,n+.33*licking);
    vec3 plasma = mix(vec3(2.52,.047,.092),vec3(2.8,.89,.145),uGold);
    vec3 chroma = mix(plasma,vec3(6.3,5.14,4.02),min(1.0,hotEdge*.68+n*.17+inner));
    float alpha = (inner*.98 + hotEdge*.50 + glare*(.22+.36*n+.12*licking) + turbulent*.47) * uLife;
    if (alpha < .012) discard;
    gl_FragColor = vec4(chroma * uHot, clamp(alpha,0.0,1.0));
  }
`;

// Camera-horizontal anamorphic gold filament, localized to the charge point.
export const EA_GLINT_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uLife, uGold, uSpark;
  void main() {
    vec2 p = abs(vUv*2.0-1.0);
    float tail = pow(max(0.0,1.0-p.x),.71);
    float needle = exp(-p.y*(68.0+84.0*p.x)) * tail;
    float star = exp(-p.x*21.0-p.y*9.5) * (1.0-smoothstep(.41,1.0,p.y));
    float veil = exp(-p.y*10.0-p.x*2.7)*tail*.28;
    float prism = exp(-p.x*37.0-p.y*4.2)*uSpark;
    float alpha = (needle*.90+star*.68+veil+.68*prism)*uLife;
    if(alpha < .009) discard;
    vec3 hot = mix(vec3(3.15,.085,.22),vec3(3.2,1.88,.56),uGold);
    gl_FragColor = vec4(mix(hot,vec3(4.4,3.45,2.18),clamp(needle*.62+star*.25+prism*.27,0.0,1.0)),min(alpha,1.0));
  }
`;

// Physical sheets braid around the shaft in both directions. Wide dark
// surfaces are intentionally retained behind each bright filament.
export const EA_STORM_VERT = /* glsl */ `
  uniform float uTime, uAngle, uLife, uSpan;
  varying float vLane, vT, vSide;
  void main() {
    float t = position.y, w = position.x, id = position.z;
    float s = fract(id*.6180339), bank = mod(id,3.0);
    float sense = mod(id,2.0) < .5 ? 1.0 : -1.0;
    float a = id*2.399963 + sense*(t*(6.6+s*8.0)+uAngle*(.33+.15*s));
    a += .35*sin(t*11.0 + id*.82 + uTime*.93) + w*(.143+.18*s);
    float waist = pow(max(0.0,sin(t*3.14159)),.68);
    float r = (1.34+s*4.57+bank*.39) * (.28+.86*waist);
    r *= (.44 + .56*uSpan)*(1.0 + .18*sin(t*11.0+id) + .17*w);
    float y = -.28 + t*(5.16 + 1.16*s) + .37*sin(a*1.73+id) + w*(.37+s*.71);
    vLane = id; vT = t; vSide = w;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(cos(a)*r,y,sin(a)*r,1.0);
  }
`;

export const EA_STORM_FRAG = /* glsl */ `
  varying float vLane, vT, vSide;
  uniform float uTime, uLife, uSpan;
  ${EA_NOISE}
  void main() {
    float t = vT, s = vSide, shadow = step(1.5,mod(vLane,3.0));
    float flow = t*19.0-uTime*(4.7+uSpan*5.7)+vLane*3.9;
    float n = noise(vec2(flow,s*3.1+vLane*.48));
    float grain = noise(vec2(flow*2.13+.7,s*5.2));
    float edge = abs(s+(n-.50)*.45);
    float cut = .76+.15*n;
    float veil = (1.0-smoothstep(cut-.43,cut+.12,edge))*smoothstep(.14,.68,n+.27*grain);
    float curl = exp(-abs(edge-cut+.15)*11.6)*(.44+.56*grain)*smoothstep(.19,.70,n+.29*grain);
    float ribbon = exp(-abs(s+.23+(n-.5)*.59)*10.0);
    float thread = (ribbon*.56 + .44*pow(.5+.5*cos(19.4*s+n*4.9),7.0)) * veil;
    float knot = smoothstep(.51,.88,n*.60+grain*.4) * ribbon;
    float edges = smoothstep(0.0,.136,t)*(1.0-smoothstep(.81,1.0,t));
    float alpha = (veil*(.68+.12*shadow)+curl*.73+thread*.67)*edges*uLife;
    if(alpha < .021) discard;
    vec3 ink = mix(vec3(.017,.0009,.010),vec3(.58,.007,.039),n*(1.0-.53*shadow));
    vec3 crimson = mix(vec3(2.34,.021,.047),vec3(3.75,.246,.146),grain*grain);
    vec3 col = mix(ink,crimson,clamp(curl*1.92+thread*1.01,0.0,1.0)*(1.0-.62*shadow));
    col += vec3(1.46,.56,.22)*knot*(1.0-shadow);
    gl_FragColor = vec4(col,min(alpha,1.0));
  }
`;

/** One bounded ray integral, not an opaque cone textured like a laser. The
 * proxy is closed and only its back is drawn (including a camera in the ray).
 * Each sample has a hot, noisy core and a darker scarlet mantle. */
export const EA_BEAM_VERT = /* glsl */ `
  uniform float uProxy, uScale, uBase, uSpread;
  varying vec3 vLocal;
  void main() {
    float d = position.z * uProxy;
    float r = (uBase + uSpread*d) * uScale * 1.48;
    vLocal = vec3(position.xy*r,d);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(vLocal,1.0);
  }
`;

export const EA_BEAM_FRAG = /* glsl */ `
  uniform float uTime, uLength, uProxy, uScale, uLife, uLight, uBase, uSpread, uHeight, uHorizon, uStop;
  uniform vec3 uEye, uUp;
  uniform mat4 uClip;
  varying vec3 vLocal;
  ${EA_NOISE}

  // Intersect a finite expanding cone. Intersect the end planes first so
  // the quadratic can't pick the mirrored cone behind its virtual apex.
  bool beamInterval(vec3 eye, vec3 ray, out vec2 interval) {
    float lo=0.0, hi=uHorizon*1.74;
    if (abs(ray.z)<.00004) {
      if (eye.z<0.0 || eye.z>uProxy) return false;
    } else {
      vec2 zlim = (vec2(0.0,uProxy)-eye.z) / ray.z;
      lo = max(lo,min(zlim.x,zlim.y));
      hi = min(hi,max(zlim.x,zlim.y));
    }
    float eyeY = uHeight + dot(uUp,eye), rayY = dot(uUp,ray);
    if (rayY>.00004) lo=max(lo,-eyeY/rayY);
    else if (rayY<-.00004) hi=min(hi,-eyeY/rayY);
    else if (eyeY<0.0) return false;
    if(hi<=lo) return false;
    const float skirt = 1.44;
    float expansion = uScale*skirt*uSpread;
    float R = uScale*skirt*uBase + expansion*eye.z;
    float s = expansion*ray.z;
    float a = dot(ray.xy,ray.xy)-s*s;
    float b = dot(eye.xy,ray.xy)-R*s;
    float c = dot(eye.xy,eye.xy)-R*R;
    if(abs(a)<.00004) {
      if(abs(b)<.00004 && c>0.0) return false;
      if(b>.00004) hi=min(hi,-c/(2.0*b));
      else if(b<-.00004) lo=max(lo,-c/(2.0*b));
    } else {
      float delta=b*b-a*c;
      if(delta<0.0) { if(a>0.0) return false; }
      else {
        float q = -b-sign(b+.00000001)*sqrt(delta);
        float rootA = q/a, rootB = abs(q)>.000001 ? c/q : -b/a;
        vec2 roots = vec2(min(rootA,rootB),max(rootA,rootB));
        if(a>0.0) { lo=max(lo,roots.x); hi=min(hi,roots.y); }
        else if(lo<=roots.x) hi=min(hi,roots.x);
        else lo=max(lo,roots.y);
      }
    }
    interval=vec2(lo,hi);
    return hi>lo;
  }

  void main() {
    vec3 direction=normalize(vLocal-uEye);
    vec2 span;
    if(!beamInterval(uEye,direction,span)) discard;
    float sampleSpan=span.y-span.x;
    // Slightly staggered strata suppress bands without flicker or TAA.
    float offset=.5+(noise(gl_FragCoord.xy*.097)-.5)*.14;
    vec3 sum=vec3(0.0);
    float coverage=0.0, sampleDepth=span.y;
    for(int j=0;j<EA_BEAM_SAMPLES;j++) {
      float t=(float(j)+offset)/float(EA_BEAM_SAMPLES);
      float curvature = mix(1.0,.45,smoothstep(34.0,190.0,sampleSpan));
      float distance=span.x+t*(curvature+(1.0-curvature)*t)*sampleSpan;
      float stepLen=sampleSpan*(curvature+2.0*(1.0-curvature)*t)/float(EA_BEAM_SAMPLES);
      vec3 p=uEye+direction*distance;
      float z=p.z;
      float r=(uBase+uSpread*z)*uScale;
      float muzzle=mix(.21,1.0,smoothstep(0.0,10.8,z));
      float dissolve=smoothstep(uLength-max(1.9,r*.29),uLength,z);
      float end=(1.0-dissolve*mix(.82,.05,uStop))*(1.0-smoothstep(uHorizon*.62,uHorizon,z));
      vec2 uv=p.xy / max(r*muzzle,.016);
      float radial=length(uv);
      if (radial>1.47) continue;
      vec2 advect=vec2(z*.102-25.1*uTime, sin(z*.055-uTime*6.5)*.42);
      float coarse=noise(advect+vec2(uv.x*4.48+uv.y*.91, uv.y*5.31-uv.x*.44));
      float fine=noise(advect*vec2(.67,2.5) + vec2(uv.y*7.54, uv.x*8.1 + coarse*.9));
      float swirl=sin(z*.092-uTime*10.0)*uv.x + cos(z*.092-uTime*10.0)*uv.y;
      float fold=radial + (coarse-.53)*.38 + (.5-fine)*.116 + swirl*.113;
      float brim=1.0-smoothstep(.74,1.31,fold);
      float core=1.0-smoothstep(.16,.81,fold + .08*(fine-.5));
      float bubble=smoothstep(.29,.87,coarse*.59+fine*.41);
      float lick=exp(-abs(fold-.86)*9.2)*smoothstep(.28,.88,coarse+.15*fine);
      float braid=pow(.5+.5*sin(swirl*10.6+coarse*3.5+z*.070-uTime*6.8),6.0);
      vec3 carbon=mix(vec3(.017,.0014,.011),vec3(.65,.005,.026),pow(coarse,3.1));
      vec3 ruby=mix(vec3(1.42,.018,.045),vec3(3.84,.28,.095),bubble);
      vec3 mantle=mix(carbon, ruby, min(1.0,lick*1.15 + braid*.69));
      vec3 amber=mix(vec3(2.55,.37,.046),vec3(5.05,2.49,.53),bubble);
      vec3 white=mix(vec3(4.75,3.11,1.24),vec3(6.48,5.43,3.73),bubble);
      vec3 heat=mix(amber,white,smoothstep(.29,.91,core+braid*.33));
      vec3 col=mix(mantle,heat,smoothstep(.025,.73,core))*uLight;
      col += vec3(1.15,.28,.059)*lick*braid*.62;
      float optical=(.32 + .83*core + .19*bubble + .28*lick)*brim*end;
      float depth = min(3.2,stepLen/max(.78,r))*3.35;
      float a = (1.0-exp(-optical*depth))*uLife;
      if(a>.029 && sampleDepth==span.y) sampleDepth=max(span.x,distance-stepLen*.42);
      sum+=col*a*(1.0-coverage);
      coverage+=a*(1.0-coverage);
    }
    if(coverage<.022) discard;
    vec3 nearPoint=uEye+direction*max(.24,sampleDepth);
    // A distant tube can still be optically thick after integration. Apply
    // aerial falloff to its final opacity too, never draw a horizon cap.
    float haze=1.0-smoothstep(uHorizon*.22,uHorizon*.91,nearPoint.z);
    if (coverage*haze < .018) discard;
    vec4 clip=uClip*vec4(nearPoint,1.0);
    gl_FragDepth=clamp(clip.z/clip.w*.5+.5,0.0,1.0);
    gl_FragColor=vec4(sum/max(coverage,.001),coverage*haze);
  }
`;

export const EA_PRESSURE_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime, uLife, uGold;
  ${EA_NOISE}
  void main() {
    vec2 p=vUv*2.0-1.0;
    float d=length(p), a=atan(p.y,p.x);
    float n=noise(vec2(cos(a),sin(a))*16.0+d*4.0);
    float boundary=.76 + .076*sin(7.0*a-uTime*15.0)+.067*(n-.5);
    float lip = exp(-abs(d-boundary)*53.0);
    float billow=exp(-abs(d-boundary+.062)*19.0)*smoothstep(.23,.84,n);
    float branches=pow(max(0.0,.5+.5*cos(21.0*a+d*17.0)),9.0)*exp(-abs(d-boundary)*14.0);
    float alpha=(lip*.70+billow*.50+branches*.29)*uLife;
    if(alpha<.012) discard;
    vec3 red=mix(vec3(.66,.005,.031),vec3(2.75,.17,.21),lip);
    vec3 gold=mix(vec3(1.35,.081,.025),vec3(3.5,1.66,.39),lip);
    gl_FragColor=vec4(mix(red,gold,uGold),clamp(alpha,0.0,1.0));
  }
`;
export const EA_RIFT_FRAG = /* glsl */ `
  uniform float uLife, uSeed, uTime, uLight;
  varying vec2 vUv;
  ${EA_NOISE}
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

/** Surface heating, radial melt fractures and bouncing ejecta, projected on
 * the actual impact plane (wall, cut face or floor) instead of the muzzle. */
export const EA_CONTACT_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime,uLife,uPulse,uScale;
  ${EA_NOISE}
  void main() {
    vec2 p=vUv*2.0-1.0;
    float r=length(p), a=atan(p.y,p.x);
    vec2 az=vec2(cos(a),sin(a));
    float n=noise(az*6.7+r*7.0+uTime*.94);
    float w=noise(p*7.7+vec2(2.8,-1.2)*uTime);
    float rag=r + (n-.52)*(.18+.05*uPulse);
    float heat=exp(-rag*rag*(7.9+1.3*(1.0-uScale)))*(.47+.53*w);
    float core=1.0-smoothstep(.10,.41,rag+(w-.48)*.13);
    float tongues=pow(.5+.5*cos(a*17.0 + n*3.8 - r*2.5),8.0) * (1.0-smoothstep(.27,.97,r));
    float glass=exp(-abs(rag-.61-.13*uPulse)*18.0)*smoothstep(.32,.94,n)*(.23+.77*uPulse);
    float split=pow(.5+.5*cos(a*13.0+noise(p*8.4)*2.7+r*6.3),15.0);
    float faults=split*(1.0-smoothstep(.60,.98,r))*smoothstep(.24,.63,r)*(.38+.62*w);
    float cascade=exp(-abs(rag-.36-.39*(1.0-uPulse))*23.0)*(.34+.66*w)*uPulse;
    float edge=1.0-smoothstep(.74,.99,r);
    vec3 heatTint=mix(vec3(1.95,.063,.051),vec3(5.12,1.82,.48),clamp(heat+uPulse*.16,0.0,1.0));
    vec3 col=mix(heatTint,vec3(7.1,5.8,3.59),core);
    col+=vec3(2.72,.72,.17)*(faults*.81+cascade*1.1);
    float alpha=(heat*.77+core*.60+tongues*.39+glass*.49+faults*.53+cascade*.48)*edge*uLife;
    if(alpha<.013) discard;
    gl_FragColor=vec4(col,min(alpha,.97));
  }
`;

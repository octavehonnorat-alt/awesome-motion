/* Tachyscope. Free in any site, not for sale on its own. Licence: https://octavehonnorat-alt.github.io/tachyscope/licence.txt */
var v=`
uniform vec4 uLook; // pointer x, y (-1..1), light level, unused
float softbox(vec3 r, vec3 c, vec3 u, vec2 h, float s){
  float k = dot(r, c);
  if (k < .02) return 0.;
  vec2 d = abs(vec2(dot(r, u), dot(r, cross(c, u)))/k) - h;
  vec2 e = smoothstep(vec2(s), vec2(-s), d);
  vec2 n = h/(h + .45*s);
  return e.x*e.y*n.x*n.y;
}
vec3 studio(vec3 r, float rough){
  r = normalize(r + vec3(-uLook.x*.10, uLook.y*.07, 0.));
  float s = .025 + rough*.85;
  vec3 X = vec3(1, 0, 0);
  vec3 l = mix(vec3(.050, .026, .026), vec3(.085, .088, .105), smoothstep(-.7, .8, r.y));
  l += vec3(8.6, 7.7, 6.6)*softbox(r, vec3(-.527, .553, .645), normalize(vec3(.774, 0., .633)), vec2(.36, .27), s);
  l += vec3(6.2, 6.9, 7.8)*softbox(r, vec3(.6209, .0994, .7776), normalize(vec3(.781, 0., -.624)), vec2(.075, .95), s);
  l += vec3(3.0, 3.2, 3.5)*softbox(r, vec3(-.2392, -.0498, .9697), normalize(vec3(.971, 0., .2395)), vec2(.035, .75), s);
  l += vec3(4.6, 4.2, 4.0)*softbox(r, vec3(.9156, .199, .3484), normalize(vec3(.3556, 0., -.9346)), vec2(.25, .8), s);
  l += vec3(2.4, 1.3, 1.1)*softbox(r, vec3(.0995, -.7463, .6582), X, vec2(.8, .12), s);
  return l*uLook.z;
}
vec3 fresnel(vec3 f0, float c){ return f0 + (1. - f0)*pow(1. - clamp(c, 0., 1.), 5.); }`,m=`
vec3 film(vec3 x){ x = mix(x, vec3(dot(x, vec3(.2126,.7152,.0722))), .03); return clamp((x*(2.51*x + .03))/(x*(2.43*x + .59) + .14), 0., 1.); }
vec3 enc(vec3 c){ return mix(c*12.92, 1.055*pow(max(c, vec3(1e-5)), vec3(1./2.4)) - .055, step(.0031308, c)); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056, .00583715)))); }
`;var f=e=>{let o=e.pitch??0,t=Math.sin(o).toFixed(5),c=Math.cos(o).toFixed(5),r=n=>n.toFixed(5),a=e.reach*1.02+1;return`
in vec2 uv; out vec4 o; uniform vec4 uBox; // width, height, pixels per unit, time
${v}${m}
#define T uBox.w
#define PI 3.14159265
struct M { vec3 c; float rough; float metal; vec3 glow; float soft; };
mat2 rot(float a){ float s = sin(a), c = cos(a); return mat2(c, s, -s, c); }
float box2(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float box(vec3 p, vec3 b, float r){ vec3 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - r; }
float puck(vec2 d, float r){ d += r; return min(max(d.x, d.y), 0.) + length(max(d, 0.)) - r; } // two distances, one rounded edge
float cap(vec3 p, vec3 a, vec3 b, float r){ vec3 q = p - a, c = b - a; return length(q - c*clamp(dot(q, c)/dot(c, c), 0., 1.)) - r; }
float ring(vec2 d, float R, float r){ return length(vec2(length(d) - R, 0.)) - r; }
float smin(float a, float b, float k){ float h = max(k - abs(a - b), 0.)/k; return min(a, b) - h*h*k*.25; }
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
${e.head??""}
float map(vec3 p){ ${e.map} }
void mat(vec3 p, inout vec3 n, vec3 v, inout M m){ ${e.mat} }
vec3 normal(vec3 p, float e){ vec2 k = vec2(1, -1); return normalize(k.xyy*map(p + k.xyy*e) + k.yyx*map(p + k.yyx*e) + k.yxy*map(p + k.yxy*e) + k.xxx*map(p + k.xxx*e)); }
float shade(vec3 p, vec3 l, float k, float far){ float r = 1., t = far*.012; for (int i = 0; i < 26; i++) { float d = map(p + l*t); r = min(r, k*d/t); t += clamp(d*.85, far*.012, far*.16); if (r < .01 || t > far) break; } r = clamp(r, 0., 1.); return r*r*(3. - 2.*r); }
void main(){
  vec2 q = (uv - .5)*uBox.xy; ${e.stand?`q.y += ${r(e.look??0)};`:""}
  const vec3 fw = vec3(0., -${t}, -${c}), up = vec3(0., ${c}, -${t}); const float D = ${r(a)}, W = ${r(e.perspective??0)};
  mat3 view = mat3(1., 0., 0., 0., ${c}, ${t}, 0., -${t}, ${c}); // world to camera, by columns
  vec3 key = normalize(vec3(-.42, .62, .66))*view, off = vec3(q.x, 0., 0.) + up*q.y, rd = normalize(fw + off*W), ro = off*(1. - W*D) - fw*D;
  float px = 1./uBox.z, t = 0., near = 1e3, tn = 0.;
  for (int i = 0; i < ${e.steps??80}; i++) { float d = map(ro + rd*t); if (d < near) { near = d; tn = t; } if (d < px*.2 || t > D*2.) break; t += d*.86; }
  float cover = clamp(1. - near/px, 0., 1.);
  float den = ${e.stand?"rd.y":"rd.z"}, tg = -${e.stand?"ro.y":"ro.z"}/den; vec3 g = ro + rd*tg, gn = ${e.stand?"vec3(0, 1, 0)":"vec3(0, 0, 1)"};
  vec2 rim = uBox.xy*.5 - abs((uv - .5)*uBox.xy);
  float dark = (1. - shade(g + gn*.01, key, 5., D*1.6))*.42; float touch_ = clamp(1. - map(g + gn*${r(e.reach*.02)})/${r(e.reach*.09)}, 0., 1.);
  dark = max(dark, touch_*touch_*.5)*${r(e.shadow??1)}*smoothstep(0., ${r(e.reach*.12)}, min(rim.x, rim.y))*step(0., tg);
  vec4 base = vec4(vec3(.055, .012, .018)*dark, dark);
  if (cover > 0.) {
    vec3 p = ro + rd*tn, n = normal(p, max(px*.7, ${r(e.reach*.0012)})), v = -rd;
    M m = M(vec3(.8), .5, 0., vec3(0), 0.); mat(p, n, v, m);
    float s = ${r(e.reach*.05)}, ao = clamp(.35 + .65*map(p + n*s)/s, 0., 1.)*clamp(.55 + .45*map(p + n*s*2.6)/(s*2.6), 0., 1.), sh = shade(p + n*px*1.5, key, 8., D*1.2);
    vec3 nv = view*n, r = view*reflect(-v, n); float c = max(dot(n, v), 0.);
    vec3 dif = studio(nv, 1.)*.62 + studio(normalize(nv + normalize(vec3(-.42, .62, .66))), 1.)*.60*mix(.35, 1., sh) + .24;
    dif += m.soft*(.35 + .65*sh)*(.35 + .4*pow(1. - c, 2.));
    vec3 k = m.metal > .5 ? fresnel(m.c, c)*(studio(r, m.rough)*1.2*mix(.55, 1., sh)) + m.c*(studio(nv, 1.)*.28 + .05) : m.c*dif + studio(r, m.rough)*fresnel(vec3(.045), c)*mix(.4, 1., sh)*(1.15 - .5*m.rough);
    k = k*ao + m.glow;
    k = enc(film(k)) + (ign(gl_FragCoord.xy) - .5)/220.;
    base = mix(base, vec4(k, 1.), cover);
  }
  o = base;
}`};function s(e,o,t,c,r,a=""){e.room(...t),e.css(`&{cursor:pointer}&[data-plain]{background:${c};border-radius:28%}${a}`);let n=e.shader(f(o),{box:t});e.loop(()=>(n?.draw(r()),!1))}export{s as a};

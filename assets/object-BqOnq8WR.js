import{n,t}from"./studio-B-sjiId9.js";var e=e=>{let r=e.pitch??0,i=Math.sin(r).toFixed(5),a=Math.cos(r).toFixed(5),o=n=>n.toFixed(5),s=e.reach*1.02+1;return`
in vec2 uv; out vec4 o; uniform vec4 uBox; // width, height, pixels per unit, time
${t}${n}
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
${e.head??``}
float map(vec3 p){ ${e.map} }
void mat(vec3 p, inout vec3 n, vec3 v, inout M m){ ${e.mat} }
vec3 normal(vec3 p, float e){ vec2 k = vec2(1, -1); return normalize(k.xyy*map(p + k.xyy*e) + k.yyx*map(p + k.yyx*e) + k.yxy*map(p + k.yxy*e) + k.xxx*map(p + k.xxx*e)); }
float shade(vec3 p, vec3 l, float k, float far){ float r = 1., t = far*.012; for (int i = 0; i < 26; i++) { float d = map(p + l*t); r = min(r, k*d/t); t += clamp(d*.85, far*.012, far*.16); if (r < .01 || t > far) break; } r = clamp(r, 0., 1.); return r*r*(3. - 2.*r); }
void main(){
  vec2 q = (uv - .5)*uBox.xy; ${e.stand?`q.y += ${o(e.look??0)};`:``}
  const vec3 fw = vec3(0., -${i}, -${a}), up = vec3(0., ${a}, -${i}); const float D = ${o(s)}, W = ${o(e.perspective??0)};
  mat3 view = mat3(1., 0., 0., 0., ${a}, ${i}, 0., -${i}, ${a}); // world to camera, by columns
  vec3 key = normalize(vec3(-.42, .62, .66))*view, off = vec3(q.x, 0., 0.) + up*q.y, rd = normalize(fw + off*W), ro = off*(1. - W*D) - fw*D;
  float px = 1./uBox.z, t = 0., near = 1e3, tn = 0.;
  for (int i = 0; i < ${e.steps??80}; i++) { float d = map(ro + rd*t); if (d < near) { near = d; tn = t; } if (d < px*.2 || t > D*2.) break; t += d*.86; }
  float cover = clamp(1. - near/px, 0., 1.);
  float den = ${e.stand?`rd.y`:`rd.z`}, tg = -${e.stand?`ro.y`:`ro.z`}/den; vec3 g = ro + rd*tg, gn = ${e.stand?`vec3(0, 1, 0)`:`vec3(0, 0, 1)`};
  vec2 rim = uBox.xy*.5 - abs((uv - .5)*uBox.xy);
  float dark = (1. - shade(g + gn*.01, key, 5., D*1.6))*.42; float touch_ = clamp(1. - map(g + gn*${o(e.reach*.02)})/${o(e.reach*.09)}, 0., 1.);
  dark = max(dark, touch_*touch_*.5)*${o(e.shadow??1)}*smoothstep(0., ${o(e.reach*.12)}, min(rim.x, rim.y))*step(0., tg);
  vec4 base = vec4(vec3(.055, .012, .018)*dark, dark);
  if (cover > 0.) {
    vec3 p = ro + rd*tn, n = normal(p, max(px*.7, ${o(e.reach*.0012)})), v = -rd;
    M m = M(vec3(.8), .5, 0., vec3(0), 0.); mat(p, n, v, m);
    float s = ${o(e.reach*.05)}, ao = clamp(.35 + .65*map(p + n*s)/s, 0., 1.)*clamp(.55 + .45*map(p + n*s*2.6)/(s*2.6), 0., 1.), sh = shade(p + n*px*1.5, key, 8., D*1.2);
    vec3 nv = view*n, r = view*reflect(-v, n); float c = max(dot(n, v), 0.);
    vec3 dif = studio(nv, 1.)*.62 + studio(normalize(nv + normalize(vec3(-.42, .62, .66))), 1.)*.60*mix(.35, 1., sh) + .24;
    dif += m.soft*(.35 + .65*sh)*(.35 + .4*pow(1. - c, 2.));
    vec3 k = m.metal > .5 ? fresnel(m.c, c)*(studio(r, m.rough)*1.2*mix(.55, 1., sh)) + m.c*(studio(nv, 1.)*.28 + .05) : m.c*dif + studio(r, m.rough)*fresnel(vec3(.045), c)*mix(.4, 1., sh)*(1.15 - .5*m.rough);
    k = k*ao + m.glow;
    k = enc(film(k)) + (ign(gl_FragCoord.xy) - .5)/220.;
    base = mix(base, vec4(k, 1.), cover);
  }
  o = base;
}`};function r(n,t,r,i,a,o=``){n.room(...r),n.css(`&{cursor:pointer}&[data-plain]{background:${i};border-radius:28%}${o}`);let s=n.shader(e(t),{box:r});n.loop(()=>(s?.draw(a()),!1))}export{r as t};
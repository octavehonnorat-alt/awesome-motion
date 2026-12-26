/* Tachyscope. Free in any site, not for sale on its own. Licence: https://octavehonnorat-alt.github.io/tachyscope/licence.txt */
import{l as s}from"./53RWP2MC.js";var x=(r,t="",c=24)=>`
in vec2 uv; out vec4 o; uniform vec4 uBox; uniform vec4 uP; uniform vec3 uA; uniform vec3 uB; uniform vec3 uC;
#define N ${c}
uniform vec4 uT[N];
#define T uBox.w
#define PI 3.14159265
#define NORMAL(H, p, e, k) normalize(vec3(H(p - vec2(e, 0)) - H(p + vec2(e, 0)), H(p - vec2(0, e)) - H(p + vec2(0, e)), k))
mat2 rot(float a){ float s = sin(a), c = cos(a); return mat2(c, s, -s, c); }
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
vec2 hash2(vec2 p){ float h = hash(p); return vec2(h, hash(p + h + 7.3)); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a*noise(p); p = rot(.6)*p*2.03 + 11.; a *= .5; } return s/.9375; }
float edge(float d, float w){ return clamp(.5 - d/w, 0., 1.); }
${t}
vec3 look(vec2 p){ ${r} }
void main(){ o = vec4(clamp(look((uv - .5)*uBox.xy), 0., 1.), 1.); }`;function y(r,t,c,a={}){r.css(`&{min-height:180px;touch-action:pan-y}&[data-plain]{background:${r.meta.paper}}${a.css??""}`);let l=+t.match(/#define N (\d+)/)[1],o=new Float32Array(l*4).fill(99),n=r.shader(t,{dpr:a.dpr??1.5}),e=s(r,a.reach),p=0,f=0;r.press(),r.loop((u,m)=>{e.step(u,m);for(let i=2;i<o.length;i+=4)o[i]+=u;let v=e.x-p,h=e.y-f;return Math.hypot(v,h)>(a.every??14)&&(p=e.x,f=e.y,o.copyWithin(0,4),o.set([e.x,-e.y,0,Math.atan2(-h,v)],o.length-4)),n?.draw({uP:[e.x,-e.y,e.vx,-e.vy],uT:o,...c()}),!!n})}export{x as a,y as b};

import{s}from"./element-BW9-84mf.js";var t=(s,t=``,n=24)=>`
in vec2 uv; out vec4 o; uniform vec4 uBox; uniform vec4 uP; uniform vec3 uA; uniform vec3 uB; uniform vec3 uC;
#define N ${n}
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
vec3 look(vec2 p){ ${s} }
void main(){ o = vec4(clamp(look((uv - .5)*uBox.xy), 0., 1.), 1.); }`;function n(t,n,r,i={}){t.css(`&{min-height:180px;touch-action:pan-y}&[data-plain]{background:${t.meta.paper}}${i.css??``}`);let a=+n.match(/#define N (\d+)/)[1],o=new Float32Array(a*4).fill(99),e=t.shader(n,{dpr:i.dpr??1.5}),c=s(t,i.reach),l=0,u=0;t.press(),t.loop((s,t)=>{c.step(s,t);for(let t=2;t<o.length;t+=4)o[t]+=s;let n=c.x-l,a=c.y-u;return Math.hypot(n,a)>(i.every??14)&&(l=c.x,u=c.y,o.copyWithin(0,4),o.set([c.x,-c.y,0,Math.atan2(-a,n)],o.length-4)),e?.draw({uP:[c.x,-c.y,c.vx,-c.vy],uT:o,...r()}),!!e})}export{t as n,n as t};
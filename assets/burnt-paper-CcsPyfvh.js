var e=`import { color, element, range, reveal } from 'tachyscope';

const BURN = \`in vec2 uv; out vec4 o; uniform vec4 uBox; uniform vec3 uPaper; uniform vec3 uEdge; uniform vec2 uFrom; uniform float uU;
float h(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
float f(vec2 p){ return n(p)*.5 + n(p*2.1 + 7.)*.25 + n(p*4.3 + 3.)*.15 + n(p*9. + 1.)*.1; }
void main(){ vec2 q = (uv - .5)*uBox.xy, a = q - uFrom*uBox.xy; float R = length(uBox.xy)*1.05, d = length(a)/R + (f(q*.018 + 3.) - .5)*.34, e = uU*1.32 - .16 - d, t = uBox.w;
  float grain = f(q*.35)*.09; vec3 c = uPaper*(1. - grain); c = mix(c, uPaper*vec3(.55, .36, .2), smoothstep(-.17, -.045, e)); c = mix(c, vec3(.05, .02, .015), smoothstep(-.06, -.012, e));
  float glow = smoothstep(-.02, -.003, e)*(.6 + .8*f(q*.09 + vec2(0, -t*2.4))); c += uEdge*glow*1.7 + vec3(1., .75, .35)*smoothstep(-.007, 0., e)*glow; float k = 1. - smoothstep(-.0005, .0025, e);
  float spark = step(.985, h(floor(q*.42 + vec2(0, t*46.))))*smoothstep(.0, .05, e)*(1. - smoothstep(.05, .13, e)); o = vec4(c*k + uEdge*spark*1.6, max(k, spark)); if (uU >= 1.) o = vec4(0); }\`;
export default element({
  id: 'burnt-paper', kind: 'reveal', name: 'Burnt paper', line: 'A sheet that catches fire where you clicked and burns away to what is behind.', paper: '#2b2430',
  sample: '<section style="background:#c3202f;color:#ffe2b0;padding:32px 34px;width:250px;border-radius:10px"><h3 style="font:400 34px/1 Shrikhand,Georgia,serif;margin:0 0 10px">Secret menu</h3><p style="margin:0;font-weight:600">Ask for the one with the egg.</p></section>',
  params: { sheet: color('#f1e2b8', 'Paper'), ember: color('#ff6a1f', 'Embers'), time: range(2.6, 0.8, 7, 'Time', 'Seconds to burn.', 's') },
  setup(s) {
    let fx = -0.2, fy = -0.3; s.press((w) => { if (w === 'down') { fx = s.x / 2; fy = -s.y / 2; } }); const sh = s.shader(BURN, { pad: 4, under: false }), rgb = (h: string) => [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255)) as [number, number, number]; if (!sh) return { replay() {} };
    return reveal(s, () => s.p.time, (u) => sh.draw({ uPaper: rgb(s.p.sheet), uEdge: rgb(s.p.ember), uFrom: [fx, fy], uU: u }), 0.6);
  },
});
`;export{e as default};
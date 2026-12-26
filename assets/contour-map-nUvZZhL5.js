var e=`import { color, element, field, rgb, surface } from 'tachyscope';

const LOOK = surface(\`float h = H(p), w = fwidth(h), f = abs(fract(h - .5) - .5), k = mod(floor(h + .5), 5.); float line = 1. - smoothstep(0., 1., f/w - (k < .5 ? .75 : .12)); vec3 n = NORMAL(H, p, 1.5, .16); float s = clamp(.62 + dot(n, normalize(vec3(-.6, .6, .5)))*.42, .3, 1.15);
  float b = floor(h + .5)/9.; vec3 c = mix(uA, uB, clamp(b, 0., 1.)); c = mix(c, vec3(1., .98, .93), smoothstep(.95, 1.35, b)); float sea = 1. - smoothstep(1.49, 1.51, h); c = mix(c, uC, sea); s = mix(s, 1., sea*.8); c = mix(c*s, uC*.45, line*(k < .5 ? .85 : .5)*(1. - sea*.55)); vec2 g = abs(fract(p/90.) - .5)*90.; float cr = step(44.4, max(g.x, g.y))*.0 + (step(44.5, g.x)*step(40., g.y) + step(44.5, g.y)*step(40., g.x)); return mix(c, vec3(.1, .1, .1), min(cr, 1.)*.55);\`,
  \`float H(vec2 p){ vec2 d = p - uP.xy; return fbm(p*.0065 + vec2(T*.012, 3.))*13. - 2.6 + 4.6*exp(-dot(d, d)/5200.); }\`, 1);
export default element({
  id: 'contour-map', kind: 'surface', name: 'Contour map', line: 'A surveyor\\'s sheet that redraws itself. A mountain rises wherever you point.', paper: '#b9d3a4', wide: true,
  sample: '<div></div>',
  params: { low: color('#a8c98a', 'Lowland'), high: color('#d9894a', 'Highland'), sea: color('#4aa3b8', 'Sea') },
  setup(s) { field(s, LOOK, () => ({ uA: rgb(s.p.low), uB: rgb(s.p.high), uC: rgb(s.p.sea) }));  },
});
`;export{e as default};
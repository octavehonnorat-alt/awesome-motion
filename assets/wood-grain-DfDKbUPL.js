var e=`import { color, element, field, range, rgb, surface } from 'tachyscope';

const LOOK = surface(\`float s = p.y + (noise(p*vec2(.006, .02)) - .5)*34., in_ = 0., r0 = 1e4; vec3 K[3] = vec3[3](vec3(uP.xy, uR), vec3(-uBox.x*.31, uBox.y*.2, uR*.55), vec3(uBox.x*.36, -uBox.y*.24, uR*.38)); float f = p.y; float w = 0.;
  for (int i = 0; i < 3; i++) { vec2 d = (p - K[i].xy)*vec2(.62, 1.); float r = length(d) + .001, R = K[i].z; w += (r > R ? -d.y*R*R/(r*r) : -d.y)*1.; if (r < R) { in_ = 1. - smoothstep(R*.72, R, r); r0 = r + (noise(d*.09) - .5)*5.; f = r0; } }
  s += w; float g = mix(s*.115, r0*.32, in_) + noise(p*vec2(.012, .05))*.7, v = fract(g), ring = smoothstep(0., .72, v)*(1. - smoothstep(.86, 1., v)); float fib = noise(vec2(p.x*.05, p.y*1.1 + w))*.6 + noise(vec2(p.x*.12, p.y*2.3))*.4; vec3 c = mix(uA, uB, ring*.72 + (fib - .5)*.30 + in_*.22); c *= .93 + .12*noise(p*.01 + 4.); return c*(1. - .55*in_*smoothstep(8., 0., r0));\`, 'uniform float uR;', 1);
export default element({
  id: 'wood-grain', kind: 'surface', name: 'Wood grain', line: 'Your pointer is a knot in the plank, and the grain has to grow around it.', paper: '#d99a58', wide: true,
  sample: '<div></div>',
  params: { light: color('#e8b070', 'Early wood'), dark: color('#9a5426', 'Late wood'), knot: range(34, 10, 90, 'Knot', 'Size of the knot.', 'px') },
  setup(s) { field(s, LOOK, () => ({ uA: rgb(s.p.light), uB: rgb(s.p.dark), uR: s.p.knot }));  },
});
`;export{e as default};
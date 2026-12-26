var e=`import { color, element, field, range, rgb, surface } from 'tachyscope';

const LOOK = surface(\`for (int i = N - 1; i >= 0; i--) { vec2 u = vec2(cos(uT[i].w), sin(uT[i].w)), d = p - uT[i].xy; float a = uT[i].z, side = abs(dot(d, vec2(-u.y, u.x))), al = dot(d, u); p -= u*uS*exp(-side/15.)*exp(-al*al/900.)*exp(-a*.22)*smoothstep(0., .12, a); }
  p.y += 34.*(abs(fract(p.x/58.) - .5)*4. - 1.)*1.; p.x += 13.*(abs(fract(p.y/40.) - .5)*4. - 1.); p += (vec2(noise(p*.022), noise(p*.022 + 30.)) - .5)*46.; float g = p.y/15. + noise(p*.01)*2., i = floor(g), f = fract(g), w = clamp(fwidth(g)*1.2, .02, .5); return mix(ink(i), ink(i + 1.), smoothstep(1. - w, 1., f))*(.975 + .05*noise(p*.9));\`,
  \`uniform float uS; vec3 ink(float i){ float k = mod(i, 7.); return k < 1. ? uA : k < 2. ? vec3(1., .955, .88) : k < 3. ? uB : k < 4. ? uC : k < 5. ? vec3(1., .955, .88) : k < 6. ? uA*.55 : uC; }\`, 28);
export default element({
  id: 'marbled-paper', kind: 'surface', name: 'Marbled paper', line: 'Bookbinders\\' marbling, still wet. Drag the comb through and the colours never mix.', paper: '#0b6b62', wide: true,
  sample: '<div></div>',
  params: { one: color('#c3202f', 'First ink'), two: color('#0f6f86', 'Second ink'), three: color('#e9a63a', 'Third ink'), pull: range(24, 4, 60, 'Pull', 'How far the comb drags the ink.', 'px') },
  setup(s) { field(s, LOOK, () => ({ uA: rgb(s.p.one), uB: rgb(s.p.two), uC: rgb(s.p.three), uS: s.p.pull }), { every: 16, dpr: 2 }); },
});
`;export{e as default};
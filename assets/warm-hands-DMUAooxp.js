var e=`import { element, field, range, surface } from 'tachyscope';

const LOOK = surface(\`float h = .10 + .10*noise(p*.012 + T*.06); for (int i = 0; i < N; i++) { vec2 d = p - uT[i].xy; float a = uT[i].z, r = 26. + a*13.; h += .62*exp(-dot(d, d)/(r*r))*exp(-a/uK); } vec2 e = p - uP.xy; h += .34*exp(-dot(e, e)/900.); h = 1. - exp(-h*1.25); h += (noise(p*.35) - .5)*.012;
  vec3 c = mix(vec3(.055, .045, .06), vec3(.42, .10, .05), smoothstep(.17, .30, h)); c = mix(c, vec3(.86, .42, .08), smoothstep(.30, .42, h)); c = mix(c, vec3(.80, .80, .16), smoothstep(.40, .50, h)); c = mix(c, vec3(.10, .66, .33), smoothstep(.49, .60, h)); c = mix(c, vec3(.05, .55, .72), smoothstep(.60, .70, h)); c = mix(c, vec3(.10, .20, .72), smoothstep(.70, .82, h)); c = mix(c, vec3(.22, .07, .42), smoothstep(.82, .97, h)); float g = noise(p*1.5)*noise(p*.4); return c*(.90 + .3*g);\`, 'uniform float uK;', 30);
export default element({
  id: 'warm-hands', kind: 'surface', name: 'Warm hands', line: 'A heat-sensitive sheet from the seventies. Touch leaves a stain that cools through the whole spectrum.', paper: '#1a1216', wide: true,
  sample: '<div></div>',
  params: { cool: range(2.6, 0.5, 9, 'Cooling', 'Seconds a warm spot takes to fade.', 's') },
  setup(s) { field(s, LOOK, () => ({ uK: s.p.cool }), { every: 20, dpr: 1 }); },
});
`;export{e as default};
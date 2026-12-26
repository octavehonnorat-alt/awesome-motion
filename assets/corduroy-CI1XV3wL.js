var e=`import { color, element, field, range, rgb, surface } from 'tachyscope';

const LOOK = surface(\`float nap = 0.; for (int i = 0; i < N; i++) { vec2 d = p - uT[i].xy; float a = exp(-dot(d, d)/1500.)*(1. - smoothstep(4., 9., uT[i].z)); nap = mix(nap, cos(uT[i].w)*.9 + sin(uT[i].w)*.45, a); }
  float w = uW, x = p.x/w + (noise(p*.012) - .5)*.35, r = fract(x) - .5, h = sqrt(max(0., 1. - r*r*3.7)), f = noise(vec2(p.x*1.3, p.y*.42))*.5 + noise(vec2(p.x*2.6, p.y*.8 + 9.))*.5;
  float l = .30 + .62*h + (f - .5)*.42 + nap*(.20 + r*.9)*h - r*.34; vec3 c = uA*l*1.12; return c + uB*pow(max(0., h - .3 + nap*r*1.5), 6.)*.10;\`, 'uniform float uW;');
export default element({
  id: 'corduroy', kind: 'surface', name: 'Corduroy', line: 'Stroke it and the pile lies down the way you went, darker one way, lighter the other.', paper: '#a5512b', wide: true,
  sample: '<div></div>',
  params: { cloth: color('#c26a2e', 'Cloth'), sheen: color('#ffd9a0', 'Sheen'), rib: range(10, 5, 26, 'Ribs', 'Width of a rib.', 'px') },
  setup(s) { field(s, LOOK, () => ({ uA: rgb(s.p.cloth), uB: rgb(s.p.sheen), uW: s.p.rib })); },
});
`;export{e as default};
var e=`import { color, element, field, range, rgb, surface } from 'tachyscope';

const LOOK = surface(\`float a = length(p + vec2(uBox.x*.05, 0.)), b = length(p - uP.xy*vec2(.55, .8)); float f = PI/uW, w = f*1.1; float s = smoothstep(-w, w, sin(a*f)), t = smoothstep(-w, w, sin(b*f*1.04)); vec3 c = mix(uC, uA, s); return mix(c, mix(uB, uA*.42 + uB*.3, s*.9), t);\`, 'uniform float uW;', 1);
export default element({
  id: 'moire', kind: 'surface', name: 'Moiré', line: 'Two sheets of plain rings. Everything else you see is happening in your eyes.', paper: '#ff8f5c', wide: true,
  sample: '<div></div>',
  params: { one: color('#c3202f', 'First sheet'), two: color('#25408f', 'Second sheet'), paper: color('#ffe9d2', 'Paper'), ring: range(4.6, 2.5, 16, 'Rings', 'Width of a ring.', 'px') },
  setup(s) { field(s, LOOK, () => ({ uA: rgb(s.p.one), uB: rgb(s.p.two), uC: rgb(s.p.paper), uW: s.p.ring }), { dpr: 2 }); },
});
`;export{e as default};
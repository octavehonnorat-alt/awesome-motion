var e=`import { color, element, field, range, rgb, surface } from 'tachyscope';

const LOOK = surface(\`float sh = 1.; vec3 K[3] = vec3[3](vec3(uP.xy, uR), vec3(-uBox.x*.32, -uBox.y*.18 + 8.*sin(T), uR*.62), vec3(uBox.x*.35, uBox.y*.2 + 8.*cos(T*.8), uR*.48)); vec2 q = p; for (int i = 0; i < 3; i++) { vec2 d = p - K[i].xy; float r = length(d)/K[i].z; if (r < 1.) { float z = sqrt(1. - r*r); q = K[i].xy + d*mix(1., (acos(z)/max(r, .001))*.636, 1.)*1.0; q = mix(q, K[i].xy + d*(.34 + .66*r*r), .55); sh = .58 + .5*max(0., dot(vec3(d/K[i].z, z), normalize(vec3(-.45, .6, .75)))); break; } else sh = min(sh, .72 + .28*smoothstep(1., 1.5, length(p - K[i].xy - K[i].z*vec2(.10, -.14))/K[i].z)); }
  vec2 g = q/uW, w = max(fwidth(g), vec2(.002)); vec2 t = (abs(fract(g*.5) - .5) - .25)*2./w; vec2 b = clamp(t, -.5, .5); float c = .5 - 2.*b.x*b.y; return mix(uA, uB, c)*sh;\`, 'uniform float uR; uniform float uW;', 1);
export default element({
  id: 'op-checks', kind: 'surface', name: 'Op checks', line: 'A flat board with balls hidden under it. One of them is yours to push around.', paper: '#fff3df', wide: true,
  sample: '<div></div>',
  params: { one: color('#17131f', 'First square'), two: color('#fff3df', 'Second square'), size: range(17, 7, 50, 'Square', 'Size of a square.', 'px'), ball: range(74, 20, 180, 'Ball', 'Size of your ball.', 'px') },
  setup(s) { field(s, LOOK, () => ({ uA: rgb(s.p.one), uB: rgb(s.p.two), uW: s.p.size, uR: s.p.ball }), { dpr: 2 }); },
});
`;export{e as default};
var e=`import { color, element, field, range, rgb, surface } from 'tachyscope';

const LOOK = surface(\`float S = uS; vec3 c = uB*.16; float top = -1.; vec2 k0 = floor(p/vec2(S, S*.866)); for (int j = -3; j < 2; j++) for (int i = -1; i < 2; i++) { vec2 k = k0 + vec2(i, j); vec2 q = vec2((k.x + .5 + .5*mod(k.y, 2.))*S, (k.y + .5)*S*.866); float h = H(q); vec2 d = p - q - vec2(-.18, .85)*h*S*1.9; float r = length(d)/(S*.46); float sh = length(p - q - vec2(.5, -.5)*S*(.2 + h))/(S*.5); if (h > top - .02 && r < 1.) { top = h; float z = sqrt(1. - r*r); vec3 n = normalize(vec3(d/(S*.46), z + .15)); float l = .28 + .8*max(0., dot(n, normalize(vec3(-.5, .65, .6)))); c = mix(uA*.55, uA, .35 + .65*h)*l + pow(max(0., dot(n, normalize(vec3(-.35, .5, .9)))), 40.)*.75; } else if (top < h && r >= 1.) { vec2 e = p - q; float t = clamp(e.y/(h*S*1.6 + .01), 0., 1.); if (abs(e.x + .18*t*h*S*1.9) < S*.13 && e.y > 0. && e.y < h*S*1.6) { c = uA*(.25 + .3*h); top = h - .03; } } } return c;\`,
  \`uniform float uS; float H(vec2 q){ vec2 d = q - uP.xy; float h = smoothstep(uBox.y*.30, uBox.y*.12, length(d))*.9; for (int i = 0; i < N; i++) { vec2 e = q - uT[i].xy; h = max(h, .8*exp(-uT[i].z*2.2)*(1. - smoothstep(10., 30., length(e)))); } return h + .10 + .08*sin(q.x*.03 + T*1.4)*sin(q.y*.04 - T); }\`, 6);
export default element({
  id: 'pin-toy', kind: 'surface', name: 'Pin toy', line: 'Push your hand in from behind and a thousand steel pins remember its shape for a second.', paper: '#25408f', wide: true,
  sample: '<div></div>',
  params: { pin: color('#dfe6f2', 'Pins'), board: color('#25408f', 'Board'), size: range(12, 7, 28, 'Pins', 'Distance between pins.', 'px') },
  setup(s) { field(s, LOOK, () => ({ uA: rgb(s.p.pin), uB: rgb(s.p.board), uS: s.p.size }), { every: 26 }); },
});
`;export{e as default};
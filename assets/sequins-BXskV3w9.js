var e=`import { color, element, field, range, rgb, surface } from 'tachyscope';

const LOOK = surface(\`float S = uS, V = S*.56; vec2 id = vec2(0), q = vec2(0); float hit = 0.; float J = floor(p.y/V); for (int j = -1; j < 3; j++) { float y = J + float(j) , o = mod(y, 2.)*.5, x = floor(p.x/S - o + .5) + o; vec2 d = p - vec2(x*S, y*V); if (length(d) < S*.60) { id = vec2(x*2., y); q = d/(S*.60); hit = 1.; break; } }
  vec2 c = id*vec2(S*.5, V), h = hash2(id); float flip = 0., tilt = 0.; for (int i = 0; i < N; i++) { vec2 d = c - uT[i].xy; float a = uT[i].z - h.x*.12, k = step(length(d), uR*(.8 + .3*h.y)), life = 5. + h.x*4.; if (k > 0. && a > 0.) { flip = smoothstep(0., .32, a)*(1. - smoothstep(life, life + .5, a)); tilt = sin(min(a, 1.4)*9.)*exp(-a*3.4); } }
  float an = flip*PI + tilt*.8, ca = cos(an); vec3 k = ca > 0. ? uA : uB; float sq = max(.12, abs(ca)); float r = length(vec2(q.x, q.y/sq)); vec3 n = normalize(vec3((h - .5)*.34 + q*.22, 1.)); n.y += sin(an)*.8 + .10*sin(T*1.3 + c.x*.03 + c.y*.02); n = normalize(n); float g = pow(max(0., dot(n, normalize(vec3(-.25 + uP.x/uBox.x*.6, .38, .9)))), 26.); float rim = smoothstep(.84, .98, r); vec3 o_ = k*(.70 + .5*g + .16*q.y) + g*g*.55; o_ = mix(o_, k*.38, rim*.7); o_ = mix(o_, uA*.2, step(1., r)*.8); o_ *= 1. - .55*(1. - smoothstep(.05, .13, length(q - vec2(0., .55)))); return mix(uA*.2, o_, hit);\`, 'uniform float uS; uniform float uR;', 40);
export default element({
  id: 'sequins', kind: 'surface', name: 'Sequins', line: 'The cushion nobody can leave alone. Stroke it and every sequin turns over to its other colour.', paper: '#c3202f', wide: true,
  sample: '<div></div>',
  params: { one: color('#d8263a', 'Front'), two: color('#f4c451', 'Back'), size: range(15, 8, 34, 'Size', 'Size of a sequin.', 'px'), hand: range(34, 12, 90, 'Hand', 'Width of the stroke.', 'px') },
  setup(s) { field(s, LOOK, () => ({ uA: rgb(s.p.one), uB: rgb(s.p.two), uS: s.p.size, uR: s.p.hand }), { every: 15, dpr: 2 }); },
});
`;export{e as default};
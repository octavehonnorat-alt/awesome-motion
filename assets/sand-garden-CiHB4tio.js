var e=`import { color, element, field, range, rgb, surface } from 'tachyscope';

const LOOK = surface(\`vec3 n = NORMAL(H, p, .8, 1.35); float gr = hash(floor(p*2.)) - .5, l = .5 + .62*dot(n, normalize(vec3(-.62, .6, .5))); vec3 c = uA*(.52 + .58*l) + gr*.07;
  for (int i = 0; i < 3; i++) { vec3 k = stone(i); vec2 d = p - k.xy; d.y *= 1.25; float a = atan(d.y, d.x), R = k.z*(1. + .10*sin(a*2. + k.x) + .05*sin(a*5. + k.y)), r = length(d); vec2 sd = d - vec2(9., -9.); c *= 1. - .42*(1. - smoothstep(R*.8, R*1.12, length(sd))); float e = clamp((r - R + 1.)*.7, 0., 1.); float z = sqrt(max(0., 1. - r*r/(R*R))); vec3 m = normalize(vec3(d/R, z + .25)); float q = .36 + .72*max(0., dot(m, normalize(vec3(-.55, .62, .55)))); vec3 st = uB*(q + (fbm(p*.09 + k.xy) - .5)*.35) + pow(max(0., m.y), 3.)*.05; c = mix(st, c, e); }
  return c;\`,
  \`vec3 stone(int i){ return i == 0 ? vec3(-uBox.x*.27, uBox.y*.10, uS) : i == 1 ? vec3(-uBox.x*.27 + uS*1.35, uBox.y*.10 - uS*.75, uS*.55) : vec3(uBox.x*.30, -uBox.y*.16, uS*.8); }
  float H(vec2 p){ float w = uW, h = cos(p.y*6.2832/w), m = 1e4; for (int i = 0; i < 3; i++) { if (i == 1) continue; vec3 k = stone(i); vec2 d = p - k.xy; d.y *= 1.12; float r = length(d) - k.z*1.12, z = 1. - smoothstep(w*4.4, w*4.7, r); h = mix(h, cos(r*6.2832/w), z); }
    float best = 1e4, lat = 0., k = 0.; for (int i = 1; i < N; i++) { vec2 a = uT[i - 1].xy, b = uT[i].xy, e = b - a; if (uT[i - 1].z > 90. || dot(e, e) > 4000.) continue; vec2 d = p - a; float t = clamp(dot(d, e)/dot(e, e), 0., 1.), q = length(d - e*t); if (q < best + 2.) { best = min(best, q); lat = q; k = 1. - smoothstep(9., 14., uT[i].z); } }
    float R = w*2.6, z = (1. - smoothstep(R, R + 1.5, best))*k; h = mix(h, cos(best*6.2832/w), z); h += exp(-pow((best - R - 1.5)/2.2, 2.))*1.3*k; return h; }
  \`, 44).replace('uniform vec3 uC;', 'uniform vec3 uC; uniform float uS; uniform float uW;');
export default element({
  id: 'sand-garden', kind: 'surface', name: 'Sand garden', line: 'Rake it. The lines go round the stones, and the wind smooths your path after a while.', paper: '#e6d2ae', wide: true,
  sample: '<div></div>',
  params: { sand: color('#eedcb8', 'Sand'), stone: color('#6d6a72', 'Stones'), size: range(32, 14, 70, 'Stones', 'Size of the stones.', 'px'), rake: range(9, 5, 18, 'Rake', 'Distance between the teeth.', 'px') },
  setup(s) { field(s, LOOK, () => ({ uA: rgb(s.p.sand), uB: rgb(s.p.stone), uS: s.p.size, uW: s.p.rake }), { every: 17, dpr: 1.5, reach: 0.33 }); },
});
`;export{e as default};
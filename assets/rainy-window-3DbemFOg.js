var e=`import { color, element, field, rgb, surface } from 'tachyscope';

const LOOK = surface(\`float clear = 0.; for (int i = 0; i < N; i++) { vec2 d = p - uT[i].xy; clear = max(clear, (1. - smoothstep(20., 30., length(d)))*(1. - smoothstep(2.5, 6., uT[i].z))); }
  vec2 off = vec2(0); float hl = 0., wet = 0.; for (int L = 0; L < 2; L++) { float S = L == 0 ? 30. : 17.; vec2 q = p/S + float(L)*13.7, i = floor(q), h = hash2(i); vec2 c = (h - .5)*.5, d = fract(q) - .5 - c; float r = .10 + .22*h.y*step(.45, h.x), e = length(d*vec2(1.12, 1.)); if (e < r) { off += d/r*38.; hl += smoothstep(r*.45, 0., length(d - r*vec2(-.35, .4))); wet = 1.; } }
  for (int L = 0; L < 2; L++) { float S = L == 0 ? 46. : 74.; float col = floor(p.x/S + float(L)*.5), h = hash(vec2(col, float(L) + 3.)); float sp = 34. + 60.*h, len = uBox.y + 160.; float y = uBox.y*.5 + 60. - mod(T*sp + h*900. + 26.*sin(T*(1.1 + h) + h*9.), len); float x = (col + .5 - float(L)*.5)*S + 9.*sin(p.y*.045 + h*20.) + (h - .5)*12.; vec2 d = p - vec2(x, y); float r = 6.5 + 2.5*h, e = length(vec2(d.x, d.y > 0. ? d.y*.62 : d.y)); if (e < r) { off = d/r*42.; hl = smoothstep(r*.5, 0., length(d - r*vec2(-.3, .35))); wet = 1.; } else if (d.y > 0. && d.y < 120.) clear = max(clear, (1. - smoothstep(2.5, 5., abs(d.x)))*(1. - d.y/120.)*.9); }
  vec3 c = mix(bg(p*.94, 1.)*.72 + uA*.30, bg(p - off, .0), max(clear*.92, wet)); return c + hl*.5 + (hash(p + T) - .5)*.015;\`,
  \`vec3 bg(vec2 p, float blur){ vec3 c = mix(uA*.22, uA*.62, clamp(p.y/uBox.y + .5, 0., 1.)); for (int i = 0; i < 16; i++) { vec2 h = hash2(vec2(i, 7)), q = (h - .5)*uBox.xy*1.06; q.x += 8.*sin(T*.1 + h.y*20.); float r = 13. + 20.*h.y, d = length(p - q), k = fract(h.x*7.7); vec3 l = k < .4 ? uB : k < .75 ? uC : vec3(1., .93, .8); float s = mix(2., 26., blur); c += l*(1. - smoothstep(r - s, r + s, d))*(.42 + .3*k)*(.85 + .15*smoothstep(r*.5, r, d)); } return c; }\`, 26);
export default element({
  id: 'rainy-window', kind: 'surface', name: 'Rainy window', line: 'City lights behind a fogged-up pane. Wipe it with your hand; every drop is a small lens.', paper: '#1b2a4a', wide: true,
  sample: '<div></div>',
  params: { night: color('#34528a', 'Night'), lamp: color('#ff9a3d', 'Street lamps'), sign: color('#ff4f5e', 'Tail lights') },
  setup(s) { field(s, LOOK, () => ({ uA: rgb(s.p.night), uB: rgb(s.p.lamp), uC: rgb(s.p.sign) }), { every: 12, dpr: 1.5 }); },
});
`;export{e as default};
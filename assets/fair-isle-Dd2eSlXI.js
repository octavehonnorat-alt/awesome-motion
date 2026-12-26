var e=`import { color, element, field, range, rgb, surface } from 'tachyscope';

const LOOK = surface(\`vec2 d = p - uP.xy; float g = exp(-dot(d, d)/6400.); p -= d*g*.42; vec2 S = vec2(uW, uW*.86), k = p/S; float X = floor(k.x), best = -1., Hh = 0.; vec3 col = uA*.35; float sx = fract(k.x) - .5, s = sign(sx), u = abs(sx) - .25;
  for (int j = 1; j >= -1; j--) { float Y = floor(k.y) + float(j); vec2 q = vec2(u*s, (k.y - Y - .5)*.86); q.y += abs(sx)*.0; q = rot(s*.42)*q; float e = length(q/vec2(.225, .62)); if (e < 1.) { float h = sqrt(1. - e*e), ply = .5 + .5*sin(q.y*26. + q.x*14.*s);
      float m = mod(Y, 26.), a = mod(X, 12.), z = abs(a - 6.); int c = 0; if (m < 1. || m == 18.) c = 2; else if (m < 5.) c = mod(X + m, 4.) < 2. ? 1 : 0; else if (m > 5. && m < 17.) { float v = abs(m - 11.); c = (z + v == 5. || (z == v && z < 4.) || (z < 1. && v < 5.) || (v < 1. && z < 5.)) ? 1 : 0; } else if (m > 19. && m < 24.) c = mod(X, 6.) == abs(m - 21.5) + .5 || mod(X, 6.) == 5.5 - abs(m - 21.5) ? 2 : 0;
      vec3 y = c == 0 ? uA : c == 1 ? uB : uC; col = y*(.42 + .62*h)*(.86 + .2*ply)*(1. + .16*(q.x*2. - q.y)); col += .05*(noise(p*1.7) - .5); break; } }
  return col*(1. - g*.10) + g*.07;\`, 'uniform float uW;', 1);
export default element({
  id: 'fair-isle', kind: 'surface', name: 'Fair Isle', line: 'A knitted jumper, stitch by stitch. Your pointer is an elbow pushing from inside.', paper: '#25408f', wide: true,
  sample: '<div></div>',
  params: { one: color('#25408f', 'Wool'), two: color('#fff3df', 'Pattern'), three: color('#d0322f', 'Accent'), stitch: range(13, 7, 30, 'Stitch', 'Width of a stitch.', 'px') },
  setup(s) { field(s, LOOK, () => ({ uA: rgb(s.p.one), uB: rgb(s.p.two), uC: rgb(s.p.three), uW: s.p.stitch }), { dpr: 2 }); },
});
`;export{e as default};
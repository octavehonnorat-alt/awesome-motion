import { color, element, field, range, rgb, surface } from 'tachyscope';

const LOOK = surface(`vec2 q = p/uS, i = floor(q), f = fract(q), m = vec2(0), id = vec2(0); float d1 = 9.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 o = vec2(x, y), h = hash2(i + o), v = o + .5 + (h - .5)*.8 - f; float d = dot(v, v); if (d < d1) { d1 = d; m = v; id = i + o; } } float e = 9.; vec2 en = vec2(1, 0); for (int y = -2; y < 3; y++) for (int x = -2; x < 3; x++) { vec2 o = vec2(x, y), h = hash2(i + o), v = o + .5 + (h - .5)*.8 - f; if (dot(v - m, v - m) > .0001) { vec2 u = normalize(v - m); float k = dot(.5*(m + v), u); if (k < e) { e = k; en = u; } } }
  e *= uS; vec2 h = hash2(id + 5.); vec3 c = h.x < .30 ? uA : h.x < .58 ? uB : h.x < .84 ? uC : vec3(.98, .90, .72); c = pow(c, vec3(1.25))*(.75 + .5*h.y); vec2 ce = (id + .5)*uS, d = p - uP.xy; float sun = exp(-dot(d, d)/(uBox.y*uBox.y*.16)); float ripple = noise(p*.05 + id*9.)*.5 + noise(p*vec2(.02, .16) + id*3.)*.5; vec3 k = c*(.42 + .34*ripple + sun*1.05); k += c*sun*.4 + vec3(1., .9, .7)*pow(sun, 5.)*.38; float L = uW, lead = 1. - smoothstep(L - .6, L + .6, e); float z = e/L; vec3 ld = vec3(.13, .125, .15)*(1. + 1.7*max(0., dot(normalize(vec3(-en*(z), 1.1 - z*.6)), normalize(vec3(-.5, .7, .5))))); k *= .55 + .45*smoothstep(L, L + 6., e); return mix(k, ld, lead);`, 'uniform float uS; uniform float uW;', 1);
export default element({
  id: 'stained-glass', kind: 'surface', name: 'Stained glass', line: 'Leaded panes, with the sun behind them exactly where you point.', paper: '#5b1018', wide: true,
  sample: '<div></div>',
  params: { one: color('#c3202f', 'First glass'), two: color('#1f58b0', 'Second glass'), three: color('#17907a', 'Third glass'), pane: range(54, 22, 130, 'Pane', 'Size of a pane.', 'px'), lead: range(3.4, 1, 9, 'Lead', 'Width of the lead.', 'px') },
  setup(s) { field(s, LOOK, () => ({ uA: rgb(s.p.one), uB: rgb(s.p.two), uC: rgb(s.p.three), uS: s.p.pane, uW: s.p.lead }));  },
});

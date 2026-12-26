var e=`import { color, element, field, range, rgb, surface } from 'tachyscope';

const LOOK = surface(\`vec3 c = uC; float R = min(uBox.y*.27, 90.); vec2 a = rot(.26)*p, b = rot(1.31)*(p + vec2(2.5, -1.5)); float S = uS; vec2 qa = rot(-.26)*((floor(a/S) + .5)*S), qb = rot(-1.31)*((floor(b/S) + .5)*S);
  float ra = sqrt(clamp(red(qa, R), 0., 1.2))*S*.60, rb = sqrt(clamp(blue(qb, R), 0., 1.2))*S*.60; float da = edge(length((fract(a/S) - .5)*S) - ra, .9), db = edge(length((fract(b/S) - .5)*S) - rb, .9); c *= mix(vec3(1), uA, da); c *= mix(vec3(1), uB, db); return c*(.985 + .03*noise(p*.8));\`,
  \`uniform float uS; float sea(vec2 p){ return -uBox.y*.10; }
  float red(vec2 p, float R){ vec2 s = uP.xy; float h = sea(p), sun = 1. - smoothstep(R - 3., R + 3., length(p - s)), sky = .10 + .5*exp(-max(0., length(p - s) - R)/70.); if (p.y > h) return max(sun*1.1, sky); float w = exp(-pow((p.x - s.x)/(R*.9 + (h - p.y)*.5), 2.)); return .12 + w*.85*step(.1, sin(p.y*.32 + sin(p.x*.05 + T*1.6)*1.3 + T)); }
  float blue(vec2 p, float R){ float h = sea(p), m1 = h + 20. + 26.*noise(vec2(p.x*.018, 4.)) , m2 = h + 4. + 34.*noise(vec2(p.x*.011 + 7., 1.)); if (p.y < h) return .38 + .34*smoothstep(0., -uBox.y*.4, p.y - h) - .25*step(.4, sin(p.y*.4 + sin(p.x*.04 - T)*1.5 + T*1.2)); if (p.y < m2) return .95; if (p.y < m1) return .5; return .05 + .28*smoothstep(0., uBox.y*.6, p.y - h); }\`, 1);
export default element({
  id: 'halftone-sunset', kind: 'surface', name: 'Halftone sunset', line: 'Two inks and a lot of dots. You hold the sun; the reflection, the sky and the overprint follow.', paper: '#ffe9c9', wide: true,
  sample: '<div></div>',
  params: { one: color('#ff5a3c', 'First ink'), two: color('#2f6fb0', 'Second ink'), paper: color('#ffefd4', 'Paper'), dot: range(7, 4, 18, 'Dots', 'Size of the screen.', 'px') },
  setup(s) { field(s, LOOK, () => ({ uA: rgb(s.p.one), uB: rgb(s.p.two), uC: rgb(s.p.paper), uS: s.p.dot }), { dpr: 2, reach: 0.28 }); },
});
`;export{e as default};
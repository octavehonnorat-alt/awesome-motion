var e=`import { arc, color, element, lin, solid } from 'tachyscope';

export default element({
  id: 'doorbell', kind: 'object', name: 'Doorbell', line: 'Polished brass and a porcelain button. Rings on the way down and once more on the way up.', paper: '#0b6b62',
  sample: '<button type="button" aria-label="Ring the bell"></button>',
  params: { brass: color('#e3a93f', 'Brass'), porcelain: color('#fff8ea', 'Button') },
  setup(s) {
    const d = s.spring(0, 700, 26), R: number[][] = []; s.press((w) => { if (w === 'down') { s.to(d, 1); R.push([0, 1]); } if (w === 'up') { s.to(d, 0); R.push([0, 0.8]); } });
    solid(s, { reach: 80, perspective: 0.0012, head: \`uniform vec3 uA; uniform vec3 uB; uniform float uD;
      float plate(vec3 p){ float r = length(p.xy), b = box2(p.xy, vec2(41., 60.), 20.), o = puck(vec2(b, abs(p.z) - 7.), 4.), k = puck(vec2(r - 30., abs(p.z) - 12.), 4.); o = smin(o, k, 6.); o = max(o, -puck(vec2(r - 23., 3. - p.z), 2.)); for (int i = 0; i < 2; i++) { vec3 q = p - vec3(0, i == 0 ? 45. : -45., 7.); q.xy = rot(i == 0 ? .5 : -.9)*q.xy; float s = length(q*vec3(1., 1., 1.7)) - 5.6; s = max(s*.7, -box(q - vec3(0, 0, 4.), vec3(6., .9, 2.6), .3)); o = min(o, s); } return o; }
      float knob(vec3 p){ p.z -= 6. - uD*7.; return max(length(p - vec3(0, 0, -16.)) - 29., length(p.xy) - 20.5); }\`,
      map: 'return min(plate(p), knob(p));', mat: 'if (knob(p) < plate(p)) { m.c = uB; m.rough = .12; m.soft = .3; } else { m.c = uA*1.35 + .02; m.metal = 1.; m.rough = .13 + .05*noise(p.xy*vec2(.25, 2.4)); }' }, [170, 190], 'var(--brass)', () => ({ uA: lin(s.p.brass), uB: lin(s.p.porcelain), uD: d.x, uLook: [s.x * 1.4, s.y * 1.4, 1, 0] }));
    const p = s.pen({ box: [270, 290], pad: 50 }); s.loop((dt) => { const c = p.wipe(); for (let i = R.length; i--;) { const r = R[i]; r[0] += dt * 1.7; if (r[0] > 1) { R.splice(i, 1); continue; } c.globalAlpha = (1 - r[0]) * r[1]; for (const q of [-1, 1]) for (let j = 0; j < 2; j++) arc(c, 0, 0, 62 + r[0] * 26 + j * 13, q > 0 ? -0.36 : 2.78, q > 0 ? 0.36 : 3.5, s.p.brass, 4); } c.globalAlpha = 1; return R.length > 0; });
  },
});
`;export{e as default};
var e=`import { clamp, color, element, lin, solid } from 'tachyscope';

export default element({
  id: 'doughnut', kind: 'object', name: 'Doughnut', line: 'Every click takes a bite. After the last one, a fresh one lands.', paper: '#c9b6e4',
  sample: '<button type="button" aria-label="Take a bite"></button>',
  params: { icing: color('#ff6f9c', 'Icing'), dough: color('#d99548', 'Dough') },
  setup(s) {
    const B = [0, 0, 0, 0], y = s.spring(150, 200, 14), r = s.spring(0.3, 30, 7), t = s.spring(0, 40, 7), sq = s.spring(0, 300, 9); let n = 0; s.after(120, () => { s.to(y, 0); s.after(200, () => { sq.v -= 3; }); });
    s.press((w) => { if (w === 'move' || w === 'over') { s.to(r, 0.3 + s.x * 0.7); s.to(t, s.y * 0.2); } if (w === 'out') { s.to(r, 0.3); s.to(t, 0); } }); s.on('click', () => { if (n < 4) { B[n++] = 1; sq.v -= 2.4; s.fire('bite', n); } else { n = 0; B.fill(0); y.x = 160; s.to(y, 0); s.after(190, () => { sq.v -= 3; }); } s.wake(); });
    solid(s, { stand: true, pitch: 0.86, look: 14, reach: 150, steps: 96, perspective: 0.001, head: \`uniform vec3 uA; uniform vec3 uB; uniform vec4 uC4; uniform vec4 uS;
      vec3 loc(vec3 p){ p.y -= uS.x + 21.; float g = 1. + uS.w; p.y = (p.y + 21.)/g - 21.; p.xz *= sqrt(g); p.yz = rot(uS.z)*p.yz; p.xz = rot(uS.y)*p.xz; return p; }
      float tor(vec3 q){ q.y *= 1.12; return length(vec2(length(q.xz) - 43., q.y)) - 23.; }
      float bites(vec3 q){ float d = 1e3; for (int i = 0; i < 4; i++) { if (uC4[i] < .5) continue; float a = .8 + float(i)*1.32 - (i > 1 ? .1 : 0.); vec2 c = vec2(cos(a), sin(a)); for (int j = -1; j < 2; j++) { float b = a + float(j)*.42; vec3 k = vec3(cos(b)*(62. - abs(float(j))*3.), 0., sin(b)*(62. - abs(float(j))*3.)); d = min(d, length((q - k)*vec3(1, .75, 1)) - 23.); } } return d; }
      float dough(vec3 q){ return max(tor(q), -bites(q)); }
      float ice(vec3 q){ float a = atan(q.z, q.x), w = 3.5*sin(a*5.) + 2.5*sin(a*8. + 1.), k = -1. + w*.9*sign(length(q.xz) - 43.); float t = tor(q) - 2.6; return max(puck(vec2(t, k - q.y), 2.4), -bites(q) + .8); }\`,
      map: 'vec3 q = loc(p); return min(dough(q), ice(q))*.82;', mat: \`vec3 q = loc(p); float b = bites(q); if (ice(q) < dough(q)) { m.c = uA; m.rough = .13; m.soft = .35; float a = atan(q.z, q.x), r = length(q.xz) - 43.; for (int k = 0; k < 2; k++) { vec2 g = vec2(a*(k == 0 ? 5.4 : 4.9) + float(k)*.7, r/9.5 + float(k)*.5), i = floor(g), h = vec2(hash(i + float(k)*9.), hash(i + 5.)); vec2 f = (fract(g) - .5 - (h - .5)*.4)*vec2(9., 9.5); f = rot(h.x*6.28)*f; float d = length(vec2(max(abs(f.x) - 2.6, 0.), f.y)) - 1.25; if (d < 0. && b > 2.) { float z = fract(h.y*7.); m.c = z < .25 ? vec3(.9, .85, .7) : z < .5 ? vec3(.85, .5, .03) : z < .75 ? vec3(.02, .28, .25) : vec3(.04, .10, .45); m.rough = .3; } } } else { m.c = uB; m.rough = .6; m.c *= .75 + .4*noise(q.xz*.3); m.c = mix(m.c, uB*1.5 + .1, smoothstep(5., 1., abs(q.y + 3.))*.6); if (b < 1.) { m.c = vec3(.80, .56, .26)*(.7 + .5*noise(q.xz*.5 + q.y*.4)); m.rough = .9; } }\` }, [180, 150], 'var(--icing)', () => ({ uA: lin(s.p.icing), uB: lin(s.p.dough), uC4: [...B], uS: [Math.max(0, y.x), r.x, t.x, clamp(sq.x, -0.3, 0.3)] }));
    return { get bites() { return n; } };
  },
});
`;export{e as default};
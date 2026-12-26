var e=`import { clamp, color, element, lin, solid } from 'tachyscope';

export default element({
  id: 'rubber-duck', kind: 'object', name: 'Rubber duck', line: 'Looks at your pointer. Squeeze it and it takes a breath on the way back.', paper: '#0f8a7e',
  sample: '<button type="button" aria-label="Squeeze the duck"></button>',
  params: { duck: color('#ffc926', 'Duck'), beak: color('#ff5a1f', 'Beak') },
  setup(s) {
    const y = s.spring(0.55, 50, 8), n = s.spring(0, 60, 8), q = s.spring(0, 330, 8), h = s.spring(0, 260, 9); s.press((w) => { if (w === 'move' || w === 'over') { s.to(y, s.x * 1.15); s.to(n, s.y * 0.3); } if (w === 'out') { s.to(y, 0.55); s.to(n, 0); } if (w === 'down') s.to(q, -0.26); if (w === 'up') { s.to(q, 0, 3); s.to(h, 0, 260); } });
    solid(s, { stand: true, pitch: 0.36, look: 44, reach: 108, steps: 96, perspective: 0.001, head: \`uniform vec3 uA; uniform vec3 uB; uniform vec4 uS;
      float ell(vec3 p, vec3 r){ float k = length(p/r); return k*(k - 1.)/length(p/(r*r)); }
      vec3 loc(vec3 p){ p.y -= max(uS.w, 0.); float g = 1. + uS.z; p.y /= g; p.xz *= sqrt(g); p.xz = rot(-uS.x*.55)*p.xz; return p; }
      vec3 hd(vec3 p){ p = loc(p) - vec3(0, 78, 14); p.xz = rot(-uS.x*.6)*p.xz; p.yz = rot(uS.y)*p.yz; return p; }
      float duck(vec3 p){ vec3 q = loc(p), h = hd(p); float b = ell(q - vec3(0, 32, -4), vec3(44, 33, 52)); vec3 t = q - vec3(0, 50, -50); t.yz = rot(-.7)*t.yz; b = smin(b, ell(t, vec3(15, 9, 22)), 22.); vec3 w = q; w.x = abs(w.x) - 40.; w -= vec3(0, 38, -8); w.yz = rot(-.28)*w.yz; w.xy = rot(.12)*w.xy; b = smin(b, ell(w, vec3(9, 17, 29)), 5.); b = smin(b, length(h) - 29., 13.); vec3 c = h - vec3(0, 28, -2); c.yz = rot(.5)*c.yz; b = smin(b, ell(c, vec3(4, 10, 6)), 9.); return max(b, 1. - q.y)*.86; }
      float beak(vec3 p){ vec3 h = hd(p) - vec3(0, -5, 29); float u = ell(h - vec3(0, 2.2 + h.z*.10, 4), vec3(14, 4.6, 15)), l = ell(h - vec3(0, -4.2, 2), vec3(11, 3.6, 12)); return min(u, l)*.86; }\`,
      map: 'return min(duck(p), beak(p));', mat: \`if (beak(p) < duck(p)) { m.c = uB; m.rough = .25; m.soft = .3; } else { m.c = uA; m.rough = .2; m.soft = .45; vec3 h = hd(p); vec2 e = vec2(abs(h.x) - 12., h.y - 7.); if (h.z > 0.) { float r = length(e); m.c = mix(m.c, vec3(.9), smoothstep(7.4, 6.8, r)); m.c = mix(m.c, vec3(.008), smoothstep(5., 4.4, length(e - vec2(sign(h.x)*uS.x*.0, 0.)))); if (r < 5.) m.rough = .05; } }\` }, [180, 180], 'var(--duck)', () => ({ uA: lin(s.p.duck), uB: lin(s.p.beak), uS: [y.x, n.x, clamp(q.x, -0.4, 0.4), h.x] }));
  },
});
`;export{e as default};
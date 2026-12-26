var e=`import { color, element, lin, solid, switchable } from 'tachyscope';

export default element({
  id: 'nesting-dolls', kind: 'object', name: 'Nesting dolls', line: 'Open the big one and a smaller one looks out, slightly surprised.', paper: '#ffd9a0',
  sample: '<button type="button" aria-label="Open the doll"></button>',
  params: { scarf: color('#c3202f', 'Scarf'), dress: color('#0f7a6e', 'Dress') },
  setup(s) {
    const o = s.spring(0, 80, 9), i = s.spring(0, 110, 7), y = s.spring(0.2, 40, 6), sw = switchable(s, (on) => { s.to(o, on ? 1 : 0); s.after(on ? 170 : 0, () => s.to(i, on ? 1 : 0)); }); s.press((w) => { if (w === 'move' || w === 'over') s.to(y, s.x * 0.7); if (w === 'out') s.to(y, 0.2); });
    solid(s, { stand: true, pitch: 0.24, look: 82, reach: 150, steps: 96, perspective: 0.0009, head: \`uniform vec3 uA; uniform vec3 uB; uniform vec4 uS;
      float lathe(vec3 p){ float r = length(p.xz); vec2 q = vec2(r, p.y); float b = length((q - vec2(0, 37))*vec2(1., .92)) - 37., h = length(q - vec2(0, 87)) - 23.; return max(smin(b, h, 20.), 1. - p.y); }
      vec3 up(vec3 p){ p.y -= uS.x*62.; p.xy = rot(-uS.x*.16)*p.xy; return p; }
      vec3 inn(vec3 p){ p.y -= 5. + uS.y*17.; return p/.76; }
      float low(vec3 p){ return max(lathe(p), p.y - 46.); }
      float high(vec3 p){ p = up(p); return max(lathe(p), 46.4 - p.y); }
      vec3 face(vec3 p, float t, inout float ro){ p.xz = rot(-uS.z)*p.xz; vec3 c = p.y > 46. ? uA : uB; float a = atan(p.x, p.z), r = 0.; ro = .18; vec2 f = vec2(p.x, p.y - 87.); if (p.y > 46.) { vec2 g = vec2(a*7.2/6.2832*2., p.y/13.), i = floor(g); if (length((fract(g) - .5)*vec2(1., 1.)) < .16 && p.y < 118.) c = vec3(.95, .78, .35); } else if (p.y > 8.) { vec2 q = vec2(a*32., p.y - 28.); if (p.z > 0. || true) { q.x = mod(q.x + 25.1, 50.2) - 25.1; float t2 = atan(q.x, q.y), R = 9.5*(.72 + .28*cos(t2*6.)); if (length(q) < R) c = vec3(.92, .80, .62); if (length(q) < 3.4) c = vec3(.85, .42, .04); q.x = abs(q.x) - 15.; q.y += 8.; q = rot(.8)*q; if (length(q*vec2(1., 2.1)) < 6.5) c = uB*.28; } } else c = vec3(.75, .38, .03);
        if (abs(p.y - 46.2) < 1.) c *= .35; if (p.z > 0.) { float k = length(f*vec2(1., .94)); if (k < 17.6) { c = vec3(.90, .56, .38); if (f.y > 5.5 + 5.*cos(f.x*.17)*-1. + 5.) c = vec3(.10, .035, .015); vec2 e = vec2(abs(f.x) - 6.4, f.y - .5 ); if (length(e*vec2(1., .72)) < 2.1 + t*.8) { c = vec3(.012); ro = .08; } if (length(vec2(abs(f.x) - 10., f.y + 6.)) < 3.3) c = vec3(.80, .16, .12); vec2 m_ = f - vec2(0., -8.); if (t > .5 ? abs(length(m_) - 1.6) < .8 : (abs(length(m_ - vec2(0., 3.4)) - 4.6) < .8 && m_.y < -.2)) c = vec3(.5, .02, .03); } else if (k < 19.2) c = vec3(.95, .78, .35); vec2 kn = vec2(abs(f.x) - 6., f.y + 23.5); if (length(kn*vec2(.8, 1.3)) < 5.6) c = uA*.62; } return c; }\`,
      map: 'float d = min(low(p), high(p)); if (uS.x > .004) d = min(d, lathe(inn(p))*.76); return d*.9;', mat: \`float l = low(p), h = high(p), k = uS.x > .004 ? lathe(inn(p))*.76 : 1e3; m.soft = .25; if (k < min(l, h)) { m.c = face(inn(p), 1., m.rough); } else if (l < h) { m.c = face(p, 0., m.rough); if (p.y > 45.6) { m.c = vec3(.55, .30, .11); m.rough = .7; } } else { vec3 q = up(p); m.c = face(q, 0., m.rough); if (q.y < 46.8) { m.c = vec3(.55, .30, .11); m.rough = .7; } }\` }, [160, 210], 'var(--scarf)', () => ({ uA: lin(s.p.scarf), uB: lin(s.p.dress), uS: [Math.max(0, o.x), i.x, y.x, 0] }));
    return sw.api;
  },
});
`;export{e as default};
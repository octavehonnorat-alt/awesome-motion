var e=`import { color, element, lin, solid } from 'tachyscope';

export default element({
  id: 'lucky-die', kind: 'object', name: 'Lucky die', line: 'A fair die. It tumbles on its corners, bounces, and tells screen readers what you rolled.', paper: '#f5cf4a',
  sample: '<button type="button" aria-label="Roll the die"></button>',
  params: { body: color('#c3202f', 'Body'), pips: color('#fff3df', 'Pips') },
  setup(s) {
    const F: [number, number][] = [[0, 0], [1, 0], [0, 1], [0, -1], [-1, 0], [2, 0]]; let n = 5, turns = 0, h = 0, v = 0; const Q = Math.PI / 2, a = s.spring(F[4][0] * Q, 34, 8.4), b = s.spring(F[4][1] * Q, 34, 8.4), yaw = s.spring(0.62, 30, 8);
    const roll = (k = 1 + Math.floor(Math.random() * 6)) => { n = k; turns++; const d = turns % 2 ? 1 : -1; s.to(a, (F[k - 1][0] + 4 * (Math.round(a.x / Q / 4) + d)) * Q); s.to(b, (F[k - 1][1] + 4 * (Math.round(b.x / Q / 4) - d)) * Q); s.to(yaw, 0.62 + (s.rnd() - 0.5) * 0.5); v = 430; s.after(900, () => { s.attr('aria-label', \`Rolled \${k}. Roll again\`); s.fire('roll', k); }); s.wake(); };
    s.press((w) => { if (w === 'over') { v = 90; } }); s.on('click', () => roll());
    s.loop((dt) => { if (s.calm) { h = v = 0; return false; } v -= 1700 * dt; h += v * dt; if (h < 0) { h = 0; v = v < -70 ? -v * 0.42 : 0; } return h > 0 || v > 0; });
    const M = () => { const [ca, sa, cb, sb, cy, sy] = [Math.cos(a.x), Math.sin(a.x), Math.cos(b.x), Math.sin(b.x), Math.cos(yaw.x), Math.sin(yaw.x)]; const f = (x: number, y: number, z: number): [number, number, number] => { const x1 = cy * x - sy * z, z1 = sy * x + cy * z, y2 = ca * y - sa * z1, z2 = sa * y + ca * z1; return [cb * x1 - sb * y2, sb * x1 + cb * y2, z2]; }; return [f(1, 0, 0), f(0, 1, 0), f(0, 0, 1)] as const; };
    solid(s, { stand: true, pitch: 0.62, look: 46, reach: 116, perspective: 0.0012, head: \`uniform vec3 uA; uniform vec3 uB; uniform vec3 uX; uniform vec3 uY; uniform vec3 uZ; uniform float uH;
      vec3 loc(vec3 p){ p.y -= uH; return uX*p.x + uY*p.y + uZ*p.z; }
      float pip(vec2 f, float n){ float d = 9.; if (mod(n, 2.) > .5) d = length(f); vec2 g = vec2(.56); if (n > 1.5) d = min(d, min(length(f - g), length(f + g))); if (n > 3.5) d = min(d, min(length(f - g*vec2(1, -1)), length(f + g*vec2(1, -1)))); if (n > 5.5) d = min(d, length(abs(f) - vec2(.56, 0.))); return d; }\`,
      map: 'vec3 q = loc(p); return max(box(q, vec3(32.), 7.), length(q) - 47.5);', mat: \`vec3 q = loc(p), a = abs(q); float k; vec2 f; vec3 u, w; if (a.y > a.x && a.y > a.z) { k = q.y > 0. ? 1. : 6.; f = q.xz; u = vec3(1, 0, 0); w = vec3(0, 0, 1); } else if (a.x > a.z) { k = q.x > 0. ? 3. : 4.; f = q.yz; u = vec3(0, 1, 0); w = vec3(0, 0, 1); } else { k = q.z > 0. ? 5. : 2.; f = q.xy; u = vec3(1, 0, 0); w = vec3(0, 1, 0); }
        f /= 32.; float d = pip(f, k), e = .012; vec2 g = vec2(pip(f + vec2(e, 0), k) - d, pip(f + vec2(0, e), k) - d)/e; m.c = uA; m.rough = .14; m.soft = .25; if (d < .19) { m.c = uB; m.rough = .4; vec3 t = -(u*g.x + w*g.y)*d*3.2; n = normalize(n + vec3(dot(t, uX), dot(t, uY), dot(t, uZ))); }\` }, [180, 200], 'var(--body)', () => { const [X, Y, Z] = M(); return { uA: lin(s.p.body), uB: lin(s.p.pips), uX: X, uY: Y, uZ: Z, uH: h + 32 * (Math.abs(X[1]) * 0 + Math.abs(Y[0]) + Math.abs(Y[1]) + Math.abs(Y[2])) * 0.94 + 2 }; });
    return { roll, get value() { return n; } };
  },
});
`;export{e as default};
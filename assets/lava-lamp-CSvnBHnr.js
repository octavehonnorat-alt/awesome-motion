var e=`import { color, element, lin, solid, speed } from 'tachyscope';

export default element({
  id: 'lava-lamp', kind: 'object', name: 'Lava lamp', line: 'Solid glass with real wax in it: blobs that stretch, merge and let go. It runs hotter under your hand.', paper: '#5b1018',
  sample: '<div role="img" aria-label="Lava lamp"></div>',
  params: { wax: color('#ff5a3c', 'Wax'), liquid: color('#f7a93b', 'Liquid'), metal: color('#d9a441', 'Metal'), pace: speed },
  setup(s) {
    const heat = s.spring(0, 12, 7); let T = 7; s.press((w) => { if (w === 'over') s.to(heat, 1); if (w === 'out') s.to(heat, 0); if (w === 'down') s.to(heat, 1, 6); });
    solid(s, { reach: 118, perspective: 0.0012, shadow: 0.9, steps: 70, head: \`uniform vec3 uA; uniform vec3 uB; uniform vec3 uC; uniform float uT; uniform float uH;
      float wide(float y){ return mix(38., 19., smoothstep(-52., 84., y)); }
      float glass(vec3 p){ return puck(vec2((length(p.xz) - wide(p.y))*.93, abs(p.y - 14.) - 64.), 2.); }
      float foot(vec3 p){ float y = p.y + 78., r = 27. + 13.*pow(abs(y)/28., 1.4); return puck(vec2((length(p.xz) - r)*.8, abs(y) - 28.), 2.5); }
      float lid(vec3 p){ return puck(vec2((length(p.xz) - mix(20., 11., clamp((p.y - 78.)/26., 0., 1.)))*.9, abs(p.y - 91.) - 13.), 2.5); }
      float wax(vec3 p){ float d = p.y + 40. + 3.*sin(p.x*.12 + uT) ; for (int i = 0; i < 6; i++) { float f = float(i), a = uT*(.32 + .07*f) + f*2.1, y = -46. + 108.*(.5 - .5*cos(a)), r = (10.5 - .55*f)*(1. + .16*uH)*mix(1.18, .74, (y + 46.)/108.), k = (wide(y) - r - 3.)*.62; vec3 c = vec3(sin(a*.7 + f*1.7)*k, y, cos(a*.6 + f)*k); vec3 q = p - c; q.y *= mix(1., .72, abs(sin(a))); d = smin(d, length(q) - r, 17.); } return d; }\`,
      map: 'return min(glass(p), min(foot(p), lid(p)));', mat: \`if (glass(p) < min(foot(p), lid(p))) { vec3 r = -v, q = p + r*1.5; float t = 0., d = 1., h = 0.; for (int i = 0; i < 26; i++) { d = wax(q); if (d < .4) { h = 1.; break; } t += max(d*.8, .7); q += r*max(d*.8, .7); if (length(q.xz) > wide(q.y) || t > 80.) break; } float up = clamp((p.y + 50.)/128., 0., 1.); vec3 lit = uB*mix(.95, .16, pow(up, .7)); if (h > .5) { vec2 e = vec2(1.2, 0.); vec3 g = normalize(vec3(wax(q + e.xyy) - wax(q - e.xyy), wax(q + e.yxy) - wax(q - e.yxy), wax(q + e.yyx) - wax(q - e.yyx))); float s_ = .5 - .5*g.y, f = pow(1. - abs(dot(g, v)), 2.); lit = uA*(.28 + 1.05*s_)*mix(1.25, .7, up) + uB*f*.35; } m.glow = lit*(1. + .22*uH)*(.72 + .28*pow(abs(dot(n, v)), .6)); m.c = vec3(.02); m.rough = .05; } else { m.c = uC; m.metal = 1.; m.rough = .2 + .04*noise(p.xy*vec2(.2, 3.)); }\` }, [190, 270], 'linear-gradient(var(--liquid),var(--wax))', () => ({ uA: lin(s.p.wax), uB: lin(s.p.liquid), uC: lin(s.p.metal), uT: T, uH: heat.x }));
    s.loop((dt) => { T += dt * s.p.pace * (1 + heat.x * 1.6); return !s.calm; });
  },
});
`;export{e as default};
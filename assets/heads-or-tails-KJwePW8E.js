var e=`import { color, element, lin, solid } from 'tachyscope';

export default element({
  id: 'heads-or-tails', kind: 'object', name: 'Heads or tails', line: 'A real toss: it goes up, turns over an honest number of times and rattles flat. Sun or moon.', paper: '#5b1018',
  sample: '<button type="button" aria-label="Toss the coin"></button>',
  params: { metal: color('#e8b04a', 'Metal') },
  setup(s) {
    let h = 0, v = 0, a = 0, w = 0, goal = 0, side = 0, wob = 0; const toss = () => { side = Math.random() < 0.5 ? 0 : 1; v = 560; const T = (2 * 560) / 1500, half = Math.round(a / Math.PI) + 5; goal = (half + ((half % 2) !== side ? 1 : 0)) * Math.PI; w = (goal - a) / T; s.after(1300, () => { s.attr('aria-label', side ? 'Moon. Toss again' : 'Sun. Toss again'); s.fire('toss', side ? 'moon' : 'sun'); }); s.wake(); };
    s.press((q) => { if (q === 'over' && !h) wob = Math.max(wob, 0.35); }); s.on('click', () => { if (!h) toss(); });
    s.loop((dt) => { if (s.calm) { a = goal; h = v = wob = 0; return false; } if (h > 0 || v > 0) { v -= 1500 * dt; h += v * dt; a += w * dt; if (h <= 0) { h = 0; v = 0; a = goal; wob = 1; } return true; } wob *= Math.exp(-dt * 2.6); return wob > 0.004; });
    solid(s, { stand: true, pitch: 0.86, look: 48, reach: 130, perspective: 0.0012, head: \`uniform vec3 uA; uniform vec4 uF;
      vec3 loc(vec3 p){ p.y -= uF.y; p.yz = rot(uF.x)*p.yz; p.xy = rot(uF.z)*p.xy; p.zy = rot(uF.w)*p.zy; return p; }
      float relief(vec2 f, float s){ float r = length(f), a = atan(f.x, f.y), h = smoothstep(.80, .84, r)*1.1; if (s > 0.) { h += .8*(1. - smoothstep(.36, .39, r)); float k = abs(fract(a*12./6.2832) - .5)*2., ray = (1. - smoothstep(k*.9, k*.9 + .12, (.76 - r)*3.4*0. + .55*(1. - (r - .42)/.32)))*0. + step(.43, r)*(1. - smoothstep(-.06, .06, k - (1. - (r - .42)/.33))); h += .8*clamp(ray, 0., 1.); h -= .8*(1. - smoothstep(.035, .055, length(vec2(abs(f.x) - .13, f.y - .07)))); h -= .8*(1. - smoothstep(.02, .04, abs(length(f - vec2(0., .02)) - .20)))*step(f.y, -.06); } else { float mo = max(r - .56, .46 - length(f - vec2(.24, .10))); h += .9*(1. - smoothstep(-.02, .02, mo)); vec2 g = f - vec2(.28, .16); float t = atan(g.x, g.y), R = .17*(.62 + .38*cos(t*5.)); h += .8*(1. - smoothstep(-.02, .02, length(g) - R)); g = f - vec2(.06, -.16); t = atan(g.x, g.y) + .3; h += .8*(1. - smoothstep(-.02, .02, length(g) - .10*(.62 + .38*cos(t*5.)))); } return h; }\`,
      map: 'vec3 q = loc(p); return puck(vec2(length(q.xz) - 56., abs(q.y) - 4.6), 1.6);', mat: \`vec3 q = loc(p); m.c = uA*1.5 + .03; m.metal = 1.; m.rough = .15; vec3 t; float r = length(q.xz); if (r < 54. && abs(q.y) > 3.) { float s = sign(q.y); vec2 f = q.xz/56.*vec2(1., -s), e = vec2(.012, 0.); float h = relief(f, s); vec2 g = vec2(relief(f + e.xy, s) - relief(f - e.xy, s), relief(f + e.yx, s) - relief(f - e.yx, s))*.75; g *= vec2(1., -s); t = vec3(-g.x, 0., -g.y); m.rough = mix(.26, .12, clamp(h, 0., 1.)); m.c *= .78 + .22*clamp(h, 0., 1.); } else { float a = atan(q.z, q.x)*80.; t = normalize(vec3(-q.z, 0., q.x))*cos(a)*.45*step(abs(q.y), 3.4); }
        t.zy = rot(-uF.w)*t.zy; t.xy = rot(-uF.z)*t.xy; t.yz = rot(-uF.x)*t.yz; n = normalize(n + t);\` }, [180, 240], 'var(--metal)', () => { const t = s.time * 26, tilt = wob * 0.24; return { uA: lin(s.p.metal), uF: [a, h * 0.55 + 5 + Math.abs(Math.sin(a)) * 54 + tilt * 40, Math.cos(t) * tilt, Math.sin(t) * tilt], uLook: [s.x * 2, s.y * 2, 1, 0] }; });
    return { toss, get side() { return side ? 'moon' : 'sun'; } };
  },
});
`;export{e as default};
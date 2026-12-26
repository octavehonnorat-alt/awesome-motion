var e=`import { color, element, lin, range, solid } from 'tachyscope';

export default element({
  id: 'lollipop', kind: 'object', name: 'Lollipop', line: 'Flick it and the spiral pulls you in. It slows down the way a heavy wheel does.', paper: '#8fc9c0',
  sample: '<button type="button" aria-label="Spin the lollipop"></button>',
  params: { one: color('#e4213a', 'First sugar'), two: color('#fff6e6', 'Second sugar'), arms: range(5, 2, 10, 'Arms', 'Arms of the spiral.') },
  setup(s) {
    let a = 0, v = 0.5, lx = 0; const sw = s.spring(0, 60, 3); s.press((w) => { if (w === 'move') { const d = s.x - lx; if (Math.abs(d) < 0.8) v += d * 5; lx = s.x; } if (w === 'over') lx = s.x; }); s.on('click', () => { v += 15; sw.v += 1.4; s.wake(); });
    s.loop((dt) => { if (s.calm) return false; v += (0.5 - v) * Math.min(1, dt * 0.8); a += v * dt; return true; });
    solid(s, { reach: 118, perspective: 0.0011, shadow: 0.8, head: \`uniform vec3 uA; uniform vec3 uB; uniform vec4 uS;
      vec3 loc(vec3 p){ p.y += 88.; p.xy = rot(uS.z)*p.xy; p.y -= 122.; p.z -= 13.; return p; }
      float candy(vec3 p){ return puck(vec2(length(p.xy) - 50., abs(p.z) - 9.), 8.); }
      float stick(vec3 p){ return cap(p, vec3(0, -46, 0), vec3(0, -122, 0), 4.2); }\`,
      map: 'vec3 q = loc(p); return min(candy(q), stick(q));', mat: \`vec3 q = loc(p); if (candy(q) < stick(q)) { float r = length(q.xy), t = atan(q.y, q.x) + uS.x, k = fract(t*uS.y/6.2832 + sqrt(r)*.62), w = clamp(uS.y*.9/max(r, 3.)*.35, .01, .2); float z = smoothstep(.5 - w, .5 + w, abs(k - .5)*2.); m.c = mix(uA, uB, z); m.rough = .07; m.soft = .5; float rg = sin(k*6.2832)*.16; n = normalize(n + vec3(-q.y, q.x, 0.)/max(r, 1.)*rg); } else { m.c = vec3(.82, .78, .70); m.rough = .7; m.c *= .9 + .1*sin(q.y*1.2 + q.x*.8); }\` }, [170, 210], 'var(--one)', () => ({ uA: lin(s.p.one), uB: lin(s.p.two), uS: [a, Math.round(s.p.arms), sw.x * 0.3, 0] }));
  },
});
`;export{e as default};
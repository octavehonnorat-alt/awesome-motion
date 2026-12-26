var e=`import { clamp, color, element, lin, solid } from 'tachyscope';

export default element({
  id: 'jelly-pudding', kind: 'object', name: 'Jelly pudding', line: 'Poke it from any side. The cherry arrives a little later than the rest.', paper: '#8fd0ff',
  sample: '<button type="button" aria-label="Poke the jelly"></button>',
  params: { jelly: color('#e8243c', 'Jelly'), plate: color('#fff3df', 'Plate') },
  setup(s) {
    const x = s.spring(0, 210, 3.4), z = s.spring(0, 190, 3.4), q = s.spring(0, 260, 4.6), c = s.spring(0, 120, 3); let lx = 0; s.press((w) => { if (w === 'move') { const d = s.x - lx; if (Math.abs(d) < 0.7) { x.v += d * 60; c.v += d * 50; } lx = s.x; } if (w === 'over') { x.v += s.x > 0 ? -70 : 70; lx = s.x; } if (w === 'down') s.to(q, -0.22); if (w === 'up') { s.to(q, 0, 2.6); z.v += 60; } });
    solid(s, { stand: true, pitch: 0.52, look: 34, reach: 104, steps: 96, perspective: 0.001, head: \`uniform vec3 uA; uniform vec3 uB; uniform vec4 uS;
      vec3 bend(vec3 p){ float k = max(p.y - 6., 0.)/70.; k *= sqrt(k); p.x -= uS.x*k; p.z -= uS.y*k; float g = 1. + uS.z; p.y = (p.y - 6.)/g + 6.; p.xz *= sqrt(g); return p; }
      float jel(vec3 p){ p = bend(p); float a = atan(p.z, p.x), t = clamp((p.y - 6.)/64., 0., 1.), R = mix(60., 41., t*t*.4 + t*.6), rib = 3.4*cos(a*14.)*(1. - t*.55)*smoothstep(1.02, .7, t); return puck(vec2((length(p.xz) - R - rib)*.86, max(p.y - 68. + 3.*exp(-dot(p.xz, p.xz)/200.), 5. - p.y)), 13.)*.72; }
      vec3 che(vec3 p){ return bend(p) - vec3(uS.w, 78., 0.); }
      float cherry(vec3 p){ return (length(che(p)) - 13.)*.75; }
      float stem(vec3 p){ vec3 q = che(p); return (cap(q, vec3(0, 11, 0), vec3(9, 34, -4), 1.3))*.75; }
      float dish(vec3 p){ float r = length(p.xz); return puck(vec2(r - 82., abs(p.y - 2.5 - 3.*smoothstep(58., 82., r)) - 1.7), 1.4)*.9; }\`,
      map: 'return min(min(jel(p), dish(p)), min(cherry(p), stem(p)));', mat: \`float j = jel(p), d = dish(p), c = cherry(p), t = stem(p); if (t < min(min(j, d), c)) { m.c = vec3(.10, .25, .05); m.rough = .5; } else if (c < min(j, d)) { m.c = vec3(.45, .008, .02); m.rough = .08; } else if (j < d) { m.c = uA; m.rough = .07; m.soft = .7; float k = clamp(p.y/70., 0., 1.); m.glow = uA*(.34*(1. - k) + .16)*(.6 + .4*n.z) + uA*.5*pow(1. - max(dot(n, v), 0.), 2.); } else { m.c = uB; m.rough = .15; float r = length(p.xz); m.c = mix(m.c, vec3(.03, .10, .36), smoothstep(1., .4, abs(r - 74.))); m.glow = uA*.12*smoothstep(76., 58., r); }\` }, [190, 180], 'var(--jelly)', () => { s.to(c, x.x * 0.5); return { uA: lin(s.p.jelly), uB: lin(s.p.plate), uS: [x.x, z.x, clamp(q.x, -0.4, 0.4), c.x - x.x * 0.5] }; });
    return { poke: (k = 1) => { x.v += 110 * k; s.wake(); } };
  },
});
`;export{e as default};
var e=`import { color, element, lin, solid, switchable } from 'tachyscope';

export default element({
  id: 'arcade-button', kind: 'object', name: 'Arcade button', line: 'Concave, clicky and lit from inside. It stays on until you press it again.', paper: '#25408f',
  sample: '<button type="button" aria-label="Player one"></button>',
  params: { button: color('#ff3b30', 'Button'), ring: color('#fff3df', 'Ring') },
  setup(s) {
    const d = s.spring(0, 1300, 30), g = s.spring(0, 160, 16), sw = switchable(s, (on) => s.to(g, on ? 1 : 0)); s.press((w) => { if (w === 'down') s.to(d, 1); if (w === 'up') s.to(d, 0); });
    solid(s, { stand: true, pitch: 0.95, look: 10, reach: 84, perspective: 0.0009, head: \`uniform vec3 uA; uniform vec3 uB; uniform float uD; uniform float uG;
      float ring_(vec3 p){ float r = length(p.xz); return max(puck(vec2(r - 66., abs(p.y - 4.) - 13.), 9.), -max(r - 50., 3. - p.y)); }
      float push(vec3 p){ float r = length(p.xz); p.y -= 20. - uD*15.; return puck(vec2(r - 47., max(p.y - 14. + 7.*max(0., 1. - r*r/1500.), -p.y - 20.)), 6.); }\`,
      map: 'return min(ring_(p), push(p));', mat: 'if (push(p) < ring_(p)) { float r = length(p.xz); m.c = uA; m.rough = .16; m.soft = .4; m.c *= 1. - .55*uG; m.soft *= 1. - uG; m.glow = uA*uG*(.75*exp(-r*r/1100.) + .30); } else { m.c = uB; m.rough = .28; m.glow = uA*uG*.35*exp(-max(0., length(p.xz) - 48.)/7.); }' }, [180, 170], 'var(--button)', () => ({ uA: lin(s.p.button), uB: lin(s.p.ring), uD: Math.max(d.x, sw.on ? 0.28 : 0), uG: g.x }));
    return sw.api;
  },
});
`;export{e as default};
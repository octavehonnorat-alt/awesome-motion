var e=`import { color, element, lin, solid } from 'tachyscope';

export default element({
  id: 'keycap', kind: 'object', name: 'Keycap', line: 'One mechanical key with four millimetres of travel. It also answers to the real key on your keyboard.', paper: '#ffb38a',
  sample: '<button type="button">T</button>',
  params: { cap: color('#fff3df', 'Cap'), plate: color('#25408f', 'Plate'), ink: color('#c3202f', 'Letter') },
  setup(s) {
    const d = s.spring(0, 1500, 34), l = s.label('ts-key'); s.press((w) => { if (w === 'down') s.to(d, 1); if (w === 'up') s.to(d, 0); });
    s.on<KeyboardEvent>('keydown', (e) => { if (s.text.length === 1 && e.key.toLowerCase() === s.text.toLowerCase() && !(e.target as Element)?.closest?.('input,textarea,select,[contenteditable]')) s.to(d, 1); }, window); s.on('keyup', () => { if (!s.down) s.to(d, 0); }, window);
    solid(s, { stand: true, pitch: 0.92, look: 14, reach: 92, perspective: 0.0009, head: \`uniform vec3 uA; uniform vec3 uB; uniform float uD;
      float key_(vec3 p){ p.y -= 34. - uD*13.; float t = clamp((p.y + 24.)/48., 0., 1.), s = box2(p.xz, vec2(49. - 12.*t), 11. - 2.*t)*.95, y = 21. - 4.5*(1. - dot(p.xz, p.xz)/1500.); return puck(vec2(s, max((p.y - y)*.97, -p.y - 24.)), 4.); }
      float plate(vec3 p){ float o = box(p - vec3(0, 3., 0), vec3(64., 9., 64.), 9.), h = box2(p.xz, vec2(53.), 12.); return max(o, -max(h, 5. - p.y)); }\`,
      map: 'return min(key_(p), plate(p));', mat: 'if (key_(p) < plate(p)) { m.c = uA; m.rough = .42; m.soft = .2; } else { m.c = uB; m.rough = .3; }' }, [190, 176], 'var(--cap)', () => ({ uA: lin(s.p.cap), uB: lin(s.p.plate), uD: d.x }),
      '& .ts-key{position:absolute;inset:0;display:grid;place-items:center;font:400 42px/1 Shrikhand,Georgia,serif;color:var(--ink)}');
    s.loop(() => { l.style.transform = \`translateY(\${(-20 + d.x * 8).toFixed(2)}px) scaleY(.8)\`; return false; });
  },
});
`;export{e as default};
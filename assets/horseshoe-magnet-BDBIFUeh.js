var e=`import { color, element, lin, solid } from 'tachyscope';

export default element({
  id: 'horseshoe-magnet', kind: 'object', name: 'Horseshoe magnet', line: 'Solid, and it works. Click and the steel balls jump to the poles; click again and they let go.', paper: '#c9b6e4',
  sample: '<button type="button" aria-label="Magnet"></button>',
  params: { paint: color('#d3202f', 'Paint'), steel: color('#dfe3ea', 'Steel') },
  setup(s) {
    const sw = s.spring(0, 70, 5), K = Array.from({ length: 4 }, () => [s.spring(0, 120, 9), s.spring(0, 120, 9)]), AWAY = [[-74, -104], [-22, -92], [30, -108], [78, -90]], HOLD = [[-41, -71], [41, -71], [-29, -86], [52, -87]]; let on = false; const place = (first = false) => K.forEach((k, i) => { const g = on ? HOLD[i] : AWAY[i]; if (first) { k[0].x = g[0]; k[1].x = g[1]; } s.after(first ? 0 : i * 55, () => { s.to(k[0], g[0]); s.to(k[1], g[1]); }); }); place(true); const set = (v: boolean) => { on = v; place(); s.after(v ? 170 : 0, () => s.to(sw, 0, v ? 2.6 : -1.6)); s.fire('change', v); }; s.on('click', () => set(!on)); s.press((w) => { if (w === 'move') s.to(sw, s.x * 0.16); if (w === 'out') s.to(sw, 0); }); s.after(700, () => { if (!on) set(true); });
    solid(s, { reach: 126, perspective: 0.001, shadow: 0.85, head: \`uniform vec3 uA; uniform vec3 uB; uniform float uR; uniform vec4 uE; uniform vec4 uF;
      vec3 mloc(vec3 p){ p.y -= 14.; p.xy = rot(uR)*p.xy; p.z -= 20.; return p; }
      float shoe(vec3 p){ float d = p.y > 0. ? abs(length(p.xy) - 41.) : abs(abs(p.x) - 41.); vec2 q = vec2(d - 13., abs(p.z) - 11.); float k = length(max(q, 0.)) + min(max(q.x, q.y), 0.), b = -p.y - 66.; return length(max(vec2(k, b), 0.)) + min(max(k, b), 0.) - 5.; }
      float shot(vec3 p, vec2 a){ return length(p - vec3(a, 11.)) - 11.; }
      float shots(vec3 p){ return min(min(shot(p, uE.xy), shot(p, uE.zw)), min(shot(p, uF.xy), shot(p, uF.zw))); }\`,
      map: 'return min(shoe(mloc(p)), shots(p));', mat: 'vec3 q = mloc(p); float k = shoe(q); if (k > shots(p)) { m.c = uB*.95; m.metal = 1.; m.rough = .12; } else if (q.y < -42.) { m.c = uB*.86; m.metal = 1.; m.rough = .34 + .08*sin(q.y*1.1); } else { m.c = uA; m.rough = .16; m.soft = .3; if (q.y < -39.) m.c *= .35; }' }, [210, 250], 'var(--paint)', () => ({ uA: lin(s.p.paint), uB: lin(s.p.steel), uR: sw.x * 0.5, uE: [K[0][0].x, K[0][1].x, K[1][0].x, K[1][1].x], uF: [K[2][0].x, K[2][1].x, K[3][0].x, K[3][1].x] }));
    return { get on() { return on; }, toggle: (v = !on) => set(v) };
  },
});
`;export{e as default};
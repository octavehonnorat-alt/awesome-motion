var e=`import { clamp, color, element, lin, solid } from 'tachyscope';

export default element({
  id: 'wax-seal', kind: 'object', name: 'Wax seal', line: 'Click to pour and press a new one. The light follows you across the relief.', paper: '#f1e2b8',
  sample: '<button type="button" aria-label="Seal it"></button>',
  params: { wax: color('#a8152a', 'Wax') },
  setup(s) {
    const g = s.spring(0, 40, 9), d = s.spring(0, 420, 20); let seed = 1; const pour = () => { g.x = 0; d.x = d.target = 0; seed = s.rnd() * 20; s.to(g, 1); s.after(750, () => { s.to(d, 1, 6); s.fire(); }); }; s.after(200, pour); s.press(); s.on('click', pour);
    solid(s, { reach: 84, perspective: 0.0012, shadow: 0.9, head: \`uniform vec3 uA; uniform vec4 uS;
      float star(vec2 p, float r){ float a = atan(p.x, p.y), k = 6.2832/8.; a = mod(a + k*.5, k) - k*.5; vec2 q = length(p)*vec2(cos(a), abs(sin(a))); return dot(q - vec2(r, 0), normalize(vec2(.34, 1.))); }
      float rel(vec2 p){ float r = length(p), h = 0.; h += smoothstep(1.2, 0., abs(r - 34.) - .7); h += smoothstep(.8, -.8, star(p, 25.))*1.25*smoothstep(27., 22., r)*step(r, 28.); h -= smoothstep(.9, -.6, length(p) - 6.)*1.2; h += smoothstep(.8, -.6, length(p) - 3.)*1.; float a = atan(p.y, p.x)*24./6.2832; vec2 d = vec2((fract(a) - .5)*7.8, r - 30.); h += smoothstep(1.6, .8, length(d))*.8; return h; }\`,
      map: \`float a = atan(p.y, p.x), r = length(p.xy), R = (50. + 4.5*sin(a*3. + uS.z) + 3.*sin(a*5. - uS.z*2.) + 2.*sin(a*8. + uS.z*3.))*uS.x; float H = 12. - 5.*uS.y*smoothstep(41., 37.5, r) + 2.4*uS.y*smoothstep(7., 0., abs(r - 43.)) + (uS.y > .02 ? rel(p.xy)*2.3*uS.y : 0.) + (1. - uS.y)*4.*(1. - r*r/2500.); return puck(vec2((r - R)*.85, abs(p.z) - H*min(1., uS.x*1.4)), 7.*clamp(uS.x, .05, 1.))*.72;\`,
      mat: 'm.c = uA; m.rough = .22 + .10*noise(p.xy*.2); m.soft = .3; m.glow = uA*.10;' }, [170, 170], 'var(--wax)', () => ({ uA: lin(s.p.wax), uS: [clamp(g.x, 0.02, 1.1), clamp(d.x, 0, 1.1), seed, 0], uLook: [s.x * 2.4, s.y * 2.4, 1, 0] }));
    return { pour };
  },
});
`;export{e as default};
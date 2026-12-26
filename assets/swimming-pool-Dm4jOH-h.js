var e=`import { color, element, field, range, rgb, surface } from 'tachyscope';

const LOOK = surface(\`vec2 g = W(p); vec2 q = p + g*30.; float c = min(cell(q*.017 + vec2(T*.10, T*.07)), cell(rot(.7)*q*.021 - vec2(T*.09, T*.05))), l = pow(c, 2.6)*2.2;
  vec2 t = abs(fract(q/uW) - .5)*uW; float grout = 1. - smoothstep(uW*.5 - 2.2, uW*.5 - .8, max(t.x, t.y)); vec2 id = floor(q/uW); vec3 k = mix(uA, uB, step(.86, hash(id))*.55 + hash(id + 3.)*.16); k = mix(vec3(.93, .98, .96), k, grout);
  float lane = 1. - smoothstep(uW*.98, uW*1.02, abs(q.y + uW*.0)); k = mix(k, uC, lane*grout*.92); k *= .80 + l*.42; k += vec3(.9, 1., .95)*l*.17; float sp = pow(clamp(dot(normalize(vec3(-g*2.6, 1.)), normalize(vec3(-.4, .5, .75))), 0., 1.), 60.); return k + sp*.7*smoothstep(.02, .2, length(g));\`,
  \`uniform float uW; float cell(vec2 p){ vec2 i = floor(p), f = fract(p); float m = 1.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 o = vec2(x, y), h = hash2(i + o); m = min(m, length(o + .5 + .42*sin(T*.7 + h*6.28) - f)); } return m; }
  vec2 W(vec2 p){ vec2 g = vec2(noise(p*.02 + T*.5) - .5, noise(p*.02 + 9. - T*.4) - .5)*.5; for (int i = 0; i < N; i++) { vec2 d = p - uT[i].xy; float r = length(d) + .01, a = uT[i].z, f = r - a*120.; g += d/r*sin(f*.20)*exp(-f*f/420.)*exp(-a*1.7)*.75; } return g; }\`, 18);
export default element({
  id: 'swimming-pool', kind: 'surface', name: 'Swimming pool', line: 'Tiles, a lane line, light dancing on the floor, and the rings your hand makes.', paper: '#39b7c9', wide: true,
  sample: '<div></div>',
  params: { water: color('#3fc1d6', 'Tiles'), deep: color('#1c7fb5', 'Odd tiles'), lane: color('#1d3f8f', 'Lane'), tile: range(26, 12, 70, 'Tile', 'Size of a tile.', 'px') },
  setup(s) { field(s, LOOK, () => ({ uA: rgb(s.p.water), uB: rgb(s.p.deep), uC: rgb(s.p.lane), uW: s.p.tile }), { every: 26 }); },
});
`;export{e as default};
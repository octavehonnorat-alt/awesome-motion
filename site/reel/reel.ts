// The showreel: three wheels of living elements, and a camera that swings from one to the next. `node tools/reel.mjs` films it.
// Every element is the real one, mounted from its own file, and the pointer is used on it the way a visitor would.
import '@fontsource/hanken-grotesk/latin-400.css'; import '@fontsource/hanken-grotesk/latin-500.css'; import '@fontsource/hanken-grotesk/latin-700.css'; import '@fontsource/hanken-grotesk/latin-800.css'; import '@fontsource/shrikhand/latin-400.css';
import { blend, clamp, tint } from 'tachyscope';
import { load, registry } from '@tachyscope/elements/registry';

type Move = [t: number, u: number, v: number, act?: 'down' | 'up' | 'click' | ((el: HTMLElement) => void)];
const pick = (value: string) => (el: HTMLElement) => { const i = el.querySelector('input')!; i.value = value; i.dispatchEvent(new Event('input', { bubbles: true })); };
/** The eight that stop in front, in the order of the wheel: size on the card, the ground behind, and what the pointer does. */
const MAIN: { id: string; fit?: number; ground: string; moves: Move[] }[] = [
  { id: 'octopus', fit: 0.98, ground: '#c3202f', moves: [[0, 0.16, 0.35], [0.45, 0.42, 0.2], [0.85, 0.82, 0.33]] },
  { id: 'cable-car', fit: 0.96, ground: '#ff8f5c', moves: [[0, 0.24, 0.5, 'down'], [0.85, 0.8, 0.4, 'up']] },
  { id: 'chameleon', fit: 0.96, ground: '#c9b6e4', moves: [[0, 0.7, 0.62, pick('#c3202f')], [0.8, 0.4, 0.42]] },
  { id: 'iced-biscuits', fit: 0.9, ground: '#25408f', moves: [[0, 0.04, 0.4], [0.3, 0.3, 0.62], [0.55, 0.62, 0.34], [0.85, 0.94, 0.6]] },
  { id: 'audience', ground: '#0b6b62', moves: [[0, 0.2, 0.3], [0.45, 0.8, 0.35, 'click'], [0.9, 0.5, 0.75]] },
  { id: 'drawbridge', fit: 0.9, ground: '#f5cf4a', moves: [[0, 0.5, 0.55, 'click'], [0.8, 0.62, 0.66]] },
  { id: 'jelly-pudding', fit: 0.96, ground: '#5b1018', moves: [[0, 0.32, 0.42, 'click'], [0.42, 0.68, 0.5, 'click'], [0.8, 0.5, 0.36]] },
  { id: 'sequins', ground: '#d9a441', moves: [[0, 0.1, 0.3], [0.3, 0.5, 0.62], [0.55, 0.85, 0.3], [0.85, 0.35, 0.75]] },
];
const UP = ['ferris-wheel', 'marquee-bulbs', 'goldfish', 'whale', 'newtons-cradle', 'balloon-race', 'day-night', 'record-player', 'counting-sheep', 'pie-chart', 'juggler', 'cat-box', 'kitchen-timer', 'campfire'];
const LOW = ['dachshund', 'sushi-belt', 'spirograph', 'old-television', 'steam-engine', 'paper-theatre', 'coffee-drip', 'washing-line', 'pancake-flip', 'cash-register', 'marble-run', 'paper-fan', 'escapement', 'sardine-tin'];
const LOOSE = ['doughnut', 'rubber-duck', 'lucky-die', 'heads-or-tails', 'lollipop', 'snow-globe', 'gumball-machine', 'keycap'];

/* The camera's score: which card it goes to, how long the turn takes, how many cards it is away. Each loop is two whole turns, so the end meets the beginning. */
const HOLD = 0.86, OPEN = 1.45, TURNS: [start: number, length: number, cards: number][] = [[-OPEN, 2.8, 9]], STOPS: [at: number, card: number][] = [[2.8 - OPEN, 0]];
for (const [length, cards] of [[0.58, 1], [0.58, 1], [0.58, 1], [1.15, 3], [0.58, -1], [0.58, -1], [0.95, 3]]) { const [at, n] = STOPS[STOPS.length - 1]; TURNS.push([at + HOLD, length, cards]); STOPS.push([at + HOLD + length, (n + cards + 8) % 8]); }
const T = STOPS[7][0] + HOLD + OPEN, middle = TURNS[4][0] + TURNS[4][1] / 2, late = TURNS[7][0] + TURNS[7][1] / 2;
const smooth = (u: number) => { u = clamp(u, 0, 1); return u * u * u * (u * (u * 6 - 15) + 10); }, bump = (t: number, at: number, w: number) => { let d = Math.abs((((t - at) % T) + T * 1.5) % T - T / 2); d = clamp(1 - d / w, 0, 1); return smooth(d); };
const HZ = 200, TRACK = (() => { // everything heavy lags behind on a spring; two laps are simulated and the second one is kept
  const N = Math.round(T * HZ), out: number[][] = [], S = [0, 0, 0, 0].map(() => [0, 0]), pull = (s: number[], goal: number, k: number, c: number) => { s[1] += ((goal - s[0]) * k - s[1] * c) / HZ; s[0] += s[1] / HZ; return s[0]; }; S[0][0] = 0; let old = 0;
  const goal = (t: number) => { let v = 0; for (let lap = -1; lap < 3; lap++) for (const [a, d, n] of TURNS) v += n * smooth((t - lap * T - a) / d); return v - 9 - 16; };
  S[0][0] = old = goal(0); for (let i = 0; i < N * 2; i++) { const t = i / HZ, th = pull(S[0], goal(t), 420, 27), w = (th - old) * HZ; old = th; pull(S[1], clamp(w * w * 0.05, 0, 0.62), 60, 5.5); pull(S[2], clamp(w * 0.016, -0.11, 0.11), 70, 9); pull(S[3], clamp(Math.abs(w) * 0.16, 0, 1), 50, 12); if (i >= N) out.push([th - 16, S[1][0], S[2][0], S[3][0]]); }
  return out; })();

const stage = document.querySelector<HTMLElement>('#stage')!, world = document.createElement('div'), hand = document.querySelector<HTMLElement>('#hand')!, title = document.querySelector<HTMLElement>('#title')!; world.className = 'world'; stage.append(world); title.querySelector('small')!.textContent = `${registry.length} moving elements for the web`;
await Promise.all(['400 40px Shrikhand', '800 18px "Hanken Grotesk"', '700 18px "Hanken Grotesk"', '500 18px "Hanken Grotesk"', '400 18px "Hanken Grotesk"'].map((f) => document.fonts.load(f)));
const div = (cls: string, to: HTMLElement) => { const n = document.createElement('div'); n.className = cls; to.append(n); return n; }, dark = (c: string) => { const n = parseInt(c.slice(1), 16); return (n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11 < 120; };
interface Card { arm: HTMLElement; el: HTMLElement; again(): void }
async function card(ring: HTMLElement, id: string, a: number, R: number, y: number, w: number, h: number, o: { fit?: number; free?: boolean; name?: boolean; slabs?: number; lift?: number } = {}): Promise<Card> {
  const m = registry.find((x) => x.id === id); if (!m) throw new Error(`no ${id}`); const slot = div('slot', ring), arm = div('arm', slot), c = div(o.free ? 'card free' : 'card', arm), full = m.kind === 'surface' || m.kind === 'cursor', lift = o.lift ?? 64;
  slot.style.transform = `rotateY(${a}rad) translateZ(${R}px) translateY(${y}px)`; for (const [k, v] of Object.entries({ '--w': `${w}px`, '--h': `${h}px`, '--r': `${w * 0.05}px`, '--paper': m.paper, '--edge': tint(m.paper, -0.28), '--ink': dark(m.paper) ? '#fbeee0' : '#4a0811' })) c.style.setProperty(k, v);
  if (!o.free) { for (let i = 0; i < (o.slabs ?? 2); i++) div('slab', c).style.transform = `translateZ(${-3 - i * 4}px)`; div('board', c); const b = div('back', c); b.style.transform = `translateZ(${-4 - (o.slabs ?? 2) * 4}px) rotateY(180deg)`; b.textContent = m.name; }
  const pop = div(full ? 'pop full' : 'pop', c), box = document.createElement('div'); pop.style.transform = `translateZ(${full ? 2 : lift}px)`; box.className = 'sample'; box.innerHTML = m.sample; pop.append(box); if (m.kind === 'type') box.style.fontSize = '100px'; const el = box.firstElementChild as HTMLElement; const mount = (await load[id]()).default; let live = mount(el);
  if (!full) { box.style.maxWidth = '100%'; const f = o.fit ?? 0.88, k = Math.min((w * f) / Math.max(1, el.offsetWidth), (h * f) / Math.max(1, el.offsetHeight)); box.style.zoom = String(k); }
  if (o.name) { const n = div('name', c); n.textContent = m.name; n.style.transform = 'translateZ(96px)'; } return { arm, el, again() { live.dispose(); live = mount(el); } };
}
const STEP = (Math.PI * 2) / 8, R = 960, wall = div('ring wall', world), rings = [0, 1, 2, 3].map(() => div('ring', world)), all: Promise<Card>[][] = [
  MAIN.map((m, i) => card(rings[0], m.id, i * STEP, R, 0, 590, 420, { fit: m.fit, name: true, slabs: 3 })),
  UP.map((id, i) => card(rings[1], id, ((i + 0.5) / UP.length) * Math.PI * 2, 900, -400, 300, 220, { fit: 0.86 })),
  LOW.map((id, i) => card(rings[2], id, ((i + 0.5) / LOW.length) * Math.PI * 2, 900, 400, 300, 220, { fit: 0.86 })),
  LOOSE.map((id, i) => card(rings[3], id, ((i + 0.5) / LOOSE.length) * Math.PI * 2, 1390, [-190, 205, -215, 185][i % 4], 230, 230, { free: true, fit: 1, lift: 0 })),
], [main, up, low, loose] = await Promise.all(all.map((l) => Promise.all(l)));
for (const c of [...up, ...low, ...loose]) c.arm.style.pointerEvents = 'none';
const words = `${registry.length} moving elements   `; [...words].forEach((ch, i) => { const n = document.createElement('span'); n.textContent = ch; n.style.transform = `rotateY(${Math.PI + (i / words.length) * -Math.PI * 2}rad) translateZ(2300px) rotateY(180deg)`; wall.append(n); });

/* A pointer made of events, so that nothing but the front card is touched. */
const mouse = { x: 900, y: 500, vx: 0, vy: 0, on: 0, over: [] as Element[] }, send = (n: Element, type: string, bubbles = true) => n.dispatchEvent(new PointerEvent(type, { clientX: mouse.x, clientY: mouse.y, bubbles, cancelable: true, pointerType: 'mouse', pointerId: 1 }));
const chain = (n: Element | null) => { const l: Element[] = []; for (; n && n !== document.body; n = n.parentElement) l.push(n); return l; };
const touch = (n: Element | null) => { const now = chain(n); for (const e of mouse.over) if (!now.includes(e)) send(e, 'pointerleave', false); for (const e of [...now].reverse()) if (!mouse.over.includes(e)) send(e, 'pointerenter', false); mouse.over = now; if (n) send(n, 'pointermove'); };
stage.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) e.preventDefault(); });

/** While they are out of sight at the back, the ones that keep what was done to them are put back, so that the loop closes. */
const BACK: [at: number, card: number, undo: (el: HTMLElement, c: Card) => void][] = [[STOPS[4][0], 2, (el) => pick(el.querySelector('input')!.defaultValue)(el)], [STOPS[1][0], 5, (el) => { const i = el.matches('input,button') ? el : el.querySelector<HTMLElement>('input,button')!; if ((i as HTMLInputElement).checked || [i.ariaChecked, i.ariaPressed].includes('true')) i.click(); }], [STOPS[7][0], 3, (_, c) => c.again()]];
let was = -1; const done = new Set<string>();
/** Puts the camera, the wheels and the pointer where they are `t` seconds into the loop. Call it forwards, in small steps. */
function seek(t: number, dt: number) {
  t = ((t % T) + T) % T; if (t < was) done.clear(); was = t; const f = t * HZ, i = Math.floor(f) % TRACK.length, k = f - Math.floor(f), A = TRACK[i], B = TRACK[(i + 1) % TRACK.length], lap = i + 1 >= TRACK.length ? 16 : 0, [th, lean, roll, rush] = A.map((v, j) => v + (B[j] + (j ? 0 : lap) - v) * k), wide = bump(t, -0.05, 1.7), mid = bump(t, middle, 1), last = bump(t, late, 0.8);
  const dz = -30 - rush * 260 - wide * 1650 - mid * 1000 - last * 500, tiltX = -3.5 + Math.sin(t * TAU3) * 1.6 - wide * 13 + mid * 17 - last * 9, sway = Math.sin(t * TAU3 * 2 + 1) * 2.2, y = -8 - wide * 70 + mid * 10;
  world.style.transform = `translate3d(0,${y.toFixed(2)}px,${dz.toFixed(2)}px) rotateZ(${((roll * 57) + mid * -9 + wide * 3).toFixed(3)}deg) rotateX(${tiltX.toFixed(3)}deg) translateZ(${-R}px) rotateY(${sway.toFixed(3)}deg)`;
  const turn = (n: HTMLElement, cards: number) => { n.style.transform = `rotateY(${(-cards * STEP).toFixed(5)}rad)`; }; turn(rings[0], th); turn(rings[1], -th / 2); turn(rings[2], -th / 2 + 1); turn(rings[3], th); turn(wall, th / 2);
  main.forEach((c, j) => { c.arm.style.transform = `translateY(-210px) rotateX(${(lean * 34 * (1 + 0.12 * Math.sin(j * 2.4))).toFixed(2)}deg) translateY(210px)`; }); up.forEach((c, j) => { c.arm.style.transform = `translateY(-110px) rotateX(${(lean * 46 + Math.sin(t * TAU3 * 3 + j) * 2).toFixed(2)}deg) translateY(110px)`; }); low.forEach((c, j) => { c.arm.style.transform = `translateY(-110px) rotateX(${(lean * 46 + Math.sin(t * TAU3 * 3 + j * 1.7) * 2).toFixed(2)}deg) translateY(110px)`; }); loose.forEach((c, j) => { c.arm.style.transform = `translateY(${(Math.sin(t * TAU3 * 4 + j * 1.9) * 16).toFixed(1)}px) rotateZ(${(Math.sin(t * TAU3 * 3 + j) * 9).toFixed(1)}deg)`; });
  [[main, 0, th, STEP], [up, 0.5, -th / 2, STEP], [low, 0.5, -th / 2 + 1, STEP]].forEach(([l, o, at, st]) => (l as Card[]).forEach((c, j, { length }) => { const a = ((j + (o as number)) / length) * Math.PI * 2 - (at as number) * (st as number); c.arm.style.setProperty('--shade', `${(clamp(1 - Math.cos(a), 0, 1) * 46).toFixed(1)}%`); }));
  // the ground takes the colour of whoever is in front
  const n = ((Math.round(th) % 8) + 8) % 8, near = th - Math.round(th), other = (n + (near > 0 ? 1 : 7)) % 8, g = blend(MAIN[n].ground, MAIN[other].ground, smooth(Math.abs(near)) ), ground = blend(hex(g), '#c3202f', smooth(wide * 1.3)); document.body.style.setProperty('--ground', ground); stage.style.setProperty('--wall', tint(hex(ground), 0.13));
  title.style.transform = `translateY(${((1 - smooth(wide * 1.7)) * 260).toFixed(1)}px) rotate(${((1 - wide) * -3).toFixed(2)}deg)`;
  BACK.forEach(([at, c, undo], j) => { if (t >= at && !done.has(`back${j}`)) { done.add(`back${j}`); undo(main[c].el, main[c]); } });
  // the pointer
  const s = STOPS.find(([a]) => t >= a - 0.4 && t < a + HOLD + 0.06), el = s && main[s[1]].el; let gx = innerWidth * 0.86, gy = innerHeight * 1.12; if (s && el) { const M = MAIN[s[1]].moves, l = t - s[0] - 0.02; let a = M[0], b = M[0]; for (const m of M) if (l >= m[0]) a = m; b = M[M.indexOf(a) + 1] ?? a; const q = a === b || l < a[0] ? 0 : smooth((l - a[0]) / (b[0] - a[0])), r = el.getBoundingClientRect(); gx = r.left + r.width * (a[1] + (b[1] - a[1]) * q); gy = r.top + r.height * (a[2] + (b[2] - a[2]) * q); }
  const stiff = s && t - s[0] > 0 ? 900 : s ? 260 : 90, h = dt / 4; for (let j = 0; j < 4; j++) { mouse.vx += ((gx - mouse.x) * stiff - mouse.vx * Math.sqrt(stiff) * 1.8) * h; mouse.vy += ((gy - mouse.y) * stiff - mouse.vy * Math.sqrt(stiff) * 1.8) * h; mouse.x += mouse.vx * h; mouse.y += mouse.vy * h; }
  let press = 0; if (s && el && t >= s[0] - 0.1) { const at = document.elementFromPoint(mouse.x, mouse.y), hit = at && el.parentElement!.contains(at) ? at : el; touch(hit); for (const m of MAIN[s[1]].moves) { const key = `${s[1]}:${m[0]}`, l = t - s[0] - 0.02; if (m[3] && l >= m[0] && !done.has(key)) { done.add(key); if (typeof m[3] === 'function') m[3](el); else if (m[3] === 'click') { send(hit, 'pointerdown'); send(hit, 'pointerup'); (hit as HTMLElement).click?.(); } else send(hit, `pointer${m[3]}`); } if (m[3] && Math.abs(l - m[0]) < 0.1) press = 1; } if (MAIN[s[1]].moves.some((m) => m[3] === 'down') && t - s[0] > 0 && t - s[0] < 0.85) press = 1; } else if (mouse.over.length) touch(null);
  mouse.on += (press - mouse.on) * Math.min(1, dt * 24); hand.style.transform = `translate(${(mouse.x - 8).toFixed(1)}px,${(mouse.y - 5).toFixed(1)}px) scale(${(1 - mouse.on * 0.16).toFixed(3)}) rotate(${clamp(mouse.vx * 0.006, -14, 14).toFixed(1)}deg)`;
}
const TAU3 = (Math.PI * 2) / T, hex = (c: string) => c.startsWith('#') ? c : `#${c.match(/[\d.]+/g)!.slice(0, 3).map((v) => Math.round(+v).toString(16).padStart(2, '0')).join('')}`;
Object.assign(window, { reel: { T, seek } });
if (!new URLSearchParams(location.search).has('film')) { let last = 0; const beat = (now: number) => { const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now; seek((now / 1000) % T, dt || 0.016); requestAnimationFrame(beat); }; requestAnimationFrame(beat); }

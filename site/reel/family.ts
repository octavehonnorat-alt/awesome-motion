// One family of elements in a few seconds: /reel/family.html?kind=button. Cards turn over, one piece after the other, and each is used.
import '@fontsource/hanken-grotesk/latin-400.css'; import '@fontsource/hanken-grotesk/latin-500.css'; import '@fontsource/hanken-grotesk/latin-700.css'; import '@fontsource/hanken-grotesk/latin-800.css'; import '@fontsource/shrikhand/latin-400.css';
import { tint } from 'tachyscope';
import { load, registry } from '@tachyscope/elements/registry';
import { ARROW, pick, pointer, smooth, type Move } from './hand';
interface Shot { id: string; s?: number; fit?: number; size?: number; o?: Record<string, unknown>; moves?: Move[] }
const click = (u = 0.5, v = 0.5, t = 0.35): Move[] => [[0, u - 0.16, v + 0.12], [t, u, v, 'click'], [t + 0.9, u + 0.12, v + 0.16]], drag = (a: number, b: number, v = 0.5, w = v): Move[] => [[0.1, a, v, 'down'], [1.3, b, w, 'up']], sweep: Move[] = [[0, 0.08, 0.3], [0.5, 0.45, 0.7], [1, 0.75, 0.3], [1.6, 0.94, 0.65]], away: Move[] = [[0, 0.9, 1.05], [2, 0.92, 1.02]];
const SHOTS: Record<string, [ground: string, shots: Shot[]]> = {
  button: ['#c3202f', [{ id: 'matchbox', fit: 0.6, moves: click() }, { id: 'soda-can', fit: 0.6, s: 2.4, moves: click() }, { id: 'bowling', fit: 0.66, s: 2.4, moves: click() }]],
  loader: ['#0b6b62', [{ id: 'newtons-cradle', moves: away }, { id: 'rowing-eight', s: 2.6, moves: away }, { id: 'counting-sheep', moves: away }]],
  type: ['#25408f', [{ id: 'iced-biscuits', size: 108, fit: 0.86, moves: sweep }, { id: 'shoal', size: 92, s: 3.8, moves: [[0, 0.9, 1.1], [1.9, 0.96, 1], [2.3, 0.86, 0.5], [3.5, 0.2, 0.5]] }, { id: 'fridge-magnets', size: 96, moves: [[0.1, 0.12, 0.5, 'down'], [0.9, 0.34, 0.05, 'up'], [1.4, 0.7, 0.5]] }]],
  object: ['#ffb38a', [{ id: 'jelly-pudding', moves: click(0.4, 0.4) }, { id: 'piggy-bank', moves: click() }, { id: 'wind-up-robot', moves: click(0.5, 0.5) }]],
  surface: ['#5b1018', [{ id: 'sequins', moves: sweep }, { id: 'stadium-wave', s: 2.4, moves: [[0, 0.3, 0.6], [0.3, 0.12, 0.5, 'click'], [1.4, 0.7, 0.8]] }, { id: 'truchet-tiles', moves: sweep }]],
  toggle: ['#f5cf4a', [{ id: 'day-night', fit: 0.7, moves: click() }, { id: 'drawbridge', s: 2.4, moves: click(0.5, 0.55) }, { id: 'zipped-mouth', moves: click() }]],
  slider: ['#0f8a7e', [{ id: 'cable-car', moves: drag(0.24, 0.8, 0.5, 0.42) }, { id: 'concertina', moves: drag(0.4, 0.85) }, { id: 'giraffe-neck', moves: [[0.1, 0.5, 0.75, 'down'], [1.3, 0.5, 0.2, 'up']] }]],
  card: ['#c9b6e4', [{ id: 'paper-theatre', moves: sweep }, { id: 'dolls-house', s: 2.8, moves: [[0, 0.8, 1], [0.4, 0.6, 0.6], [1.8, 0.45, 0.4]] }, { id: 'comic-strip', fit: 0.96, s: 2.8, moves: [[0, 0.15, 0.6], [0.7, 0.5, 0.6], [2, 0.85, 0.6]] }]],
  cursor: ['#2b2430', [{ id: 'audience', moves: [[0, 0.1, 0.3], [0.7, 0.85, 0.4, 'click'], [1.6, 0.5, 0.7]] }, { id: 'koi-pond', s: 2.4, moves: [[0, 0.3, 0.4], [0.7, 0.55, 0.55, 'click'], [1.8, 0.7, 0.4]] }, { id: 'starlings', moves: sweep }]],
  reveal: ['#8fd0ff', [{ id: 'tablecloth-trick', fit: 0.72, s: 2.7, o: { time: 2.2 }, moves: away }, { id: 'wind-blown-sand', fit: 0.72, s: 2.8, o: { time: 2.3 }, moves: away }, { id: 'safe-door', fit: 0.72, s: 2.7, o: { time: 2.2 }, moves: away }]],
  number: ['#c3202f', [{ id: 'balloon-race', moves: sweep }, { id: 'darts', fit: 0.96, s: 2.4, moves: away }, { id: 'caterpillar', fit: 0.92, s: 2.4, moves: away }]],
  feedback: ['#ff8f5c', [{ id: 'cat-on-keyboard', moves: away }, { id: 'power-cut', s: 2.8, moves: [[0.9, 0.3, 0.8], [1.5, 0.3, 0.8], [2.5, 0.72, 0.8]] }, { id: 'rosette', fit: 0.95, moves: away }]],
  field: ['#0b6b62', [{ id: 'chameleon', s: 2.4, moves: [[0.1, 0.6, 0.6, pick('#c3202f')], [1.4, 0.4, 0.5, pick('#25408f')]] }, { id: 'alarm-clock', fit: 0.96, s: 2.4, moves: [[0.1, 0.7, 0.9, pick('11:50')], [1.2, 0.8, 0.8]] }, { id: 'egg-carton', moves: [[0.2, 0.86, 0.16, pick('6')], [1.1, 0.8, 0.2, pick('2')]] }]],
  menu: ['#f2b8a4', [{ id: 'octopus', moves: [[0, 0.16, 0.35], [0.7, 0.42, 0.2], [1.5, 0.82, 0.33]] }, { id: 'daisy', fit: 0.96, s: 2.4, moves: [[0, 0.95, 0.3], [0.6, 0.78, 0.68], [1.2, 0.5, 0.16, 'click']] }, { id: 'paper-fan', s: 2.3, moves: [[0.2, 0.62, 0.95], [1, 0.36, 0.4], [1.8, 0.72, 0.42]] }]],
};
const kind = new URLSearchParams(location.search).get('kind') ?? 'button', [ground, shots] = SHOTS[kind]; document.body.style.setProperty('--ground', ground); document.body.insertAdjacentHTML('beforeend', ARROW);
await Promise.all(['400 40px Shrikhand', '800 18px "Hanken Grotesk"', '700 18px "Hanken Grotesk"', '500 18px "Hanken Grotesk"', '400 18px "Hanken Grotesk"'].map((f) => document.fonts.load(f)));
const stage = document.querySelector<HTMLElement>('#stage')!, name = document.querySelector<HTMLElement>('#name')!, hand = pointer(document.querySelector<SVGElement>('#hand')!, innerWidth, innerHeight * 1.1), dark = (c: string) => { const n = parseInt(c.slice(1), 16); return (n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11 < 120; }, div = (cls: string, to: HTMLElement) => { const n = document.createElement('div'); n.className = cls; to.append(n); return n; };
const cards = await Promise.all(shots.map(async (o) => {
  const m = registry.find((x) => x.id === o.id); if (!m) throw new Error(`no ${o.id}`); const card = div('card', stage), turn = div('turn', card), full = m.kind === 'surface' || m.kind === 'cursor'; for (const [k, v] of Object.entries({ '--paper': m.paper, '--edge': tint(m.paper, -0.3), '--ink': dark(m.paper) ? '#fbeee0' : '#4a0811' })) card.style.setProperty(k, v);
  for (let i = 3; i > 0; i--) div('slab', turn).style.transform = `translateZ(${-i * 4}px)`; div('board', turn); const pop = div(full ? 'pop full' : 'pop', turn), mount = (await load[o.id]()).default; pop.style.transform = `translateZ(${full ? 1 : 34}px)`;
  let live: { dispose(): void } | null = null, el!: HTMLElement; const again = () => { live?.dispose(); pop.replaceChildren(); const box = document.createElement('div'); box.className = 'sample'; box.innerHTML = m.sample; pop.append(box); if (m.kind === 'type') { box.style.fontSize = `${o.size ?? 90}px`; } el = box.firstElementChild as HTMLElement; live = mount(el, o.o as never); if (!full) { const f = o.fit ?? 0.88, k = Math.min((444 * f) / Math.max(1, el.offsetWidth), (288 * f) / Math.max(1, el.offsetHeight)); box.style.zoom = String(k); } };
  again(); return { card, turn, again, get el() { return el; }, m, s: o.s ?? 2, moves: o.moves ?? sweep };
}));
const starts: number[] = []; let T = 0; for (const c of cards) { starts.push(T); T += c.s + 0.42; } const TAU = Math.PI * 2; let was = -1, fresh = 4; const done = new Set<string>();
function seek(t: number, dt: number) {
  t = ((t % T) + T) % T; if (t < was) done.clear(); was = t; let front = -1;
  cards.forEach((c, i) => { // -0.42..0 it comes round, 0..s it is in front, s..s+0.42 it leaves
    let l = t - starts[i]; if (l > T - 0.42) l -= T; const on = l > -0.21 && l < c.s + 0.21, a = l < 0 ? -(1 - smooth((l + 0.42) / 0.42)) * 180 : l > c.s ? smooth((l - c.s) / 0.42) * 180 : 0; if (l >= -0.4 && l < 0 && !done.has(`new${i}`)) { done.add(`new${i}`); c.again(); fresh = 4; } c.card.style.visibility = on ? '' : 'hidden'; if (!on) return; front = i;
    const lift = Math.sin((Math.abs(a) / 180) * Math.PI), sway = Math.sin((t / T) * TAU * 2 + i); c.card.style.transform = `translate3d(0,0,${(-20 - lift * 190).toFixed(1)}px) rotateX(${(4 + sway * 3).toFixed(2)}deg) rotateY(${(Math.sin((t / T) * TAU) * 9).toFixed(2)}deg) rotateZ(${(sway * -1.1 - lift * 5).toFixed(2)}deg)`; c.turn.style.transform = `rotateY(${a.toFixed(2)}deg)`; name.textContent = c.m.name; name.style.transform = `translateY(${(lift * 70).toFixed(1)}px) rotate(${(-2 - lift * 6).toFixed(1)}deg)`;
  });
  const c = cards[front], l = c ? t - starts[front] - 0.05 : 0, on = c && l > -0.25 && l < c.s; hand.step(dt, l, on ? c.el : null, c?.moves ?? sweep, done, String(front));
}
Object.assign(window, { reel: { T, seek, get fresh() { return fresh-- > 0; } } });
if (!new URLSearchParams(location.search).has('film')) { let last = 0; const beat = (now: number) => { const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now; seek((now / 1000) % T, dt || 0.016); requestAnimationFrame(beat); }; requestAnimationFrame(beat); }

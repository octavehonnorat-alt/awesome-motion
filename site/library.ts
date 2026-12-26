import { type Meta, type Mount, type Param } from 'tachyscope';
import { load, registry } from '@tachyscope/elements/registry';
import { COLOURWAYS, dye, type Colourway } from './colourways';

const $ = <T extends Element = HTMLElement>(q: string, r: ParentNode = document) => r.querySelector<T>(q)!;
const make = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = ''): HTMLElementTagNameMap[K] => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const raw = import.meta.glob<string>('../packages/elements/src/*/*.ts', { query: '?raw', import: 'default' });
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
type Handle = ReturnType<Mount>;

/** One room for each kind: its name in a sentence, what it is for, its ground, the size of a cell, and the ones shown large. */
const ROOMS: [kind: Meta['kind'], one: string, name: string, about: string, ground: string, col: number, row: number, big: string[]][] = [
  ['button', 'button', 'Buttons', 'Things that pay you back for pressing them. All are real buttons or links underneath.', '#c3202f', 18.5, 20, ['matchbox', 'crumple', 'party-popper']],
  ['loader', 'loader', 'Loaders', 'Small machines to watch while something else happens. None of them is a spinning circle.', '#0b6b62', 18.5, 20, ['newtons-cradle', 'marble-run', 'ferris-wheel']],
  ['type', 'headline', 'Headlines', 'Your words, written in materials. The text stays text: it can be read out, searched and copied.', '#25408f', 27, 19, ['garden-hose', 'matchsticks']],
  ['object', 'object', 'Objects', 'Solid things in studio light, drawn from formulas. There is no model to download.', '#ffb38a', 20, 21, ['jelly-pudding', 'gumball-machine', 'cuckoo-clock']],
  ['surface', 'surface', 'Surfaces', 'Backgrounds that remember where you touched them.', '#5b1018', 26, 23, ['sequins', 'swimming-pool', 'fair-isle', 'sand-garden']],
  ['toggle', 'switch', 'Switches', 'On and off, with consequences. Each one answers to the space bar.', '#f5cf4a', 18.5, 20, ['day-night', 'cat-box', 'drawbridge']],
  ['slider', 'slider', 'Sliders', 'A native range input stays in charge. What it looks like is another matter.', '#0f8a7e', 18.5, 20, ['trombone', 'cable-car', 'telescope']],
  ['card', 'card', 'Cards', 'Paper, plastic and card stock to put your content on.', '#c9b6e4', 20, 23, ['paper-theatre', 'sardine-tin', 'old-television']],
  ['cursor', 'follower', 'Followers', 'They live in an area of your page and go where the pointer goes.', '#2b2430', 26, 21, ['audience', 'starlings', 'yarn-ball']],
  ['reveal', 'reveal', 'Reveals', 'Something in front of your content, and a good reason for it to leave.', '#8fd0ff', 21, 20, ['wrecking-ball', 'burnt-paper']],
  ['number', 'number', 'Numbers', 'Figures and charts with some weight to them.', '#c3202f', 18.5, 21, ['balloon-race', 'swim-lanes', 'cash-register']],
  ['feedback', 'reply', 'Replies', 'Messages, progress and alerts that get noticed.', '#ff8f5c', 18.5, 20, ['message-in-a-bottle', 'jack-in-the-box', 'lost-sock']],
  ['field', 'field', 'Fields', 'Inputs that react to what is typed into them.', '#0b6b62', 21, 20, ['chameleon', 'filling-bath', 'toaster-upload']],
  ['menu', 'menu', 'Menus', 'Ways to choose from a few things.', '#f2b8a4', 21, 21, ['octopus', 'sushi-belt', 'paper-fan']],
];
const FULL = new Set(['surface', 'cursor']), of = (k: string) => registry.filter((m) => m.kind === k);
for (const n of document.querySelectorAll('.count')) n.textContent = String(registry.length);

// Colour.
const wayFrom = (id: string | null) => COLOURWAYS.find((w) => w.id === id) ?? COLOURWAYS[0];
let way: Colourway = wayFrom(new URLSearchParams(location.search).get('colours'));
const ink = (hex: string) => { const n = parseInt(hex.slice(1), 16), l = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return dye(0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2] > 0.2 ? '#5b1018' : '#fff3df', way); };
const paint = (n: HTMLElement, paper: string, name = '--p') => { const p = dye(paper, way); n.style.setProperty(name, p); n.style.setProperty('--on', ink(p)); };
const colours = (m: Meta, w = way): Record<string, string> => Object.fromEntries(Object.entries(m.params as Record<string, Param>).filter(([, p]) => p.type === 'color').map(([k, p]) => [k, dye(String(p.default), w)]));
const place = (m: Meta, into: HTMLElement) => { const box = make('div', 'sample'); box.innerHTML = m.sample; into.replaceChildren(box); return box.firstElementChild as HTMLElement; };
const site = () => { for (const [k, v] of Object.entries({ wine: '#5b1018', cream: '#fff3df', red: '#c3202f', lemon: '#f5cf4a', peach: '#ffb38a', teal: '#0f8a7e', blue: '#25408f' })) document.documentElement.style.setProperty(`--${k}`, dye(v, way)); $('#dyes-open').title = `Colours: ${way.name}`; $<HTMLMetaElement>('meta[name=theme-color]').content = dye('#5b1018', way); };

// The wall.
interface Cell { meta: Meta; node: HTMLElement; set: HTMLElement; near: boolean; seen: boolean; live?: Handle; target?: HTMLElement; hover: boolean }
const wall = $('#wall'), cells = new Map<Element, Cell>(), rooms = new Map<string, HTMLElement>();
const near = new IntersectionObserver((list) => { for (const e of list) { const c = cells.get(e.target)!; c.near = e.isIntersecting; if (c.near) void raise(c); else drop(c); } }, { rootMargin: '400px' });
const seen = new IntersectionObserver((list) => { for (const e of list) cells.get(e.target)!.seen = e.isIntersecting; }, { threshold: 0.6 });
const fonts = Promise.all([document.fonts.load('800 18px "Hanken Grotesk"'), document.fonts.load('400 40px Shrikhand')]).catch(() => {});
async function raise(c: Cell): Promise<void> {
  if (c.live) return;
  const [m] = await Promise.all([load[c.meta.id](), fonts]);
  if (!c.near || c.live) return;
  c.target = place(c.meta, c.set);
  try { c.live = m.default(c.target, colours(c.meta) as never); } catch (e) { console.error(c.meta.id, e); }
  fit(c);
}
/** A tall piece is shown a little smaller, so that it never covers its own name. */
function fit(c: Cell): void {
  if (!c.target || FULL.has(c.meta.kind) || c.meta.kind === 'type') return;
  const box = c.target.parentElement!; box.style.zoom = ''; const room = getComputedStyle(c.set), h = c.set.clientHeight - parseFloat(room.paddingTop) - parseFloat(room.paddingBottom), w = c.set.clientWidth - parseFloat(room.paddingLeft) - parseFloat(room.paddingRight), r = c.target.getBoundingClientRect(), k = Math.min(1, h / r.height, w / r.width);
  if (k < 0.98 && k > 0) box.style.zoom = String((parseFloat(getComputedStyle(box).zoom) || 1) * k);
}
function drop(c: Cell): void { c.live?.dispose(); c.live = undefined; c.target = undefined; c.set.replaceChildren(); }

for (const meta of registry) {
  const room = ROOMS.find((r) => r[0] === meta.kind)!, node = make('article', ['cell', meta.wide && !FULL.has(meta.kind) && meta.kind !== 'type' ? 'wide' : '', room[7].includes(meta.id) ? 'big' : '', FULL.has(meta.kind) ? 'full' : ''].filter(Boolean).join(' '));
  node.dataset.id = meta.id; node.dataset.kind = meta.kind; paint(node, meta.paper);
  const set = make('div', 'set'), name = make('button', 'name'); name.type = 'button'; name.append(make('b', '', meta.name), make('span', '', meta.line)); node.append(set, name);
  name.addEventListener('click', () => { location.hash = `/${meta.kind}/${meta.id}`; });
  const c: Cell = { meta, node, set, near: false, seen: false, hover: false };
  node.addEventListener('pointerenter', () => { c.hover = true; }); node.addEventListener('pointerleave', () => { c.hover = false; });
  cells.set(node, c); near.observe(node); seen.observe(node);
}
const nav = $('.kinds'), ruler = document.createElement('canvas').getContext('2d')!;
for (const [kind, one, name, about, ground, col, row, big] of ROOMS) {
  const list = of(kind); if (!list.length) continue;
  const room = make('section', 'room'), head = make('header'), quilt = make('div', 'wall'), link = make('a', '', name), title = make('h2', '', `${list.length} ${list.length === 1 ? one : one.replace(/(ch|s)$/, '$1e').replace(/y$/, 'ie') + 's'}`);
  room.id = kind; room.dataset.ground = ground; paint(room, ground, '--g'); room.style.setProperty('--col', `${col}rem`); room.style.setProperty('--row', `${row}rem`); link.href = `#${kind}`;
  head.append(make('p', '', about), title); void fonts.then(() => { ruler.font = '400 100px Shrikhand'; const ink = ruler.measureText(title.textContent!); title.style.setProperty('--em', (ink.width / 100).toFixed(3)); title.style.setProperty('--drop', (Math.max(0, ink.actualBoundingBoxDescent - 2) / 100).toFixed(3)); });
  quilt.append(...[...cells.values()].filter((c) => c.meta.kind === kind).sort((a, b) => order(a) - order(b)).map((c) => c.node));
  room.append(head, quilt); wall.append(room); rooms.set(kind, room); nav.append(link);
  // Large ones are spread out: the first opens the room, the others follow at even distances, never at the very end.
  function order(c: Cell): number { const i = big.indexOf(c.meta.id); return i < 0 ? list.indexOf(c.meta) + 0.5 : i * Math.min(7, (list.length - 3) / big.length); }
}
/** Lays the cells out as the browser will, and widens a few so that no room ends on a hole. */
function fill(room: HTMLElement): void {
  const all = [...room.querySelectorAll<HTMLElement>('.cell')], n = getComputedStyle(room.querySelector('.wall')!).gridTemplateColumns.split(' ').length; for (const c of all) c.classList.remove('grown', 'tall', 'slim'); if (n < 2 || innerWidth <= 640) return;
  const size = (c: HTMLElement) => (c.classList.contains('big') ? [2, 2] : c.classList.contains('wide') ? [2, 1] : [1, 1]), small = all.filter((c) => size(c)[0] === 1), broad = all.filter((c) => size(c)[0] === 2 && size(c)[1] === 1), area = all.reduce((a, c) => a + size(c)[0] * size(c)[1], 0);
  const flush = (more: Map<HTMLElement, string>) => { const g: boolean[][] = [], free = (x: number, y: number, w: number, h: number) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (g[j]?.[i]) return false; return true; }; for (const c of all) { const [w, h] = more.get(c) === 'tall' ? [1, 2] : more.get(c) === 'slim' ? [1, 1] : more.has(c) ? [2, 1] : size(c); put: for (let y = 0; ; y++) for (let x = 0; x + w <= n; x++) if (free(x, y, w, h)) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) (g[j] ??= [])[i] = true; break put; } } return g.every((r) => r.filter(Boolean).length === n); };
  let seed = 7; const draw = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // On three columns every wide piece needs a narrow one beside it, and every big one needs two. When there are too few, some wide ones must be narrow.
  const least = n === 3 ? Math.max(1, Math.ceil((broad.length + 2 * (all.length - small.length - broad.length) - small.length) / 2)) : 1;
  for (let t = least > 1 ? 1200 : 0; t < 2400; t++) { const slim = t < 1200 ? 0 : Math.min(broad.length, least + (t % 3)), extra = ((n - ((area - slim) % n)) % n) + n * (Math.floor(t / 200) % 3), more = new Map<HTMLElement, string>(); if (extra > small.length) continue; while (more.size < slim) more.set(broad[Math.floor(draw() * broad.length)], 'slim'); while (more.size < extra + slim) more.set(small[Math.floor(draw() * small.length)], t >= 600 && draw() < 0.5 ? 'tall' : 'grown'); if (flush(more)) { for (const [c, how] of more) c.classList.add(how); return; } }
}
const arrange = () => { for (const r of rooms.values()) fill(r); for (const c of cells.values()) fit(c); };
arrange(); let wide = innerWidth; addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; arrange(); } });
const here = new IntersectionObserver((l) => { for (const e of l) { const a = $(`.kinds a[href="#${e.target.id}"]`); if (e.isIntersecting) { a.setAttribute('aria-current', 'true'); nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' }); } else a.removeAttribute('aria-current'); } }, { rootMargin: '-30% 0px -69% 0px' });
for (const r of rooms.values()) here.observe(r);

// Samples contain links and forms; they must not take the visitor away.
for (const n of [wall, $('.stage')]) { n.addEventListener('click', (e) => { if ((e.target as Element).closest('.sample a')) e.preventDefault(); }); n.addEventListener('submit', (e) => e.preventDefault()); }

// Search.
const find = $<HTMLInputElement>('#find'), text = (m: Meta) => `${m.name} ${m.line} ${m.kind} ${ROOMS.find((r) => r[0] === m.kind)![2]} ${m.id}`.toLowerCase();
find.addEventListener('input', () => {
  const q = find.value.trim().toLowerCase().split(/\s+/).filter(Boolean); let any = false;
  for (const c of cells.values()) { const hit = q.every((w) => text(c.meta).includes(w)); c.node.hidden = !hit; c.node.style.display = hit ? '' : 'none'; any ||= hit; }
  for (const r of rooms.values()) r.style.display = [...r.querySelectorAll<HTMLElement>('.cell')].some((n) => !n.hidden) ? '' : 'none';
  $('.none').hidden = any;
  const y = wall.getBoundingClientRect().top + scrollY - $('.bar').offsetHeight; if (q.length) scrollTo({ top: y, behavior: 'instant' });
});

// The name: ten tiles, ten elements. Now and then one tile is changed for another material.
const NAME = 'TACHYSCOPE', FIRST = ['garden-hose', 'nailed-letters', 'neon', 'long-balloons', 'rope', 'embroidery', 'glass-pipes', 'toothpaste', 'beads', 'coil-spring'], NEXT = ['ribbon', 'chalk', 'bent-wire', 'light-painting', 'little-train', 'strings', 'split-flap', 'flip-dots', 'pop-up', 'tall-letters', 'misprint', 'sundial'];
interface Tile { node: HTMLElement; ch: string; id: string; live?: Handle; hover: boolean; busy: boolean }
const tiles: Tile[] = [...NAME].map((ch) => ({ node: make('div', 'tile'), ch, id: '', hover: false, busy: false }));
$('.tiles').append(...tiles.map((t) => t.node));
async function dress(t: Tile, id: string, delay = 0): Promise<void> {
  const meta = registry.find((m) => m.id === id); if (!meta || t.busy) return;
  t.busy = true; t.id = id;
  const [m] = await Promise.all([load[id](), fonts]), face = make('div', 'face'), letter = make('div', 'letter'), a = make('a', '', meta.name), old = t.live, was = t.node.firstElementChild; paint(face, meta.paper);
  const el = document.createElement(/^<(\w+)/.exec(meta.sample)![1]); el.textContent = t.ch; letter.setAttribute('aria-hidden', 'true'); letter.append(el); a.href = `#/${meta.kind}/${id}`; face.append(letter, a);
  if (!calm) face.animate([{ transform: 'translateY(101%)' }, { transform: 'none' }], { duration: 760, delay, easing: 'cubic-bezier(.2,.9,.2,1)', fill: 'backwards' });
  t.node.append(face);
  setTimeout(() => { try { t.live = m.default(el, colours(meta) as never); } catch (e) { console.error(id, e); } }, calm ? 0 : delay + 160);
  setTimeout(() => { old?.dispose(); was?.remove(); t.busy = false; }, calm ? 0 : delay + 800);
}
tiles.forEach((t, i) => { t.node.addEventListener('pointerenter', () => { t.hover = true; }); t.node.addEventListener('pointerleave', () => { t.hover = false; }); void dress(t, FIRST[i], i * 70); });
let onTop = true; new IntersectionObserver(([e]) => { onTop = e.isIntersecting; }).observe($('.tiles'));
const pool = [...NEXT]; let step = 3;
setInterval(() => { if (!playing || !onTop || document.hidden || sheet.open) return; const t = tiles[(step += 7) % 10]; if (t.hover || t.busy || !t.live || t.node.contains(document.activeElement)) return; pool.push(t.id); void dress(t, pool.shift()!); }, 3200);

// The wall keeps itself company: every so often one visible element is used, as a visitor would.
let playing = !calm;
const play = $('#play'), label = () => { play.title = playing ? 'Stop the demo' : 'Play the demo'; play.setAttribute('aria-label', play.title); play.toggleAttribute('data-off', !playing); };
play.addEventListener('click', () => { playing = !playing; label(); }); label();
let turn = 0;
const QUIET = new Set(['loader', 'surface', 'cursor', 'reveal']), GENTLE = new Set(['slider', 'field', 'menu', 'number']);
setInterval(() => {
  if (!playing || document.hidden || sheet.open) return;
  const list = [...cells.values()].filter((c) => c.live && c.seen && !c.hover && !QUIET.has(c.meta.kind) && !c.node.contains(document.activeElement));
  if (!list.length) return;
  const c = list[(turn += 5) % list.length], t = c.target!, r = t.getBoundingClientRect(), at = (type: string, x: number, y: number) => t.dispatchEvent(new PointerEvent(type, { clientX: r.left + r.width * x, clientY: r.top + r.height * y, bubbles: type !== 'pointerenter' && type !== 'pointerleave', pointerType: 'mouse' })), ok = () => c.live && !c.hover;
  at('pointerenter', 0.2, 0.5);
  for (let i = 0; i <= 14; i++) setTimeout(() => ok() && at('pointermove', 0.2 + 0.5 * (i / 14), 0.5 + 0.2 * Math.sin(i / 2)), i * 28);
  if (!GENTLE.has(c.meta.kind)) { setTimeout(() => ok() && at('pointerdown', 0.7, 0.5), 520); setTimeout(() => { if (!ok()) return; at('pointerup', 0.7, 0.5); if (/^(BUTTON|A)$/.test(t.tagName) || t.getAttribute('role') === 'switch') t.click(); }, /hold/i.test(c.meta.line) ? 2300 : 640); }
  setTimeout(() => ok() && at('pointerleave', 1.4, 0.5), 2900);
}, 800);

// One element, up close.
const sheet = $<HTMLDialogElement>('#sheet'), stage = $('.stage'), form = $<HTMLFormElement>('.params'), out = $('.code code'), tabs = $('.tabs');
let open: Handle | null = null, now: Meta | null = null, tab = 0, values: Record<string, unknown> = {}, source = '', sizes: Record<string, number> | null = null;
const BASE = new URL('.', location.href.split(/[?#]/)[0]).href, camel = (id: string) => id.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());
const recipe = (m: Meta, v: Record<string, unknown>) => { const set = Object.entries(v).filter(([k, x]) => x !== (m.params as Record<string, Param>)[k].default), f = camel(m.id), tag = /^<(\w+)/.exec(m.sample)?.[1] ?? 'div'; return `${m.sample}\n\n<script type="module">\nimport ${f} from '${BASE}e/${m.kind}/${m.id}.js';\n\n${f}(document.querySelector('${tag}')${set.length ? `, {\n${set.map(([k, x]) => `  ${k}: ${JSON.stringify(x)},`).join('\n')}\n}` : ''});\n</script>`; };
const write = () => { if (now) out.textContent = tab ? source : recipe(now, values); };
tabs.append(...['Use it', 'Source'].map((t, i) => { const b = make('button', '', t); b.type = 'button'; b.role = 'tab'; b.ariaSelected = String(i === tab); b.onclick = () => { tab = i; [...tabs.children].forEach((x, k) => x.setAttribute('aria-selected', String(k === tab))); write(); }; return b; }));
const near_ = (d: number) => { const all = ROOMS.flatMap((r) => of(r[0])), i = now ? all.indexOf(now) : 0, m = all[(i + d + all.length) % all.length]; location.hash = `/${m.kind}/${m.id}`; };
function controls(): void {
  form.replaceChildren(...Object.entries(now!.params as Record<string, Param>).map(([k, p]) => {
    const l = make('label', '', p.label), i = document.createElement('input'); l.title = p.help; i.type = p.type === 'number' ? 'range' : p.type === 'boolean' ? 'checkbox' : p.type;
    if (p.type === 'number') { i.min = String(p.min); i.max = String(p.max); i.step = String(p.step); }
    i.value = String(values[k] ?? p.default);
    i.addEventListener('input', () => { const v = p.type === 'number' ? +i.value : p.type === 'boolean' ? i.checked : i.value; values[k] = v; open?.set({ [k]: v } as never); write(); });
    l.append(i); return l;
  }));
}
async function inspect(): Promise<void> {
  const id = location.hash.split('/')[2], meta = location.hash.startsWith('#/') ? registry.find((m) => m.id === id) : undefined;
  open?.dispose(); open = null; stage.replaceChildren(); now = meta ?? null;
  if (!meta) { if (sheet.open) sheet.close(); return; }
  const [m, src] = await Promise.all([load[meta.id](), raw[`../packages/elements/src/${meta.kind}/${meta.id}.ts`]()]);
  if (now !== meta) return;
  source = src; stage.className = FULL.has(meta.kind) ? 'stage full' : 'stage'; stage.dataset.kind = meta.kind; stage.toggleAttribute('data-wide', !!meta.wide); paint(stage, meta.paper);
  $('#sheet-name').textContent = meta.name; $('.spec .line').textContent = meta.line;
  if (!sheet.open) sheet.showModal();
  stage.style.setProperty('--len', String(Math.max(3, meta.sample.replace(/<[^>]+>/g, '').length)));
  $('.spec').scrollTop = 0; values = colours(meta); open = m.default(place(meta, stage), values as never); controls(); write();
  const file = $<HTMLAnchorElement>('.file a'); file.href = `${BASE}one/${meta.id}.js`; file.download = `${meta.id}.js`;
  sizes ??= await fetch(`${BASE}one/sizes.json`).then((r) => r.json()).catch(() => ({})) as Record<string, number>;
  $('.file span').textContent = sizes[meta.id] ? `${(sizes[meta.id] / 1024).toFixed(1)} KB gzipped, with nothing else to load` : '';
}
form.addEventListener('submit', (e) => e.preventDefault());
$('.copy').addEventListener('click', async (e) => { const b = e.currentTarget as HTMLElement; try { await navigator.clipboard.writeText(out.textContent!); b.textContent = 'Copied'; } catch { getSelection()!.selectAllChildren(out); b.textContent = 'Press Cmd or Ctrl C'; } setTimeout(() => { b.textContent = 'Copy'; }, 1600); });
$('.close').addEventListener('click', () => sheet.close()); $('.prev').addEventListener('click', () => near_(-1)); $('.next').addEventListener('click', () => near_(1));
sheet.addEventListener('close', () => { open?.dispose(); open = null; now = null; stage.replaceChildren(); if (location.hash.startsWith('#/')) history.replaceState(null, '', location.pathname + location.search); });
addEventListener('hashchange', () => { if (location.hash.startsWith('#/') || sheet.open) void inspect(); });

// Repaint everything.
const PICK = ['#c3202f', '#ffb38a', '#f5cf4a', '#0f8a7e', '#25408f'], swatches = [$('#dyes div'), $('.ways')];
for (const box of swatches) box.append(...COLOURWAYS.map((w) => { const b = make('button', 'way'), i = make('i'); b.type = 'button'; b.dataset.way = w.id; i.append(...PICK.map((c) => { const s = make('b'); s.style.background = dye(c, w); return s; })); b.append(i, make('span', '', w.name)); b.title = w.name; b.onclick = () => wear(w); return b; }));
function wear(w: Colourway): void {
  way = w; site();
  for (const b of document.querySelectorAll<HTMLElement>('.way')) b.setAttribute('aria-pressed', String(b.dataset.way === w.id));
  for (const r of rooms.values()) paint(r, r.dataset.ground!, '--g');
  for (const c of cells.values()) { paint(c.node, c.meta.paper); c.live?.set(colours(c.meta) as never); }
  for (const t of tiles) { const m = registry.find((x) => x.id === t.id), f = t.node.lastElementChild as HTMLElement | null; if (m && f) { paint(f, m.paper); t.live?.set(colours(m) as never); } }
  if (now) { Object.assign(values, colours(now)); paint(stage, now.paper); open?.set(colours(now) as never); controls(); write(); }
  const u = new URL(location.href); if (w === COLOURWAYS[0]) u.searchParams.delete('colours'); else u.searchParams.set('colours', w.id); history.replaceState(null, '', u);
}
const demo = registry.find((m) => m.id === 'ticket') ?? registry[0]; $('.demo code').textContent = recipe(demo, {});
wear(way); void inspect();
Object.assign(window, { cells, registry, tiles });

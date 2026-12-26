import { type Meta, type Mount, type Param } from 'tachyscope';
import { load, registry } from '@tachyscope/elements/registry';
import { COLOURWAYS, dye, type Colourway } from './colourways';

import { icon } from './icons';
import { heroes, heroFile, markup, parts, showHero, type Hero } from './heroes';

const $ = <T extends Element = HTMLElement>(q: string, r: ParentNode = document) => r.querySelector<T>(q)!;
const make = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = ''): HTMLElementTagNameMap[K] => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const raw = import.meta.glob<string>('../packages/elements/src/*/*.ts', { query: '?raw', import: 'default' });
type Handle = ReturnType<Mount>;

const categories: Record<Meta['kind'], string> = {
  button: 'Buttons', loader: 'Loaders', type: 'Text', object: 'Objects', surface: 'Surfaces',
  toggle: 'Switches', slider: 'Sliders', card: 'Cards', cursor: 'Followers', reveal: 'Reveals',
  number: 'Numbers', feedback: 'Feedback', field: 'Fields', menu: 'Menus',
};
const byId = new Map(registry.map(m => [m.id, m]));
const FULL = new Set(['surface', 'cursor']);
const wayFrom = (id: string | null) => COLOURWAYS.find(w => w.id === id) ?? COLOURWAYS[0];
let way = wayFrom(new URLSearchParams(location.search).get('colours'));
const paint = (n: HTMLElement, paper: string) => {
  n.style.setProperty('--p', dye(paper, way));
  const [r,g,b] = paper.slice(1).match(/../g)!.map(x => parseInt(x, 16));
  n.style.color = r*.3 + g*.59 + b*.11 > 140 ? '#221e26' : '#fffaf4';
};
const colours = (m: Meta, w = way): Record<string, string> => Object.fromEntries(Object.entries(m.params as Record<string, Param>).filter(([, p]) => p.type === 'color').map(([k, p]) => [k, dye(String(p.default), w)]));
const place = (m: Meta, into: HTMLElement) => { const box = make('div', 'sample'); box.innerHTML = m.sample; into.replaceChildren(box); return box.firstElementChild as HTMLElement; };
$('#total').textContent = String(registry.length);
document.querySelectorAll('.hero-count').forEach(n => n.textContent = String(heroes.length));
for (const el of document.querySelectorAll<HTMLElement>('.garden button')) {
  const id = el.dataset.part!;
  void load[id]().then(m => m.default(el));
}

const wall = $('#wall'), find = $<HTMLInputElement>('#find'), nav = $('.kinds');
const saved = new Set<string>();
try {
  for (const id of JSON.parse(localStorage.getItem('tachyscope.saved') ?? '[]')) {
    if (byId.has(id) || heroes.some(h => h.id === id)) saved.add(id);
  }
} catch { /* Storage is optional. */ }
const savedCount = () => $('#saved-count').textContent = saved.size ? String(saved.size) : '';
savedCount();

type View = 'elements' | 'heroes' | 'saved';
let view: View = 'elements', kind = 'all';
const isHero = (m: Meta | Hero): m is Hero => !('kind' in m);
const models = new Set(heroes.filter(h=>h.edition?.model).map(h=>h.art));
const focused = ['studio-headset','party-popper','daisy-lettering','field-watch','rangefinder','vinyl-toy','day-night','liquid-knot','saturn-chase','butterfly-textile','ticket','rubber-duck',
  'bloom-latch','record-player','rocket-badge','long-balloons','koi-dial','jelly','ghost-toy','marbled-paper',
  'garden-hose','sprout-poster','newtons-cradle','nova-flock','matchbox','cable-car','sail-toy','paper-theatre'];
// Interleave the rest of the collection so related prints aren't grouped together.
const order = (m: Meta) => {
  const rank = focused.indexOf(m.id);
  if (rank !== -1) return rank;
  let hash = 17;
  for (const ch of m.id) hash = (Math.imul(31,hash) + ch.charCodeAt(0)) >>> 0;
  return focused.length + (hash * 48271 % 2147483647);
};
const collection = [...registry].sort((a,b) => order(a)-order(b));
let visible: (Meta|Hero)[] = [], shuffled: string[] = [];
const isFull = (m: Meta) => FULL.has(m.kind);
const fonts = Promise.all([document.fonts.load('800 18px "Hanken Grotesk"'), document.fonts.load('400 40px Shrikhand')]).catch(() => {});

interface Cell {
  meta: Meta | Hero;
  node: HTMLElement;
  set: HTMLElement;
  live?: Handle;
  target?: HTMLElement;
  job?: AbortController;
}
const cells = new Map<Element,Cell>();
const near = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const cell = cells.get(entry.target);
    if (!cell) continue;
    if (entry.isIntersecting) void raise(cell);
    else drop(cell);
  }
}, {rootMargin:'260px'});

function fit(box: HTMLElement, target: HTMLElement, m: Meta) {
  if (isFull(m) || box.hasAttribute('data-product')) return;
  const sample = target.parentElement!;
  sample.style.zoom = '';
  const rect = target.getBoundingClientRect();
  const scale = Math.min(1, (box.clientWidth-24)/rect.width, (box.clientHeight-24)/rect.height);
  if (scale > 0 && scale < .99) sample.style.zoom = String((parseFloat(getComputedStyle(sample).zoom)||1)*scale);
}
function size(cell: Cell) {
  if (isHero(cell.meta)) cell.set.style.setProperty('--scale',String(cell.set.clientWidth/1000));
  else if (cell.target) fit(cell.set,cell.target,cell.meta);
}
async function raise(cell: Cell) {
  if (cell.job) return;
  const {meta,set} = cell;
  const job = cell.job = new AbortController();
  if (isHero(meta)) {
    const frame = make('div','miniature');
    frame.inert = true;
    frame.innerHTML = markup(meta);
    set.replaceChildren(frame);
    size(cell);
    await showHero(meta,frame,job.signal);
  } else {
    const [module] = await Promise.all([load[meta.id](),fonts]);
    if (job.signal.aborted) return;
    cell.target = place(meta,set);
    cell.live = module.default(cell.target,colours(meta) as never);
    size(cell);
  }
}
function drop(c: Cell) {
  c.job?.abort(); c.job = undefined;
  c.live?.dispose(); c.live = undefined;
  c.target = undefined; c.set.replaceChildren();
}
function create(meta: Meta | Hero): Cell {
  const hero = isHero(meta);
  const node = make('article','cell'), set = make('div','set'), name = make('a','name'), save = make('button','save');
  node.dataset.id = meta.id;
  node.dataset.kind = hero ? 'hero' : meta.kind;
  if (!hero) {
    node.classList.toggle('full',isFull(meta));
    paint(set,meta.paper);
  }
  if (hero ? meta.edition?.model : models.has(meta.id)) {
    node.dataset.model='true';
    if(!hero) node.append(make('span','model-tag','3D'));
  }
  name.href = '#/' + node.dataset.kind + '/' + meta.id;
  name.append(make('b','',meta.name), make('span','', hero ? meta.category : categories[meta.kind]));
  if (hero && meta.edition?.model) name.append(make('small','model-tag','3D'));
  name.insertAdjacentHTML('beforeend',icon('external'));
  save.type = 'button'; save.innerHTML = icon('save');
  save.setAttribute('aria-label','Save ' + meta.name);
  save.setAttribute('aria-pressed',String(saved.has(meta.id)));
  save.onclick = () => {
    if (saved.has(meta.id)) saved.delete(meta.id); else saved.add(meta.id);
    try { localStorage.setItem('tachyscope.saved', JSON.stringify([...saved])); } catch { /* session only */ }
    save.setAttribute('aria-pressed', String(saved.has(meta.id)));
    savedCount();
    if (view === 'saved') render();
  };
  node.append(set,name,save);
  return {meta,node,set};
}

function render() {
  const list = view === 'heroes' ? heroes : view === 'saved' ? [...heroes,...collection].filter(m => saved.has(m.id)) : collection;
  const words = find.value.toLowerCase().trim().split(/\s+/);
  visible = list.filter(m => {
    if(kind==='3d') {
      if(!models.has(isHero(m)?m.art:m.id)) return false;
    } else if (view==='heroes' && isHero(m)) {
      if(kind==='apple' ? m.edition?.reference!=='Apple' : kind!=='all' && kind!==(m.edition?.group ?? 'Illustrated')) return false;
    } else if (kind !== 'all' && kind !== (isHero(m) ? 'hero' : m.kind)) return false;
    const text = isHero(m) ? [m.id,m.name,m.category,m.title,m.intro,m.art,m.button,'hero',m.edition?.reference,m.edition?.group ?? 'Illustrated',m.edition?.model?'3D product':'' ] : [m.id,m.name,m.line,m.kind,categories[m.kind],models.has(m.id)?'3D product':''];
    const search = text.join(' ').toLowerCase();
    return words.every(w => search.includes(w));
  });
  if (shuffled.length) visible.sort((a,b) => shuffled.indexOf(a.id)-shuffled.indexOf(b.id));
  $('#title').textContent = view === 'heroes' ? 'Hero templates' : view === 'saved' ? 'Saved' : 'Elements';
  $('#count').textContent = String(visible.length);
  $('.none').hidden = !!visible.length;
  $('.none span').textContent = view==='saved' && !saved.size ? 'Use the bookmark on an element or hero to save it here.' : 'No matches. Try another name or category.';
  $('.none button').textContent = view==='saved' && !saved.size ? 'Browse elements' : 'Reset filters';
  for (const button of nav.querySelectorAll('button')) button.setAttribute('aria-pressed',String(button.dataset.kind === kind));

  const keep = new Set(visible);
  for (const [node,cell] of cells) {
    if (keep.has(cell.meta)) continue;
    near.unobserve(node); drop(cell); cells.delete(node); node.remove();
  }
  const existing = new Map([...cells.values()].map(c => [c.meta,c]));
  visible.forEach((meta,i) => {
    const cell = existing.get(meta) ?? create(meta);
    if (cell.node !== wall.children[i]) wall.insertBefore(cell.node,wall.children[i] ?? null);
    if (!existing.has(meta)) { cells.set(cell.node,cell); near.observe(cell.node); }
  });
  arrows();
}
const toLibrary = () => {
  if ($('#library').getBoundingClientRect().top < 0) $('#library').scrollIntoView({behavior:'instant'});
};
function filter(id: string) {
  kind = id;
  if(view==='heroes' || view==='elements') {
    const target=view==='heroes' ? (id==='all'?'heroes':'heroes/'+id) : (id==='all'?'elements':id);
    history.replaceState(null,'','#'+target);
  }
  render(); toLibrary();
  nav.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
}
function arrows() {
  $('#back').hidden = nav.scrollLeft <= 1;
  $('#forward').hidden = nav.scrollLeft + nav.clientWidth >= nav.scrollWidth-1;
}
$('#back').onclick = () => nav.scrollBy({left:-nav.clientWidth*.68,behavior:'smooth'});
$('#forward').onclick = () => nav.scrollBy({left:nav.clientWidth*.68,behavior:'smooth'});
nav.addEventListener('scroll',arrows);
function filters(page:View) {
  nav.replaceChildren();
  const choices = page==='heroes' ? [
    ['all','All','all'],['3d','3D products','object'],['apple','Apple-inspired','toggle'],
    ['Software','Software','field'],['Editorial','Editorial','type'],['Experimental','Experimental','reveal'],['Illustrated','Illustrated','surface'],
  ] : [['all','All','all'],['3d','3D','object'],...(page==='saved'?[['hero','Heroes','card']]:[]),
    ...Object.entries(categories).map(([id,label])=>[id,label,id])];
  for (const [key,label,glyph] of choices) {
    const b = make('button');
    b.innerHTML = icon(glyph) + label;
    b.dataset.kind = key;
    b.onclick = () => filter(key);
    nav.append(b);
  }
}
find.oninput = () => { render(); toLibrary(); };
$('.none button').onclick = () => {
  if (view==='saved' && !saved.size) location.hash = 'elements';
  else { find.value = ''; filter('all'); }
};
$('#shuffle').onclick = () => {
  shuffled = [...collection,...heroes].map(m => m.id);
  for (let i=shuffled.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1));
    [shuffled[i],shuffled[j]] = [shuffled[j],shuffled[i]];
  }
  render(); toLibrary();
};
addEventListener('keydown', e => {
  if (e.key === '/' && !e.metaKey && !e.ctrlKey && !document.querySelector('dialog[open], input:focus')) {
    e.preventDefault(); find.focus();
  }
});
function select(page: View, category='all') {
  view = page; filters(view);
  kind = category; find.value = ''; shuffled = [];
  document.body.dataset.view = view;
  find.placeholder = view === 'heroes' ? 'Search heroes...' : view === 'saved' ? 'Search saved...' : 'Search elements...';
  for (const a of document.querySelectorAll<HTMLAnchorElement>('.pages a')) {
    if (a.hash === '#'+view) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
  }
  nav.scrollLeft = 0;
  render();
}
for (const node of [wall,$('.stage')]) {
  node.addEventListener('click', e => { if ((e.target as Element).closest('.sample a')) e.preventDefault(); });
  node.addEventListener('submit',e => e.preventDefault());
}

// One element, up close.
const sheet = $<HTMLDialogElement>('#sheet'), stage = $('.stage'), form = $<HTMLFormElement>('.params'), out = $('.code code'), tabs = $('.tabs');
let open: Handle | null = null, now: Meta | null = null, tab = 0, values: Record<string, unknown> = {}, source = '', sizes: Record<string, number> | null = null;
const BASE = new URL('.', location.href.split(/[?#]/)[0]).href, camel = (id: string) => id.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());
const recipe = (m: Meta, v: Record<string, unknown>) => { const set = Object.entries(v).filter(([k, x]) => x !== (m.params as Record<string, Param>)[k].default), f = camel(m.id), tag = /^<(\w+)/.exec(m.sample)?.[1] ?? 'div'; return `${m.sample}\n\n<script type="module">\nimport ${f} from '${BASE}e/${m.kind}/${m.id}.js';\n\n${f}(document.querySelector('${tag}')${set.length ? `, {\n${set.map(([k, x]) => `  ${k}: ${JSON.stringify(x)},`).join('\n')}\n}` : ''});\n</script>`; };
const write = () => { if (now) out.textContent = tab ? source : recipe(now, values); };
tabs.append(...['Use it', 'Source'].map((t, i) => { const b = make('button', '', t); b.type = 'button'; b.role = 'tab'; b.ariaSelected = String(i === tab); b.onclick = () => { tab = i; [...tabs.children].forEach((x, k) => x.setAttribute('aria-selected', String(k === tab))); write(); }; return b; }));
function controls(): void {
  form.replaceChildren(...Object.entries(now!.params as Record<string, Param>).map(([k, p]) => {
    const l = make('label', '', p.label), i = document.createElement('input'); l.title = p.help; i.type = p.type === 'number' ? 'range' : p.type === 'boolean' ? 'checkbox' : p.type;
    if (p.type === 'number') { i.min = String(p.min); i.max = String(p.max); i.step = String(p.step); }
    i.value = String(values[k] ?? p.default);
    if (p.type === "boolean") i.checked = Boolean(values[k] ?? p.default);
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
  source = src; stage.className = FULL.has(meta.kind) ? 'stage full' : 'stage'; stage.dataset.kind = meta.kind; stage.toggleAttribute('data-product',models.has(meta.id)); stage.toggleAttribute('data-wide', !!meta.wide); paint(stage, meta.paper);
  $('#sheet-name').textContent = meta.name; $('.spec .line').textContent = meta.line;
  if (!sheet.open) sheet.showModal();
  stage.style.setProperty('--len', String(Math.max(3, meta.sample.replace(/<[^>]+>/g, '').length)));
  $('.spec').scrollTop = 0; values = colours(meta); open = m.default(place(meta, stage), values as never); controls(); write();
  fit(stage,open.element,meta);
  const file = $<HTMLAnchorElement>('.file a'); file.href = `${BASE}one/${meta.id}.js`; file.download = `${meta.id}.js`;
  sizes ??= await fetch(`${BASE}one/sizes.json`).then((r) => r.json()).catch(() => ({})) as Record<string, number>;
  $('.file span').textContent = sizes[meta.id] ? `${(sizes[meta.id] / 1024).toFixed(1)} KB gzipped, with nothing else to load` : '';
}
form.addEventListener('submit', (e) => e.preventDefault());
$('.copy').addEventListener('click', async (e) => { const b = e.currentTarget as HTMLElement; try { await navigator.clipboard.writeText(out.textContent!); b.textContent = 'Copied'; } catch { getSelection()!.selectAllChildren(out); b.textContent = 'Press Cmd or Ctrl C'; } setTimeout(() => { b.textContent = 'Copy'; }, 1600); });
$('.close').addEventListener('click', () => sheet.close()); $('.prev').addEventListener('click', () => near_(-1)); $('.next').addEventListener('click', () => near_(1));
function near_(direction: number) {
  const filtered = visible.filter((m): m is Meta => !isHero(m));
  const all = now && filtered.includes(now) ? filtered : collection;
  const i = now ? all.indexOf(now) : 0;
  const m = all[(i+direction+all.length)%all.length];
  location.hash = '/' + m.kind + '/' + m.id;
}
// Repaint everything.
const PICK = ['#c3202f', '#ffb38a', '#f5cf4a', '#0f8a7e', '#25408f'], swatches = [$('#dyes div'), $('.ways')];
for (const box of swatches) box.append(...COLOURWAYS.map((w) => { const b = make('button', 'way'), i = make('i'); b.type = 'button'; b.dataset.way = w.id; i.append(...PICK.map((c) => { const s = make('b'); s.style.background = dye(c, w); return s; })); b.append(i, make('span', '', w.name)); b.title = w.name; b.onclick = () => wear(w); return b; }));
function wear(w: Colourway): void {
  way = w;
  for (const b of document.querySelectorAll<HTMLElement>('.way')) b.setAttribute('aria-pressed', String(b.dataset.way === w.id));
  $('#dyes-open').title = 'Palette: ' + w.name;
  for (const c of cells.values()) {
    if (isHero(c.meta)) continue;
    paint(c.set,c.meta.paper);
    c.live?.set(colours(c.meta) as never);
  }
  if (now) { Object.assign(values, colours(now)); paint(stage, now.paper); open?.set(colours(now) as never); controls(); write(); }
  const u = new URL(location.href); if (w === COLOURWAYS[0]) u.searchParams.delete('colours'); else u.searchParams.set('colours', w.id); history.replaceState(null, '', u);
}
const demo = registry.find((m) => m.id === 'ticket') ?? registry[0]; $('.demo code').textContent = recipe(demo, {});

const preview = $<HTMLDialogElement>('#preview'), example = $('#example');
let heroJob: AbortController | undefined;
function endHero() {
  heroJob?.abort();
  heroJob = undefined;
  example.replaceChildren();
  const link = $<HTMLAnchorElement>('#preview [download]');
  link.removeAttribute('href');
}
function previewHero(h: Hero) {
  endHero();
  $('#hero-name').textContent = h.name;
  example.innerHTML = markup(h);
  $('#preview details').removeAttribute('open');
  const file = heroFile(h,BASE);
  $('#preview code').textContent = file;
  const link = $<HTMLAnchorElement>('#preview [download]');
  link.href = new URL('heroes/'+h.id+'.html',BASE).href;
  link.download = h.id+'.html';
  $('#parts').replaceChildren('Made with ', ...parts(h).map(m => {
    const a = make('a','',m.name);
    a.href = '#/'+m.kind+'/'+m.id;
    return a;
  }));
  if(h.edition?.model) $('#parts').append(make('span','ed-tip','Drag to rotate · Click to spin · Choose a finish'));
  preview.showModal();
  preview.scrollTop = 0;
  heroJob = new AbortController();
  void showHero(h,example,heroJob.signal);
}
$('#preview .close').onclick = () => preview.close();
$('#preview .copy').onclick = async () => {
  const b = $('#preview .copy'), code = $('#preview code');
  try {
    await navigator.clipboard.writeText(code.textContent!);
    b.textContent = 'Copied';
  } catch {
    $<HTMLDetailsElement>('#preview details').open = true;
    getSelection()?.selectAllChildren(code);
    b.textContent = 'Press Ctrl/Cmd C';
  }
  setTimeout(() => b.textContent='Copy HTML',1600);
};

function restoreHash() {
  if (location.hash.startsWith('#/')) history.replaceState(null,'',location.pathname+location.search+'#'+(kind==='all'||view==='saved' ? view : view==='heroes' ? 'heroes/'+kind : kind));
}
preview.addEventListener('close', () => {
  if (!preview.open) { endHero(); if (location.hash.startsWith('#/hero/')) restoreHash(); }
});
sheet.addEventListener('close', () => {
  if (!sheet.open) {
    open?.dispose(); open=null; now=null; stage.replaceChildren();
    if (!location.hash.startsWith('#/hero/')) restoreHash();
  }
});
function route(first = false) {
  const hash = location.hash.slice(1);
  const hero = hash.startsWith('/hero/') ? heroes.find(h => h.id===hash.split('/')[2]) : undefined;
  if (!hero && preview.open) preview.close();
  if (hash.startsWith('/')) {
    if (first) select(hero ? 'heroes' : 'elements');
    void inspect();
    if (hero) previewHero(hero);
    return;
  }
  if (sheet.open) sheet.close();
  if (hash === 'wall' || hash === 'use') {
    if (first) select('elements');
    return;
  }
  if (hash.startsWith('heroes/')) {
    const id=hash.slice(7);
    select('heroes',['3d','apple','Software','Editorial','Experimental','Illustrated'].includes(id)?id:'all');
    scrollTo({top:0,behavior:'instant'});
    return;
  }
  const category = Object.hasOwn(categories,hash) || hash==='3d' ? hash : 'all';
  select(hash === 'heroes' || hash === 'saved' ? hash : 'elements',category);
  if (category !== 'all') $('#library').scrollIntoView();
  else if (!first) scrollTo({top:0,behavior:'instant'});
}
addEventListener('hashchange',() => route());
addEventListener('resize',() => {
  arrows();
  for (const c of cells.values()) if (c.job) size(c);
  if (open && now) fit(stage,open.element,now);
});
wear(way);
route(true);
void fonts.then(arrows);
Object.assign(window, { cells, registry, heroes });

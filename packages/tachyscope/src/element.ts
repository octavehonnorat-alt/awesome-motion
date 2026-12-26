import { SharedGL } from './shared';
import { FULLSCREEN, type Program, type UniformValue } from './gl';
import { clamp, random, Spring } from './motion';
import { write, type Line } from './strokes';
import { resolveParams, type Schema, type Values } from './params';

/**
 * Everything a small element needs and nobody wants to write twice: one clock for the whole page, sleep off screen,
 * pointer and keyboard state, canvases that follow their element, and a dispose that puts the page back as it was.
 */
export type Kind = 'button' | 'loader' | 'type' | 'toggle' | 'slider' | 'field' | 'card' | 'object' | 'surface' | 'cursor' | 'reveal' | 'feedback' | 'menu' | 'number';

export interface Meta<S extends Schema = Schema> {
  id: string; kind: Kind; name: string;
  /** One sentence: what it does under your hand. */
  line: string;
  /** Background it was designed on. */
  paper: string;
  /** Ordinary HTML it turns into the element. */
  sample: string;
  /** Needs a double-width sample. */
  wide?: boolean;
  params: S;
}
export interface Definition<S extends Schema, A> extends Meta<S> { setup(s: Scope<Values<S>>): A | void }
export interface Handle<S extends Schema = Schema> { readonly element: HTMLElement; set(options: Partial<Values<S>>): void; dispose(): void }
export interface Mount<S extends Schema = Schema, A = object> { (el: HTMLElement, options?: Partial<Values<S>>): Handle<S> & A; meta: Meta<S> }

// One clock for every element on the page.
interface Runner { run(dt: number): boolean; visible: boolean }
const awake = new Set<Runner>();
let raf = 0, last = 0;
const beat = (now: number) => {
  raf = 0;
  const dt = clamp((now - (last || now - 16)) / 1000, 0.001, 0.05);
  last = now;
  let busy = false;
  for (const r of awake) { if (!r.visible) continue; if (r.run(dt)) busy = true; else awake.delete(r); }
  if (busy && !raf) raf = requestAnimationFrame(beat); else if (!raf) last = 0;
};
const rouse = (r: Runner) => { awake.add(r); if (r.visible && !raf) raf = requestAnimationFrame(beat); };
/** For tests and for the curious: how many elements are moving now, and whether the clock runs. */
export const clock = { get awake() { let n = 0; for (const r of awake) if (r.visible) n++; return n; }, get running() { return raf !== 0; } };

// Style sheets are shared by every copy of an element and leave with the last one.
const sheets = new Map<string, { sheet: CSSStyleSheet; users: number }>();
function dress(key: string, css: string): () => void {
  let s = sheets.get(key);
  if (!s) { s = { sheet: new CSSStyleSheet(), users: 0 }; s.sheet.replaceSync(css); sheets.set(key, s); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s.sheet]; }
  s.users++;
  return () => { if (--s.users) return; sheets.delete(key); document.adoptedStyleSheets = document.adoptedStyleSheets.filter((x) => x !== s.sheet); };
}
const BASE = `:where([data-ts]){position:relative;isolation:isolate;-webkit-tap-highlight-color:transparent}[data-ts-off],[data-ts-off] *{animation-play-state:paused!important}
.ts-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.ts-art{pointer-events:none;user-select:none;-webkit-user-select:none}
[data-ts]:is(button,a,[role=switch],[role=button]){appearance:none;border:0;margin:0;text-decoration:none;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}:where([data-ts]:is(button,a,[role=switch],[role=button])){background:none;font:inherit;color:inherit}
:where([data-ts]):is(:focus-visible,:has(>input[type=range]:focus-visible)){outline:3px solid currentColor;outline-offset:6px;border-radius:6px}`;

/** A canvas in its own coordinates: (0, 0) is the middle, and the box you asked for always fits. */
export interface Pen { readonly c: CanvasRenderingContext2D; readonly node: HTMLCanvasElement; w: number; h: number; k: number; wipe(): CanvasRenderingContext2D }
export interface Shader { draw(uniforms?: Record<string, UniformValue>): void; readonly node: HTMLCanvasElement; readonly ready: boolean }

export interface Writing { readonly line: Line; readonly c: CanvasRenderingContext2D; readonly width: number; readonly root: HTMLElement; /** Device pixels per unit. */ k: number; /** Pointer, in text units. */ x: number; y: number; near: boolean; ink(): CanvasRenderingContext2D }

/** Device pixels per CSS pixel, up to `most`, counting any CSS `zoom` around the element. */
const density = (el: HTMLElement, most = 2): number => Math.min(devicePixelRatio || 1, most) * Math.min(2.5, (el as { currentCSSZoom?: number }).currentCSSZoom ?? 1);

export class Scope<P = Record<string, unknown>> {
  /** The visitor asked for less motion. Springs then jump to rest and ambient loops step slowly between still poses. */
  readonly calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  readonly rnd: () => number;
  w = 0; h = 0;
  private readonly hand = { over: false, down: false, x: 0, y: 0 };
  private followed = false;
  /** Set once `setup` has run. From then on, an element that reads the pointer without having called `press` gets it followed. */
  ready = false;
  private follow() { if (this.ready && !this.followed) this.press(); return this.hand; }
  /** Pointer (or keyboard focus) is on the element. */
  get over(): boolean { return this.follow().over; } set over(v: boolean) { this.hand.over = v; }
  /** It is being pressed. */
  get down(): boolean { return this.follow().down; } set down(v: boolean) { this.hand.down = v; }
  /** Pointer position on the element, from -1 to 1. */
  get x(): number { return this.follow().x; } set x(v: number) { this.hand.x = v; }
  get y(): number { return this.follow().y; } set y(v: number) { this.hand.y = v; }
  time = 0;
  readonly text: string;
  private readonly undo: (() => void)[] = [];
  private readonly loops: ((dt: number, t: number) => boolean | void)[] = [];
  private readonly sized: (() => void)[] = [];
  private readonly springs: Spring[] = [];
  private readonly runner: Runner;
  private slow = 0;
  private gone = false;

  constructor(readonly el: HTMLElement, public p: P, readonly meta: Meta) {
    this.rnd = random([...meta.id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7));
    this.text = (el.textContent ?? '').replace(/\s+/g, ' ').trim();
    const style = el.getAttribute('style'), bare = !el.hasAttribute('class'), kids = [...el.childNodes], inner = [...el.querySelectorAll('*')].map((n) => [n, n.getAttribute('style')] as const);
    this.undo.push(() => { el.replaceChildren(...kids); for (const [n, was] of inner) { if (was === null) n.removeAttribute('style'); else n.setAttribute('style', was); } if (bare && !el.className) el.removeAttribute('class'); if (style === null) el.removeAttribute('style'); else el.setAttribute('style', style); el.removeAttribute('data-ts'); el.removeAttribute('data-ts-off'); });
    this.undo.push(dress('base', BASE));
    el.dataset.ts = meta.id;
    this.runner = { visible: false, run: (dt) => this.step(dt) };
    const see = new IntersectionObserver(([e]) => { this.runner.visible = e.isIntersecting; el.toggleAttribute('data-ts-off', !e.isIntersecting); if (e.isIntersecting && awake.has(this.runner)) rouse(this.runner); }, { rootMargin: '40px' });
    const size = new ResizeObserver(() => { this.measure(); for (const f of this.sized) f(); this.wake(); });
    this.measure();
    see.observe(el); size.observe(el);
    this.undo.push(() => { see.disconnect(); size.disconnect(); awake.delete(this.runner); });
    // A sleeping drawing would keep the fallback font for ever if the real one arrives late.
    if (document.fonts) this.on('loadingdone', () => this.wake(), document.fonts);
    this.vars();
  }

  private measure() { this.w = this.el.offsetWidth; this.h = this.el.offsetHeight; }
  /** Every parameter is also a CSS variable of the same name. */
  vars() { for (const k in this.meta.params) { const d = this.meta.params[k], v = (this.p as Record<string, unknown>)[k]; if (d.type !== 'text') this.el.style.setProperty(`--${k}`, String(v) + (d.type === 'number' ? d.unit ?? '' : '')); } }

  private step(dt: number): boolean {
    if (this.gone) return false;
    if (this.calm) { // still poses, 1.4 s apart, instead of continuous movement
      this.slow += dt;
      if (this.time && this.slow < 1.4) return true;
      dt = this.time ? 0.7 : 0.016; this.slow = 0;
    }
    this.time += dt;
    let busy = false;
    for (const s of this.springs) { if (this.calm) { s.x = s.target; s.v = 0; } else if (!s.resting) { s.step(dt); busy = true; } else { s.x = s.target; s.v = 0; } }
    for (const f of this.loops) if (f(dt, this.time)) busy = true;
    return busy;
  }

  /** Called every frame while it returns true, or while a spring is moving. Asleep otherwise. */
  loop(f: (dt: number, t: number) => boolean | void): void { this.loops.push(f); this.wake(); }
  wake(): void { if (!this.gone) { if (this.calm) this.slow = 9; rouse(this.runner); } }
  spring(x = 0, stiffness = 260, damping = 20): Spring { const s = new Spring(x, stiffness, damping); this.springs.push(s); return s; }
  to(s: Spring, target: number, kick = 0): void { s.target = target; if (!this.calm) s.v += kick; this.wake(); }
  after(ms: number, f: () => void): () => void { const t = setTimeout(() => { if (!this.gone) f(); }, this.calm ? Math.min(ms, 60) : ms), stop = () => clearTimeout(t); this.undo.push(stop); return stop; }
  on<E extends Event = Event>(type: string, f: (e: E) => void, target: EventTarget = this.el, opts?: AddEventListenerOptions): void { target.addEventListener(type, f as EventListener, opts); this.undo.push(() => target.removeEventListener(type, f as EventListener, opts)); }
  onSize(f: () => void): void { this.sized.push(f); }
  onDispose(f: () => void): void { this.undo.push(f); }
  attr(name: string, value: string, el: Element = this.el): void { const old = el.getAttribute(name); el.setAttribute(name, value); this.undo.push(() => old === null ? el.removeAttribute(name) : el.setAttribute(name, old)); }

  /** `&` is this element, `$name` a private keyframe name. */
  css(rules: string): void { this.undo.push(dress(this.meta.id, rules.replace(/&/g, `[data-ts="${this.meta.id}"]`).replace(/\$(?=[a-z])/g, `${this.meta.id}-`))); }
  /** Adds decorative markup, hidden from assistive technology. */
  art(html: string, first = false): HTMLElement {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    const n = t.content.firstElementChild as HTMLElement;
    n.setAttribute('aria-hidden', 'true'); n.classList.add('ts-art');
    if (first) this.el.prepend(n); else this.el.append(n);
    return n;
  }
  /** Wraps what was inside, so the real label can move without leaving the page. */
  label(cls = 'ts-label'): HTMLElement { const s = document.createElement('span'); s.className = cls; s.append(...[...this.el.childNodes].filter((n) => !(n instanceof Element && n.classList.contains('ts-art')))); this.el.append(s); return s; }
  /** Keeps the real text for readers, search and copying, and returns an empty layer to draw it another way. */
  redraw(tag = 'span'): HTMLElement { const s = this.label('ts-sr'), n = document.createElement(tag); n.setAttribute('aria-hidden', 'true'); n.className = 'ts-art'; n.style.display = 'inline-block'; s.after(n); return n; }
  /** Shows another word in the label without shrinking the element. No word brings the first one back. */
  swap(label: HTMLElement, word?: string): void { if (!this.el.style.minWidth) this.el.style.minWidth = this.el.offsetWidth + 'px'; label.textContent = word || this.text; }
  /** A second, decorative copy of the label laid exactly over the element, to be clipped or coloured. */
  twin(text = this.text, cls = 'ts-twin'): HTMLElement { const n = this.art(`<span class="${cls}" style="position:absolute;inset:0;display:grid;place-content:center;white-space:nowrap"></span>`); n.textContent = text; return n; }
  /** Splits the text into one span per character inside a decorative layer. Words never break. */
  split(cls = 'c'): HTMLElement[] {
    const out: HTMLElement[] = [], root = this.redraw();
    root.style.display = 'inline';
    this.text.split(' ').forEach((word, i) => {
      if (i) root.append(' ');
      const w = document.createElement('span');
      w.style.cssText = 'display:inline-block;white-space:nowrap';
      for (const ch of word) { const c = document.createElement('span'); c.className = cls; c.textContent = ch; c.dataset.c = ch; c.style.display = 'inline-block'; c.style.setProperty('--i', String(out.length)); w.append(c); out.push(c); }
      root.append(w);
    });
    root.style.setProperty('--n', String(out.length));
    return out;
  }

  /** Tracks pointer, touch and keyboard, and wakes the element on every change. `f` gets what just changed. */
  press(f?: (what: 'over' | 'out' | 'down' | 'up' | 'move') => void): void {
    this.followed = true;
    const say = (w: 'over' | 'out' | 'down' | 'up' | 'move') => { f?.(w); this.wake(); }, at = (e: PointerEvent) => { const r = this.el.getBoundingClientRect(); this.x = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1.5, 1.5); this.y = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1.5, 1.5); };
    this.on<PointerEvent>('pointerenter', (e) => { at(e); if (e.pointerType !== 'touch') { this.over = true; say('over'); } });
    this.on<PointerEvent>('pointermove', (e) => { at(e); say('move'); });
    this.on('pointerleave', () => { const was = this.down; this.over = this.down = false; if (was) say('up'); say('out'); });
    this.on<PointerEvent>('pointerdown', (e) => { at(e); this.down = true; say('down'); });
    this.on('pointerup', () => { if (this.down) { this.down = false; say('up'); } });
    this.on('pointercancel', () => { this.over = this.down = false; say('up'); say('out'); });
    this.on('focus', () => { if (this.el.matches(':focus-visible')) { this.x = this.y = 0; this.over = true; say('over'); } });
    this.on('blur', () => { if (this.over || this.down) { const was = this.down; this.over = this.down = false; if (was) say('up'); say('out'); } });
    this.on<KeyboardEvent>('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && !this.down) { this.down = true; this.x = this.y = 0; say('down'); } });
    this.on<KeyboardEvent>('keyup', () => { if (this.down) { this.down = false; say('up'); } });
  }

  private sheet(pad: number, under: boolean, host: HTMLElement): HTMLCanvasElement {
    const n = document.createElement('canvas');
    n.setAttribute('aria-hidden', 'true'); n.className = 'ts-art';
    n.style.cssText = `position:absolute;left:${-pad}px;top:${-pad}px;width:calc(100% + ${pad * 2}px);height:calc(100% + ${pad * 2}px);max-width:none;${under ? 'z-index:-1' : ''}`;
    if (under) host.prepend(n); else host.append(n);
    this.undo.push(() => { n.width = n.height = 0; });
    return n;
  }
  /** A 2D canvas over the element. With a box (bw, bh) the drawing is scaled to fit it; without, one unit is one CSS pixel. */
  pen(o: { box?: [number, number]; pad?: number; under?: boolean; host?: HTMLElement } = {}): Pen {
    const { pad = 0, under = false, host = this.el } = o, node = this.sheet(pad, under, host), c = node.getContext('2d')!;
    const pen: Pen = { c, node, w: 0, h: 0, k: 1, wipe: () => { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, node.width, node.height); const s = pen.k * dpr; c.setTransform(s, 0, 0, s, node.width / 2, node.height / 2); return c; } };
    let dpr = 1;
    const fit = () => {
      dpr = density(host);
      const w = host.offsetWidth + pad * 2, h = host.offsetHeight + pad * 2;
      node.width = Math.max(1, Math.round(w * dpr)); node.height = Math.max(1, Math.round(h * dpr));
      pen.k = o.box ? Math.min(w / o.box[0], h / o.box[1]) : 1;
      pen.w = w / pen.k; pen.h = h / pen.k;
    };
    fit(); this.onSize(fit);
    return pen;
  }
  /** A default size that any style can override. */
  room(w: number, h: number): void { this.undo.push(dress(this.meta.id + ':size', `:where([data-ts="${this.meta.id}"]){display:block;width:${w}px;height:${h}px;max-width:100%}`)); this.measure(); }
  /** The usual canvas for a small moving picture: a default size any style can override, in its own units. */
  picture(w = 200, h = 140, o: { pad?: number } = {}): Pen {
    this.room(w, h);
    return this.pen({ box: [w + (o.pad ?? 0) * 2, h + (o.pad ?? 0) * 2], pad: o.pad });
  }
  /**
   * Writes the element's text in the single-line alphabet, on a canvas sized by the element's own font size.
   * `ink()` clears it and returns a context whose origin is the top left of the text; capitals are 100 units high.
   */
  writing(o: { pad?: number; step?: number; tracking?: number; text?: string } = {}): Writing {
    const pad = o.pad ?? 30, line = write(o.text ?? this.text, o.step ?? 4, o.tracking ?? 26), root = this.redraw(), W = line.width, pct = (v: number, of: number) => `${((v / of) * 100).toFixed(3)}%`, n = document.createElement('canvas'), c = n.getContext('2d')!;
    root.style.cssText = `position:relative;display:inline-block;vertical-align:baseline;width:${(W * 0.0072).toFixed(4)}em;max-width:100%;aspect-ratio:${W} / 100;margin:.14em .1em`;
    n.style.cssText = `position:absolute;left:${pct(-pad, W)};top:${pct(-pad, 100)};width:${pct(W + pad * 2, W)};height:${pct(100 + pad * 2, 100)};max-width:none`;
    root.append(n);
    const me: Writing = { line, c, width: W, k: 1, x: -999, y: -999, near: false, root, ink: () => { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, n.width, n.height); c.setTransform(me.k, 0, 0, me.k, pad * me.k, pad * me.k); c.globalAlpha = 1; c.setLineDash([]); return c; } };
    const fit = () => { const d = density(root), w = root.offsetWidth; me.k = (w / W) * d || 1; n.width = Math.max(1, Math.round((W + pad * 2) * me.k)); n.height = Math.max(1, Math.round((100 + pad * 2) * me.k)); };
    const move = (e: PointerEvent) => { const r = root.getBoundingClientRect(), u = W / (r.width || 1); me.x = (e.clientX - r.left) * u; me.y = (e.clientY - r.top) * u; const was = me.near; me.near = me.x > -40 && me.x < W + 40 && me.y > -40 && me.y < 140; if (me.near || was) this.wake(); };
    fit(); this.onSize(fit); this.on<PointerEvent>('pointermove', move, window); this.on('pointerleave', () => { me.near = false; me.x = me.y = -999; this.wake(); });
    this.undo.push(() => { n.width = n.height = 0; });
    return me;
  }
  /** A shader drawn by the one WebGL context all small elements share. Null when there is no WebGL: keep a plain look in CSS. */
  shader(fs: string, o: { pad?: number; under?: boolean; box?: [number, number]; host?: HTMLElement; dpr?: number } = {}): Shader | null {
    const shared = SharedGL.use();
    this.el.toggleAttribute('data-plain', !shared);
    this.undo.push(() => this.el.removeAttribute('data-plain'));
    if (!shared) return null;
    const { pad = 0, under = true, host = this.el } = o, node = this.sheet(pad, under, host), c = node.getContext('2d')!;
    let program: Program | null = null, box: [number, number, number] = [1, 1, 1];
    const fit = () => {
      const w = host.offsetWidth + pad * 2, h = host.offsetHeight + pad * 2, dpr = density(host, o.dpr), k = o.box ? Math.min(w / o.box[0], h / o.box[1]) : 1;
      node.width = Math.max(1, Math.round(w * dpr)); node.height = Math.max(1, Math.round(h * dpr));
      box = [w / k, h / k, dpr * k];
    };
    const start = () => void shared.program(FULLSCREEN, fs).then((k) => { if (!k || this.gone) return; program = k; this.el.dataset.live = ''; this.wake(); });
    fit(); this.onSize(fit); start();
    this.undo.push(shared.onRestore(start), () => { delete this.el.dataset.live; shared.release(); });
    return { node, get ready() { return !!program; }, draw: (u) => { if (program) shared.paint(program, { uBox: [...box, this.time], uLook: [0, 0, 1, 0], ...u }, c); } };
  }

  /** Web Animations, cut to their last pose when the visitor asked for less motion, and cancelled with the element. */
  play(n: Element, frames: Keyframe[] | PropertyIndexedKeyframes, o: KeyframeAnimationOptions | number): Promise<void> {
    const opt = typeof o === 'number' ? { duration: o } : { ...o };
    if (this.calm) { opt.duration = 1; opt.delay = 0; opt.iterations = 1; }
    const a = n.animate(frames, opt);
    this.undo.push(() => a.cancel());
    return a.finished.then(() => {}, () => {});
  }
  /** Tells the page something happened: `el.addEventListener('done', …)`. */
  fire(type = 'done', detail?: unknown): void { this.el.dispatchEvent(new CustomEvent(type, { bubbles: true, detail })); }
  get alive(): boolean { return !this.gone; }

  dispose(): void { if (this.gone) return; this.gone = true; for (const f of this.undo.reverse()) f(); }
}

/** Declares an element. The result is a function: call it on an HTML element, get a handle back. */
export function element<const S extends Schema, A extends object = object>(d: Definition<S, A>): Mount<S, A> {
  const mount = (el: HTMLElement, options?: Partial<Values<S>>): Handle<S> & A => {
    const s = new Scope<Values<S>>(el, resolveParams(d.params, options), d as unknown as Meta);
    if (d.kind === 'loader') { if (!el.hasAttribute('role')) s.attr('role', 'status'); if (!el.hasAttribute('aria-label') && !s.text) s.attr('aria-label', 'Loading'); }
    const api = d.setup(s) ?? {}; s.ready = true;
    return Object.defineProperties(api, Object.getOwnPropertyDescriptors({
      element: el,
      set(o: Partial<Values<S>>) { s.p = resolveParams(d.params, { ...s.p, ...o }); s.vars(); s.wake(); },
      dispose: () => s.dispose(),
    })) as unknown as Handle<S> & A;
  };
  const { setup: _, ...meta } = d;
  return Object.assign(mount, { meta: meta as Meta<S> });
}

/** On and off, for an element that is a real button: role, state, a `change` event and `on` / `toggle()` on the handle. */
export function switchable<P>(s: Scope<P>, change: (on: boolean) => void, click = true): { readonly on: boolean; set(v: boolean, tell?: boolean): void; api: { readonly on: boolean; toggle(v?: boolean): void } } {
  let on = s.el.getAttribute('aria-checked') === 'true';
  if (!s.el.hasAttribute('role')) s.attr('role', 'switch');
  s.attr('aria-checked', String(on));
  const set = (v: boolean, tell = true) => { if (v === on) return; on = v; s.el.setAttribute('aria-checked', String(v)); change(v); if (tell) s.el.dispatchEvent(new Event('change', { bubbles: true })); s.wake(); };
  if (on) queueMicrotask(() => change(true));
  if (click) s.on('click', () => set(!on));
  return { get on() { return on; }, set, api: { get on() { return on; }, toggle: (v = !on) => set(v, false) } };
}

/** A native `<input type="range">` stays in charge of keyboard, forms and readers; the element draws what it says and turns a point into a value. */
export function ranged<P>(s: Scope<P>, pen: Pen, where: (x: number, y: number) => number, change?: (u: number) => void): { u: number; held: boolean; readonly input: HTMLInputElement; api: { value: number } } {
  const found = s.el.querySelector<HTMLInputElement>('input[type=range]');
  if (!found) throw new Error(`${s.meta.id} needs an <input type="range"> inside it.`);
  const input: HTMLInputElement = found, lo = +(input.min || 0), hi = +(input.max || 100), me = { u: 0, held: false, input, api: { get value() { return +input.value; }, set value(v: number) { input.value = String(v); read(); } } };
  const read = () => { me.u = (+input.value - lo) / (hi - lo || 1); change?.(me.u); s.wake(); };
  s.attr('style', 'position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;pointer-events:none', input);
  s.el.style.touchAction = 'none'; s.el.style.cursor = 'grab';
  const move = (e: PointerEvent) => { const r = s.el.getBoundingClientRect(), k = pen.k * (r.width / (s.el.offsetWidth || 1)), old = input.value; input.value = String(lo + clamp(where((e.clientX - r.left - r.width / 2) / k, (e.clientY - r.top - r.height / 2) / k), 0, 1) * (hi - lo)); if (input.value !== old) { input.dispatchEvent(new Event('input', { bubbles: true })); } };
  s.on<PointerEvent>('pointerdown', (e) => { if (e.button) return; e.preventDefault(); try { s.el.setPointerCapture(e.pointerId); } catch { /* a synthetic pointer */ } me.held = true; s.el.style.cursor = 'grabbing'; input.focus({ preventScroll: true, focusVisible: false } as FocusOptions); move(e); s.wake(); });
  s.on<PointerEvent>('pointermove', (e) => { if (me.held) move(e); });
  const end = () => { if (!me.held) return; me.held = false; s.el.style.cursor = 'grab'; input.dispatchEvent(new Event('change', { bubbles: true })); s.wake(); };
  s.on('pointerup', end); s.on('pointercancel', end); s.on('input', read, input); read();
  return me;
}

/** The pointer over a surface, in pixels from its middle. With nobody there it wanders on its own, so the element is never dead. */
export function roam<P>(s: Scope<P>, reach = 0.36): { x: number; y: number; vx: number; vy: number; here: boolean; step(dt: number, t: number): void } {
  const me = { x: 0, y: 0, vx: 0, vy: 0, here: false, step(dt: number, t: number) {
    const X = s.over || s.down ? (s.x * s.w) / 2 : Math.sin(t * 0.83 + 0.4) * s.w * reach, Y = s.over || s.down ? (s.y * s.h) / 2 : Math.sin(t * 1.27) * s.h * reach, k = s.over || s.down ? 1 - Math.exp(-dt * 26) : 1 - Math.exp(-dt * 3.4), x = me.x, y = me.y;
    me.x += (X - x) * k; me.y += (Y - y) * k; me.vx = (me.x - x) / dt; me.vy = (me.y - y) / dt; me.here = s.over || s.down;
  } };
  return me;
}
/** Runs from 0 to 1 the first time the element is seen, and again on `replay()`. For things that cover something and then leave. */
export function reveal<P>(s: Scope<P>, seconds: () => number, draw: (u: number, dt: number) => void, delay = 0.35): { replay(): void } {
  let u = -1, wait = delay;
  s.loop((dt) => { if (u >= 1) return false; if (s.calm) u = 1; else if (u < 0) { draw(0, dt); if ((wait -= dt) <= 0) u = 0; return true; } else u = Math.min(1, u + dt / Math.max(0.05, seconds())); draw(u, dt); if (u >= 1) s.fire(); return u < 1; });
  const replay = () => { u = -1; wait = delay; s.wake(); };
  s.on('click', () => { if (u >= 1) replay(); });
  return { replay };
}

/** Short ways to declare parameters. */
export const color = (value: string, label: string, help = label + ' colour.') => ({ type: 'color', default: value, label, help }) as const;
export const range = (value: number, min: number, max: number, label: string, help: string, unit?: string) => ({ type: 'number', default: value, min, max, step: (max - min) / 100, label, help, ...(unit ? { unit } : {}) }) as const;
export const words = (value: string, label: string, help = label + '.') => ({ type: 'text', default: value, label, help }) as const;
/** The one parameter every moving picture shares. */
export const speed = range(1, 0.2, 3, 'Speed', 'How fast it runs.');
export const TAU = Math.PI * 2;

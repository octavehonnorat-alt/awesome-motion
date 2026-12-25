import { clamp, Cloth, defineParams, FabricLayer, linear, LOOK, pin, resolveParams, Stage, type Layer, type StageState, type Values } from 'tachyscope';
import { brush, fitText, SequinLayer, sequinsParams } from '@tachyscope/sequins';
import { followScroll, ZipLayer, zipParams, ZipSeam } from '@tachyscope/zip';
import { createSnap, type SnapHandle } from '@tachyscope/snap';

export const pleaseTouchParams = defineParams({
  face: { ...sequinsParams.face, default: '#c1121f' },
  back: { ...sequinsParams.back, default: '#f7f0e4' },
  metal: { ...zipParams.metal, default: '#d9a441' },
  tape: { ...zipParams.tape, default: '#86121f' },
  pull: { ...zipParams.pull, default: 'PULL' },
  font: { ...sequinsParams.font, default: '1em Shrikhand' },
  folds: { ...sequinsParams.folds, default: 15 },
  glints: { ...sequinsParams.glints, default: 0.6 },
  memory: { ...sequinsParams.memory, default: 5 },
  breath: { type: 'number', default: 0.6, min: 0, max: 2, step: 0.1, label: 'Breath', help: 'How much the cloth moves when nobody touches it. 0 lets the page go fully idle.' },
  length: { type: 'number', default: 1.7, min: 0.8, max: 4, step: 0.1, unit: 'screens', label: 'Length', help: 'How much scrolling it takes to open the zip.' },
});
export type PleaseTouchParams = Values<typeof pleaseTouchParams>;

export type Mode = 'live' | 'still' | 'plain';
export interface PleaseTouchOptions extends Partial<PleaseTouchParams> {
  clock?: 'auto' | 'manual';
  onMode?(mode: Mode): void;
  /** Called with true once the page underneath is uncovered, and false when it is covered again. */
  onOpen?(open: boolean): void;
  /** Called with 0..1 whenever the scroll moves the zip. */
  onProgress?(progress: number): void;
}
export interface PleaseTouchHandle {
  readonly stage: Stage;
  readonly sequins: SequinLayer;
  readonly zip: ZipLayer;
  readonly mode: Mode;
  /** Rewrites the headline in one stroke and updates the <h1>. Use \n for a line break. */
  write(text: string): void;
  /** Scrolls the zip open. */
  open(): void;
  dispose(): void;
}

/** Where things sit. Landscape puts the label beside the zip; portrait puts it under the headline. */
function layout(w: number, h: number) {
  const tall = w / h < 0.9;
  return tall
    ? { tall, position: 0.86, tilt: 3, text: { x: w * 0.055, y: h * 0.13, w: w * 0.735, h: h * 0.36, leading: 0.92 }, label: [w * 0.42, h * 0.7] as [number, number] }
    : { tall, position: 0.705, tilt: 5, text: { x: w * 0.045, y: h * 0.13, w: w * 0.605, h: h * 0.72, leading: 0.92 }, label: [w * 0.866, h * 0.64] as [number, number] };
}

/** Studio lights: they come up once, then lean a little with the pointer. */
class Lights implements Layer {
  x = 0; y = 0; level = 1; from = 0.4;
  private look: [number, number, number, number] = [0, 0, 1, 0];
  constructor(private readonly cloth: Cloth, private readonly breath: number) {}
  init(stage: Stage): void { this.look = LOOK.of(stage); this.look[2] = stage.reducedMotion ? 1 : this.from; }
  update(stage: Stage, dt: number): boolean {
    const l = this.look, k = 1 - Math.exp(-dt * 3.2), was = l[0] + l[1] * 7 + l[2] * 31;
    l[0] += (this.x - l[0]) * k; l[1] += (this.y - l[1]) * k;
    l[2] += (this.level - l[2]) * (1 - Math.exp(-dt * 3.4));
    if (stage.reducedMotion) return Math.abs(l[0] + l[1] * 7 + l[2] * 31 - was) > 1e-4;
    this.cloth.sway += dt * this.breath;
    return this.breath > 0 || Math.abs(l[0] + l[1] * 7 + l[2] * 31 - was) > 1e-4;
  }
  draw(): void {}
}

/**
 * Brings a `.pt` section to life. The markup is the content: an <h1>, a sewn-on label and the page underneath.
 * See README.md for the markup, and please-touch.css for the static page it falls back to.
 */
export function createPleaseTouch(section: HTMLElement, options: PleaseTouchOptions = {}): PleaseTouchHandle {
  const p = resolveParams(pleaseTouchParams, options);
  const need = <T extends HTMLElement>(q: string): T => { const e = section.querySelector<T>(q); if (!e) throw new Error(`please-touch: the section needs a "${q}" element`); return e; };
  const over = need('.pt-over'), under = need('.pt-under'), title = need('.pt-title'), label = need('.pt-label');
  const cta = section.querySelector<HTMLElement>('.pt-open');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  section.style.setProperty('--pt-length', String(p.length));

  const cloth = new Cloth();
  const first = layout(over.clientWidth || innerWidth, over.clientHeight || innerHeight);
  const zip = new ZipLayer(cloth, { metal: p.metal, tape: p.tape, pull: p.pull, position: first.position, tilt: first.tilt, rest: 0.17 });
  const lines = () => title.innerHTML.split(/<br\s*\/?>/i).map((l) => l.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()).join('\n');
  const artwork = (text: string) => fitText(text, p.font, (w, h) => layout(w, h).text);
  const sequins = new SequinLayer(cloth, { face: p.face, back: p.back, folds: p.folds, glints: p.glints, memory: p.memory }, artwork(lines()));
  const lights = new Lights(cloth, p.breath);
  const arrange: Layer = {
    init() {},
    resize(s) {
      const l = layout(s.width, s.height);
      zip.params.position = l.position; zip.params.tilt = l.tilt;
      section.dataset.shape = l.tall ? 'tall' : 'wide';
      sequins.holdOff = zip.tapeWidth - 3;
    },
    draw() {},
  };
  const sewn: Layer = { init() {}, draw() { sewing?.update(); if (isOpen && zip.done && mode === 'live') cover(false); } };
  const net = linear(p.face).map((c) => c * 0.09) as [number, number, number];

  let mode: Mode = 'plain', disposed = false, snap: SnapHandle | null = null, isOpen = false;
  const setMode = (m: Mode) => { if (mode === m && section.dataset.mode) return; mode = m; section.dataset.mode = m; settle(isOpen); options.onMode?.(m); };
  /** Only one of the two pages is reachable at a time while they overlap. */
  const settle = (open: boolean) => {
    isOpen = open;
    const stacked = mode === 'live';
    under.inert = stacked && !open;
    over.inert = stacked && open;
    if (!stacked || !open) cover(true);
  };
  /** Once the cloth has left there is nothing to draw, so the clock stops as well. */
  const cover = (on: boolean) => { over.style.visibility = on ? '' : 'hidden'; stage?.hold(!on); };
  let seen = false;
  const onState = (s: StageState) => {
    if (s === 'loading') return;
    if (s !== 'live') sewing?.release();
    if (s === 'live' && !section.dataset.mode) { seen = +getComputedStyle(title).opacity > 0.5; if (seen) lights.from = 0.8; }
    setMode(s === 'live' ? (calm ? 'still' : 'live') : 'plain');
  };
  let stage: Stage = undefined!, sewing: ReturnType<typeof pin> = undefined!;
  stage = new Stage(over, { layers: [arrange, new ZipSeam(zip), arrange, new FabricLayer(cloth, { color: net, sheen: 0.12, inset: 3 }), lights, sequins, zip, sewn], clock: options.clock, bloom: 0.09, onState });
  sewing = pin(label, stage, cloth, (w, h) => { const l = layout(w, h); return l.tall ? [l.text.x + label.offsetWidth / 2, l.label[1]] : l.label; });

  const undo: (() => void)[] = [], span = () => Math.max(1, p.length * over.offsetHeight);
  if (stage.state !== 'unsupported') {
    undo.push(brush(over, stage, sequins));
    const lean = (e: PointerEvent) => { const r = over.getBoundingClientRect(); lights.x = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1); lights.y = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1); };
    over.addEventListener('pointermove', lean, { passive: true });
    undo.push(() => over.removeEventListener('pointermove', lean));
    const keys = (e: KeyboardEvent) => {
      if (e.target !== over || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') || e.shiftKey) return;
      e.preventDefault();
      sweep(e.key === 'ArrowUp' ? 1 : -1);
    };
    over.addEventListener('keydown', keys);
    undo.push(() => over.removeEventListener('keydown', keys));
    if (!calm) undo.push(followScroll(section, over, stage, zip, (o) => { settle(o); options.onOpen?.(o); }, options.onProgress, span));
  }
  if (cta) {
    snap = createSnap(cta, { strap: '#a3182a', stitch: '#ffd9c2', metal: p.metal });
    const go = () => open();
    cta.addEventListener('click', go);
    undo.push(() => cta.removeEventListener('click', go));
  }

  /** The keyboard's hand: one wide stroke up or down through the middle of the headline. */
  let brushing = 0;
  function sweep(dir: 1 | -1): void {
    cancelAnimationFrame(brushing);
    const { text } = layout(stage.width, stage.height), t0 = performance.now(), r = sequins.params.brush;
    sequins.params.brush = text.h * 0.2;
    let k0 = 0;
    const step = (now: number) => {
      const k = clamp((now - t0) / 700), y = (q: number) => (dir > 0 ? text.y + text.h * (1 - q) : text.y + text.h * q), x = (q: number) => text.x + text.w * (0.2 + 0.6 * q);
      sequins.stroke(x(k0), y(k0), x(k), y(k));
      stage.invalidate();
      k0 = k;
      if (k < 1) brushing = requestAnimationFrame(step); else { sequins.params.brush = r; sequins.release(); }
    };
    brushing = requestAnimationFrame(step);
  }

  let gliding = 0;
  function open(): void {
    const end = section.getBoundingClientRect().top + scrollY + span();
    const arrive = () => { under.tabIndex = -1; under.focus({ preventScroll: true }); };
    if (mode !== 'live') { under.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' }); arrive(); return; }
    const from = scrollY, t0 = performance.now(), T = 2100;
    const halt = () => { cancelAnimationFrame(gliding); removeEventListener('wheel', halt); removeEventListener('touchstart', halt); removeEventListener('keydown', halt); };
    const step = (now: number) => {
      const k = clamp((now - t0) / T), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      scrollTo({ top: from + (end - from) * e, behavior: 'instant' });
      if (k < 1) gliding = requestAnimationFrame(step); else { halt(); arrive(); }
    };
    halt();
    addEventListener('wheel', halt, { passive: true }); addEventListener('touchstart', halt, { passive: true }); addEventListener('keydown', halt);
    gliding = requestAnimationFrame(step);
    undo.push(halt);
  }

  const family = /([\w\s-]+|"[^"]+")$/.exec(p.font.split('em')[1] ?? '')?.[0].trim() ?? 'Shrikhand';
  let written = false;
  // A slow font may hold the headline back, but not for long: the sequins read it again when the font lands.
  const font = Promise.race([document.fonts.load(`40px ${family}`).catch(() => []), new Promise((r) => setTimeout(r, 1200))]);
  void Promise.all([stage.ready, font]).then(() => {
    if (disposed || stage.state === 'unsupported') return;
    // If the static headline has already been read, it turns into sequins in place instead of being taken away.
    written = true;
    if (calm || seen) { sequins.write(artwork(lines()), stage, 0); stage.invalidate(); return; }
    // Written even if the context was lost meanwhile, so that it is there when the cloth comes back.
    setTimeout(() => { if (!disposed) { sequins.write(artwork(lines()), stage, 1.6); stage.invalidate(); } }, 450);
  });

  return {
    stage, sequins, zip,
    get mode() { return mode; },
    write(text) { title.replaceChildren(...text.split('\n').flatMap((l, i) => (i ? [document.createElement('br'), l] : [l]))); if (!written) return; sequins.write(artwork(text), stage, calm ? 0 : 1.2); stage.invalidate(); }, // before that, the opening stroke reads the <h1>
    open,
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(brushing); cancelAnimationFrame(gliding);
      for (const f of undo) f();
      snap?.dispose(); stage.dispose();
      under.inert = over.inert = false; over.style.visibility = '';
      sewing.release();
      delete section.dataset.mode; delete section.dataset.shape;
    },
  };
}

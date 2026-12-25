import { createMultisample, createProgram, createTarget, FULLSCREEN, type GL, type MultisampleTarget, type Program, type Target } from './gl';
import { clamp } from './motion';
import { TONE } from './studio';

export type StageState = 'loading' | 'live' | 'lost' | 'unsupported';

/**
 * One drawable part of a scene. `init` may run more than once: after a lost context the browser hands
 * back an empty one, so keep simulation state in JavaScript and rebuild GPU objects here.
 */
export interface Layer {
  init(stage: Stage): void | Promise<void>;
  resize?(stage: Stage): void;
  /** Advance by dt seconds. Return true while something is still moving. */
  update?(stage: Stage, dt: number): boolean;
  /** Work that must finish before the frame is drawn, such as passes into your own buffers. */
  prepare?(stage: Stage): void;
  draw(stage: Stage): void;
  dispose?(stage: Stage): void;
}

export interface StageOptions {
  layers: Layer[];
  /** Vertical field of view in degrees. World units are CSS pixels on the z = 0 plane. */
  fov?: number;
  maxDpr?: number;
  /** Pixel budget. A large Retina window is drawn a little softer rather than late. Default 4 million. */
  maxPixels?: number;
  bloom?: number;
  exposure?: number;
  /** 'manual' never schedules frames; call `tick(dt)` yourself. Used by the visual tests. */
  clock?: 'auto' | 'manual';
  onState?(state: StageState): void;
}

/** Perspective that maps the z = 0 plane to CSS pixels, y up, origin in the middle of the canvas. */
export const PROJECT = /* glsl */ `
uniform vec4 uView; // width, height, camera distance, time
vec4 project(vec3 p){
  float w = uView.z - p.z, n = uView.z*.35, f = uView.z*1.8;
  return vec4(p.x*2.*uView.z/uView.x, p.y*2.*uView.z/uView.y, ((f+n)*w - 2.*f*n)/(f-n), w);
}`;

const DOWN = /* glsl */ `
in vec2 uv; out vec4 o; uniform sampler2D src; uniform vec2 px; uniform float first;
vec3 s(vec2 d){ vec4 c = texture(src, uv + d*px); return first > .5 ? c.rgb*smoothstep(.75, 2.6, max(c.r, max(c.g, c.b))) : c.rgb; }
void main(){ o = vec4((s(vec2(0))*4. + s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1)))/8., 1.); }`;
const UP = /* glsl */ `
in vec2 uv; out vec4 o; uniform sampler2D src; uniform vec2 px;
vec3 s(vec2 d){ return texture(src, uv + d*px).rgb; }
void main(){ o = vec4((s(vec2(-2,0)) + s(vec2(2,0)) + s(vec2(0,2)) + s(vec2(0,-2)) + 2.*(s(vec2(-1,1)) + s(vec2(1,1)) + s(vec2(-1,-1)) + s(vec2(1,-1))))/12., 1.); }`;
const FINISH = /* glsl */ `
in vec2 uv; out vec4 o; uniform sampler2D src, glow; uniform vec4 k; // exposure, bloom, time, unused
${TONE}void main(){
  vec4 c = texture(src, uv); vec3 g = texture(glow, uv).rgb*k.y;
  vec3 col = enc(film((c.rgb/max(c.a, 1e-3) + g)*k.x))*c.a + enc(film(g*k.x))*(1. - c.a)*.6;
  float n = (ign(gl_FragCoord.xy + fract(k.z*7.)*61.) - .5)/200.;
  o = vec4(col + n*c.a, c.a < 1. && c.a > 0. ? c.a + n*1.4 : c.a);
}`;

export class Stage {
  readonly canvas: HTMLCanvasElement;
  gl!: GL;
  width = 1;
  height = 1;
  dpr = 1;
  time = 0;
  /** 1 is full quality. The governor lowers it when frames run long; layers may read it. */
  quality = 1;
  state: StageState = 'loading';
  readonly reducedMotion: boolean;
  readonly stats = { frames: 0, interval: 16.7, work: 0, resizes: 0 };
  readonly ready: Promise<void>;

  private readonly opts: Required<Omit<StageOptions, 'onState'>> & Pick<StageOptions, 'onState'>;
  private msaa?: MultisampleTarget;
  private scene?: Target;
  private chain: Target[] = [];
  private programs?: { down: Program; up: Program; finish: Program };
  private empty?: WebGLVertexArrayObject;
  private raf = 0;
  private last = 0;
  private onscreen = true;
  private dirty = true;
  private disposed = false;
  private held = false;
  private built = false;
  private window: number[] = [];
  private calm = 0;
  private ceiling = 1;
  private readonly cleanup: (() => void)[] = [];

  constructor(readonly host: HTMLElement, options: StageOptions) {
    this.opts = {
      layers: options.layers, onState: options.onState, fov: options.fov ?? 28, maxDpr: options.maxDpr ?? 2, maxPixels: options.maxPixels ?? 4e6,
      bloom: options.bloom ?? 0.1, exposure: options.exposure ?? 1, clock: options.clock ?? 'auto',
    };
    this.reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.canvas = document.createElement('canvas');
    this.canvas.setAttribute('aria-hidden', 'true');
    this.canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none';
    host.append(this.canvas);
    const gl = this.canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
    if (!gl || !gl.getExtension('EXT_color_buffer_float')) {
      this.setState('unsupported');
      this.canvas.remove();
      this.ready = Promise.resolve();
      return;
    }
    this.gl = gl;
    const on = <T extends EventTarget>(t: T, e: string, f: (e: Event) => void) => { t.addEventListener(e, f); this.cleanup.push(() => t.removeEventListener(e, f)); };
    on(this.canvas, 'webglcontextlost', (e) => {
      e.preventDefault();
      if (this.disposed) return;
      this.built = false;
      this.msaa = this.scene = undefined; this.chain = []; // they died with the context
      cancelAnimationFrame(this.raf);
      this.raf = 0;
      this.setState('lost');
    });
    on(this.canvas, 'webglcontextrestored', () => { if (!this.disposed) void this.build(); });
    on(document, 'visibilitychange', () => this.schedule());
    const ro = new ResizeObserver(() => { this.measure(); this.dirty = true; this.schedule(); });
    ro.observe(host);
    const io = new IntersectionObserver(([e]) => { this.onscreen = e.isIntersecting; this.schedule(); }, { rootMargin: '64px' });
    io.observe(host);
    this.cleanup.push(() => ro.disconnect(), () => io.disconnect());
    this.measure();
    this.ready = this.build();
  }

  /** Distance from the camera to the page plane, in CSS pixels. */
  get distance(): number { return this.height / 2 / Math.tan((this.opts.fov * Math.PI) / 360); }
  get view(): [number, number, number, number] { return [this.width, this.height, this.distance, this.time]; }
  get running(): boolean { return this.raf !== 0; }

  invalidate(): void { this.dirty = true; this.schedule(); }

  /** Stops the clock while something else covers the stage. The browser cannot tell; you can. */
  hold(on: boolean): void { if (on !== this.held) { this.held = on; this.dirty = true; this.schedule(); } }

  /** Advance and draw one frame. Returns true while something still moves. Called by the clock, or by you when `clock` is 'manual'. */
  tick(dt: number): boolean {
    if (!this.built || this.disposed) return false;
    this.time += dt;
    let moving = false;
    for (const l of this.opts.layers) if (l.update?.(this, dt)) moving = true;
    if (moving || this.dirty) { this.dirty = false; this.render(); }
    return moving;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    for (const f of this.cleanup) f();
    if (this.gl) {
      if (this.built) for (const l of this.opts.layers) l.dispose?.(this);
      this.freeTargets();
      // Browsers cap live contexts per page; give this one back now instead of at garbage collection.
      this.gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
    this.canvas.remove();
  }

  private setState(s: StageState): void {
    this.state = s;
    this.canvas.style.visibility = s === 'lost' ? 'hidden' : ''; // some browsers paint a broken image there
    this.host.dataset.tachyscope = s;
    this.opts.onState?.(s);
  }

  private async build(): Promise<void> {
    const gl = this.gl;
    gl.getExtension('EXT_color_buffer_float'); // a restored context has forgotten it
    const [down, up, finish] = await Promise.all([createProgram(gl, FULLSCREEN, DOWN), createProgram(gl, FULLSCREEN, UP), createProgram(gl, FULLSCREEN, FINISH), ...this.opts.layers.map((l) => l.init(this))]) as [Program, Program, Program];
    if (this.disposed || gl.isContextLost()) return;
    this.programs = { down, up, finish };
    this.empty = gl.createVertexArray()!;
    this.freeTargets();
    this.built = true;
    this.measure(true);
    this.dirty = true;
    this.tick(0);
    this.setState('live');
    this.schedule();
  }

  private measure(force = false): void {
    const r = this.host.getBoundingClientRect();
    const w = Math.max(1, Math.round(this.host.clientWidth || r.width)), h = Math.max(1, Math.round(this.host.clientHeight || r.height));
    const dpr = Math.min(devicePixelRatio || 1, this.opts.maxDpr, Math.max(1, Math.sqrt(this.opts.maxPixels / (w * h)))) * this.quality;
    if (!force && w === this.width && h === this.height && Math.abs(dpr - this.dpr) < 1e-3) return;
    const moved = w !== this.width || h !== this.height || force;
    this.width = w; this.height = h; this.dpr = dpr;
    if (!this.built) return;
    this.freeTargets();
    this.stats.resizes++;
    if (moved) for (const l of this.opts.layers) l.resize?.(this);
  }

  private freeTargets(): void {
    this.msaa?.dispose(); this.scene?.dispose();
    for (const t of this.chain) t.dispose();
    this.msaa = this.scene = undefined; this.chain = [];
  }

  private targets(): void {
    if (this.msaa) return;
    const gl = this.gl, max = gl.getParameter(gl.MAX_RENDERBUFFER_SIZE) as number;
    const w = Math.min(max, Math.round(this.width * this.dpr)), h = Math.min(max, Math.round(this.height * this.dpr));
    this.canvas.width = w; this.canvas.height = h;
    const supported = gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES) as Int32Array;
    this.msaa = createMultisample(gl, w, h, gl.RGBA16F, Math.min(4, supported?.[0] ?? 0));
    this.scene = createTarget(gl, w, h, gl.RGBA16F);
    for (let i = 0, a = w >> 1, b = h >> 1; i < 6 && Math.min(a, b) > 8; i++, a >>= 1, b >>= 1) this.chain.push(createTarget(gl, a, b, gl.RGBA16F));
  }

  private render(): void {
    this.targets();
    const gl = this.gl, { down, up, finish } = this.programs!, scene = this.scene!, chain = this.chain;
    for (const l of this.opts.layers) l.prepare?.(this);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.msaa!.fbo);
    gl.viewport(0, 0, scene.w, scene.h);
    gl.clearColor(0, 0, 0, 0);
    gl.depthMask(true);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    for (const l of this.opts.layers) l.draw(this);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.msaa!.fbo);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, scene.fbo);
    gl.blitFramebuffer(0, 0, scene.w, scene.h, 0, 0, scene.w, scene.h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]);
    gl.bindVertexArray(this.empty!);
    const pass = (p: Program, src: Target, dst: Target | null, u: Record<string, number | number[]>) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, dst ? dst.fbo : null);
      gl.viewport(0, 0, dst ? dst.w : scene.w, dst ? dst.h : scene.h);
      p.use(u);
      p.tex('src', 0, src.tex);
    };
    chain.forEach((t, i) => { const s = i ? chain[i - 1] : scene; pass(down, s, t, { px: [1 / s.w, 1 / s.h], first: i ? 0 : 1 }); gl.drawArrays(gl.TRIANGLES, 0, 3); });
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    for (let i = chain.length - 1; i > 0; i--) { const s = chain[i]; pass(up, s, chain[i - 1], { px: [0.5 / s.w, 0.5 / s.h] }); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    gl.disable(gl.BLEND);
    pass(finish, scene, null, { k: [this.opts.exposure, this.opts.bloom, this.reducedMotion ? 0 : this.time, 0] });
    finish.tex('glow', 1, chain[0]?.tex ?? null);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);
    this.stats.frames++;
  }

  private schedule(): void {
    const want = this.built && !this.disposed && !this.held && this.onscreen && !document.hidden && this.opts.clock === 'auto';
    if (!want) { cancelAnimationFrame(this.raf); this.raf = 0; this.last = 0; this.window.length = 0; return; }
    if (this.raf) return;
    this.raf = requestAnimationFrame(this.loop);
  }

  private readonly loop = (now: number): void => {
    this.raf = 0;
    const gap = this.last ? now - this.last : 16.7;
    this.last = now;
    const t0 = performance.now();
    const moving = this.tick(clamp(gap / 1000, 0, 0.05));
    this.stats.work = performance.now() - t0;
    this.govern(gap);
    // Nothing moved: let the page sleep until invalidate() is called.
    if (moving || this.dirty) this.schedule(); else this.last = 0;
  };

  /** Lowers resolution when frames run long, and tries once to climb back after a calm spell. */
  private govern(gap: number): void {
    if (gap > 250) return;
    this.window.push(gap);
    if (this.window.length < 40) return;
    const s = [...this.window].sort((a, b) => a - b);
    this.window.length = 0;
    const median = s[20], late = s[34];
    this.stats.interval = median;
    if (median > 20 || late > 34) {
      if (this.quality <= 0.5) return;
      if (this.calm < 0) this.ceiling = this.quality * 0.85; // the climb failed: stop trying
      this.quality = Math.max(0.5, this.quality * 0.85);
      this.calm = 0;
      this.measure();
      this.dirty = true;
    } else if (++this.calm > 8 && this.quality < this.ceiling) {
      this.quality = Math.min(this.ceiling, this.quality / 0.85);
      this.calm = -4;
      this.measure();
      this.dirty = true;
    }
  }
}

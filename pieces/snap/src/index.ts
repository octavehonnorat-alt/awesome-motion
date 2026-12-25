import { clamp, defineParams, FULLSCREEN, linear, resolveParams, SharedGL, Spring, STUDIO, TONE, type Program, type Values } from 'tachyscope';

export const snapParams = defineParams({
  strap: { type: 'color', default: '#f4e9dc', label: 'Strap', help: 'Colour of the leather.' },
  stitch: { type: 'color', default: '#a3182a', label: 'Stitching', help: 'Colour of the thread.' },
  metal: { type: 'color', default: '#d9a441', label: 'Metal', help: 'Colour of the cap.' },
  lift: { type: 'number', default: 0.55, min: 0, max: 1, step: 0.05, label: 'Lift', help: 'How far the strap opens under the pointer.' },
  grain: { type: 'number', default: 0.5, min: 0, max: 1, step: 0.05, label: 'Grain', help: 'Depth of the leather grain.' },
});
export type SnapParams = Values<typeof snapParams>;

const FS = /* glsl */ `
in vec2 uv; out vec4 o;
uniform vec4 uBox;    // width, height, padding, pixels per unit (all in CSS px except the last)
uniform vec4 uState;  // lift, press, flash, grain
uniform vec4 uStrap, uStitch, uMetal;
${STUDIO}${TONE}
float rbox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
float cell(vec2 p){ vec2 i = floor(p), f = fract(p); float a = 9., b = 9.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 g = vec2(x, y), c = g + vec2(hash(i + g), hash(i + g + 7.7)) - f; float d = dot(c, c); if (d < a) { b = a; a = d; } else b = min(b, d); } return sqrt(b) - sqrt(a); }
vec2 H; float C; // half size of the strap, x of the cap
float rise(float x){ float k = clamp((x + H.x*.15)/(H.x*1.15), 0., 1.); return uState.x*H.y*1.15*k*k*(1.6 - .6*k); }
float strap(vec3 p){
  float d = rbox(p.xy, H, H.y*.98), z = p.z - 3.2 - rise(p.x);
  float edge = smoothstep(-9., 0., d);
  vec2 w = vec2(d + 1.8, abs(z) - (2.6 - 1.1*edge) + 1.4);
  return min(max(w.x, w.y), 0.) + length(max(w, 0.)) - 1.5;
}
float cap(vec3 p){
  p -= vec3(C, 0., 5.4 + rise(p.x) - uState.y*2.2); // sheared, so it stays flat on the strap
  float r = length(p.xy), R = H.y*.56;
  // Turned brass: a domed middle inside a rolled rim.
  float dome = length(vec3(p.xy, p.z + R*.62)) - R*1.02;
  dome = max(dome, r - R*.80);
  float rim = length(vec2(r - R*.90, p.z - 1.1)) - 2.0;
  float base = max(r - R*.95, abs(p.z) - 1.4);
  return min(min(dome, rim), base);
}
float map(vec3 p){ return min(strap(p), cap(p)); }
vec3 normal(vec3 p){ vec2 k = vec2(1, -1); float e = .35; return normalize(k.xyy*map(p + k.xyy*e) + k.yyx*map(p + k.yyx*e) + k.yxy*map(p + k.yxy*e) + k.xxx*map(p + k.xxx*e)); }
float shade(vec3 p, vec3 l, float k){ float r = 1., t = 1.; for (int i = 0; i < 22; i++) { float d = map(p + l*t); r = min(r, k*d/t); t += clamp(d*.8, .9, 7.); if (r < .01 || t > 70.) break; } return clamp(r, 0., 1.); }
void main(){
  vec2 full = uBox.xy + 2.*uBox.z, xy = (uv - .5)*full;
  H = uBox.xy*.5; C = H.x - H.y;
  vec3 key = normalize(vec3(-.42, .62, .66)), ro = vec3(xy*(1. - .0), 60.), V = vec3(0, 0, 1);
  float px = 1./uBox.w, t = 0., near = 1e3, tn = 0.;
  // Slight perspective, so the raised end comes towards you.
  vec3 rd = normalize(vec3(xy*.0034, -1.)); ro.xy -= xy*.0034*56.;
  for (int i = 0; i < 70; i++) { float d = map(ro + rd*t); if (d < near) { near = d; tn = t; } if (d < .02 || t > 64.) break; t += d*.72; }
  float cover = clamp(1. - near/px, 0., 1.);
  vec3 g = vec3(xy, 0.);
  float under = (1. - shade(g, key, 5.))*.46*smoothstep(0., uBox.z*.6, min(full.x*.5 - abs(xy.x), full.y*.5 - abs(xy.y)));
  under = max(under, .34*smoothstep(7., 0., rbox(xy, H, H.y*.98)));
  vec4 base = vec4(vec3(.05, .0, .01)*under, under);
  if (cover > 0.) {
    vec3 p = ro + rd*tn, n = normal(p), c;
    float ao = clamp(.4 + .6*map(p + n*3.)/3., 0., 1.), sh = mix(.5, 1., shade(p + n*.4, key, 9.));
    if (cap(p) < strap(p)) {
      vec3 F = fresnel(uMetal.rgb, max(dot(n, V), 0.)), R = reflect(-V, n);
      float r = length(p.xy - vec2(C, 0.))/(H.y*.56), rim = smoothstep(.74, .82, r);
      c = F*(studio(R, mix(.62, .14, rim))*1.25 + uState.z*1.6) + uMetal.rgb*(studio(n, 1.)*.30 + .05);
      c *= mix(1., .45, smoothstep(.09, .0, abs(r - .79)));
    } else {
      float e = rbox(p.xy, H, H.y*.98), grain = cell(p.xy*.42);
      // The seam is measured along itself, with a whole number of stitches, so they stay even round both ends.
      float A = H.x - H.y*.98, q = H.y*.98 - 5.5, turn = 3.14159*q, seam = 4.*A + 2.*turn, one = seam/floor(seam/6.2 + .5);
      float run = p.x > A ? 2.*A + q*atan(p.x - A, p.y) : p.x < -A ? 4.*A + turn + q*atan(-p.x - A, -p.y) : p.y > 0. ? p.x + A : 3.*A + turn - p.x;
      float s = e + 5.5, along = (fract(run/one) - .5)*one;
      float th = length(vec2(max(abs(along) - 1.75, 0.), s)) - .72, inside = smoothstep(.35, -.25, th);
      float groove = smoothstep(2.4, 0., abs(s));
      n = normalize(n + vec3(dFdx(grain), dFdy(grain), 0.)*uState.w*.55*(1. - inside)*smoothstep(-1., -5., e) + vec3(0., s*.18, 0.)*inside);
      vec3 col = mix(uStrap.rgb*(1. - .22*groove), uStitch.rgb, inside);
      c = col*(studio(n, 1.)*.74 + studio(normalize(n + key), 1.)*.66 + .30) + studio(reflect(-V, n), .42)*.035;
      c *= mix(1., .42, smoothstep(H.y*.72, H.y*.52, length(p.xy - vec2(C, 0.)))*step(0., .5));
    }
    c *= ao*sh;
    vec3 k = enc(film(c));
    k += (ign(gl_FragCoord.xy) - .5)/220.;
    base = mix(base, vec4(k, 1.), cover);
  }
  o = base;
}`;

export interface SnapOptions extends Partial<SnapParams> {
  /** Keep the strap open and closed like a switch, and mirror it in aria-pressed. */
  toggle?: boolean;
  onSnap?(closed: boolean): void;
}
export interface SnapHandle { readonly element: HTMLElement; readonly closed: boolean; set(closed: boolean): void; dispose(): void }

const PAD = 26;

/**
 * Turns an existing <button> or <a> into a leather strap with a press stud. The element stays the control: its text,
 * focus, click and form behaviour are untouched. Without WebGL it keeps the plain look from your own CSS.
 */
export function createSnap(el: HTMLElement, options: SnapOptions = {}): SnapHandle {
  const p = resolveParams(snapParams, options), shared = SharedGL.use();
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let closed = true, over = false, down = false, flash = 0, raf = 0, last = 0, gone = false, program: Program | null = null;
  const lift = new Spring(0, 260, 17), press = new Spring(0, 900, 34);
  if (options.toggle) { closed = el.getAttribute('aria-pressed') === 'true'; el.setAttribute('aria-pressed', String(closed)); }
  const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d')!;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = `position:absolute;left:${-PAD}px;top:${-PAD}px;width:calc(100% + ${PAD * 2}px);height:calc(100% + ${PAD * 2}px);pointer-events:none;z-index:-1`;
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
  el.style.isolation = 'isolate';

  const paint = () => {
    if (!program || !shared || gone) return;
    const w = el.offsetWidth, h = el.offsetHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    if (!w || !h) return;
    const cw = Math.round((w + PAD * 2) * dpr), ch = Math.round((h + PAD * 2) * dpr);
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    shared.paint(program, {
      uBox: [w, h, PAD, dpr], uState: [Math.max(0, lift.x), press.x, flash, p.grain], uLook: [0, 0, 1, 0],
      uStrap: [...linear(p.strap), 1], uStitch: [...linear(p.stitch), 1], uMetal: [...linear(p.metal), 1],
    }, ctx);
    el.style.setProperty('--snap-lift', lift.x.toFixed(3));
  };
  const goal = () => {
    const open = options.toggle && !closed;
    lift.target = down ? 0 : open ? p.lift : over && !calm ? (options.toggle ? 0.12 : p.lift) : 0;
    press.target = down ? 1 : 0;
    if (calm) { lift.x = lift.target; press.x = press.target; lift.v = press.v = 0; }
    if (!raf) { last = 0; raf = requestAnimationFrame(frame); }
  };
  const frame = (now: number) => {
    raf = 0;
    const dt = clamp((now - (last || now - 16)) / 1000, 0, 0.05);
    last = now;
    lift.step(dt); press.step(dt);
    flash *= Math.exp(-dt * 9);
    paint();
    if (!lift.resting || !press.resting || flash > 0.01) raf = requestAnimationFrame(frame);
    else { lift.x = lift.target; press.x = press.target; flash = 0; paint(); }
  };
  const enter = (e: PointerEvent) => { if (e.pointerType !== 'touch') { over = true; goal(); } };
  const leave = () => { over = down = false; goal(); };
  const push = () => { down = true; lift.v -= 9; goal(); };
  const free = () => { if (down) { down = false; goal(); } };
  const click = () => {
    flash = calm ? 0 : 1;
    if (options.toggle) { closed = !closed; el.setAttribute('aria-pressed', String(closed)); }
    down = false; over = options.toggle ? over : false;
    options.onSnap?.(closed);
    goal();
  };
  const focus = () => { if (el.matches(':focus-visible')) { over = true; goal(); } };
  const keydown = (e: KeyboardEvent) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) push(); };
  const on: [string, (e: never) => void][] = [['pointerenter', enter], ['pointerleave', leave], ['pointerdown', push], ['pointerup', free], ['pointercancel', leave], ['click', click], ['focus', focus], ['blur', leave], ['keydown', keydown], ['keyup', free]];
  const ro = new ResizeObserver(paint);
  let unhook = () => {};
  if (shared) {
    const start = () => shared.program(FULLSCREEN, FS).then((k) => {
      if (gone || !k) return;
      program = k;
      if (options.toggle && !closed) lift.x = lift.target = p.lift;
      if (!canvas.isConnected) el.prepend(canvas);
      el.dataset.snap = 'live';
      paint();
    });
    void start();
    unhook = shared.onRestore(() => void start());
    for (const [e, f] of on) el.addEventListener(e, f as EventListener);
    ro.observe(el);
  } else el.dataset.snap = 'plain';

  return {
    element: el,
    get closed() { return closed; },
    set(v) { closed = v; if (options.toggle) el.setAttribute('aria-pressed', String(v)); goal(); },
    dispose() {
      if (gone) return;
      gone = true;
      cancelAnimationFrame(raf);
      ro.disconnect(); unhook();
      for (const [e, f] of on) el.removeEventListener(e, f as EventListener);
      canvas.remove(); delete el.dataset.snap;
      shared?.release();
    },
  };
}

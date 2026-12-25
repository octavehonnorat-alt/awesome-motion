import type { Cloth } from './cloth';
import type { Stage } from './stage';

/**
 * Sews a DOM element to the cloth. The element keeps its text, focus and links, and takes the position and lean
 * of the fabric under it. Its parent must cover the stage; `perspective` is set there to match the camera.
 */
export function pin(el: HTMLElement, stage: Stage, cloth: Cloth, where: (w: number, h: number) => [number, number]): { update(): void; release(): void } {
  const parent = el.parentElement!, own = { position: 'absolute', left: '0', top: '0', right: 'auto', bottom: 'auto', transformOrigin: '0 0', willChange: 'transform' };
  let last = '';
  const update = () => {
    if (!last) Object.assign(el.style, own);
    const W = stage.width, H = stage.height, [s, t] = where(W, H), a = el.offsetWidth * 0.34, b = el.offsetHeight * 0.34;
    parent.style.perspective = `${stage.distance}px`;
    const L = cloth.at(s - a, t), R = cloth.at(s + a, t), T = cloth.at(s, t - b), B = cloth.at(s, t + b);
    const X = unit([R[0] - L[0], R[1] - L[1], R[2] - L[2]]);
    let Y = unit([T[0] - B[0], T[1] - B[1], T[2] - B[2]]);
    const N = unit(cross(X, Y));
    Y = cross(N, X);
    const P = [(L[0] + R[0] + T[0] + B[0]) / 4 + N[0] * 7, (L[1] + R[1] + T[1] + B[1]) / 4 + N[1] * 7, (L[2] + R[2] + T[2] + B[2]) / 4 + N[2] * 7];
    const m = [X[0], -X[1], X[2], 0, -Y[0], Y[1], -Y[2], 0, N[0], -N[1], N[2], 0, P[0] + W / 2, H / 2 - P[1], P[2], 1].map((v) => v.toFixed(4)).join();
    if (m === last) return;
    last = m;
    el.style.transform = `matrix3d(${m}) translate(-50%,-50%)`;
    el.style.setProperty('--lean', (N[0] * -0.55 + N[1] * 0.4).toFixed(3));
  };
  /** Gives the element back to the page's own layout. */
  const release = () => {
    last = '';
    for (const k of Object.keys(own)) el.style[k as 'left'] = '';
    el.style.transform = parent.style.perspective = '';
    el.style.removeProperty('--lean');
  };
  return { update, release };
}
const unit = (v: number[]) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const cross = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

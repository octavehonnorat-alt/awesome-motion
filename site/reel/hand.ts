// A pointer made of events, for the films: only what is in front is touched, and it is touched the way a visitor would.
import { clamp } from 'tachyscope';
export type Act = 'down' | 'up' | 'click' | ((el: HTMLElement) => void);
/** Seconds after the piece arrives, place on the piece from 0 to 1, and what happens there. */
export type Move = [t: number, u: number, v: number, act?: Act];
export const pick = (value: string) => (el: HTMLElement) => { const i = el.querySelector('input')!; i.value = value; i.dispatchEvent(new Event('input', { bubbles: true })); };
export const smooth = (u: number) => { u = clamp(u, 0, 1); return u * u * u * (u * (u * 6 - 15) + 10); };
export const ARROW = '<svg id="hand" viewBox="0 0 58 66"><path d="M8 5 8 49 19 39 27 59 37 55 29 36 45 35Z" transform="translate(3 4)" fill="#5b1018" opacity=".35"/><path d="M8 5 8 49 19 39 27 59 37 55 29 36 45 35Z" fill="#fffaf0" stroke="#5b1018" stroke-width="4.5" stroke-linejoin="round"/></svg>';
export function pointer(node: HTMLElement | SVGElement, x: number, y: number) {
  const me = { x, y, vx: 0, vy: 0, on: 0, over: [] as Element[] }, send = (n: Element, type: string, bubbles = true) => n.dispatchEvent(new PointerEvent(type, { clientX: me.x, clientY: me.y, bubbles, cancelable: true, pointerType: 'mouse', pointerId: 1 }));
  const touch = (n: Element | null) => { const now: Element[] = []; for (let e = n; e && e !== document.body; e = e.parentElement) now.push(e); for (const e of me.over) if (!now.includes(e)) send(e, 'pointerleave', false); for (const e of [...now].reverse()) if (!me.over.includes(e)) send(e, 'pointerenter', false); me.over = now; if (n) send(n, 'pointermove'); };
  return {
    /** `l` is the time since the piece arrived. Without a piece the pointer leaves by the bottom. */
    step(dt: number, l: number, el: HTMLElement | null, moves: Move[], done: Set<string>, tag: string) {
      let gx = innerWidth * 0.86, gy = innerHeight * 1.14; if (el) { let a = moves[0]; for (const m of moves) if (l >= m[0]) a = m; const b = moves[moves.indexOf(a) + 1] ?? a, q = a === b || l < a[0] ? 0 : smooth((l - a[0]) / (b[0] - a[0])), r = el.getBoundingClientRect(); gx = r.left + r.width * (a[1] + (b[1] - a[1]) * q); gy = r.top + r.height * (a[2] + (b[2] - a[2]) * q); }
      const k = el && l > 0 ? 900 : el ? 260 : 90, h = dt / 4; for (let j = 0; j < 4; j++) { me.vx += ((gx - me.x) * k - me.vx * Math.sqrt(k) * 1.8) * h; me.vy += ((gy - me.y) * k - me.vy * Math.sqrt(k) * 1.8) * h; me.x += me.vx * h; me.y += me.vy * h; }
      let press = 0; if (el && l >= -0.1) { const at = document.elementFromPoint(me.x, me.y), hit = at && el.parentElement!.contains(at) ? at : el; touch(hit); let held = false; for (const m of moves) { const id = `${tag}:${m[0]}`; if (m[3] === 'down' && l >= m[0]) held = true; if (m[3] === 'up' && l >= m[0]) held = false; if (m[3] && l >= m[0] && !done.has(id)) { done.add(id); if (typeof m[3] === 'function') m[3](el); else if (m[3] === 'click') { send(hit, 'pointerdown'); send(hit, 'pointerup'); (hit as HTMLElement).click?.(); } else send(hit, `pointer${m[3]}`); } if (m[3] && Math.abs(l - m[0]) < 0.1) press = 1; } if (held) press = 1; } else if (me.over.length) touch(null);
      me.on += (press - me.on) * Math.min(1, dt * 24); node.style.transform = `translate(${(me.x - 8).toFixed(1)}px,${(me.y - 5).toFixed(1)}px) scale(${(1 - me.on * 0.16).toFixed(3)}) rotate(${clamp(me.vx * 0.006, -14, 14).toFixed(1)}deg)`;
    },
  };
}

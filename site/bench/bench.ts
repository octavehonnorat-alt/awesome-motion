// A bare page for the measuring tools: /bench/?ids=ticket,jelly&cols=4&h=300
import '@fontsource/hanken-grotesk/latin-400.css'; import '@fontsource/hanken-grotesk/latin-500.css'; import '@fontsource/hanken-grotesk/latin-700.css'; import '@fontsource/hanken-grotesk/latin-800.css'; import '@fontsource/shrikhand/latin-400.css';
import { clock } from 'tachyscope';
import { load, registry } from '@tachyscope/elements/registry';
const q = new URLSearchParams(location.search), ids = (q.get('ids') ?? '').split(',').filter(Boolean);
const list = registry.filter((m) => !ids.length || ids.includes(m.id) || ids.includes(m.kind)).sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id));
for (const k of ['cols', 'h', 'type']) if (q.get(k)) document.body.style.setProperty(`--${k}`, q.get(k) + (k === 'cols' ? '' : 'px'));
await document.fonts.load('800 18px "Hanken Grotesk"');
const make = async () => Promise.all(list.map(async (m) => {
  const mount = (await load[m.id]()).default, set = document.createElement('div'), box = document.createElement('div'), n = parseInt(m.paper.slice(1), 16);
  set.className = 'set'; set.dataset.id = m.id; set.dataset.kind = m.kind; box.className = 'sample'; box.innerHTML = m.sample; set.style.background = m.paper; if (((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) < 120) set.style.color = '#fbeee0'; set.append(box); document.body.append(set);
  try { return mount(box.firstElementChild as HTMLElement); } catch (e) { console.error(m.id, e); return null; }
}));
/** What a visitor would do with this element: type in it, choose something, open it, or just click. */
function act(t: HTMLElement) {
  const area = t.querySelector('textarea'), file = t.querySelector('input[type=file]'), links = t.matches('nav') && !t.querySelector('button, summary') ? t.querySelectorAll('a') : t.querySelectorAll('[role=button]');
  if (area) { area.focus(); area.value = 'Two towels, please, and the good soap. The one that smells of lemons, not the other. '.repeat(3).slice(0, area.maxLength > 0 ? area.maxLength : 80); area.dispatchEvent(new Event('input', { bubbles: true })); return; }
  if (file) { (bench.live.find((h) => h?.element === t) as { take?(name: string): void } | undefined)?.take?.('holiday.jpg'); return; }
  if (links.length > 2 && !t.querySelector('input')) { const a = links[links.length - 2] as HTMLElement; a.dispatchEvent(new PointerEvent('pointerenter')); a.click(); return; }
  const text = t.querySelector<HTMLInputElement>('input:not([type=checkbox],[type=radio],[type=range])');
  if (text) { const pass = t.querySelector<HTMLInputElement>('input[type=password]'), i = pass ?? text; i.focus(); i.value = i.type === 'number' ? '5' : i.type === 'color' ? '#c3202f' : i.type === 'email' ? 'sam@example.com' : i.type === 'password' ? 'Velvet!9tape' : i.maxLength > 0 ? '48213' : 'Marguerite'; i.dispatchEvent(new Event('input', { bubbles: true })); return; }
  (t.querySelector<HTMLElement>('summary, button, input[type=checkbox], label:last-of-type > input[type=radio]') ?? t).click();
}
const bench = { list, clock, live: await make(), make, clear() { for (const h of bench.live) h?.dispose(); document.querySelectorAll('.set').forEach((n) => n.remove()); bench.live = []; },
  send(type: string, x = 0.7, y = 0.5) { for (const h of bench.live) { if (!h) continue; const t = h.element, r = t.getBoundingClientRect(); if (type === 'click') act(t); else t.dispatchEvent(new PointerEvent(type, { clientX: r.left + r.width * x, clientY: r.top + r.height * y, bubbles: !/enter|leave/.test(type), pointerType: 'mouse' })); } } };
Object.assign(window, { bench });

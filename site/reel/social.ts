// The picture shown when somebody shares a link, 1280 by 640. `sh tools/media.sh social` films it. Every object is the real element.
import '@fontsource/hanken-grotesk/latin-500.css'; import '@fontsource/hanken-grotesk/latin-800.css';
import { load, registry } from '@tachyscope/elements/registry';

/** Element, centre, size (the box of an object, the width of a switch, the text of a button), and its options. The last flag puts it in front of the title. */
const THINGS: [id: string, x: number, y: number, size: number, options?: Record<string, string | number>, front?: boolean][] = [
  ['liquid-knot', 160, 118, 380, { finish: '#8f6bff' }],
  ['studio-headset', 490, 108, 290],
  ['doughnut', 760, 112, 250],
  ['rangefinder', 1070, 132, 380],
  ['macro-pad', 150, 520, 350, {}, true],
  ['field-watch', 1130, 522, 360, {}, true],
  ['day-night', 466, 546, 250],
  ['rocket-badge', 794, 545, 40],
];
await document.fonts.load('800 200px "Hanken Grotesk"');
for (const [id, x, y, size, options, front] of THINGS) {
  const m = registry.find((e) => e.id === id)!, box = document.createElement('div'); box.className = 'thing'; box.innerHTML = m.sample; box.style.cssText = `left:${x}px;top:${y}px`;
  const el = box.firstElementChild as HTMLElement; if (m.kind === 'button') box.style.fontSize = `${size}px`; else { el.style.width = `${size}px`; el.style.height = `${m.kind === 'toggle' ? size * 0.46 : size}px`; } document.querySelector(front ? '#front' : '#back')!.append(box); (await load[id]()).default(el, options);
}
Object.assign(window, { reel: { T: 2, fresh: true, seek() {} } });

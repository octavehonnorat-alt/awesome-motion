// node tools/contrast.mjs [url] [out.json] [picture.png]   Contrast of the sequin headline against the cloth around it, from pixels, at 1920 x 1080.
import fs from 'node:fs'; import { chromium } from 'playwright-core';
const [url = 'http://localhost:5201/', out, pic] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); await p.goto(url); await p.waitForFunction(() => window.hero?.mode === 'live'); await p.waitForTimeout(3500);
const shot = await p.screenshot({ type: 'png', ...(pic ? { path: pic } : {}) });
const res = await p.evaluate(async (d) => {
  const img = await createImageBitmap(await (await fetch(d)).blob()), c = new OffscreenCanvas(610, 310), x = c.getContext('2d'); x.drawImage(img, 60, 200, 1220, 620, 0, 0, 610, 310); // half size: about what the eye merges
  const a = x.getImageData(0, 0, 610, 310).data, f = (v) => ((v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4), ink = [], cloth = [];
  for (let i = 0; i < a.length; i += 4) { const [r, g, l] = [a[i], a[i + 1], a[i + 2]], L = .2126 * f(r) + .7152 * f(g) + .0722 * f(l), lo = Math.min(r, g, l), hi = Math.max(r, g, l); if (lo > 105 && hi - lo < 42) ink.push(L); else if (r > 1.6 * Math.max(g, l)) cloth.push(L); }
  const q = (v, k) => v.sort((m, n) => m - n)[Math.floor(v.length * k)], R = (m, n) => +((m + .05) / (n + .05)).toFixed(1);
  return { 'typical letter on typical cloth': R(q(ink, .5), q(cloth, .5)), 'typical letter on the brightest tenth of the cloth': R(q(ink, .5), q(cloth, .9)), 'dim letter on typical cloth': R(q(ink, .1), q(cloth, .5)) };
}, 'data:image/png;base64,' + shot.toString('base64'));
await b.close(); console.log(res); if (out) fs.writeFileSync(out, JSON.stringify({ date: new Date().toISOString(), target: 'WCAG 2.2 large text, 3:1', ...res }, null, 1));

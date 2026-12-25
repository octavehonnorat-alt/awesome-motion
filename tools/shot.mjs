// node tools/shot.mjs '<json>'  Captures in the installed Google Chrome with its real GPU.
// { path, out, w, h, dpr, mobile, reduced, init: 'script run before the page', steps: [{wait, scroll, move:[x,y,x2,y2,n], tap:[x,y], down, up, key, eval, shot:name}] }
import { chromium } from 'playwright-core'; import fs from 'node:fs';
const jobs = [].concat(JSON.parse(process.argv[2])), b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
await Promise.all(jobs.map(async (j) => {
  const c = await b.newContext({ viewport: { width: j.w ?? 1440, height: j.h ?? 900 }, deviceScaleFactor: j.dpr ?? 1, isMobile: !!j.mobile, hasTouch: !!j.mobile, reducedMotion: j.reduced ? 'reduce' : 'no-preference' });
  if (j.init) await c.addInitScript(j.init);
  const p = await c.newPage(), out = j.out ?? 'captures/tmp'; fs.mkdirSync(out, { recursive: true });
  p.on('pageerror', (e) => console.log('PAGEERROR', e.message)); p.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.log(m.type().toUpperCase(), m.text()));
  await p.goto(`${j.base ?? 'http://localhost:5199'}${j.path ?? '/'}`); if (!j.raw) await p.waitForFunction(() => !['loading', undefined].includes(document.querySelector('[data-tachyscope]')?.dataset.tachyscope), null, { timeout: 15000 }).catch(() => console.log('TIMEOUT waiting for a stage'));
  for (const s of j.steps ?? [{ wait: 2500, shot: 'shot' }]) {
    if (s.scroll !== undefined) await p.evaluate((y) => scrollTo({ top: y <= 1 ? y * (document.documentElement.scrollHeight - innerHeight) : y, behavior: 'instant' }), s.scroll);
    if (s.move) { const [x, y, x2, y2, n = 30] = s.move; await p.mouse.move(x, y); for (let i = 1; i <= n; i++) { await p.mouse.move(x + (x2 - x) * i / n, y + (y2 - y) * i / n); await p.waitForTimeout(8); } }
    if (s.tap) await p.touchscreen.tap(...s.tap); if (s.down) await p.mouse.down(); if (s.up) await p.mouse.up(); if (s.key) await p.keyboard.press(s.key);
    if (s.wait) await p.waitForTimeout(s.wait); if (s.eval) console.log(JSON.stringify(await p.evaluate(s.eval))); if (s.shot) await p.screenshot({ path: `${out}/${s.shot}.png` });
  }
  await c.close();
})); await b.close();

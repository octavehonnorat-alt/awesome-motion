// node tools/resilience.mjs [site folder] [out.json]   Everything that can go wrong around the headline, checked on pixels. Build the site first.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { chromium } from 'playwright-core'; import { silver } from './headline.mjs';
const [root = 'dist/site', out] = process.argv.slice(2), T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const wide = { width: 1280, height: 720 }, tall = { width: 390, height: 844 };
const lose = (p, ms = 400) => p.evaluate((ms) => { const x = hero.stage.gl.getExtension('WEBGL_lose_context'); x.loseContext(); setTimeout(() => x.restoreContext(), ms); }, ms);
const cases = {
  'plain visit': {}, 'text written before the stage is ready': { early: true },
  'window made smaller': { then: async (p) => { await p.setViewportSize({ width: 1000, height: 640 }); } }, 'window made larger': { then: async (p) => { await p.setViewportSize({ width: 1600, height: 900 }); } },
  'phone turned to landscape': { view: tall, then: async (p) => { await p.setViewportSize({ width: 844, height: 390 }); } },
  'font 1.5 s late': { font: 1500 }, 'font never answers': { font: 1e9 }, 'font is a 404': { font: -1 },
  'context lost before the opening stroke': { at: 100, then: lose, settle: 3500 }, 'context lost during the opening stroke': { at: 1100, then: lose, settle: 3500 }, 'context lost after it': { then: lose, settle: 3000 },
  'resized while the context is lost': { then: async (p) => { await lose(p, 900); await p.setViewportSize({ width: 1000, height: 640 }); }, settle: 3500 },
  'unmounted and mounted again': { then: async (p) => { await p.evaluate(() => { hero.dispose(); window.hero = mount(); }); }, settle: 3200 },
  'covered, then back to the top': { then: async (p) => { await p.evaluate(() => scrollTo(0, innerHeight * 1.8)); await p.waitForTimeout(700); await p.evaluate(() => scrollTo(0, 0)); }, settle: 1500 },
};
const res = {}, queue = Object.entries(cases);
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
await Promise.all([0, 1, 2, 3].map(async () => { for (let job; (job = queue.shift());) {
  const [name, { view = wide, font = 0, early, at = 3000, then, settle = 1000 }] = job, errors = [];
  const srv = http.createServer(async (q, s) => { const f = path.join(root, new URL(q.url, 'http://x').pathname.replace(/\/$/, '/index.html')), w = f.endsWith('.woff2'); if ((w && font < 0) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); } if (w && font) await new Promise((r) => setTimeout(r, Math.min(font, 60000)).unref()); s.writeHead(200, { 'content-type': T[path.extname(f)] ?? 'x/y' }); s.end(fs.readFileSync(f)); }).listen(0);
  const c = await b.newContext({ viewport: view }), p = await c.newPage(); p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && errors.push(m.text()));
  if (early) await p.addInitScript(() => { let h; Object.defineProperty(window, 'hero', { configurable: true, get: () => h, set(v) { h = v; v.write('Hands\non'); } }); });
  await p.goto(`http://localhost:${srv.address().port}/`, { waitUntil: 'commit' }); await p.waitForFunction(() => window.hero?.mode === 'live', null, { timeout: 15000, polling: 20 });
  await p.waitForTimeout(at); if (then) { await then(p); await p.waitForTimeout(settle); }
  const s = await silver(p), mode = await p.evaluate(() => hero.mode); res[name] = { ok: s > 5 && mode === 'live' && !errors.length, silver: s, mode, errors }; await c.close(); srv.closeAllConnections(); srv.close();
} }));
await b.close();
for (const n of Object.keys(cases)) console.log(res[n].ok ? 'ok  ' : 'FAIL', n, `${res[n].silver} %`, res[n].mode, res[n].errors.join(' / '));
if (out) fs.writeFileSync(out, JSON.stringify({ date: new Date().toISOString(), browser: 'Chrome', note: 'share of the picture, label excluded, that is silver sequins; under 5 % the headline is missing', cases: Object.fromEntries(Object.keys(cases).map((n) => [n, res[n]])) }, null, 1));
process.exit(Object.values(res).every((r) => r.ok) ? 0 : 1);

// node tools/look.mjs ids=a,b,c [out=file] [cols=8] [h=240] [w=1920] [hold=0] [times=100,300,700,1400] [dpr=1] [reduced=1] [clicks=1]
// A contact sheet: at rest, under the pointer, then after a click. One strip per moment. Real Chrome, real GPU.
import { chromium } from 'playwright-core'; import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const a = Object.fromEntries(process.argv.slice(2).map((s) => s.split(/=(.*)/s))), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'look-')), cols = +(a.cols ?? 8), W = +(a.w ?? 1920), h = +(a.h ?? 240), rows = Math.ceil(a.ids.split(',').length / cols);
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: W, height: h * rows }, deviceScaleFactor: +(a.dpr ?? 1), reducedMotion: a.reduced ? 'reduce' : 'no-preference' });
p.on('pageerror', (e) => console.log('PAGEERROR', e.message)); p.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.log(m.type().toUpperCase(), m.text().slice(0, 900)));
await p.goto(`${a.base ?? 'http://localhost:5201'}/bench/?ids=${a.ids}&cols=${cols}&h=${h}&type=${a.type ?? 70}`); await p.waitForFunction(() => window.bench, null, { timeout: 6000 });
const c = await p.context().newCDPSession(p), files = [], shot = async () => { const f = `${dir}/${files.length}.png`; files.push(f); fs.writeFileSync(f, Buffer.from((await c.send('Page.captureScreenshot', { format: 'png' })).data, 'base64')); }, send = (t, x, y) => p.evaluate(([t, x, y]) => window.bench.send(t, x, y), [t, x, y]);
if (a.set) await p.evaluate((q) => { for (const l of window.bench.live) for (const [k, v] of q) l?.set({ [k]: isNaN(+v) ? v : +v }); }, a.set.split(',').map((q) => q.split(':')));
await p.waitForTimeout(+(a.rest ?? 900)); await shot();
if (!a.passive) { await send('pointerenter', 0.3, 0.5); for (let i = 0; i < 8; i++) { await send('pointermove', 0.3 + i * 0.05, 0.5); await p.waitForTimeout(16); } await p.waitForTimeout(260); await shot(); await send('pointerdown', 0.7, 0.5); if (a.hold) { for (const t of a.hold.split(',')) { await p.waitForTimeout(+t); await shot(); } } else await p.waitForTimeout(70); await send('pointerup', 0.7, 0.5); await send('click'); }
let was = 0; const t0 = Date.now(); for (const t of (a.times ?? '100,300,700,1400').split(',')) { await p.waitForTimeout(Math.max(0, +t - (Date.now() - t0))); await shot(); was = t; }
console.log('awake after', was, 'ms:', await p.evaluate(() => window.bench.clock.awake)); await b.close();
const out = a.out ?? 'captures/tmp/look.png'; fs.mkdirSync(path.dirname(out), { recursive: true });
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...files.flatMap((f) => ['-i', f]), '-filter_complex', `${files.map((_, i) => `[${i}]`).join('')}vstack=inputs=${files.length}`, out]); fs.rmSync(dir, { recursive: true }); console.log(out);

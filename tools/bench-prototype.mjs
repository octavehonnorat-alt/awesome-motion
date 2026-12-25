// node tools/bench-prototype.mjs <fullscreen|instanced>   Runs in the installed Google Chrome, headed, so the GPU is real.
import { chromium } from 'playwright-core'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const which = process.argv[2] ?? 'instanced', root = path.resolve('prototypes', which);
const srv = http.createServer((q, s) => { const f = path.join(root, new URL(q.url, 'http://x').pathname.replace(/\/$/, '/index.html')); if (!f.startsWith(root) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : 'text/html' }); s.end(fs.readFileSync(f)); }).listen(0);
const cases = which === 'fullscreen' ? [['w=1920&h=1080'], ['w=3840&h=2160']] : [['n=26000'], ['n=100000'], ['n=400000&frames=200']], port = srv.address().port, res = [];
const b = await chromium.launch({ channel: 'chrome', headless: false, args: ['--window-size=1960,1200', '--enable-dawn-features=allow_unsafe_apis,disable_timestamp_query_conversion', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] });
for (let round = 0; round < 3; round++) for (const [q] of cases) for (const api of ['webgl2', 'webgpu']) {
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.error(api, e.message)); p.on('console', m => m.type() === 'error' && console.error(api, m.text()));
  await p.goto(`http://localhost:${port}/?api=${api}&${q}`); await p.waitForFunction(() => window.__result, null, { timeout: 60000 }); const r = await p.evaluate(() => window.__result); res.push({ round, ...r });
  console.log(r.api, r.n ?? r.size, 'init', r.initMs, 'gpu p50/p95', r.gpuMs?.p50, r.gpuMs?.p95, 'cpu p50/p95', r.cpuMs.p50, r.cpuMs.p95, 'frame p95', r.frameMs.p95); if (!round) await p.screenshot({ path: path.join(root, `${api}.png`) }); await p.close();
}
fs.writeFileSync(path.join(root, 'results.json'), JSON.stringify(res, null, 1)); await b.close(); srv.close();

// node tools/measure.mjs <fps|load|life> [out.json]   Measures the built site (dist/site) in the installed Google Chrome on its real GPU.
import { chromium } from 'playwright-core'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const mode = process.argv[2] ?? 'fps', out = process.argv[3], root = path.resolve('dist/site');
const type = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const srv = http.createServer((q, s) => { const f = path.join(root, new URL(q.url, 'http://x').pathname.replace(/\/$/, '/index.html')), e = path.extname(f); if (!f.startsWith(root) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); } const b = fs.readFileSync(f), z = ['.html', '.js', '.css'].includes(e); s.writeHead(200, { 'content-type': type[e] ?? 'application/octet-stream', ...(z ? { 'content-encoding': 'br' } : {}) }); s.end(z ? zlib.brotliCompressSync(b) : b); }).listen(0);
const url = `http://localhost:${srv.address().port}/`, pct = (a, p) => +[...a].sort((x, y) => x - y)[Math.min(a.length - 1, Math.floor(a.length * p))].toFixed(2);
const launch = (extra = []) => chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-precise-memory-info', '--js-flags=--expose-gc', ...extra] });
const live = (p) => p.waitForFunction(() => window.hero?.mode === 'live', null, { timeout: 20000 });
const res = { mode, date: new Date().toISOString() };
if (mode === 'fps') {
  // Two views of the same three activities, at 1920 x 1080 and pixel ratio 1 unless told otherwise: measure.mjs fps out.json 1470x956@2
  // cost: the hero drawn frame by frame, waiting for the GPU to finish each one. Main thread and GPU added together.
  // display: what requestAnimationFrame reports at the refresh rate of the screen, governor on.
  const size = process.argv[4] ?? '1920x1080@1', [W0, H0, K0] = size.split(/[x@]/).map(Number);
  const b = await launch(), p = await b.newPage({ viewport: { width: W0, height: H0 }, deviceScaleFactor: K0 }); res.browser = b.version(); res.viewport = size;
  await p.addInitScript(() => { window.long = []; new PerformanceObserver((l) => l.getEntries().forEach((e) => window.long.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ type: 'longtask', buffered: true }); });
  await p.goto(url); await live(p); await p.waitForTimeout(2800);
  const r = await p.evaluate(async () => {
    const st = hero.stage, gl = st.gl, px = new Uint8Array(4), host = document.querySelector('.pt-over'), H = st.height * 1.7, sort = (a) => a.sort((x, y) => x - y), pct = (a, q) => +a[Math.min(a.length - 1, Math.floor(a.length * q))].toFixed(2);
    const acts = {
      breathing: () => {},
      stroking: (t) => host.dispatchEvent(new PointerEvent('pointermove', { clientX: innerWidth * (.47 + .39 * Math.sin(t * 2.1)), clientY: innerHeight * (.5 + .39 * Math.sin(t * 5.3)), pointerType: 'mouse', bubbles: true })),
      unzipping: (t) => scrollTo({ top: H * (0.5 - 0.5 * Math.cos(t * 2.1)), behavior: 'instant' }),
    };
    const loaded = performance.now(), out = { gpu: gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL), sequins: hero.sequins.count, canvas: [st.canvas.width, st.canvas.height], cost: {}, display: {} };
    for (const k in acts) {
      const gaps = [], q0 = st.quality; let l = 0, t0 = 0;
      await new Promise((ok) => { const f = (n) => { t0 ||= n; if (l) gaps.push(n - l); l = n; acts[k]((n - t0) / 1000); n - t0 < 5000 ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(f); });
      sort(gaps); out.display[k] = { frames: gaps.length, p50: pct(gaps, .5), p95: pct(gaps, .95), p99: pct(gaps, .99), missed: gaps.filter((g) => g > 25).length, quality: [q0, st.quality] }; scrollTo({ top: 0, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 700));
    }
    out.longTasksAfterLoad = long.filter(([t]) => t > loaded); out.longTasksDuringLoad = long.filter(([t]) => t <= loaded);
    st.quality = 1; st.measure(); st.govern = () => {}; const go = st.schedule; st.schedule = () => {}; cancelAnimationFrame(st.raf); st.raf = 0; st.tick(1 / 60);
    for (const k in acts) {
      const cost = [], js = [];
      for (let i = 0; i < 300; i++) { acts[k](i / 60); if (i % 10 === 0) await new Promise((r) => setTimeout(r)); const a = performance.now(); st.dirty = true; st.tick(1 / 60); const c = performance.now(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); js.push(c - a); cost.push(performance.now() - a); }
      const per30 = Array.from({ length: 10 }, (_, j) => +(cost.slice(j * 30, j * 30 + 30).reduce((a, b) => a + b, 0) / 30).toFixed(1));
      sort(cost); sort(js); out.cost[k] = { per30, frames: cost.length, p50: pct(cost, .5), p95: pct(cost, .95), p99: pct(cost, .99), mainThreadP95: pct(js, .95) }; scrollTo({ top: 0, behavior: 'instant' });
    }
    return out;
  });
  Object.assign(res, r); await b.close();
} else if (mode === 'load') {
  const b = await launch(); res.browser = b.version(); res.runs = [];
  for (let i = 0; i < 3; i++) {
    const c = await b.newContext({ viewport: { width: 1920, height: 1080 } }), p = await c.newPage(), s = await c.newCDPSession(p); let bytes = 0; const files = [];
    await s.send('Network.enable'); s.on('Network.loadingFinished', (e) => { bytes += e.encodedDataLength; files.push(Math.round(e.encodedDataLength / 102.4) / 10); });
    await s.send('Network.setCacheDisabled', { cacheDisabled: true }); await s.send('Network.emulateNetworkConditions', { offline: false, latency: 165, downloadThroughput: 9e6 / 8, uploadThroughput: 1.5e6 / 8 });
    await p.addInitScript(() => { new MutationObserver(() => { const m = document.querySelector('#hero')?.dataset.mode; if (m && !window.tLive) window.tLive = performance.now(); }).observe(document, { subtree: true, attributes: true, childList: true }); });
    await p.goto(url); await live(p); const written = await p.waitForFunction(() => { const q = hero.sequins; let n = 0, m = 0; for (let i = 0; i < q.count; i++) { n += q.base[i]; m += q.base[i] && q.x[i] > .5 ? 1 : 0; } return n && m >= n * .99 ? Math.round(performance.now()) : 0; }).then((h) => h.jsonValue()); await p.waitForTimeout(500);
    res.runs.push(await p.evaluate(() => ({ firstPaint: Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? -1), heroLive: Math.round(tLive) })).then((r) => ({ ...r, headlineWritten: written, kilobytes: Math.round(bytes / 1024), files }))); await c.close();
  }
  await b.close();
} else {
  const b = await launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } }), s = await p.context().newCDPSession(p); const errors = []; res.browser = b.version();
  p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => ['error', 'warning'].includes(m.type()) && errors.push(m.text()));
  await p.goto(url); await live(p); await p.waitForTimeout(2600);
  const frames = () => p.evaluate(() => hero.stage.stats.frames), grew = async (ms) => { const a = await frames(); await p.waitForTimeout(ms); return (await frames()) - a; };
  res.framesPerSecondVisible = await grew(1000);
  await p.evaluate(() => scrollTo({ top: 1e6, behavior: 'instant' })); await p.waitForTimeout(2500); res.framesPerSecondCovered = await grew(1000);
  res.kitFramesAtRest = await p.evaluate(async () => { const k = kit(), a = [k.sequins.stage.stats.frames, k.zip.stage.stats.frames]; await new Promise((r) => setTimeout(r, 1000)); return [k.sequins.stage.stats.frames - a[0], k.zip.stage.stats.frames - a[1]]; });
  await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await p.waitForTimeout(800); res.framesPerSecondBack = await grew(1000);
  // Ten mounts and unmounts of the whole hero, reading live objects after a forced collection.
  const count = async () => { await p.evaluate(() => { gc(); gc(); }); await p.waitForTimeout(250); const m = (await s.send('Performance.getMetrics')).metrics, g = (n) => m.find((x) => x.name === n)?.value; return { heapMB: +(g('JSHeapUsedSize') / 1048576).toFixed(2), nodes: g('Nodes'), listeners: g('JSEventListeners'), canvases: await p.evaluate(() => document.querySelectorAll('#hero .pt-over > canvas').length) }; };
  await s.send('Performance.enable'); await p.evaluate(() => hero.dispose()); await p.waitForTimeout(300);
  const cycle = () => p.evaluate(async () => { const h = mount(); await h.stage.ready; await new Promise((r) => setTimeout(r, 700)); h.dispose(); await new Promise((r) => setTimeout(r, 60)); });
  await cycle(); res.baseline = await count(); for (let i = 0; i < 10; i++) await cycle(); res.afterTen = await count(); res.errors = errors; await b.close();
}
srv.close(); const text = JSON.stringify(res, null, 1); if (out) { fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, text); } console.log(text.replace(/\n\s+(?=[\d\]])/g, ' '));

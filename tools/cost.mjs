// node tools/cost.mjs   Where a frame goes: full cost of a synchronous frame (CPU + GPU) with one part removed at a time.
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); await p.goto(process.argv[2] ?? 'http://localhost:5201/'); await p.waitForFunction(() => window.hero?.mode === 'live'); await p.waitForTimeout(2600);
console.log(await p.evaluate(async () => {
  const st = hero.stage, gl = st.gl, px = new Uint8Array(4), L = [...st.opts.layers], out = {}; st.hold(true); st.govern = () => {};
  const run = (n = 36) => { const t = []; for (let i = 0; i < n; i++) { const a = performance.now(); st.dirty = true; st.tick(1 / 60); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); t.push(performance.now() - a); } t.sort((x, y) => x - y); return `${t[n >> 1].toFixed(1)} / ${t[Math.floor(n * .95)].toFixed(1)}`; };
  const name = (l) => l.constructor.name, without = (f) => { st.opts.layers = L.filter((l) => !f(l)); const r = run(); st.opts.layers = L; return r; };
  run(20); out['all (p50 / p95 ms)'] = run();
  const g = hero.sequins.params.glints; hero.sequins.params.glints = 0; out['no glints'] = run(); hero.sequins.params.glints = g;
  out['no zip'] = without((l) => l === hero.zip); out['no sequins'] = without((l) => l === hero.sequins);
  out['no backing cloth'] = without((l) => l.shade && l !== hero.zip); out['nothing but post'] = without(() => true);
  const q = st.quality; st.quality = .5; st.measure(); out['half resolution'] = run(); st.quality = q; st.measure();
  out['all again'] = run(); return out;
})); await b.close();

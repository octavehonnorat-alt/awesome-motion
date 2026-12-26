// node tools/site-test.mjs [url]   Tests the built site as a visitor and as a customer:
// the pages load without errors, and every module works from a plain HTML page on another origin. With a url, tests that site instead of dist/site.
import { chromium } from 'playwright-core'; import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path';
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', webp: 'image/webp', json: 'application/json', woff2: 'font/woff2', woff: 'font/woff', txt: 'text/plain; charset=utf-8' };
const site = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]).replace(/^\/awesome-motion\//, ''), f = path.join('dist/site', u.endsWith('/') || !u ? `${u}index.html` : u); if (!q.url.startsWith('/awesome-motion/') || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPES[f.split('.').pop()] ?? 'application/octet-stream', 'access-control-allow-origin': '*' }); fs.createReadStream(f).pipe(r); }).listen(0);
let pasted = ''; const plain = http.createServer((q, r) => { r.writeHead(200, { 'content-type': 'text/html' }); r.end(`<!doctype html><html><head><meta charset="utf-8"><link rel="icon" href="data:,"></head><body>${q.url === '/pasted' ? pasted : ''}</body></html>`); }).listen(0);
const base = process.argv[2] ?? `http://localhost:${site.address().port}/awesome-motion/`, shop = `http://localhost:${plain.address().port}`, bad = [];
const b = await chromium.launch({ channel: 'chrome', executablePath: process.env.CHROME_PATH, headless: true, args: [...(process.platform === 'darwin' ? ['--use-angle=metal'] : []), '--enable-gpu', '--ignore-gpu-blocklist'] }), c = await b.newContext({ viewport: { width: 1440, height: 900 } });
// Readback stalls are expected when WebGL is emulated in software. Still report
// them, and keep treating driver warnings on hardware as test failures.
const probe = await c.newPage();
const renderer = await probe.evaluate(() => {
  const gl = document.createElement('canvas').getContext('webgl2');
  const ext = gl?.getExtension('WEBGL_debug_renderer_info');
  return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'unknown';
});
await probe.close();
console.log('Renderer:',renderer);
const open = async (url, tag) => {
  const p = await c.newPage();
  const label = () => p.testLabel || tag;
  p.on('pageerror', e => bad.push(`${label()} error ${e.message}`));
  p.on('console', m => {
    if (!['error','warning'].includes(m.type())) return;
    const message = `${label()} ${m.type()} ${m.text()} ${m.location().url}`;
    if (m.type() === 'warning' && /SwiftShader/i.test(renderer) && /GL Driver Message .*GPU stall due to ReadPixels/.test(m.text())) {
      console.warn(message);
    } else bad.push(message);
  });
  p.on('response', r => r.status() >= 400 && bad.push(`${label()} ${r.status()} ${r.url()}`));
  await p.goto(url);
  return p;
};
const home = await open(base, 'home'), list = await home.waitForFunction(() => window.registry?.map(({ id, kind, sample }) => ({ id, kind, sample }))).then((h) => h.jsonValue());
await home.waitForFunction(() => document.querySelectorAll('.garden [data-ts]').length === 3, null, { timeout: 15000 }).catch(() => bad.push('home: a banner element never arrived'));
for (let y = 0, H = await home.evaluate(() => document.documentElement.scrollHeight); y < H; y += 1500) { await home.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await home.waitForTimeout(process.argv[2] ? 260 : 90); }
await home.close();

// Filter, bookmark and reopen an element after a reload.
console.log('Verifying bookmarks and hero templates');
const gallery = await open(base, 'gallery');
await gallery.emulateMedia({reducedMotion:'reduce'});
await gallery.setViewportSize({width:980,height:660});
await gallery.locator('.kinds [data-kind=button]').click();
await gallery.fill('#find','ticket');
await gallery.locator('[data-id=ticket] .save').click();
await gallery.locator('.pages [href="#saved"]').click();
await gallery.waitForSelector('[data-view=saved]');
await gallery.reload();
await gallery.locator('[data-id=ticket] .name').click();
await gallery.waitForSelector('#sheet[open] [data-ts=ticket]');
await gallery.locator('#sheet .close').click();
await gallery.locator('.pages [href="#heroes"]').click();
await gallery.waitForSelector('[data-kind=hero].cell');
const templates = await gallery.evaluate(() => window.heroes.map(h => h.id));
if (templates.length !== 60 || new Set(templates).size !== 60) bad.push('Expected 60 distinct hero templates');
for (const [category, expected] of [['3d',12], ['apple',2], ['all',templates.length]]) {
  await gallery.locator(`.kinds [data-kind="${category}"]`).click();
  if (await gallery.locator('.cell').count() !== expected) bad.push('Unexpected hero count for '+category);
}
// Use a fresh document for every copy and export, reusing one browser tab.
// Keep WebGL still during layout checks, particularly on software renderers.
const demo = await open(shop,'demo');
await demo.emulateMedia({reducedMotion:'reduce'});
await demo.setViewportSize({width:390,height:900});
const loadDemo = async (label, html) => {
  demo.testLabel = label;
  pasted = html;
  await demo.goto(shop+'/pasted');
  await demo.waitForSelector('.mh-visual [data-ts]', {timeout:30000}).catch(e => {
    throw Error(label + ': ' + (bad.at(-1) ?? e.message));
  });
};
for (const id of templates) {
  console.log('Testing hero',id);
  await gallery.locator(`[data-id="${id}"] .name`).click();
  await gallery.waitForSelector(`#example [data-design="${id}"] .mh-copy [data-ts]`);
  const exported = await gallery.evaluate(async () => (await fetch(document.querySelector('#preview [download]').href)).text());
  if (/<script [^>]*src=|\bimport .+ from ['"]/.test(exported)) bad.push(id + ' is not standalone');
  const copied = await gallery.locator('#preview code').textContent();
  await gallery.locator('#preview .close').click();
  await loadDemo('copied '+id, copied);
  await loadDemo(id, exported);
  if (await demo.locator('[data-group="Product"]').count()) {
    const model = demo.locator('.mh-visual button');
    await model.press('ArrowRight');
    await model.press('Home');
    const finish = demo.locator('[data-finish]').last();
    await finish.click();
    if (await finish.getAttribute('aria-pressed') !== 'true' || await demo.locator('[data-finish][aria-pressed=true]').count() !== 1) bad.push(id+' could not select finish');
  }
  await demo.locator('.mh-copy button').click();
  if (!await demo.isVisible('.mh-copy p:last-child')) bad.push(id+' CTA did not open');
  for (const width of [1440,390]) {
    await demo.setViewportSize({width,height:900});
    if (await demo.evaluate(() => [...document.querySelectorAll('.mh-copy > *')].some(n => {
      const r = n.getBoundingClientRect();
      return r.left < 0 || r.right > innerWidth || n.matches('p,h1') && n.scrollWidth > n.clientWidth + 2;
    }))) bad.push(id+' overflow at '+width);
  }
}
await demo.close();
await gallery.close();
console.log('Checking Please touch');
const hero = await open(`${base}please-touch/`, 'hero'); await hero.waitForFunction(() => document.querySelector('[data-tachyscope]')?.dataset.tachyscope === 'live', null, { timeout: 60000, polling: 250 }).catch(async () => bad.push(`hero state: ${await hero.evaluate(() => document.querySelector('[data-tachyscope]')?.dataset.tachyscope)}`));
await hero.close();
console.log('Testing both module formats from a different origin');
// Every module, both ways, from another origin.
await Promise.all(['e', 'one'].map(async (way) => { const p = await open(shop, way); const r = await p.evaluate(async ([list, base, way]) => { const out = []; for (const m of list) { try { const f = (await import(way === 'e' ? `${base}e/${m.kind}/${m.id}.js` : `${base}one/${m.id}.js`)).default; document.body.innerHTML = m.sample; const h = f(document.body.firstElementChild); await new Promise((r) => setTimeout(r, 20)); if (!document.querySelector(`[data-ts="${m.id}"]`)) out.push(`${m.id} did not start`); h.dispose(); } catch (e) { out.push(`${m.id} ${e.message}`); } } return out; }, [list, base, way]); bad.push(...r.map((x) => `${way}: ${x}`)); }));
// What the Copy button gives, pasted in an empty page.
const kinds = [...new Set(list.map((m) => m.kind))], sheet = await open(`${base}#/button/ticket`, 'sheet');
for (const k of kinds) { const m = list.findLast((x) => x.kind === k); await sheet.evaluate((h) => { location.hash = h; }, `/${m.kind}/${m.id}`); await sheet.waitForFunction((id) => document.querySelector('.code code').textContent.includes(`/${id}.js`), m.id); pasted = await sheet.evaluate(() => document.querySelector('.code code').textContent); const p = await open(`${shop}/pasted`, `pasted ${m.id}`); await p.waitForSelector(`[data-ts="${m.id}"]`, { state: 'attached', timeout: 8000 }).catch(() => bad.push(`pasted ${m.id} did not start`)); await p.close(); }
const file = await sheet.evaluate(() => [document.querySelector('.file a').href, document.querySelector('.file span').textContent]); if (!/KB/.test(file[1])) bad.push(`no size shown: ${file}`);
await b.close(); site.close(); plain.close();
console.log(`${base}\n${list.length} elements, each imported two ways from another origin; ${kinds.length} pasted snippets; ${templates.length} hero exports; ${bad.length} problems`); for (const x of [...new Set(bad)].slice(0, 40)) console.log(' ', x.slice(0, 260));
if (bad.length) process.exitCode = 1;

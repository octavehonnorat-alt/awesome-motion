// node tools/site.mjs   Builds the site to dist/site, ready for any static host, under any path:
// the pages (Vite), e/<kind>/<id>.js (modules that share one kit) and one/<id>.js (a single file each, nothing else to load).
import { writeHeroes } from './hero-files.mjs';
import { build } from 'esbuild'; import { spawn } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { gzipSync } from 'node:zlib';
const out = 'dist/site', src = 'packages/elements/src', url = 'https://octavehonnorat-alt.github.io/tachyscope/';
const kinds = fs.readdirSync(src).filter((k) => fs.statSync(`${src}/${k}`).isDirectory()), files = kinds.flatMap((k) => fs.readdirSync(`${src}/${k}`).map((f) => `${src}/${k}/${f}`));
const run = (cmd, ...a) => new Promise((ok, no) => spawn(cmd, a, { stdio: 'inherit' }).on('exit', (c) => (c ? no(new Error(`${cmd} ${a[0]} stopped with ${c}`)) : ok())));
const shared = { bundle: true, format: 'esm', target: 'es2022', minify: true, legalComments: 'none', logLevel: 'error', alias: { tachyscope: path.resolve('packages/tachyscope/src/index.ts') }, banner: { js: `/* Tachyscope. Free in any site, not for sale on its own. Licence: ${url}licence.txt */` } };
await run('npx', 'vite', 'build', '--config', 'site/vite.config.ts', '--logLevel', 'warn');
await Promise.all([
  build({ ...shared, entryPoints: files, outbase: src, outdir: `${out}/e`, splitting: true, chunkNames: 'kit/[hash]' }),
  build({ ...shared, entryPoints: files, outdir: `${out}/one`, entryNames: '[name]' }),
]);
await writeHeroes(out, shared);
const sizes = Object.fromEntries(fs.readdirSync(`${out}/one`).filter((f) => f.endsWith('.js')).sort().map((f) => [f.slice(0, -3), gzipSync(fs.readFileSync(`${out}/one/${f}`)).length]));
fs.writeFileSync(`${out}/one/sizes.json`, JSON.stringify(sizes)); fs.copyFileSync('LICENSE', `${out}/licence.txt`); fs.copyFileSync('docs/media/social.png', `${out}/social.png`); fs.writeFileSync(`${out}/.nojekyll`, '');
fs.writeFileSync(`${out}/fonts-licence.txt`, ['shrikhand', 'hanken-grotesk'].map((f) => `${f}\n\n${fs.readFileSync(`node_modules/@fontsource/${f}/LICENSE`, 'utf8')}`).join('\n\n----\n\n'));
const v = Object.values(sizes).sort((a, b) => a - b), total = fs.readdirSync(out, { recursive: true }).reduce((s, f) => s + (fs.statSync(`${out}/${f}`).isFile() ? fs.statSync(`${out}/${f}`).size : 0), 0);
console.log(`${files.length} elements, one file each: ${(v[0] / 1024).toFixed(1)} to ${(v.at(-1) / 1024).toFixed(1)} KB gzipped, median ${(v[v.length >> 1] / 1024).toFixed(1)}. Site ${(total / 1e6).toFixed(1)} MB in ${out}`);

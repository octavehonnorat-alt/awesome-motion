// node tools/build.mjs   Builds every package to its own dist: ES modules, type declarations and the licence.
import { build } from 'esbuild'; import { spawn } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const dirs = ['packages', 'pieces'].flatMap((d) => fs.readdirSync(d).map((n) => `${d}/${n}`)).filter((d) => fs.existsSync(`${d}/package.json`));
const entries = (d) => (fs.existsSync(`${d}/src/index.ts`) ? [`${d}/src/index.ts`] : fs.readdirSync(`${d}/src`, { recursive: true }).filter((f) => f.endsWith('.ts')).map((f) => `${d}/src/${f}`));
const types = fs.mkdtempSync(path.join(fs.realpathSync('.'), 'node_modules/.types-'));
for (const d of dirs) fs.rmSync(`${d}/dist`, { recursive: true, force: true });
await Promise.all([
  ...dirs.map((d) => { const e = entries(d); return build({ entryPoints: e, outbase: `${d}/src`, outdir: `${d}/dist`, splitting: e.length > 1, bundle: true, format: 'esm', target: 'es2022', minifySyntax: true, sourcemap: false, legalComments: 'none', external: ['tachyscope', '@tachyscope/*'], logLevel: 'error' }); }),
  new Promise((ok, no) => spawn('npx', ['tsc', '-p', 'tsconfig.json', '--noEmit', 'false', '--emitDeclarationOnly', '--declaration', '--rootDir', '.', '--outDir', types], { stdio: 'inherit' }).on('exit', (c) => (c ? no(new Error('tsc found errors')) : ok()))),
]);
for (const d of dirs) { fs.cpSync(`${types}/${d}/src`, `${d}/dist`, { recursive: true }); fs.copyFileSync('LICENSE', `${d}/LICENSE`); const n = entries(d).length, main = `${d}/dist/index.js`; console.log(d, n > 1 ? `${n} modules` : `${(fs.statSync(main).size / 1024).toFixed(1)} KB`); }
fs.rmSync(types, { recursive: true });

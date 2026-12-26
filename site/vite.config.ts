import { downloads } from '../tools/downloads.mjs';
import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
const at = (p: string) => fileURLToPath(new URL(p, import.meta.url));
export default defineConfig({
  root: at('.'),
  plugins: [downloads],
  base: './',
  resolve: { alias: [{ find: /^tachyscope$/, replacement: at('../packages/tachyscope/src/index.ts') }, { find: /^@tachyscope\/elements\/(.+)$/, replacement: at('../packages/elements/src/$1.ts') }, { find: /^@tachyscope\/([\w-]+)$/, replacement: at('../pieces/$1/src/index.ts') }] },
  server: { port: 5199, strictPort: true, fs: { allow: [at('..')] } },
  build: { outDir: at('../dist/site'), emptyOutDir: true, target: 'es2022', rolldownOptions: {
    input: { index: at('./index.html'), hero: at('./please-touch/index.html') },
    output: { codeSplitting: { groups: [{ name: 'catalogue', test: /elements[\/]src[\/]registry\.ts$/ }] } },
  } },
});

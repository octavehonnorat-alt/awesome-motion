import { build } from 'esbuild';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// Mirror the static host during development. Build only the requested download.
const at = (p) => fileURLToPath(new URL(p, import.meta.url));
const options = {
  bundle:true, minify:true, format:'esm', target:'es2022',
  alias: { tachyscope:at('../packages/tachyscope/src/index.ts'), e:at('../packages/elements/src') },
};
export const downloads = {
  name:'tachyscope-downloads',
  apply:'serve',
  configureServer(server) {
    server.middlewares.use(async (req,res,next) => {
      const url = req.url?.split('?')[0] ?? '';
      const hero = /^\/heroes\/([a-z0-9-]+)\.html$/.exec(url);
      const module = /^\/(?:e\/([a-z]+)|one)\/([a-z0-9-]+)\.js$/.exec(url);
      if (url === '/one/sizes.json') {
        res.setHeader('Content-Type','application/json');
        res.end('{}');
        return;
      }
      if (!hero && !module) return next();
      try {
        if (hero) {
          const { heroes, heroFile } = await server.ssrLoadModule('/heroes.ts');
          const h = heroes.find((item) => item.id === hero[1]);
          if (!h) return next();
          const { standalone } = await import('./hero-files.mjs');
          const html = await standalone(heroFile(h,''),options,await readFile(at('../LICENSE'),'utf8'));
          res.setHeader('Content-Type','text/html; charset=utf-8');
          res.end(html);
        } else if (module) {
          const { registry } = await server.ssrLoadModule('@tachyscope/elements/registry');
          const item = registry.find((m) => m.id === module[2] && (!module[1] || module[1] === m.kind));
          if (!item) return next();
          const file = at('../packages/elements/src/'+item.kind+'/'+item.id+'.ts');
          const result = await build({...options, entryPoints:[file], write:false});
          res.setHeader('Content-Type','text/javascript');
          res.end(result.outputFiles[0].text);
        }
      } catch (error) { next(error); }
    });
  },
};

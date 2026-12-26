// Bundle each page with just its elements, so downloaded templates also work offline.
import { build } from 'esbuild';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export async function writeHeroes(out, shared) {
  const dir = await fs.mkdtemp(path.resolve('node_modules/.heroes-'));
  const entry = path.join(dir,'templates.mjs');
  try {
    await build({
      ...shared,
      stdin: {
        contents: "export { heroes, heroFile } from './site/heroes.ts'",
        resolveDir: process.cwd(),
      },
      alias: { ...shared.alias, '@tachyscope/elements/registry': path.resolve('packages/elements/src/registry.ts') },
      loader: { '.css': 'text' },
      outfile: entry,
    });
    const {heroes,heroFile} = await import(pathToFileURL(entry).href);
    const destination = path.join(out,'heroes');
    await fs.mkdir(destination, {recursive:true});
    const license = await fs.readFile('LICENSE','utf8');
    for (const hero of heroes) {
      const html = await standalone(heroFile(hero,''), {
        ...shared,
        alias: { ...shared.alias, e: path.resolve(out, 'e') },
      }, license);
      await fs.writeFile(path.join(destination,hero.id+'.html'),html);
    }
    console.log(`${heroes.length} standalone hero templates in ${destination}`);
  } finally {
    await fs.rm(dir,{recursive:true});
  }
}

export async function standalone(file, options, license) {
  const [before, script] = file.split('<script type="module">');
  const [module, after] = script.split('</script>');
  const bundle = await build({
    ...options,
    stdin: { contents: module, resolveDir: process.cwd() },
    write: false,
  });
  const js = bundle.outputFiles[0].text.replaceAll(/<\/script/gi,'<\\/script');
  return before + '<!--\n' + license + '\n-->\n<script type="module">\n' + js + '</script>' + after;
}

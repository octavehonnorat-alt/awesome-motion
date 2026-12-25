// node tools/unpack.mjs < batch.ts   Splits a batch written as "//# kind/id" sections into one file per element, and adds the import each needs.
import fs from 'node:fs'; import path from 'node:path';
const root = 'packages/elements/src', all = fs.readFileSync(0, 'utf8').split(/^\/\/# /m).slice(1), kit = fs.readdirSync('packages/tachyscope/src').flatMap((f) => [...fs.readFileSync(`packages/tachyscope/src/${f}`, 'utf8').matchAll(/^export (?:const|function|class|async function|abstract class) (\w+)/gm)].map((m) => m[1]));
const types = [...'Pen Scope Stroke Line Shader Spring Writing'.split(' ')];
for (const part of all) {
  const [name, ...rest] = part.split('\n'), body = rest.join('\n').trim() + '\n', f = `${root}/${name.trim()}.ts`, words = new Set(body.match(/[A-Za-z_]\w*/g)), bare = body.replace(/css\(`[^`]*`|`[^`]*\b(?:vec[234]|float)\b[^`]*`/g, ' ').replace(/\/\*[\s\S]*?\*\/|'(?:[^'\\\n]|\\.)*'/g, ' ');
  const used = [...new Set([...kit, ...types])].filter((k) => words.has(k) && new RegExp(`(^|[^.\\w-])${k}\\b(?!\\s*:|-)`, 'm').test(bare) && (k === "TAU" || !new RegExp(`(const|let|function) ${k}\\b|[,(] ?${k} ?[=,):] `).test(bare)));
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, `import { ${used.map((k) => (types.includes(k) && !(k === 'Spring' && /new Spring/.test(body)) ? 'type ' : '') + k).sort().join(', ')} } from 'tachyscope';\n\n${body}`);
}
console.log(all.length, 'elements written,', fs.readdirSync(root, { recursive: true }).filter((f) => /\/.+\.ts$/.test(f)).length, 'in total');

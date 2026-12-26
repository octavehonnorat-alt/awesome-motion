// node tools/readme.mjs   Writes the parts of README.md that depend on the catalogue: the count and the table of families. The rest is written by hand.
import { readFileSync, writeFileSync } from 'node:fs';
const SITE = 'https://octavehonnorat-alt.github.io/awesome-motion/', ids = [...readFileSync('packages/elements/src/registry.ts', 'utf8').matchAll(/['"](?:\.\/)?(\w+)\/([\w-]+)['"]/g)].map((m) => m[1]);
const rooms = [...readFileSync('site/library.ts', 'utf8').matchAll(/^ {2}\['(\w+)', '\w+', '([^']+)', '([^']+)'/gm)].map(([, kind, name, about]) => ({ kind, name, about, n: new Set([...readFileSync('packages/elements/src/registry.ts', 'utf8').matchAll(new RegExp(`['"](?:\\./)?${kind}/([\\w-]+)['"]`, 'g'))].map((m) => m[1])).size }));
const total = rooms.reduce((s, r) => s + r.n, 0); if (rooms.length !== 14 || !total || !ids.length) throw new Error(`${rooms.length} rooms, ${total} elements`);
const cell = (r) => `<td width="50%" valign="top"><a href="${SITE}#${r.kind}"><img src="docs/media/${r.kind}.webp" width="100%" alt="Three of the ${r.name.toLowerCase()}, being used"></a><br><b><a href="${SITE}#${r.kind}">${r.name}</a></b>, ${r.n}<br>${r.about}</td>`;
const table = `<table>\n${rooms.reduce((rows, r, i) => (i % 2 ? rows.at(-1).push(r) : rows.push([r]), rows), []).map((row) => `<tr>\n${row.map(cell).join('\n')}\n</tr>`).join('\n')}\n</table>`;
let md = readFileSync('README.md', 'utf8'); const put = (name, text) => { const re = new RegExp(`(<!-- ${name} -->)[\\s\\S]*?(<!-- /${name} -->)`, 'g'); if (!re.test(md)) throw new Error(`no ${name} in README.md`); md = md.replace(re, `$1${text}$2`); };
put('count', String(total)); put('families', `\n${table}\n`); writeFileSync('README.md', md); console.log(`${total} elements in ${rooms.length} families`);

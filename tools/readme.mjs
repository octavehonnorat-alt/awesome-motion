// node tools/readme.mjs   Writes the parts of README.md that depend on the catalogue: the count and the table of families. The rest is written by hand.
import { readFileSync, writeFileSync } from 'node:fs';
const SITE = 'https://octavehonnorat-alt.github.io/awesome-motion/', registry = readFileSync('packages/elements/src/registry.ts', 'utf8');
/** The names are those of the filters in the gallery. */
const rooms = [
  ['button', 'Buttons', 'Things that pay you back for pressing them. All are real buttons or links underneath.'],
  ['loader', 'Loaders', 'Small machines to watch while something else happens.'],
  ['type', 'Text', 'Your words, written in materials. The text stays text: it can be read out, searched and copied.'],
  ['object', 'Objects', 'Solid things in studio light and small illustrated characters. There is no model to download.'],
  ['surface', 'Surfaces', 'Backgrounds that answer the pointer.'],
  ['toggle', 'Switches', 'On and off, with consequences. Each one answers to the space bar.'],
  ['slider', 'Sliders', 'A native range input stays in charge. What it looks like is another matter.'],
  ['card', 'Cards', 'Paper, plastic and card stock to put your content on.'],
  ['cursor', 'Followers', 'They live in an area of your page and go where the pointer goes.'],
  ['reveal', 'Reveals', 'Something in front of your content, and a good reason for it to leave.'],
  ['number', 'Numbers', 'Figures and charts with some weight to them.'],
  ['feedback', 'Feedback', 'Messages, progress and alerts that get noticed.'],
  ['field', 'Fields', 'Inputs that react to what is typed into them.'],
  ['menu', 'Menus', 'Ways to choose from a few things.'],
].map(([kind, name, about]) => ({ kind, name, about, n: new Set([...registry.matchAll(new RegExp(`['"](?:\\./)?${kind}/([\\w-]+)['"]`, 'g'))].map((m) => m[1])).size }));
const listed = [...registry.matchAll(/^ {2}\{"id":/gm)].length, heroes = [...readFileSync('site/heroes.ts','utf8').matchAll(/^ {4}id: '/gm)].length + [...readFileSync('site/editions.ts','utf8').matchAll(/^  \['/gm)].length;
const total = rooms.reduce((s, r) => s + r.n, 0); if (total !== listed || !heroes) throw new Error(`${total} elements in the families, ${listed} in the registry, ${heroes} heroes`);
const cell = (r) => `<td width="50%" valign="top"><a href="${SITE}#${r.kind}"><img src="docs/media/${r.kind}.webp" width="100%" alt="${r.name}: three of them, being used"></a><br><b><a href="${SITE}#${r.kind}">${r.name}</a></b>, ${r.n}<br>${r.about}</td>`;
const table = `<table>\n${rooms.reduce((rows, r, i) => (i % 2 ? rows.at(-1).push(r) : rows.push([r]), rows), []).map((row) => `<tr>\n${row.map(cell).join('\n')}\n</tr>`).join('\n')}\n</table>`;
let md = readFileSync('README.md', 'utf8'); const put = (name, text) => { const re = new RegExp(`(<!-- ${name} -->)[\\s\\S]*?(<!-- /${name} -->)`, 'g'); if (!re.test(md)) throw new Error(`no ${name} in README.md`); md = md.replace(re, `$1${text}$2`); };
put('count', String(total)); put('heroes', String(heroes)); put('families', `\n${table}\n`); writeFileSync('README.md', md); console.log(`${total} elements in ${rooms.length} families, ${heroes} heroes`);

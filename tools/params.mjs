// node tools/params.mjs   Writes each piece's parameter table into its README from the schema it ships. Run after the build.
import fs from 'node:fs'; import path from 'node:path';
for (const d of fs.readdirSync('pieces')) {
  const f = `pieces/${d}/README.md`; if (!fs.existsSync(f)) continue; const m = await import(path.resolve(`pieces/${d}/dist/index.js`));
  fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/<!-- params:(\w+) -->[\s\S]*<!-- \/params -->/, (_, n) => `<!-- params:${n} -->\n| Option | Default | Range | What it does |\n| --- | --- | --- | --- |\n${Object.entries(m[n]).map(([k, v]) => `| \`${k}\` | \`${JSON.stringify(v.default)}\` | ${v.type === 'number' ? `${v.min} to ${v.max}${v.unit ? ' ' + v.unit : ''}` : v.type} | ${v.help ?? v.label} |`).join('\n')}\n<!-- /params -->`));
}

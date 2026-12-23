// Checks that every line of output shown in a <Verdict> block exists in the
// chapter's saved runs (snippets/<part>/<chapter>/**, text files). A line may be
// shortened with "..."; each piece must then be found.
// Usage: node scripts/check-outputs.mjs src/content/lessons/device/*.mdx [--also dir]
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
const args = process.argv.slice(2), i = args.indexOf('--also');
const also = i < 0 ? [] : args.splice(i).slice(1);
async function texts(dir) {
  let out = '';
  for (const e of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
    if (e.name === 'node_modules' || e.name === 'android') continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) out += await texts(p);
    else if (/\.(txt|log|json|xml|toml|gradle|kt|js|properties)$/.test(e.name)) out += '\n' + (await readFile(p, 'utf8'));
  }
  return out;
}
const flat = (s) => s.replace(/\s+/g, ' ').trim();
let bad = 0;
for (const file of args) {
  const slug = file.split('lessons/')[1].replace('.mdx', '');
  const saved = flat(await texts(`snippets/${slug}`) + (await Promise.all(also.map(texts))).join('\n'));
  let n = 0;
  for (const [, block] of (await readFile(file, 'utf8')).matchAll(/<Verdict[^>]*>\s*```\w*\n([\s\S]*?)```/g))
    for (const line of block.split('\n').map(flat).filter(Boolean)) {
      n++;
      if (!line.split('...').map(flat).every((p) => saved.includes(p))) { bad++; console.log(`NOT IN RUNS  ${slug}: ${line}`); }
    }
  console.log(`${slug}: ${n} lines checked`);
}
process.exit(bad ? 1 : 0);

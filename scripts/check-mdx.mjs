// Checks that chapter files are valid MDX without running a full site build,
// and lists every device figure still waiting for a real run.
// Usage: node scripts/check-mdx.mjs src/content/lessons/basics/*.mdx
import { readFile } from 'node:fs/promises';
import { compile } from '@mdx-js/mdx';
import yaml from 'js-yaml';

let failed = 0;
for (const file of process.argv.slice(2)) {
  try {
    const text = await readFile(file, 'utf8');
    // The front matter must parse as YAML, as the build parses it: an unquoted
    // value containing ': ' breaks it.
    const front = yaml.load(text.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? '');
    for (const key of ['title', 'summary', 'minutes']) if (front?.[key] == null) throw new Error(`front matter has no ${key}`);
    const source = text.replace(/^---\n[\s\S]*?\n---\n/, '');
    await compile(source);
    const pending = [...source.matchAll(/<Device[^>]*\bpending=|(ios|android)="pending"/g)].length;
    console.log(`ok    ${file}${pending ? `  (${pending} device figure${pending > 1 ? 's' : ''} not yet run)` : ''}`);
  } catch (error) {
    failed++;
    console.log(`FAIL  ${file}\n      ${error.message}${error.line ? ` (line ${error.line} after front matter)` : ''}`);
  }
}
process.exit(failed ? 1 : 0);

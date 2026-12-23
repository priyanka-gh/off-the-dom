// The same list of names in Chrome, on a page served from localhost.
// Run from snippets/_verify: node ../phone/where-your-javascript-runs/web.mjs (set CHROME_PATH)
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const { chromium } = createRequire(new URL('../../_verify/package.json', import.meta.url))('playwright-core');
const names = JSON.parse(await readFile(new URL('./native/sample-assets/names.json', import.meta.url)));
const server = createServer((_, r) => r.setHeader('content-type', 'text/html').end('<title>Shop</title>')).listen(8093, '127.0.0.1');
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const page = await browser.newPage(); await page.goto('http://127.0.0.1:8093/');
console.log(`chrome ${browser.version()}`);
const missing = await page.evaluate((names) => names.filter((n) => typeof globalThis[n] === 'undefined'), names);
console.log(`missing: ${missing.join(', ')}`);
console.log(`eval("1 + 1"): ${await page.evaluate(() => (0, eval)('1 + 1'))}`);
await browser.close(); server.close();

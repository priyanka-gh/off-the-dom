// The web side of "Storage": localStorage in Chrome, timed the same way.
// Run from snippets/_verify: node ../device/storage/web.mjs
import { createRequire } from 'node:module';
const require = createRequire(new URL('../../_verify/package.json', import.meta.url));
const { chromium } = require('playwright-core');
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage();
await page.goto('data:text/html,<p>storage</p>').catch(() => {});
await page.route('http://storage.test/', (r) => r.fulfill({ body: '<p>storage</p>', contentType: 'text/html' }));
await page.goto('http://storage.test/');
console.log(`chrome ${browser.version()}`);
console.log(await page.evaluate(() => {
  const out = [];
  out.push(`getItem returns ${typeof localStorage.getItem('missing')} for a missing key (${localStorage.getItem('missing')})`);
  localStorage.setItem('n', 42);
  out.push(`setItem with a number: stored ${JSON.stringify(localStorage.getItem('n'))}`);
  let t = performance.now();
  for (let i = 0; i < 100; i++) localStorage.setItem('k' + i, 'x'.repeat(100));
  out.push(`100 localStorage.setItem: ${(performance.now() - t).toFixed(1)} ms`);
  return out.join('\n');
}));
await browser.close();

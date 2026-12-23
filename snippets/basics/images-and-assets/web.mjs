// The web side of "Images and assets": an <img> with no size, an SVG, and a
// missing file, in Chrome. Needs server/serve.py running on port 8090.
// Run from snippets/_verify:  node ../basics/images-and-assets/web.mjs
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const require = createRequire(new URL('../../_verify/package.json', import.meta.url));
const { chromium } = require('playwright-core');

const svg = readFileSync(new URL('./native/sample-assets/logo.svg', import.meta.url), 'utf8');
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage();
await page.setContent(`<body style="margin:0">
  <img id="photo" src="http://localhost:8090/photo.png">
  <img id="svg" src="data:image/svg+xml,${encodeURIComponent(svg)}">
  <img id="missing" src="http://localhost:8090/missing.png" alt="missing">
</body>`);
await page.waitForLoadState('networkidle');
const out = await page.evaluate(() => [...document.images].map((i) => {
  const r = i.getBoundingClientRect();
  return `${i.id.padEnd(8)} ${r.width} x ${r.height}  loaded=${i.complete && i.naturalWidth > 0}`;
}));
console.log(`chrome ${browser.version()}`);
for (const line of out) console.log(line);
await browser.close();

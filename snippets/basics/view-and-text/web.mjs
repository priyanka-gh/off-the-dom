// The web side of "View, Text and no DOM": bare text in a div, and color
// cascading from a div to the text inside it, read back from Chrome.
// Run from snippets/_verify:  node ../basics/view-and-text/web.mjs
import { createRequire } from 'node:module';
const require = createRequire(new URL('../../_verify/package.json', import.meta.url));
const { chromium } = require('playwright-core');

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage();
await page.setContent(`
  <div id="bare">Hello</div>
  <div id="card" style="color: tomato"><span id="inner">Text inside a div with color: tomato</span></div>`);
const out = await page.evaluate(() => ({
  bare: document.getElementById('bare').textContent,
  bareWidth: document.getElementById('bare').getBoundingClientRect().width > 0,
  innerColor: getComputedStyle(document.getElementById('inner')).color,
}));
console.log(`chrome ${browser.version()}`);
console.log(`bare text rendered: "${out.bare}" (has width: ${out.bareWidth})`);
console.log(`color of the span inside the tomato div: ${out.innerColor}`);
await browser.close();

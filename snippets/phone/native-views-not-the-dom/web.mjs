// The same card in Chrome, written with divs: every element is in the tree.
// Run from snippets/_verify: node ../phone/native-views-not-the-dom/web.mjs (set CHROME_PATH)
import { createRequire } from 'node:module';
const { chromium } = createRequire(new URL('../../_verify/package.json', import.meta.url))('playwright-core');
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const page = await browser.newPage();
await page.setContent(`<main><div class="card"><div class="row"><div class="grow"><div class="wrapper"><p>Pothole on <b>Mill Road</b></p><p>Reported today</p></div></div></div><div class="kept"><p>Urgent</p></div><input type="checkbox" checked><input placeholder="Add a note"><img alt=""></div></main>`);
console.log(`chrome ${browser.version()}`);
console.log(await page.evaluate(() => { const walk = (e, d) => '  '.repeat(d) + e.tagName.toLowerCase() + (e.className ? '.' + e.className : '') + '\n' + [...e.children].map((c) => walk(c, d + 1)).join(''); const m = document.querySelector('main'); return walk(m, 0) + `${m.querySelectorAll('*').length + 1} elements`; }));
await browser.close();

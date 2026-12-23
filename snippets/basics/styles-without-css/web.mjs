// The web side of "Styles without CSS": the same card in Chrome, on a page set
// up like the emulator's screen (411 x 838 CSS px, device pixel ratio 2.625).
// Run from snippets/_verify:  node ../basics/styles-without-css/web.mjs
import { createRequire } from 'node:module';
const require = createRequire(new URL('../../_verify/package.json', import.meta.url));
const { chromium } = require('playwright-core');

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 411, height: 838 }, deviceScaleFactor: 2.625 });
await page.setContent(`<body style="margin:0">
  <div id="pad" style="display:inline-block;padding:16px"><div style="width:100px;height:20px"></div></div>
  <div id="half" style="width:50vw;height:20px"></div>
  <p id="lh" style="margin:0;width:379px;font:16px/1.5 sans-serif">J. Two lines of text at line-height 1.5, the way CSS would write one and a half lines.</p>
</body>`);
const out = await page.evaluate(() => {
  const box = (id) => { const r = document.getElementById(id).getBoundingClientRect(); return `w=${r.width} h=${r.height}`; };
  return {
    dpr: window.devicePixelRatio,
    pad: box('pad'),
    half: box('half'),
    lh: box('lh'),
    lineHeight: getComputedStyle(document.getElementById('lh')).lineHeight,
  };
});
console.log(`chrome ${browser.version()}, devicePixelRatio ${out.dpr}, viewport 411 x 838`);
console.log(`padding: 16px around 100 x 20   ${out.pad}`);
console.log(`width: 50vw                     ${out.half}`);
console.log(`line-height 1.5 at 16px font    ${out.lh}, computed line-height ${out.lineHeight}`);
await browser.close();

// The web side of "Scrolling is something you ask for": 40 plain divs, taller
// than the screen, and a wheel scroll. Run from snippets/_verify:
//   node ../basics/scrolling/web.mjs
import { createRequire } from 'node:module';
const require = createRequire(new URL('../../_verify/package.json', import.meta.url));
const { chromium } = require('playwright-core');

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 411, height: 838 } });
await page.setContent(`<body style="margin:0;font:16px sans-serif">
  <div style="position:sticky;top:0;background:orange;padding:16px">Sticky header</div>
  ${Array.from({ length: 40 }, (_, i) => `<div style="padding:18px;border-bottom:1px solid #eee">Row ${i + 1}</div>`).join('')}
</body>`);
const before = await page.evaluate(() => ({ h: document.documentElement.scrollHeight, y: scrollY }));
await page.mouse.move(200, 400); await page.mouse.wheel(0, 600); await page.waitForTimeout(500);
const after = await page.evaluate(() => ({ y: scrollY, stickyTop: document.querySelector('div').getBoundingClientRect().top }));
console.log(`chrome ${browser.version()}, viewport 411 x 838`);
console.log(`page height ${before.h}, scrollY before ${before.y}`);
console.log(`after a 600 px wheel: scrollY ${after.y}, sticky header top at ${after.stickyTop}`);
await browser.close();

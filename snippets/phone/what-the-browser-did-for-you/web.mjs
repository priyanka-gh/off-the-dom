// The same defaults in Chrome: selection, the role of a button, and a click
// handler that throws. Run from snippets/_verify:
// node ../phone/what-the-browser-did-for-you/web.mjs (set CHROME_PATH)
import { createRequire } from 'node:module';
const { chromium } = createRequire(new URL('../../_verify/package.json', import.meta.url))('playwright-core');
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const page = await browser.newPage({ viewport: { width: 400, height: 600 } });
page.on('pageerror', (e) => console.log(`page error: ${e.message}`));
await page.setContent(`<p>Hello there</p><button id="bad" onclick="undefined.title">Bad</button><button id="ok" onclick="this.textContent='Still works'">Ok</button><a href="#end">Jump</a><div style="height:3000px"></div><p id="end">End</p>`);
console.log(`chrome ${browser.version()}`);
await page.dblclick('p', { position: { x: 12, y: 10 } }); console.log(`double click selected: "${await page.evaluate(() => String(getSelection()))}"`);
await page.keyboard.press('Tab'); await page.keyboard.press('Tab');
console.log(`after two Tabs, focus is on: ${await page.evaluate(() => document.activeElement.id)}`);
await page.click('#bad'); await page.click('#ok');
console.log(`after a handler threw, the next button says: "${await page.textContent('#ok')}"`);
await page.click('a'); console.log(`after the link: scrolled to ${await page.evaluate(() => Math.round(scrollY))}, URL ends ${new URL(page.url()).hash || page.url()}`);
await browser.close();

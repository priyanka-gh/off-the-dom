// The web side of "Pressable, touch and no hover": what Chrome fires for a
// touch tap and a 1 s touch hold on a <button>, and whether :hover sticks.
// Touches are sent through the DevTools protocol, as a phone would send them.
// Run from snippets/_verify:  node ../basics/pressable-and-touch/web.mjs
import { createRequire } from 'node:module';
const require = createRequire(new URL('../../_verify/package.json', import.meta.url));
const { chromium } = require('playwright-core');

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const context = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 411, height: 838 }, deviceScaleFactor: 2.625 });
const page = await context.newPage();
await page.setContent(`<meta name="viewport" content="width=device-width">
<style>button { width: 300px; height: 60px; margin: 40px } button:hover { background: orange }</style>
<button id="b">press me</button>`);
await page.evaluate(() => {
  window.events = []; window.t0 = 0;
  const b = document.getElementById('b');
  for (const type of ['pointerover', 'pointerdown', 'pointerup', 'touchstart', 'touchend', 'mouseover', 'mousedown', 'mouseup', 'click', 'contextmenu']) {
    b.addEventListener(type, () => {
      if (type === 'pointerover' || window.t0 === 0) window.t0 = performance.now();
      window.events.push(`${type} +${Math.round(performance.now() - window.t0)} ms`);
    });
  }
});
const cdp = await context.newCDPSession(page);
const touch = (type) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: 190, y: 70 }] });
async function gesture(name, holdMs) {
  await page.evaluate(() => { window.events = []; window.t0 = 0; });
  await touch('touchStart'); await page.waitForTimeout(holdMs); await touch('touchEnd'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => ({ events: window.events, hover: document.getElementById('b').matches(':hover'), bg: getComputedStyle(document.getElementById('b')).backgroundColor }));
  console.log(`## ${name}`); for (const e of r.events) console.log(e);
  console.log(`after lifting the finger: :hover=${r.hover}, background ${r.bg}\n`);
}
console.log(`chrome ${browser.version()}, touch emulation\n`);
await gesture('tap (50 ms)', 50);
await gesture('hold (1000 ms)', 1000);
await browser.close();

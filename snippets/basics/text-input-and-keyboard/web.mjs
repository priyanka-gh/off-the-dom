// The web side of "Text input and the keyboard": typing, Enter inside a
// <form>, and tapping a button while an input has focus, in Chrome with touch.
// Run from snippets/_verify:  node ../basics/text-input-and-keyboard/web.mjs
import { createRequire } from 'node:module';
const require = createRequire(new URL('../../_verify/package.json', import.meta.url));
const { chromium } = require('playwright-core');

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const context = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 411, height: 838 } });
const page = await context.newPage();
page.on('console', (m) => console.log(m.text()));
await page.setContent(`<meta name="viewport" content="width=device-width">
<form id="f"><input id="a" placeholder="A"></form>
<input id="b" placeholder="B" style="margin-top:20px"><button id="save" style="display:block;width:200px;height:50px">Save</button>
<script>
  const a = document.getElementById('a'), b = document.getElementById('b');
  a.addEventListener('input', (e) => console.log('A input "' + e.target.value + '"'));
  document.getElementById('f').addEventListener('submit', (e) => { e.preventDefault(); console.log('form submit'); });
  b.addEventListener('blur', () => console.log('B blur'));
  document.getElementById('save').addEventListener('click', () => console.log('Save click'));
</script>`);
console.log(`chrome ${browser.version()}, touch emulation`);
console.log('## type "hi" into A, then press Enter');
await page.tap('#a'); await page.keyboard.type('hi'); await page.keyboard.press('Enter');
console.log('## tap B, then tap Save once');
await page.tap('#b'); await page.tap('#save');
await page.waitForTimeout(200);
await browser.close();

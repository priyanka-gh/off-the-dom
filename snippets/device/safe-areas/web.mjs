// The web side of "Safe areas": env(safe-area-inset-*) in Chrome, first on a
// plain desktop page, then with Chrome's own inset override (DevTools protocol).
// Run from snippets/_verify: node ../device/safe-areas/web.mjs (set CHROME_PATH)
import { createRequire } from 'node:module';
const { chromium } = createRequire(new URL('../../_verify/package.json', import.meta.url))('playwright-core');
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const page = await browser.newPage({ viewport: { width: 412, height: 915 } });
await page.setContent('<meta name="viewport" content="width=device-width, viewport-fit=cover"><style>body{margin:0}header{padding-top:env(safe-area-inset-top)}footer{padding-bottom:env(safe-area-inset-bottom)}</style><header>Reports</header><footer>Send</footer>');
const read = () => page.evaluate(() => `header padding-top ${getComputedStyle(document.querySelector('header')).paddingTop}, footer padding-bottom ${getComputedStyle(document.querySelector('footer')).paddingBottom}`);
console.log(`chrome ${browser.version()}`);
console.log(`no notch: ${await read()}`);
const cdp = await page.context().newCDPSession(page);
await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 48, bottom: 24 } });
console.log(`insets set to 48 and 24: ${await read()}`);
await browser.close();

// The web side of "fetch, offline and flaky networks", in Chrome. The page is
// served by server.mjs from 127.0.0.1:8091, so the API on 127.0.0.1:8090 is another origin.
// Run from snippets/_verify with server.mjs running: node ../device/network/web.mjs
import { createRequire } from 'node:module';
const require = createRequire(new URL('../../_verify/package.json', import.meta.url));
const { chromium } = require('playwright-core');
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const context = await browser.newContext();
const page = await context.newPage();
page.on('console', (m) => m.type() === 'error' && console.log(`console: ${m.text().slice(0, 200)}`));
await page.goto('http://127.0.0.1:8091/');
console.log(`chrome ${browser.version()}`);
const run = (offline) => page.evaluate(async (offline) => {
  const out = [], API = 'http://127.0.0.1:8090';
  const timed = async (label, f) => { const s = performance.now(); try { out.push(`${label}: ${await f()} (${Math.round(performance.now() - s)} ms)`); } catch (e) { out.push(`${label}: threw ${e.name}: ${e.message} (${Math.round(performance.now() - s)} ms)`); } };
  if (offline) {
    out.push(`navigator.onLine ${navigator.onLine}`);
    await timed('offline fetch', async () => `status ${(await fetch(API + '/hello')).status}`);
    return out;
  }
  out.push(`navigator.onLine ${navigator.onLine}, window.addEventListener ${typeof addEventListener}`);
  await timed('relative URL /hello', async () => `status ${(await fetch('/hello')).status}, body ${await (await fetch('/hello')).text()}`);
  await timed('no CORS headers', async () => `status ${(await fetch(API + '/hello')).status}`);
  await timed('slow with AbortSignal.timeout(2000)', async () => (await fetch(API + '/slow?ms=10000', { mode: 'no-cors', signal: AbortSignal.timeout(2000) })).type);
  const c = new AbortController(); setTimeout(() => c.abort(), 2000);
  await timed('slow with AbortController, abort after 2 s', async () => (await fetch(API + '/slow?ms=10000', { mode: 'no-cors', signal: c.signal })).type);
  return out;
}, offline);
console.log((await run(false)).join('\n'));
await context.setOffline(true);
console.log((await run(true)).join('\n'));
await browser.close();

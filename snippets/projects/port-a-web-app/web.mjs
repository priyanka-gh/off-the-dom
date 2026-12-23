// Builds the web app with esbuild and walks it through the same steps as
// native.sh. Run from this folder: node web.mjs (set CHROME_PATH)
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const { chromium } = createRequire(new URL('../../_verify/package.json', import.meta.url))('playwright-core');
const { build } = createRequire(new URL('../../../package.json', import.meta.url))('esbuild');
const here = new URL('.', import.meta.url).pathname;
const js = (await build({ entryPoints: [here + 'web/main.tsx'], bundle: true, write: false, minify: true, jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' } })).outputFiles[0].text;
const css = await readFile(here + 'web/style.css', 'utf8');
const server = createServer((q, r) => { const [t, b] = q.url === '/app.js' ? ['text/javascript', js] : ['text/html', `<meta name=viewport content="width=device-width"><style>${css}</style><div id=root></div><script src=app.js></script>`]; r.setHeader('content-type', t).end(b); }).listen(8094, '127.0.0.1');
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const page = await browser.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2 });
page.on('pageerror', (e) => console.log(`page error: ${e.message}`));
const list = async (label) => console.log(`${label}: ${(await page.$$eval('li', (l) => l.map((x) => x.textContent + (x.className ? ' (fixed)' : '')))).join(', ') || '(empty)'}`);
console.log(`chrome ${browser.version()}`); await page.goto('http://127.0.0.1:8094/'); await list('start');
await page.fill('form input', 'Mill Road'); await page.keyboard.press('Enter'); await page.fill('form input', 'High Street'); await page.click('button'); await list('added two');
await page.click('text=Mill Road'); await list('tapped Mill Road'); await page.screenshot({ path: here + 'runs/web.png' });
await page.click('label'); await list('only open'); await page.reload(); await list('after a reload');
await browser.close(); server.close();

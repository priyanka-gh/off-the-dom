// Bundles web/Routes.jsx and drives it in Chrome like gestures.sh drives the
// phone. Run from snippets/_verify: node ../navigation/screens-not-urls/web.mjs
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
const require = createRequire(new URL('../../_verify/package.json', import.meta.url));
const esbuild = require(fileURLToPath(new URL('../../../node_modules/esbuild', import.meta.url)));
const { chromium } = require('playwright-core');
const out = await esbuild.build({
  entryPoints: [fileURLToPath(new URL('./web/Routes.jsx', import.meta.url))], bundle: true, write: false, format: 'iife', jsx: 'automatic',
  nodePaths: [fileURLToPath(new URL('../../_verify/node_modules', import.meta.url))], define: { 'process.env.NODE_ENV': '"development"' },
});
const js = out.outputFiles[0].text;
const server = createServer((req, res) => req.url === '/app.js'
  ? res.end(js) : res.end('<div id="root"></div><script src="/app.js"></script>')).listen(0);
const url = `http://localhost:${server.address().port}/`;
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage();
await page.goto(url);
await page.waitForTimeout(500);
for (let i = 0; i < 3; i++) await page.click('#add');
console.log(`## before: ${await page.textContent('#count')}   url ${new URL(page.url()).pathname}`);
await page.click('#open'); await page.waitForTimeout(5000);
console.log(`## on Details: url ${new URL(page.url()).pathname}`);
await page.goBack(); await page.waitForTimeout(1000);
console.log(`## after back: ${await page.textContent('#count')}   url ${new URL(page.url()).pathname}`);
console.log((await page.evaluate(() => window.logs)).join('\n'));
console.log(`chrome ${browser.version()}, react-router ${require('react-router/package.json').version}`);
await browser.close(); server.close();

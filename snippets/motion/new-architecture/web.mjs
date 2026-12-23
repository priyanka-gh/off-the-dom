// Bundles web/NewArch.jsx and runs it in Chrome. From snippets/_verify:
//   node ../motion/new-architecture/web.mjs
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require = createRequire(new URL('../../_verify/package.json', import.meta.url));
const esbuild = require(fileURLToPath(new URL('../../../node_modules/esbuild', import.meta.url)));
const { chromium } = require('playwright-core');
const out = await esbuild.build({ entryPoints: [fileURLToPath(new URL('./web/NewArch.jsx', import.meta.url))], bundle: true, write: false, format: 'iife', jsx: 'automatic',
  nodePaths: [fileURLToPath(new URL('../../_verify/node_modules', import.meta.url))], define: { 'process.env.NODE_ENV': '"development"' } });
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 411, height: 838 } });
await page.setContent('<body style="margin:0"><div id="root"></div></body>');
await page.addScriptTag({ content: out.outputFiles[0].text });
await page.waitForTimeout(300);
console.log(`chrome ${browser.version()}`);
console.log((await page.evaluate(() => window.logs)).join('\n'));
await browser.close();

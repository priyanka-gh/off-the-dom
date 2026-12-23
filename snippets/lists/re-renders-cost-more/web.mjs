// Bundles web/ReRender.jsx with esbuild (React development build) and runs
// each variant in Chrome. Run from snippets/_verify:
//   node ../lists/re-renders-cost-more/web.mjs
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require = createRequire(new URL('../../_verify/package.json', import.meta.url));
const esbuild = require(fileURLToPath(new URL('../../../node_modules/esbuild', import.meta.url)));
const { chromium } = require('playwright-core');

const out = await esbuild.build({
  entryPoints: [fileURLToPath(new URL('./web/ReRender.jsx', import.meta.url))],
  bundle: true, write: false, format: 'iife', jsx: 'automatic',
  nodePaths: [fileURLToPath(new URL('../../_verify/node_modules', import.meta.url))],
  define: { 'process.env.NODE_ENV': '"development"' },
});
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 411, height: 838 } });
await page.setContent('<body style="margin:0;font:16px sans-serif"></body>');
await page.addScriptTag({ content: out.outputFiles[0].text });
console.log(`chrome ${browser.version()}, react-dom ${require('react-dom/package.json').version} (development)`);
for (const v of ['plain', 'memo', 'inline']) console.log(await page.evaluate((v) => window.runVariant(v), v));
await browser.close();

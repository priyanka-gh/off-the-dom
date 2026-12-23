// Blocks the browser's main thread for 200 ms and records every animation frame
// before, during and after, to show what a JavaScript stall does on the web.
// Run from snippets/_verify:  node ../phone/two-threads/stall.mjs
import { createRequire } from 'node:module';
const require = createRequire(new URL('../../_verify/package.json', import.meta.url));
const { chromium } = require('playwright-core');

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage();
console.log(`chrome ${browser.version()}`);

const result = await page.evaluate(
  () =>
    new Promise((resolve) => {
      const stamps = [];
      let stalled = null;
      const start = performance.now();
      function frame(t) {
        stamps.push(t - start);
        if (t - start < 1000) requestAnimationFrame(frame);
        else resolve({ stamps, stalled });
      }
      requestAnimationFrame(frame);
      // At 300 ms, keep the main thread busy for 200 ms: no frames can be produced.
      setTimeout(() => {
        const from = performance.now();
        while (performance.now() - from < 200) {}
        stalled = [from - start, performance.now() - start];
      }, 300);
    })
);

const gaps = result.stamps.slice(1).map((t, i) => t - result.stamps[i]);
const typical = [...gaps].sort((a, b) => a - b)[Math.floor(gaps.length / 2)];
console.log(`frames in 1 s: ${result.stamps.length}`);
console.log(`typical gap between frames: ${typical.toFixed(1)} ms`);
console.log(`stall ran from ${result.stalled[0].toFixed(0)} ms to ${result.stalled[1].toFixed(0)} ms`);
gaps.forEach((g, i) => {
  if (g > typical * 1.5) console.log(`gap of ${g.toFixed(1)} ms between frames at ${result.stamps[i].toFixed(0)} ms and ${result.stamps[i + 1].toFixed(0)} ms`);
});
await browser.close();

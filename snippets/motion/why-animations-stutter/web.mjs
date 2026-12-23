// The web side of "Why animations stutter": in Chrome, one box slides with a
// CSS transition on transform (orange), one with a requestAnimationFrame loop
// setting `left` (violet). 3 s in, the page's main thread is blocked for 5 s.
// Frames come from CDP's screencast; a tiny PNG decoder finds each box.
// Run from snippets/_verify: node ../motion/why-animations-stutter/web.mjs
import { createRequire } from 'node:module';
import { inflateSync } from 'node:zlib';
const require = createRequire(new URL('../../_verify/package.json', import.meta.url));
const { chromium } = require('playwright-core');

const html = `<body style="margin:0;background:#fff">
<div id="css" style="position:absolute;top:100px;left:20px;width:60px;height:60px;background:#ff9a4d;transition:transform 12s linear"></div>
<div id="raf" style="position:absolute;top:220px;left:20px;width:60px;height:60px;background:#a993ff"></div>
<script>
window.go = () => {
  const t0 = performance.now();
  document.getElementById('css').style.transform = 'translateX(300px)';
  const raf = document.getElementById('raf');
  (function step() { const p = Math.min((performance.now() - t0) / 12000, 1); raf.style.left = (20 + 300 * p) + 'px'; if (p < 1) requestAnimationFrame(step); })();
  setTimeout(() => { const end = Date.now() + 5000; while (Date.now() < end) {} }, 3000);
  return Date.now();
};
</script></body>`;

function decodePng(buf) {   // 8-bit RGB or RGBA, non-interlaced
  let w, h, ch, idat = [];
  for (let i = 8; i < buf.length;) {
    const len = buf.readUInt32BE(i), type = buf.toString('ascii', i + 4, i + 8), data = buf.subarray(i + 8, i + 8 + len);
    if (type === 'IHDR') { w = data.readUInt32BE(0); h = data.readUInt32BE(4); ch = data[9] === 6 ? 4 : 3; }
    if (type === 'IDAT') idat.push(data);
    i += 12 + len;
  }
  const raw = inflateSync(Buffer.concat(idat)), stride = w * ch, out = Buffer.alloc(h * stride);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)], src = y * (stride + 1) + 1;
    for (let x = 0; x < stride; x++) {
      const a = x >= ch ? out[y * stride + x - ch] : 0, b = y ? out[(y - 1) * stride + x] : 0, c = x >= ch && y ? out[(y - 1) * stride + x - ch] : 0;
      const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
      const pred = [0, a, b, (a + b) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? b : c][f];
      out[y * stride + x] = (raw[src + x] + pred) & 255;
    }
  }
  return { w, h, ch, out };
}
function findX({ w, ch, out }, y, rgb) {
  for (let x = 0; x < w; x++) { const i = (y * w + x) * ch; if (Math.abs(out[i] - rgb[0]) < 30 && Math.abs(out[i + 1] - rgb[1]) < 30 && Math.abs(out[i + 2] - rgb[2]) < 30) return x - 20; }
  return null;
}

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 411, height: 400 } });
await page.setContent(html);
const cdp = await page.context().newCDPSession(page);
const frames = [];
cdp.on('Page.screencastFrame', (f) => { frames.push({ t: Date.now(), data: f.data }); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
await cdp.send('Page.startScreencast', { format: 'png', everyNthFrame: 1 });
await page.waitForTimeout(500);
const start = await page.evaluate(() => window.go());
await page.waitForTimeout(13500);
await cdp.send('Page.stopScreencast');
console.log(`chrome ${browser.version()}; block from 3000 to 8000 ms after start`);
let last = '';
for (const f of frames) {
  const img = decodePng(Buffer.from(f.data, 'base64'));
  const line = `css transition ${findX(img, 130, [0xff, 0x9a, 0x4d])}   rAF loop ${findX(img, 250, [0xa9, 0x93, 0xff])}`;
  if (line !== last && f.t - start > -200) console.log(`${String(f.t - start).padStart(6)} ms   ${line}`);
  last = line;
}
console.log(`${frames.length} frames received`);
await browser.close();

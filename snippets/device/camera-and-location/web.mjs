// The web side of "Camera and location", in Chrome with its fake camera and a
// set position. Run from snippets/_verify: node ../device/camera-and-location/web.mjs
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
const require = createRequire(new URL('../../_verify/package.json', import.meta.url));
const { chromium } = require('playwright-core');
const server = createServer((_, res) => res.setHeader('content-type', 'text/html').end('<video muted></video>')).listen(8092, '127.0.0.1');
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--use-fake-device-for-media-stream', '--host-resolver-rules=MAP insecure.test 127.0.0.1'] });
console.log(`chrome ${browser.version()}`);
const probe = () => ({ secure: isSecureContext, geolocation: typeof navigator.geolocation, mediaDevices: typeof navigator.mediaDevices });
const getPosition = () => new Promise((r) => navigator.geolocation.getCurrentPosition(
  (p) => r(`${p.coords.latitude}, ${p.coords.longitude}, accuracy ${p.coords.accuracy} m`), (e) => r(`error code ${e.code}: ${e.message}`)));
const photograph = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    const video = document.querySelector('video'); video.srcObject = stream; await video.play();
    const canvas = Object.assign(document.createElement('canvas'), { width: video.videoWidth, height: video.videoHeight });
    canvas.getContext('2d').drawImage(video, 0, 0);
    const blob = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', 1));
    stream.getTracks().forEach((t) => t.stop());
    return `${canvas.width}x${canvas.height} ${blob.type}, ${Math.round(blob.size / 1024)} KB, in memory as a Blob`;
  } catch (e) { return `threw ${e.name}: ${e.message}`; }
};
for (const [label, url, permissions] of [
  ['http://127.0.0.1, both allowed', 'http://127.0.0.1:8092/', ['geolocation', 'camera']],
  ['http://127.0.0.1, both refused', 'http://127.0.0.1:8092/', []],
  ['http://insecure.test', 'http://insecure.test:8092/', null],
]) {
  const context = await browser.newContext({ geolocation: { latitude: 48.8584, longitude: 2.2945, accuracy: 5 }, permissions: permissions ?? [] });
  const page = await context.newPage(); await page.goto(url);
  console.log(`== ${label}: ${JSON.stringify(await page.evaluate(probe))}`);
  console.log(`getCurrentPosition: ${await page.evaluate(getPosition)}`);
  console.log(`getUserMedia: ${await page.evaluate(photograph)}`);
  await context.close();
}
await browser.close(); server.close();

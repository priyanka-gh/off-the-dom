// What the browser downloads for the web version of the pothole app, and how
// many lines each version took. Run from this folder: node size.mjs
import { createRequire } from 'node:module';
import { gzipSync } from 'node:zlib';
import { readFile } from 'node:fs/promises';
const { build } = createRequire(new URL('../../../package.json', import.meta.url))('esbuild');
const P = new URL('../port-a-web-app/', import.meta.url).pathname;
const js = (await build({ entryPoints: [P + 'web/main.tsx'], bundle: true, write: false, minify: true, jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' } })).outputFiles[0].contents;
const css = await readFile(P + 'web/style.css');
console.log(`web app: ${Math.round((js.length + css.length) / 1024)} KB, ${Math.round((gzipSync(js).length + gzipSync(css).length) / 1024)} KB compressed`);
const lines = async (f) => (await readFile(P + f, 'utf8')).split('\n').filter((l) => l.trim()).length;
console.log(`lines, web: App.tsx ${await lines('web/App.tsx')}, style.css ${await lines('web/style.css')}`);
console.log(`lines, native: App.tsx ${await lines('native/App.tsx')} (styles included)`);
console.log(`lines, shared: reports.ts ${await lines('native/sample-assets/reports.ts')}`);

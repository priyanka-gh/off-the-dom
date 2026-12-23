// A small update server that speaks the Expo Updates protocol, for one update:
//   node server.mjs <folder from `expo export`> <runtime version>
// It answers GET /manifest and serves the files the manifest names.
import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
const [dir, runtimeVersion] = process.argv.slice(2), root = resolve(dir), base = 'http://10.0.2.2:8095';
const { android } = JSON.parse(await readFile(join(root, 'metadata.json'))).fileMetadata;
const hash = (b) => createHash('sha256').update(b).digest('base64url');
const asset = async (path, contentType, ext) => ({ hash: hash(await readFile(join(root, path))), key: createHash('md5').update(path).digest('hex'), contentType, ...(ext && { fileExtension: `.${ext}` }), url: `${base}/file?path=${encodeURIComponent(path)}` });
const launchAsset = await asset(android.bundle, 'application/javascript');
const h = createHash('sha256').update(launchAsset.hash).digest('hex');
const manifest = {
  id: `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`,
  createdAt: new Date().toISOString(), runtimeVersion, launchAsset,
  assets: await Promise.all(android.assets.map((a) => asset(a.path, 'image/png', a.ext))), metadata: {}, extra: {},
};
createServer(async (req, res) => {
  const url = new URL(req.url, base);
  if (url.pathname === '/manifest') {
    const wants = req.headers['expo-runtime-version'], match = wants === runtimeVersion;
    console.log(`GET /manifest  expo-platform: ${req.headers['expo-platform']}  expo-runtime-version: ${wants}  -> ${match ? `update ${manifest.id}` : '204, nothing for that runtime'}`);
    res.setHeader('expo-protocol-version', '1'); res.setHeader('expo-sfv-version', '0'); res.setHeader('cache-control', 'private, max-age=0');
    if (!match) return res.writeHead(204).end();
    return res.setHeader('content-type', 'application/expo+json').end(JSON.stringify(manifest));
  }
  const file = resolve(root, url.searchParams.get('path') ?? '');
  if (!file.startsWith(root + sep)) return res.writeHead(404).end();
  try { const body = await readFile(file); console.log(`GET /file  ${file.slice(root.length + 1).replace(/[0-9a-f]{24,}/, '<hash>')}  ${Math.round(body.length / 1024)} KB`); res.end(body); } catch { res.writeHead(404).end(); }
}).listen(8095, '127.0.0.1', () => console.log(`serving runtime ${runtimeVersion}`));

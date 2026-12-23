// Writes server/big.png (3000 x 2000) and server/small.png (300 x 200): the
// same picture at two sizes, a violet half and an orange half with a dark
// border. node make-images.mjs
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (b) => { let c = 0xffffffff; for (const x of b) c = crcTable[(c ^ x) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
function png(w, h, px) {
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const [r, g, b] = px(x, y); const i = y * (w * 3 + 1) + 1 + x * 3; raw[i] = r; raw[i + 1] = g; raw[i + 2] = b; }
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
const pic = (w, h) => (x, y) => (x < w / 15 || y < h / 10 || x >= w - w / 15 || y >= h - h / 10) ? [0x2a, 0x23, 0x47] : x < w / 2 ? [0xa9, 0x93, 0xff] : [0xff, 0x9a, 0x4d];
writeFileSync('server/big.png', png(3000, 2000, pic(3000, 2000)));
writeFileSync('server/small.png', png(300, 200, pic(300, 200)));
console.log('wrote server/big.png (3000 x 2000) and server/small.png (300 x 200)');

// Writes the solid-colour PNGs this chapter's runs use. Each density of the
// logo is a different colour, so a screenshot shows which file was picked.
//   node make-images.mjs
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const c = Buffer.alloc(4); c.writeUInt32BE(crc(td));
  return Buffer.concat([len, td, c]);
};
// pixel(x, y) -> [r, g, b]
function png(w, h, pixel) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 2; // 8-bit RGB
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const [r, g, b] = pixel(x, y); const i = y * (w * 3 + 1) + 1 + x * 3;
    raw[i] = r; raw[i + 1] = g; raw[i + 2] = b;
  }
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
const solid = (c) => () => c;
const out = 'native/sample-assets/';
writeFileSync(out + 'logo.png', png(100, 100, solid([0x9f, 0xd8, 0xff])));     // 1x: blue
writeFileSync(out + 'logo@2x.png', png(200, 200, solid([0xa9, 0x93, 0xff])));  // 2x: violet
writeFileSync(out + 'logo@3x.png', png(300, 300, solid([0xff, 0x9a, 0x4d])));  // 3x: orange
// A 300 x 200 "photo": left half violet, right half orange, with a dark 20px
// border, so cover/contain/stretch crops and squashes are easy to see.
const photo = png(300, 200, (x, y) => (x < 20 || y < 20 || x >= 280 || y >= 180) ? [0x2a, 0x23, 0x47] : x < 150 ? [0xa9, 0x93, 0xff] : [0xff, 0x9a, 0x4d]);
writeFileSync('server/photo.png', photo);
writeFileSync(out + 'logo.svg', '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="#9fe6c3"/></svg>\n');
console.log('wrote logo.png (100, blue), logo@2x.png (200, violet), logo@3x.png (300, orange), logo.svg, server/photo.png (300 x 200)');

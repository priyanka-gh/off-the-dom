# Converts a raw adb screencap (header + RGBA) to PNG, cropped to rows y0..y1 (px).
# python3 raw2png.py in.raw out.png y0 y1
import struct, sys, zlib
src, dst, y0, y1 = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
buf = open(src, 'rb').read(); w, h, _ = struct.unpack('<III', buf[:12]); off = len(buf) - w * h * 4
rows = b''.join(b'\x00' + buf[off + y * w * 4: off + (y + 1) * w * 4] for y in range(y0, y1))
def chunk(t, d): return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
png = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', w, y1 - y0, 8, 6, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(rows, 9)) + chunk(b'IEND', b'')
open(dst, 'wb').write(png)

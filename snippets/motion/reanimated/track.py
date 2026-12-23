# Reads raw adb screencaps (header + RGBA) and prints each box: the left edge
# of orange and violet (translateX, dp) and the right edge of green (width, dp).
import struct, sys
RATIO = 2.625
def row(buf, w, off, y_dp):
    y = int(y_dp * RATIO); return off + y * w * 4
def match(buf, i, rgb): return all(abs(buf[i + k] - rgb[k]) < 30 for k in range(3))
def left(buf, w, off, y_dp, rgb):
    r = row(buf, w, off, y_dp)
    for x in range(w):
        if match(buf, r + 4 * x, rgb): return round(x / RATIO - 20, 1)
def right(buf, w, off, y_dp, rgb):
    r = row(buf, w, off, y_dp)
    for x in range(w - 1, -1, -1):
        if match(buf, r + 4 * x, rgb): return round((x + 1) / RATIO - 20, 1)
for path in sys.argv[1:]:
    buf = open(path, 'rb').read(); w, h, _ = struct.unpack('<III', buf[:12]); off = len(buf) - w * h * 4
    t = path.split('/')[-1].split('.')[0]
    print(f"{t} ms   orange Animated JS {left(buf, w, off, 230, (0xff, 0x9a, 0x4d))}   violet Reanimated x {left(buf, w, off, 350, (0xa9, 0x93, 0xff))}   green Reanimated width {right(buf, w, off, 470, (0x3f, 0xbf, 0x7f))}")

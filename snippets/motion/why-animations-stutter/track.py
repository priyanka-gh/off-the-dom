# Reads raw adb screencaps (header + RGBA) and prints where each box is.
# python3 track.py frames/*.raw  -> one line per frame: time, orange x, violet x (dp)
import struct, sys
RATIO = 2.625
def find(buf, w, off, y_dp, rgb):
    y = int(y_dp * RATIO); row = off + y * w * 4
    for x in range(w):
        r, g, b = buf[row + 4 * x], buf[row + 4 * x + 1], buf[row + 4 * x + 2]
        if abs(r - rgb[0]) < 30 and abs(g - rgb[1]) < 30 and abs(b - rgb[2]) < 30:
            return round(x / RATIO - 20, 1)   # translateX in dp (box starts at left 20)
    return None
for path in sys.argv[1:]:
    buf = open(path, 'rb').read()
    w, h, fmt = struct.unpack('<III', buf[:12])
    off = len(buf) - w * h * 4
    t = path.split('/')[-1].split('.')[0]
    print(f"{t} ms   orange (JS driver) {find(buf, w, off, 230, (0xff, 0x9a, 0x4d))}   violet (native driver) {find(buf, w, off, 350, (0xa9, 0x93, 0xff))}")

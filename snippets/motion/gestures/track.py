# Prints each box's translateX (dp) in raw adb screencaps.
import struct, sys
RATIO = 2.625
def left(buf, w, off, y_dp, rgb):
    r = off + int(y_dp * RATIO) * w * 4
    for x in range(w):
        i = r + 4 * x
        if all(abs(buf[i + k] - rgb[k]) < 30 for k in range(3)): return round(x / RATIO - 20, 1)
for path in sys.argv[1:]:
    buf = open(path, 'rb').read(); w, h, _ = struct.unpack('<III', buf[:12]); off = len(buf) - w * h * 4
    print(f"{path.split('/')[-1][:-4]:>14}   orange PanResponder {left(buf, w, off, 230, (0xff, 0x9a, 0x4d))}   violet usePanGesture {left(buf, w, off, 350, (0xa9, 0x93, 0xff))}   green runOnJS {left(buf, w, off, 470, (0x3f, 0xbf, 0x7f))}")

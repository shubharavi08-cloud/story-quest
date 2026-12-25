#!/usr/bin/env python3
"""Pandalam Palace spot-the-difference: two of our album paintings and a changed copy of each.

  python3 -I _tools/build_spot_difference.py <albums/F_art folder> [check.jpg]

Writes img/pandalam-palace/{a,b}{1,2}.webp (880x600). Positions are in the game's 440x300 scene."""
import os, sys
import numpy as np, cv2
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ART, OUT = sys.argv[1], os.path.join(ROOT, "img", "pandalam-palace")


def load(name, cx):
    im = Image.open(os.path.join(ART, "F6", name)).convert("RGB")
    W, H = im.size
    ch = H * .96
    cw = ch * 440 / 300
    x = min(max(cx * W - cw / 2, 0), W - cw)
    return np.array(im.resize((880, 600), Image.LANCZOS, box=(x, (H - ch) / 2, x + cw, (H - ch) / 2 + ch)))


def mask(x, y, rx, ry=None, soft=5):
    m = np.zeros((600, 880), np.float32)
    cv2.ellipse(m, (x * 2, y * 2), (rx * 2, (ry or rx) * 2), 0, 0, 360, 1.0, -1)
    return cv2.GaussianBlur(m, (0, 0), soft / 2)


def blend(a, b, m):
    return (a * (1 - m[..., None]) + b * m[..., None]).astype(np.uint8)


def wipe(im, x, y, rx, ry=None):
    m = mask(x, y, rx, ry, 1)
    return cv2.inpaint(im, (m > .2).astype(np.uint8) * 255, 7, cv2.INPAINT_TELEA)


def clone(im, x, y, rx, ry, dx, dy):
    src = np.roll(im, (-dy * 2, -dx * 2), axis=(0, 1))
    return blend(im, src, mask(x, y, rx, ry, 8))


def recolour(im, x, y, rx, ry, pick, hue=None, sat=None, val=None):
    """change hue/saturation/brightness of the pixels `pick` accepts inside an oval"""
    hsv = cv2.cvtColor(im, cv2.COLOR_RGB2HSV).astype(np.float32)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    sel = cv2.GaussianBlur(pick(h, s, v).astype(np.float32), (0, 0), .8) * mask(x, y, rx, ry, 2)
    new = hsv.copy()
    if hue is not None:
        new[..., 0] = hue
    if sat is not None:
        new[..., 1] = np.clip(sat(s), 0, 255)
    if val is not None:
        new[..., 2] = np.clip(val(v), 0, 255)
    rgb = cv2.cvtColor(new.astype(np.uint8), cv2.COLOR_HSV2RGB)
    return blend(im, rgb, sel)


red = lambda h, s, v: ((h < 10) | (h > 165)) & (s > 110) & (v > 40)
dark = lambda h, s, v: v < 85
gold = lambda h, s, v: (h > 8) & (h < 38) & (s > 80) & (v > 90)
any_ = lambda h, s, v: v >= 0


def tiles(im, corners, hue):
    """give one roof slope new tiles: recolour the warm pixels inside the four corners"""
    m = np.zeros((600, 880), np.float32)
    cv2.fillPoly(m, [np.array([(x * 2, y * 2) for x, y in corners])], 1.0, cv2.LINE_AA)
    hsv = cv2.cvtColor(im, cv2.COLOR_RGB2HSV).astype(np.float32)
    m *= (((hsv[..., 0] < 28) | (hsv[..., 0] > 170)) & (hsv[..., 1] > 40)).astype(np.float32)
    new = hsv.copy()
    new[..., 0] = hue
    new[..., 1] *= .7
    rgb = cv2.cvtColor(new.astype(np.uint8), cv2.COLOR_HSV2RGB)
    return blend(im, rgb, cv2.GaussianBlur(m, (0, 0), .7))


def moon(im, x, y, r):
    glow = mask(x, y, r + 4, None, 14) * .45
    out = blend(im, np.full_like(im, (255, 236, 190)), glow)
    m = np.zeros((600, 880), np.float32)
    cv2.circle(m, (x * 2, y * 2), r * 2, 1.0, -1, cv2.LINE_AA)
    cv2.circle(m, (x * 2 + r, y * 2 - r // 2), int(r * 1.75), 0.0, -1, cv2.LINE_AA)
    return blend(out, np.full_like(im, (255, 242, 205)), cv2.GaussianBlur(m, (0, 0), .7))


def one():
    a = load("q10.png", .52)
    b = a.copy()
    b = recolour(b, 116, 141, 12, 29, red, hue=62)                                   # shawl turns green
    b = clone(b, 306, 18, 9, 9, 17, 5)                                                          # big star gone
    b = moon(b, 196, 24, 11)                                                         # a moon appears
    b = wipe(b, 327, 32, 6, 11)                                                      # roof spire gone
    b = recolour(b, 401, 192, 11, 30, red, hue=26, sat=lambda s: s * 1.1, val=lambda v: v * 1.5 + 50)  # red shawl turns yellow
    b = tiles(b, [(4, 121), (73, 128), (74, 153), (4, 148)], 78)                     # side roof turns green
    b = recolour(b, 145, 132, 16, 10, dark, hue=2, sat=lambda s: 0 * s + 210, val=lambda v: v * 1.4 + 75)  # red cap
    b = clone(b, 388, 32, 8, 8, -15, 7)                                                          # small star gone
    b = wipe(b, 355, 181, 17, 6)                                                     # lamp flames out
    return a, b


def two():
    a = load("q18.png", .47)
    b = a.copy()
    b = clone(b, 289, 38, 11, 11, 20, 9)                                                         # big star gone
    b = clone(b, 50, 32, 11, 11, 19, -4)                                                         # left star gone
    b = recolour(b, 153, 20, 16, 20, gold, hue=110, sat=lambda s: s * .12, val=lambda v: v * 1.05)  # silver top
    b = wipe(b, 261, 210, 7, 10)                                                     # one lamp gone
    b = recolour(b, 338, 260, 10, 30, dark, hue=20, sat=lambda s: s * .15 + 18, val=lambda v: v * 1.1 + 150)  # white dress
    b = clone(b, 272, 112, 7, 12, 15, 2)                                                     # spire gone
    b = clone(b, 412, 30, 26, 30, -62, 8)                                            # leaves gone
    b = recolour(b, 413, 223, 10, 14, any_, hue=88, sat=lambda s: s * .9 + 40)       # door painted green
    b = recolour(b, 62, 118, 28, 24, lambda h, s, v: (h > 30) & (h < 95) & (s > 50), hue=14, val=lambda v: v * 1.35)  # palm turns orange
    return a, b


pairs = [one(), two()]
for n, (a, b) in enumerate(pairs, 1):
    for k, im in (("a", a), ("b", b)):
        Image.fromarray(im).save(os.path.join(OUT, "%s%d.webp" % (k, n)), "WEBP", quality=90, method=6)
if len(sys.argv) > 2:
    Image.fromarray(np.vstack([np.hstack(p) for p in pairs])).save(sys.argv[2], quality=90)

#!/usr/bin/env python3
"""Jigsaw and 18 Steps puzzle pictures, cropped from our own Ayyappa album paintings.

  python3 -I _tools/build_puzzle_art.py <albums/F_art folder> [preview.jpg]

Writes img/sabarimala-jigsaw/j*.webp, t*.webp, img/steps-puzzle/s*.webp, t*.webp and the two card
thumbnails. Pictures already painted (jigsaw 4, 7, 11 and steps 11, 12) are left as they are."""
import io, os, subprocess, sys
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ART = sys.argv[1]
IMG = os.path.join(ROOT, "img")

# picture number: (source, centre x 0..1, centre y 0..1, height used 0..1)
JIG = {1: ("F1_forest/p16.png", .64, .5, 1.0), 2: ("F6/q10.png", .47, .5, .96), 3: ("F2_water/w16.png", .50, .52, .88),
       5: ("@ayyappa/stream.jpg", .5, .5, 1.0), 6: ("F4_pastel/art/l17.png", .46, .5, 1.0), 8: ("@ayyappa/irumudi_kit.jpg", .5, .5, 1.0),
       9: ("F6/q29.png", .50, .5, .98), 10: ("F6/q24.png", .66, .5, 1.0), 12: ("F6/q09.png", .40, .5, .84)}
STEP = {1: ("F6/q13.png", .52, .5, .91), 2: ("F1_forest/fs3.png", .40, .5, 1.0), 3: ("F2_water/w23.png", .60, .52, .88),
        4: ("F1_forest/p14.png", .50, .5, 1.0), 5: ("F4_pastel/art/l03.png", .56, .5, 1.0), 6: ("F6/q18.png", .44, .5, .98),
        7: ("F1_forest/p10.png", .42, .5, 1.0), 8: ("F6/q06.png", .50, .5, .81), 9: ("@ayyappa/hill_climb.jpg", .5, .5, 1.0),
        10: ("F6/q19.png", .52, .5, .97)}
SIZE = {"j": {2: (576, 768)}, "s": {2: (720, 720)}}


def old(path):
    """the picture as it is in the last commit, so re-running keeps the same size"""
    return Image.open(io.BytesIO(subprocess.check_output(["git", "-C", ROOT, "show", "HEAD:" + path])))


def crop(src, cx, cy, hf, w, h):
    p = os.path.join(IMG, src[1:]) if src.startswith("@") else os.path.join(ART, src)
    im = Image.open(p).convert("RGB")
    W, H = im.size
    ch = H * hf
    cw = ch * w / h
    if cw > W:
        cw, ch = W, W * h / w
    x = min(max(cx * W - cw / 2, 0), W - cw)
    y = min(max(cy * H - ch / 2, 0), H - ch)
    return im.resize((w, h), Image.LANCZOS, box=(x, y, x + cw, y + ch))


def thumb(pic, frame):
    """176 x 224 picture in the game's own gold frame (nine-slice so the corners keep their shape)"""
    W, H, c, k = 176, 224, 76, 22
    out = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    out.paste(pic.resize((W - 16, H - 16), Image.LANCZOS), (8, 8))
    xs, ys = [0, c, 400 - c, 400], [0, c, 400 - c, 400]
    xd, yd = [0, k, W - k, W], [0, k, H - k, H]
    for i in range(3):
        for j in range(3):
            if i == 1 and j == 1:
                continue
            part = frame.crop((xs[i], ys[j], xs[i + 1], ys[j + 1])).resize((xd[i + 1] - xd[i], yd[j + 1] - yd[j]), Image.LANCZOS)
            out.alpha_composite(part, (xd[i], yd[j]))
    return out


before_after = []
for game, pre, table in (("sabarimala-jigsaw", "j", JIG), ("steps-puzzle", "s", STEP)):
    frame = Image.open(os.path.join(IMG, game, "frame.webp")).convert("RGBA")
    for n, (src, cx, cy, hf) in table.items():
        rel = "img/%s/%s%d.webp" % (game, pre, n)
        was = old(rel).convert("RGB")
        w, h = SIZE[pre].get(n, (576, 768))
        new = crop(src, cx, cy, hf, w, h)
        new.save(os.path.join(ROOT, rel), "WEBP", quality=86, method=6)
        thumb(new, frame).save(os.path.join(IMG, game, "t%d.webp" % n), "WEBP", quality=88, method=6)
        before_after.append((was, new))

if len(sys.argv) > 2:
    cw, ch, cols = 200, 266, 4
    rows = (len(before_after) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (2 * cw + 44), 70 + rows * (ch + 16)), (26, 16, 52))
    d = ImageDraw.Draw(sheet)
    from PIL import ImageFont
    f = ImageFont.load_default(size=34)
    for i, (a, b) in enumerate(before_after):
        x, y = (i % cols) * (2 * cw + 44) + 14, 62 + (i // cols) * (ch + 16)
        for k, im in enumerate((a, b)):
            t = im.copy()
            t.thumbnail((cw, ch))
            sheet.paste(t, (x + k * (cw + 8) + (cw - t.width) // 2, y + (ch - t.height) // 2))
        if i < cols:
            d.text((x + 50, 14), "Before", font=f, fill=(190, 180, 210))
            d.text((x + cw + 66, 14), "After", font=f, fill=(255, 214, 110))
    sheet.save(sys.argv[2], quality=86)

# start-screen picture for the jigsaw: the painting with three pieces lifted out
def piece_mask(s):
    """one jigsaw piece, square of side s with round tabs right and below, notches left and above"""
    m = Image.new("L", (s * 2, s * 2), 0)
    d = ImageDraw.Draw(m)
    a, b, r = s // 2, s // 2 + s, int(s * .17)
    d.rectangle((a, a, b, b), fill=255)
    d.ellipse((b - r // 2, s - r, b + int(r * 1.5), s + r), fill=255)
    d.ellipse((s - r, b - r // 2, s + r, b + int(r * 1.5)), fill=255)
    d.ellipse((a - r // 2, s - r, a + int(r * 1.5), s + r), fill=0)
    d.ellipse((s - r, a - r // 2, s + r, a + int(r * 1.5)), fill=0)
    return m


def poster():
    from PIL import ImageFilter
    W, H = 640, 1387
    pic = crop("F1_forest/p16.png", .66, .5, 1.0, 640, 720)
    bg = crop("F1_forest/p16.png", .5, .5, 1.0, W, H).filter(ImageFilter.GaussianBlur(26))
    bg = Image.blend(bg, Image.new("RGB", (W, H), (26, 16, 52)), .45).convert("RGBA")
    y0 = 150
    board = pic.convert("RGBA")
    lifted = []
    s = 150
    for (x, y, angle, nx, ny) in ((150, 130, -14, 40, 800), (360, 300, 11, 250, 840), (210, 450, -6, 450, 790)):
        m = piece_mask(s)
        cut = board.crop((x - s // 2, y - s // 2, x - s // 2 + 2 * s, y - s // 2 + 2 * s))
        piece = Image.new("RGBA", cut.size, (0, 0, 0, 0))
        piece.paste(cut, (0, 0), m)
        edge = m.filter(ImageFilter.FIND_EDGES).filter(ImageFilter.MaxFilter(5))
        piece.paste((255, 214, 120, 255), (0, 0), edge)
        lifted.append((piece.rotate(angle, expand=True, resample=Image.BICUBIC), nx, ny))
        hole = Image.new("RGBA", cut.size, (20, 10, 40, 190))
        board.paste(hole, (x - s // 2, y - s // 2), Image.composite(m, Image.new("L", m.size, 0), m))
    bg.alpha_composite(board, (0, y0))
    for piece, nx, ny in lifted:
        shadow = Image.new("RGBA", piece.size, (0, 0, 0, 0))
        shadow.paste((0, 0, 0, 150), (0, 0), piece.split()[3])
        bg.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(10)), (nx - 40, ny - 20))
        bg.alpha_composite(piece, (nx - 50, ny - 40))
    bg.convert("RGB").save(os.path.join(IMG, "sabarimala-jigsaw", "poster.jpg"), quality=86)


poster()

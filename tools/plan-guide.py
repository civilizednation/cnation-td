#!/usr/bin/env python3
"""Flat colour-coded layout plan of a map, in the exact frame of art/guides/<map>.png.

    python3 tools/plan-guide.py <map> [<map> ...]

Writes art/guides/<map>-plan.png (clean: attach this to the image tool instead of / together with the 3D guide) and
art/guides/<map>-plan-key.png (same plan with lane arrows, row/column numbers and labels — for reading, not for painting).
Made in 1.9.7 because the image model kept misreading the road of skyisle from the 3D guide (trees, props and shading hid the
lanes). Needs art/guides/<map>.json (node tools/make-guides.js <map>).
"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')

GRASS = (126, 196, 104); GRASS2 = (112, 182, 92); EDGE = (98, 160, 80)
ROAD = (240, 214, 160); ROAD_EDGE = (120, 86, 44)
GAP = (120, 196, 255); CLOUD = (236, 246, 255)
BRIDGE = (160, 108, 58); PLANK = (110, 70, 34)
MIST = (250, 250, 255)
PED_TOP = (255, 255, 255); PED_FRONT = (150, 156, 168); PED_LINE = (40, 40, 48)
ROCK = (150, 150, 150); ROCK_D = (96, 96, 100)
GATE = (200, 40, 40); CRYSTAL = (60, 230, 240)


def load_font(px):
    for f in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'):
        if os.path.exists(f):
            return ImageFont.truetype(f, px)
    return ImageFont.load_default()


def plan(mid):
    info = json.load(open(os.path.join(ROOT, 'art/guides', mid + '.json')))
    W, H, fw, fh, tz, SIN, COS = (info[k] for k in ('w', 'h', 'fw', 'fh', 'tz', 'SIN', 'COS'))
    GW, GH = info['px']

    def to(x, y, h=0.0):
        gx = (x - (W - 1) / 2 + fw / 2) / fw * GW
        Y = (y - (H - 1) / 2) * SIN - h * COS
        return (gx, (Y - tz * SIN + fh / 2) / fh * GH)

    cells = {(c, r): (t, h, road) for c, r, t, h, road in info['cells']}
    img = Image.new('RGB', (GW, GH), GRASS2)
    dr = ImageDraw.Draw(img)
    # ground everywhere (also outside the field) with a faint grid
    for r in range(-8, H + 8):
        for c in range(-2, W + 2):
            q = [to(c - .5, r - .5), to(c + .5, r - .5), to(c + .5, r + .5), to(c - .5, r + .5)]
            inside = 0 <= c < W and 0 <= r < H
            dr.polygon(q, fill=GRASS, outline=EDGE)
    lw = max(3, GW // 180)

    def quad(c, r, h, inset=0.0):
        a = .5 - inset
        return [to(c - a, r - a, h), to(c + a, r - a, h), to(c + a, r + a, h), to(c - a, r + a, h)]

    def is_road(c, r):
        v = cells.get((c, r))
        return bool(v and v[2])

    # water / gaps first; a water row that spans the whole field (sky gap, river) continues past both edges
    full = [r for r in range(H) if all(cells[(c, r)][0] in ('water', 'bridge') for c in range(W))]
    extra = {(c, r): ('water', 0, 0) for r in full for c in (-2, -1, W, W + 1)}
    for (c, r), (t, h, road) in list(cells.items()) + list(extra.items()):
        if t == 'water':
            dr.polygon(quad(c, r, 0), fill=GAP)
            x0, y0 = to(c - .3, r - .1); x1, y1 = to(c + .3, r + .15)
            dr.ellipse([x0, y0, x1, y1], fill=CLOUD)
    # road cells: fill, then dark edge only where the neighbour is not road (so lanes read as one continuous band)
    for (c, r), (t, h, road) in cells.items():
        if not road:
            continue
        fill = BRIDGE if t == 'bridge' else MIST if t in ('swamp', 'sand') else ROAD
        dr.polygon(quad(c, r, 0), fill=fill)
        if t == 'bridge':
            for k in range(1, 5):
                yy = r - .5 + k / 5
                dr.line([to(c - .42, yy), to(c + .42, yy)], fill=PLANK, width=lw)
        if t in ('swamp', 'sand'):
            for dx, dy in ((-.2, -.15), (.18, .05), (-.05, .25)):
                x0, y0 = to(c + dx - .2, r + dy - .12); x1, y1 = to(c + dx + .2, r + dy + .12)
                dr.ellipse([x0, y0, x1, y1], fill=(214, 220, 236))
    # the road also runs off the field at its ends (gate above, beyond the crystal below)
    for (c, r), (t, h, road) in cells.items():
        if not road:
            continue
        for (dc, dr_, a, b) in ((0, -1, (-.5, -.5), (.5, -.5)), (0, 1, (-.5, .5), (.5, .5)),
                                (-1, 0, (-.5, -.5), (-.5, .5)), (1, 0, (.5, -.5), (.5, .5))):
            n = (c + dc, r + dr_)
            if is_road(*n) or (not (0 <= n[0] < W and 0 <= n[1] < H) and (r == 0 or r == H - 1) and dc == 0):
                continue
            dr.line([to(c + a[0], r + a[1]), to(c + b[0], r + b[1])], fill=ROAD_EDGE, width=lw * 2)
    import subprocess
    js = "const D=require('./js/data.js');console.log(JSON.stringify(D.MAPS[process.argv[1]].paths))"
    paths = json.loads(subprocess.check_output(['node', '-e', js, mid], cwd=ROOT))
    for path in paths:  # road from the gate out of the field, in the direction the path comes from (top or side edge)
        (x0, y0), (x1, y1) = path[0], path[1]
        gx, gy = min(max(x0, 0), W - 1), min(max(y0, 0), H - 1)
        dx = (x0 > gx) - (x0 < gx) or 0; dy = (y0 > gy) - (y0 < gy) or 0
        if not dx and not dy:
            continue
        for k in range(1, 7):
            c, r = gx + dx * k, gy + dy * k
            dr.polygon(quad(c, r, 0), fill=ROAD)
            if dx:
                dr.line([to(c - .5, r - .5), to(c + .5, r - .5)], fill=ROAD_EDGE, width=lw * 2)
                dr.line([to(c - .5, r + .5), to(c + .5, r + .5)], fill=ROAD_EDGE, width=lw * 2)
            else:
                dr.line([to(c - .5, r - .5), to(c - .5, r + .5)], fill=ROAD_EDGE, width=lw * 2)
                dr.line([to(c + .5, r - .5), to(c + .5, r + .5)], fill=ROAD_EDGE, width=lw * 2)
    cx, cy = info['crystal']
    for rr in range(min(cy, H - 1) + 1, H + 6):
        if is_road(cx, H - 1):
            dr.polygon(quad(cx, rr, 0), fill=ROAD)
            dr.line([to(cx - .5, rr - .5), to(cx - .5, rr + .5)], fill=ROAD_EDGE, width=lw * 2)
            dr.line([to(cx + .5, rr - .5), to(cx + .5, rr + .5)], fill=ROAD_EDGE, width=lw * 2)
    # raised things, back rows first so front faces overlap correctly
    for r in range(H):
        for c in range(W):
            t, h, road = cells[(c, r)]
            if t == 'high':
                top = quad(c, r, h, .04)
                front = [top[3], top[2], to(c + .46, r + .46, 0), to(c - .46, r + .46, 0)]
                dr.polygon(front, fill=PED_FRONT, outline=PED_LINE, width=lw)
                dr.polygon(top, fill=PED_TOP, outline=PED_LINE, width=lw)
            elif t in ('rock', 'cliff'):
                x0, y0 = to(c - .38, r - .3, .2); x1, y1 = to(c + .38, r + .38, 0)
                dr.ellipse([x0, y0, x1, y1], fill=ROCK, outline=ROCK_D, width=lw)
    for g in info['gates']:
        c, r = g['x'], g['y']
        x0, y0 = to(c - .7, r - .2, .9); x1, y1 = to(c + .7, r + .2, 0)
        dr.rectangle([x0, y0, x1, y1], outline=GATE, width=lw * 4)
        dr.rectangle([x0 + lw * 4, y0 + lw * 4, x1 - lw * 4, y1], fill=(255, 120, 60))
    x, y = to(cx, min(cy, H - 1), 0)
    s = GW / fw * .42
    dr.ellipse([x - s, y - s * .55, x + s, y + s * .55], fill=(230, 236, 240), outline=PED_LINE, width=lw)
    dr.polygon([(x, y - s * 1.6), (x + s * .45, y - s * .6), (x, y + s * .1), (x - s * .45, y - s * .6)], fill=CRYSTAL, outline=(0, 120, 140))
    out = os.path.join(ROOT, 'art/guides', mid + '-plan.png')
    img.save(out)

    # annotated copy
    key = img.copy()
    kd = ImageDraw.Draw(key)
    f = load_font(int(GW / fw * .32)); fs = load_font(int(GW / fw * .26))
    for c in range(W):
        x, y = to(c, -0.95)
        kd.text((x, y), str(c), font=fs, fill=(30, 30, 30), anchor='mm')
    for r in range(H):
        x, y = to(-0.85, r)
        kd.text((x, y), str(r), font=fs, fill=(30, 30, 30), anchor='mm')
    # path arrows (waypoints from js/data.js)
    RED = (220, 30, 60)
    for pi, path in enumerate(paths):
        pts = [(min(max(x, -0.6), W - .4), min(max(y, -0.6), H - .4)) for x, y in path]
        for i in range(len(pts) - 1):
            (x0, y0), (x1, y1) = pts[i], pts[i + 1]
            a, b = to(x0, y0), to(x1, y1)
            kd.line([a, b], fill=RED, width=lw * 2)
            mx, my = to((x0 + x1) / 2, (y0 + y1) / 2)
            dx, dy = b[0] - a[0], b[1] - a[1]
            n = (dx * dx + dy * dy) ** .5 or 1
            ux, uy = dx / n, dy / n
            s = GW / fw * .28
            kd.polygon([(mx + ux * s, my + uy * s), (mx - ux * s * .6 - uy * s * .7, my - uy * s * .6 + ux * s * .7),
                        (mx - ux * s * .6 + uy * s * .7, my - uy * s * .6 - ux * s * .7)], fill=RED)
            lx, ly = mx + uy * s * 1.6, my - ux * s * 1.6
            r_ = s * .75
            kd.ellipse([lx - r_, ly - r_, lx + r_, ly + r_], fill=(255, 255, 255), outline=RED, width=lw)
            kd.text((lx, ly), str(i + 1), font=f, fill=RED, anchor='mm')
    out2 = os.path.join(ROOT, 'art/guides', mid + '-plan-key.png')
    key.save(out2)
    return out, out2, to, cells, info


if __name__ == '__main__':
    for mid in sys.argv[1:]:
        print(plan(mid)[:2])

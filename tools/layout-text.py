#!/usr/bin/env python3
"""Road / pedestal / special-ground positions of maps as image percentages, for painting prompts.

    python3 tools/layout-text.py <map> [<map> ...] > out.md
    python3 tools/layout-text.py --pending > docs/SECRET-LAYOUTS.md   (every secret map not released yet)

Positions are measured in the guide frame (art/guides/<map>.png, 1080x1920) — the same frame as the flat plan
(<map>-plan.png), so a painting made from either can be checked with the same numbers. x is from the left edge, y from the top.
For each map: a Korean table (cells and %), and an English block to paste into the image tool after the theme prompt.
"""
import json, os, subprocess, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
DIRK = {(1, 0): '오른쪽', (-1, 0): '왼쪽', (0, 1): '아래', (0, -1): '위'}
DIRE = {(1, 0): 'RIGHT', (-1, 0): 'LEFT', (0, 1): 'DOWN', (0, -1): 'UP'}


def node(js, *args):
    return json.loads(subprocess.check_output(['node', '-e', js, *args], cwd=ROOT))


def describe(mid, D):
    info = json.load(open(os.path.join(ROOT, 'art/guides', mid + '.json')))
    W, H, fw, fh, tz, SIN, COS = (info[k] for k in ('w', 'h', 'fw', 'fh', 'tz', 'SIN', 'COS'))

    def px(x, y, h=0.0):
        gx = (x - (W - 1) / 2 + fw / 2) / fw
        Y = (y - (H - 1) / 2) * SIN - h * COS
        return gx * 100, (Y - tz * SIN + fh / 2) / fh * 100

    def xband(c): return '%d–%d%%' % (round(px(c - .5, 0)[0]), round(px(c + .5, 0)[0]))
    def yband(r): return '%d–%d%%' % (round(px(0, r - .5)[1]), round(px(0, r + .5)[1]))
    def ctr(c, r, h=0.0):
        x, y = px(c, r, h); return '(%d%%, %d%%)' % (round(x), round(y))

    m = D['maps'][mid]
    cells = {(c, r): (t, h) for c, r, t, h, road in info['cells']}
    clamp = lambda x, y: (min(max(x, 0), W - 1), min(max(y, 0), H - 1))
    ko, en = [], []
    name = m['name']
    ko.append('## %s — `%s`\n' % (name, mid))
    ko.append('밑그림 `art/guides/%s.png` · 평면 배치도 `art/guides/%s-plan.png` (1080×1920). 칸 좌표 (가로 열, 세로 줄), 위치는 이미지 비율 '
              '(x = 왼쪽에서, y = 위에서).\n' % (mid, mid))
    ko.append('### 길\n')
    ko.append('| 길 | 구간 | 방향 | 칸 | 이미지 위치 |\n|---|---|---|---|---|')
    en.append('THE ROAD — exact positions (percent of the image; x from the left, y from the top). One road per gate, no branches, no loops,'
              ' no dead ends:')
    for pi, path in enumerate(m['paths']):
        pts = [tuple(p) for p in path]
        n = 0
        g = clamp(*pts[0])
        side = 'top edge' if pts[0][1] < 0 else 'left edge' if pts[0][0] < 0 else 'right edge' if pts[0][0] >= W else 'bottom edge' if pts[0][1] >= H else 'inside the field'
        en.append('Road %d enters from the %s at the gate %s.' % (pi + 1, side, ctr(*g)))
        for i in range(len(pts) - 1):
            a, b = clamp(*pts[i]), clamp(*pts[i + 1])
            if a == b:
                continue
            d = ((b[0] > a[0]) - (b[0] < a[0]), (b[1] > a[1]) - (b[1] < a[1]))
            n += 1
            if d[1] == 0:
                where = 'y %s, x %d%% → %d%%' % (yband(a[1]), round(px(a[0], 0)[0]), round(px(b[0], 0)[0]))
                ewhere = 'along the row y %s from x %d%% to x %d%%' % (yband(a[1]), round(px(a[0], 0)[0]), round(px(b[0], 0)[0]))
            else:
                where = 'x %s, y %d%% → %d%%' % (xband(a[0]), round(px(0, a[1])[1]), round(px(0, b[1])[1]))
                ewhere = 'in the column x %s from y %d%% to y %d%%' % (xband(a[0]), round(px(0, a[1])[1]), round(px(0, b[1])[1]))
            ko.append('| %d | %d | %s | (%d,%d)→(%d,%d) | %s |' % (pi + 1, n, DIRK[d], a[0], a[1], b[0], b[1], where))
            en.append('%d. %s %s.' % (n, DIRE[d], ewhere))
    cr = clamp(*m['paths'][0][-1])
    ko.append('\n문: %s · 수정: (%d,%d) %s\n' % (', '.join('(%d,%d) %s' % (*clamp(*p[0]), ctr(*clamp(*p[0]))) for p in m['paths']),
                                                 cr[0], cr[1], ctr(*cr)))
    last = m['paths'][0][-1]
    beyond = last[1] >= H or last[0] < 0 or last[0] >= W
    en.append('The crystal is at %s, at the end of the road%s.' % (ctr(*cr), '; the road continues past it to the image edge' if beyond else ''))
    # special ground
    groups = {}
    for (c, r), (t, h) in cells.items():
        if t in ('water', 'bridge', 'swamp', 'sand'):
            groups.setdefault(t, []).append((c, r))
    label = {'water': ('물 칸 (테마: 연못·틈 등)', 'WATER / GAP cells'), 'bridge': ('다리', 'BRIDGES (part of the road)'),
             'swamp': ('감속 길', 'SLOW ROAD cells (still road)'), 'sand': ('감속 길', 'SLOW ROAD cells (still road)')}
    if groups:
        ko.append('### 특수 지형\n')
        ko.append('| 종류 | 칸 | 칸 중심 위치 |\n|---|---|---|')
        for t, cs in groups.items():
            cs.sort(key=lambda p: (p[1], p[0]))
            ko.append('| %s | %d칸: %s | %s |' % (label[t][0], len(cs), ' '.join('(%d,%d)' % p for p in cs), ' '.join(ctr(*p) for p in cs)))
            en.append('%s — %d, centred at: %s.' % (label[t][1], len(cs), ', '.join(ctr(*p) for p in cs)))
        ko.append('')
    # pedestals
    highs = sorted([p for p, (t, h) in cells.items() if t == 'high'], key=lambda p: (p[1], p[0]))
    ko.append('### 발판 (%d개)\n' % len(highs))
    ko.append('| # | 칸 | 윗면 중심 위치 | 칸 범위 (x · y) |\n|---|---|---|---|')
    for i, (c, r) in enumerate(highs):
        h = cells[(c, r)][1]
        ko.append('| %d | (%d,%d) | %s | x %s · y %s |' % (i + 1, c, r, ctr(c, r, h), xband(c), yband(r)))
    en.append('RAISED PLATFORMS — exactly %d, top-face centres at: %s. None anywhere else.' %
              (len(highs), ', '.join(ctr(c, r, cells[(c, r)][1]) for c, r in highs)))
    blocked = sorted([p for p, (t, h) in cells.items() if t in ('rock', 'cliff', 'prop')], key=lambda p: (p[1], p[0]))
    ko.append('\n서지 못하는 칸(바위·절벽·건물 자리, 발판으로 그리면 안 됨): ' + ' '.join('(%d,%d)' % p for p in blocked))
    ko.append('\n**영어 위치 블록** (테마 프롬프트 뒤에 붙여 넣기)\n```\n' + '\n'.join(en) + '\n```\n')
    return '\n'.join(ko)


def main():
    js = ("const D=require('./js/data.js');const o={};for(const id in D.MAPS)o[id]={name:D.MAPS[id].name,paths:D.MAPS[id].paths};"
          "console.log(JSON.stringify({maps:o,secret:D.ENDLESS.secret,base:D.ENDLESS.maps,story:D.CHAPTERS.map(c=>c.map)}))")
    D = node(js)
    ids = sys.argv[1:]
    if ids == ['--pending']:
        done = set(D['secret']) | set(D['base']) | set(D['story'])
        ids = [i for i in D['maps'] if i not in done]
        print('# 시크릿 전장 위치 정보 (출시 전)\n')
        print('`python3 tools/layout-text.py --pending > docs/SECRET-LAYOUTS.md` 로 만든 문서. 길·발판을 옮기면 '
              '`node tools/make-guides.js <id>` → `python3 tools/plan-guide.py <id>` → 이 명령을 다시 실행한다.\n')
        print('그림 그리는 법: 평면 배치도 `art/guides/<id>-plan.png` 를 첨부하고, docs/ENDLESS-MAPS.md 의 그 전장 프롬프트 뒤에 '
              '아래 「영어 위치 블록」을 붙여 넣는다. 받은 그림은 이 표의 % 로 검사한다.\n')
    for i in ids:
        print(describe(i, D))


if __name__ == '__main__':
    main()

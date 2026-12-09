#!/usr/bin/env python3
"""Release staged secret battlefields in one step (owner: "OO 전장 출시해 줘" → out at once).

    python3 tools/release-secret.py <id> [<id> ...] [--version=X.Y.Z] [--date=YYYY-MM-DD]

A staged battlefield already has its painting (art/<id>.webp + MAP_ART), its layout matched to the painting, and its tuned monster
HP factor `ENDLESS_INFO[id].hp` — only `ENDLESS.secret` keeps it hidden. This script:
  1. adds the ids to ENDLESS.secret and sets ENDLESS_INFO[id].added = the new version (→ NEW badge + 「새 전장 도착!」 window)
  2. bumps the version (third digit by default): GAME_VERSION, index.html ?v= script tags, sw.js VERSION, README
  3. writes a section at the top of revisions.html / revisions-en.html and moves the 현재 / Current tag
  4. runs subset-fonts (bumps the index.html font ?v= if the fonts changed), map-sheet → docs/BATTLEFIELDS.md,
     layout-text --pending → docs/SECRET-LAYOUTS.md, i18n-check
Then commit, push and merge to main as usual (and add a line to CLAUDE.md).
"""
import datetime, json, os, re, subprocess, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
ICON = {'frost': '❄️', 'inferno': '🔥', 'skyisle': '☁️', 'clock': '🕰️', 'mushroom': '🍄', 'dragon': '🐉', 'ghostship': '👻', 'dune': '🏜️',
        'starsea': '🌌', 'abyss': '🐚', 'desk': '📜'}


def rd(p): return open(os.path.join(ROOT, p), encoding='utf-8').read()
def wr(p, s): open(os.path.join(ROOT, p), 'w', encoding='utf-8').write(s)
def run(*a, **k): return subprocess.run(a, cwd=ROOT, check=True, text=True, capture_output=True, **k).stdout


def main():
    ids = [a for a in sys.argv[1:] if not a.startswith('--')]
    opt = dict(a[2:].split('=', 1) for a in sys.argv[1:] if a.startswith('--') and '=' in a)
    if not ids:
        print(__doc__); sys.exit(1)
    js = ("const D=require('./js/data.js');console.log(JSON.stringify({maps:Object.fromEntries(Object.entries(D.MAPS).map(([k,v])=>[k,v.name])),"
          "art:Object.keys(D.MAP_ART),secret:D.ENDLESS.secret,info:D.ENDLESS_INFO}))")
    D = json.loads(run('node', '-e', js))
    for i in ids:
        if i not in D['maps']: sys.exit('unknown map ' + i)
        if i in D['secret']: sys.exit(i + ' is already released')
        if i not in D['art']: sys.exit(i + ' has no painting installed (MAP_ART)')
    en = {}
    for m in re.finditer(r'^"(.+?)":"(.*?)",?$', rd('js/lang-en.js'), re.M):
        en[m.group(1)] = m.group(2)
    old = re.search(r"GAME_VERSION='([\d.]+)'", rd('js/game.js')).group(1)
    a, b, c = map(int, old.split('.'))
    ver = opt.get('version', '%d.%d.%d' % (a, b, c + 1))
    date = opt.get('date', datetime.date.today().isoformat())

    # 1. data.js
    s = rd('js/data.js')
    m = re.search(r"(const ENDLESS=\{maps:\[[^\]]*\],secret:\[)([^\]]*)\]", s)
    cur = [x.strip().strip("'") for x in m.group(2).split(',') if x.strip()]
    s = s[:m.start(2)] + ','.join("'%s'" % x for x in cur + ids) + s[m.end(2):]
    for i in ids:
        m = re.search(r"\b%s:\{blurb:T\('[^']*'\)" % i, s[s.index('const ENDLESS_INFO='):])
        at = s.index('const ENDLESS_INFO=') + m.end()
        rest = s[at:]
        rest = re.sub(r"^,added:'[^']*'", '', rest)
        s = s[:at] + ",added:'%s'" % ver + rest
    wr('js/data.js', s)

    # 2. version
    g = rd('js/game.js').replace("GAME_VERSION='%s'" % old, "GAME_VERSION='%s'" % ver); wr('js/game.js', g)
    h = rd('index.html').replace('?v=%s"' % old, '?v=%s"' % ver); wr('index.html', h)
    w = rd('sw.js').replace("VERSION='%s'" % old, "VERSION='%s'" % ver); wr('sw.js', w)
    r = rd('README.md').replace('ver.%s' % old, 'ver.%s' % ver); wr('README.md', r)

    # 3. revisions
    info = D['info']
    def hp(i): return info.get(i, {}).get('hp', 1)
    names_ko = ' · '.join('%s %s' % (ICON.get(i, '✨'), D['maps'][i]) for i in ids)
    names_en = ' · '.join('%s %s' % (ICON.get(i, '✨'), en.get(D['maps'][i], D['maps'][i])) for i in ids)
    blurbs_ko = ''.join('<li>%s — %s</li>' % (D['maps'][i], info[i]['blurb']) for i in ids)
    blurbs_en = ''.join('<li>%s — %s</li>' % (en.get(D['maps'][i], D['maps'][i]), en.get(info[i]['blurb'], info[i]['blurb'])) for i in ids)
    bal_ko = ' · '.join('%s ×%s' % (D['maps'][i], ('%.2f' % hp(i)).rstrip('0').rstrip('.')) for i in ids)
    bal_en = ' · '.join('%s ×%s' % (en.get(D['maps'][i], D['maps'][i]), ('%.2f' % hp(i)).rstrip('0').rstrip('.')) for i in ids)
    n = len(ids)
    ko = ('<section class="rev" id="v%s">\n<h2>ver.%s <span class="date">%s</span> <span class="tag">현재</span></h2>\n'
          '<h3>변경 (무한 모드)</h3><ul><li>새 시크릿 전장 %d곳 — %s (스토리 최종장을 클리어하면 열립니다)</li>\n%s</ul>\n'
          '<h3>밸런스</h3><ul><li>새 전장 몬스터 체력을 길 모양에 맞춰 조정 — %s (기존 전장과 비슷한 난이도)</li></ul>\n</section>\n'
          % (ver, ver, date, n, names_ko, blurbs_ko, bal_ko))
    eng = ('<section class="rev" id="v%s">\n<h2>ver.%s <span class="date">%s</span> <span class="tag">Current</span></h2>\n'
           '<h3>Changes (Endless Mode)</h3><ul><li>%s new secret battlefield%s — %s (open when the story\'s final chapter is cleared)</li>\n%s</ul>\n'
           '<h3>Balance</h3><ul><li>Monster HP on the new battlefields is set to suit each road — %s (about as hard as the other battlefields)</li></ul>\n</section>\n'
           % (ver, ver, date, n, '' if n == 1 else 's', names_en, blurbs_en, bal_en))
    for p, sec, tag in (('revisions.html', ko, '현재'), ('revisions-en.html', eng, 'Current')):
        t = rd(p).replace(' <span class="tag">%s</span>' % tag, '', 1)
        k = t.index('<section class="rev"')
        wr(p, t[:k] + sec + t[k:])

    # 4. generated files and checks
    before = run('git', 'status', '--porcelain', 'fonts')
    run('python3', 'tools/subset-fonts.py')
    if run('git', 'status', '--porcelain', 'fonts') != before:
        h = rd('index.html')
        v = int(re.search(r'fonts/stylish\.woff2\?v=(\d+)', h).group(1))
        wr('index.html', h.replace('woff2?v=%d"' % v, 'woff2?v=%d"' % (v + 1)))
        print('fonts changed → font ?v=%d' % (v + 1))
    wr('docs/BATTLEFIELDS.md', run('node', 'tools/map-sheet.js'))
    wr('docs/SECRET-LAYOUTS.md', run('python3', 'tools/layout-text.py', '--pending'))
    try:
        print(run('node', 'tools/i18n-check.js').strip().splitlines()[-1])
    except Exception as e:
        print('i18n-check could not run (npm i --no-save acorn acorn-walk):', e)
    print('released %s as ver.%s (was %s)' % (', '.join(ids), ver, old))


if __name__ == '__main__':
    main()

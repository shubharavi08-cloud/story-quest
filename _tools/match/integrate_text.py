#!/usr/bin/env python3
"""Insert one state's TEXT data (from _tools/match/wip/<key>/content.json) into match-journey/index.html.

Usage: python3 integrate_text.py <key> <in_html> <out_html>
Adds: CH entry (after the previous built state on ROUTE), PLACES, PLOC, SPEC, XTRA, SB.visit, SB.lm, SB.fact,
RIDE, PEEK, MAPCOL, LANDC, RLAND, COLPAL.
NOT done here (needs art / map tools): MAPL, GEO, map/<key>_*.webp, img/match/<key>/*, JLB, unlocking (CH.length, OPENS).
Refuses to run twice for the same key. Check with: node --check on the extracted <script>.
"""
import json, re, sys, os

def js(o):
    return json.dumps(o, ensure_ascii=False)

def insert_after(s, marker, text):
    assert s.count(marker) == 1, (marker, s.count(marker))
    i = s.index(marker) + len(marker)
    return s[:i] + text + s[i:]

def main(key, src, dst):
    here = os.path.dirname(os.path.abspath(__file__))
    C = json.load(open(os.path.join(here, 'wip', key, 'content.json')))
    s = open(src, encoding='utf-8').read()
    assert f"{{key:'{key}'" not in s, f'{key} already in CH'
    route = json.loads(re.search(r"const ROUTE=(\[[^\]]*\])", s).group(1).replace("'", '"'))
    # CH entry goes right after the nearest earlier route state that is already in CH
    prev = None
    for k in route[:route.index(key)][::-1]:
        if f"{{key:'{k}'" in s:
            prev = k; break
    assert prev, 'no previous state in CH'
    i = s.index(f"{{key:'{prev}'")
    j = s.index("\n {key:'", i + 5) if "\n {key:'" in s[i + 5:] else None
    if not j:   # the last entry of CH: count brackets to its end
        d = 0; q = None; j = i
        while True:
            c = s[j]
            if q:
                if c == '\\': j += 1
                elif c == q: q = None
            elif c in '"\'`': q = c
            elif c in '{[(': d += 1
            elif c in '}])':
                d -= 1
                if d == 0: break
            j += 1
        j += 1
        if s[j] == ',': j += 1
        else: s = s[:j] + ',' + s[j:]; j += 1
    d = f'img/match/{key}'
    story = []
    for st in C['story']:
        e = {'img': st['img']}
        if 'at' in st: e['at'] = st['at']
        e.update({'en': st['en'], 'hi': st['hi'], 'kn': st['kn']})
        story.append(e)
    ch = (f"\n {{key:'{key}',name:{js(C['name'])},art:{js(C['art'])},\n"
          f"  paint:'{d}/painting.jpg',paintFallback:'{d}/painting.jpg',video:'{d}/alive.mp4',avail:44,\n"
          f"  tiles:{js(C['tiles'])},\n  names:{js(C['names'])},\n  look:{js(C['look'])},\n  more:{js(C['more'])},\n"
          f"  story:{js(story)}}},")
    s = s[:j] + ch + s[j:]
    s = insert_after(s, 'const PLACES={', f"\n{key}:{js(C['places'])},")
    s = insert_after(s, 'const PLOC={', f"\n{key}:{js(C['ploc'])},")
    s = insert_after(s, 'const SPEC={', f"\n {key}:{js(C['spec'])},")
    s = insert_after(s, 'const XTRA={', f"{key}:{js(C['xtra'])},\n ")
    s = insert_after(s, ' visit:{', f"{key}:{js(C['visit'])},")
    s = insert_after(s, ' lm:{', f"\n  {key}:{{hi:{js(C['look_hi'] + C['more_hi'])},kn:{js(C['look_kn'] + C['more_kn'])}}},")
    s = insert_after(s, ' fact:{', f"\n  {key}:{js(C['fact'])},")
    s = insert_after(s, 'const RIDE={', f"{js(key)}:{js(C['ride'])},")
    s = insert_after(s, 'const PEEK={', f"{key}:{js(C['peek'])},")
    s = insert_after(s, 'const MAPCOL={', f"{key}:{js(C['mapcol'])},")
    s = insert_after(s, 'const LANDC={', f"{key}:{js(C['landc'])},")
    s = insert_after(s, 'const RLAND={', f"{key}:{js(C['rland'])},")
    s = insert_after(s, 'const COLPAL={', f"{key}:{js(C['colpal'])},")
    open(dst, 'w', encoding='utf-8').write(s)
    print('inserted', key, 'after', prev, '->', dst)

if __name__ == '__main__':
    main(*sys.argv[1:4])

#!/usr/bin/env python3
"""Put the copy guard into every game page. Safe to run again; run it after adding or rebuilding a game.

  python3 _tools/add_guard.py

What the guard does: a saved copy of a game shows only a link back to our site, and right-click,
long-press save, picture dragging and Ctrl/Cmd+S or +U are switched off. It makes copying harder;
it cannot make it impossible. Portal builds (itch, CrazyGames) must leave it out: use strip().
"""
import glob, os, re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
EXTRA = ["hanuman-chalisa/index.html", "vedic-maths/index.html", "jagruth-bharath/family-safety-check.html",
         "jagruth-bharath/mr-promise-calling.html", "jagruth-bharath/spot-the-scam.html"]

BLOCK = r"""<!-- guard:start (added by _tools/add_guard.py) -->
<style>body{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}input,textarea,[contenteditable]{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}img{-webkit-user-drag:none;-webkit-touch-callout:none}</style>
<script>(function(){
var L=location,h=L.hostname.toLowerCase();
var ok=/(^|\.)(worldofwondersstudio\.com|ourschoolhouse\.in)$/.test(h)||/^(www-)?(worldofwondersstudio-com|ourschoolhouse-in)\.translate\.goog$/.test(h)||h==='localhost'||h==='127.0.0.1'||L.protocol==='capacitor:'||L.pathname.indexOf('/android_asset/')===0;
if(!ok){window.stop();document.documentElement.innerHTML='<head><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;box-sizing:border-box;background:#2a1650;color:#fff;font:600 18px/1.5 system-ui,sans-serif;text-align:center"><div>This game plays only on World of Wonders Studio.<br>\u0c88 \u0c86\u0c9f\u0cb5\u0ca8\u0ccd\u0ca8\u0cc1 \u0ca8\u0cae\u0ccd\u0cae \u0ca4\u0cbe\u0ca3\u0ca6\u0cb2\u0ccd\u0cb2\u0cbf \u0cae\u0cbe\u0ca4\u0ccd\u0cb0 \u0c86\u0ca1\u0cac\u0cb9\u0cc1\u0ca6\u0cc1.</div><a href="https://worldofwondersstudio.com/" style="background:#ffd166;color:#2a1650;padding:12px 22px;border-radius:999px;text-decoration:none">worldofwondersstudio.com</a></body>';return;}
function field(t){return t&&t.closest&&t.closest('input,textarea,[contenteditable]')}
function no(e){if(!field(e.target))e.preventDefault()}
addEventListener('contextmenu',no,true);addEventListener('dragstart',no,true);
addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&(e.code==='KeyS'||e.code==='KeyU'))e.preventDefault()},true);
})();</script>
<!-- guard:end -->
"""

PATTERN = re.compile(r"<!-- guard:start.*?<!-- guard:end -->\n?", re.S)


def strip(html):
    return PATTERN.sub("", html)


def apply(html):
    html = strip(html)
    m = re.search(r"<meta charset[^>]*>[ \t]*\n?", html, re.I) or re.search(r"<head[^>]*>[ \t]*\n?", html, re.I)
    assert m, "no <head> to put the guard in"
    cut = m.end()
    sep = "" if html[:cut].endswith("\n") else "\n"
    return html[:cut] + sep + BLOCK + html[cut:]


def game_pages():
    pages = set(EXTRA)
    for pat in ("*.html", "*/index.html", "games/*/index.html"):
        for p in glob.glob(os.path.join(ROOT, pat)):
            rel = os.path.relpath(p, ROOT)
            if rel.startswith("games" + os.sep) or "gamenav.js" in open(p, encoding="utf-8", errors="surrogateescape").read():
                pages.add(rel)
    return sorted(p for p in pages if os.path.exists(os.path.join(ROOT, p)))


if __name__ == "__main__":
    done = 0
    for rel in game_pages():
        path = os.path.join(ROOT, rel)
        old = open(path, encoding="utf-8", errors="surrogateescape", newline="").read()
        new = apply(old)
        if new != old:
            open(path, "w", encoding="utf-8", errors="surrogateescape", newline="").write(new)
            done += 1
        print(rel)
    print(len(game_pages()), "game pages,", done, "changed")

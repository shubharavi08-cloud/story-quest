#!/usr/bin/env python3
"""Kannada stories section of the blog. Standard library only; safe to re-run.

    python3 _tools/blog/build_stories.py        (from the story-quest folder)

A new story = one JSON file in _stories/ (copy an existing one). Fields: slug, number, series, date,
title, description, cover, youtube (video id, "" until the film is public), pdf, note, play [label, link],
coming [titles], parts [{image, alt, heading, lines [[speaker, text]], song {title, sections}}].
"draft": true or a future date keeps a story out.
Writes blog/kathegalu/index.html and blog/kathegalu/<slug>/index.html, and adds them to sitemap.xml.
It never touches the other blog pages.
"""
import datetime as dt, html, json, pathlib, sys, urllib.parse

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import build_blog as bb  # noqa: E402  (same look as the blog)

E = lambda s: html.escape(s, quote=True)
SECTION = bb.BASE + "blog/kathegalu/"
YT_SUB = "https://www.youtube.com/@WorldofWondersstudio?sub_confirmation=1"
WHO = {"ಅಜ್ಜ": "a", "ಹುಡುಗಿ": "b", "ರಾಜ": "c", "ಮಣಿಕಂಠ": "d"}

CSS = """<style>
html[lang=kn] body{font-family:"Noto Sans Kannada",var(--body);line-height:1.85}
html[lang=kn] h1,html[lang=kn] h2,html[lang=kn] h3,html[lang=kn] .card b,html[lang=kn] .who{font-family:"Baloo Tamma 2",var(--display);line-height:1.35}
html[lang=kn] body{overflow-wrap:break-word}
figure{margin:28px 0 10px}figure img{display:block;width:100%;height:auto;border-radius:16px;border:1px solid var(--line)}
.lead{font-size:1.08em}
.say{margin:14px 0}.say .who{display:block;font-weight:700;font-size:.95em;line-height:1.3}
.say p{margin:2px 0 0}
.w-a{color:#8fe3a8}.w-b{color:#ff9fd0}.w-c{color:#cdb4ff}.w-d{color:#ffb866}
.song{margin:18px 0;padding:14px 18px;background:var(--night-2);border:1px solid var(--line);border-left:4px solid var(--marigold);border-radius:16px}
.song h3{margin:0 0 6px}.song h4{margin:12px 0 2px;color:var(--marigold);font-size:15px}.song p{margin:0}
.note{margin:26px 0;padding:10px 16px;border:1px dashed var(--line);border-radius:12px;color:var(--muted);font-size:.95em}
.soon{padding-left:22px}.soon li{margin:2px 0}
.cards .card img{aspect-ratio:16/9}
</style>"""


def page(title, desc, canon, image, body, ld):
    s = bb.shell(title, desc, canon, body, ld)
    head = (f'<link rel="canonical" href="{canon}">\n<meta property="og:image" content="{image}">\n'
            '<meta name="twitter:card" content="summary_large_image">\n'
            '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+Tamma+2:wght@600;800'
            '&family=Noto+Sans+Kannada:wght@400;600;700&display=swap">\n' + CSS + "\n</head>")
    return s.replace('<html lang="en">', '<html lang="kn">', 1).replace("</head>", head, 1)


def wa_block():
    return (f'<div class="wa"><h2>ಹೊಸ ಕಥೆಗಳಿಗಾಗಿ ನಮ್ಮ WhatsApp ಚಾನೆಲ್‌ಗೆ ಸೇರಿ</h2>'
            f'<a class="btn" href="{bb.WA_URL}" target="_blank" rel="noopener">WhatsApp ಚಾನೆಲ್‌ಗೆ ಸೇರಿ</a></div>')


def story_body(s, others):
    out = [f'<div class="crumb"><a href="/">World of Wonders</a> › <a href="/blog/">Blog</a> › '
           f'<a href="/blog/kathegalu/">ಕನ್ನಡ ಕಥೆಗಳು</a></div>',
           f'<h1>{E(s["title"])}</h1>',
           f'<p class="meta"><span class="chip">{E(s["series"])}</span>ಕಥೆ {s["number"]}</p>']
    if s.get("youtube"):
        out.append(f'<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/{E(s["youtube"])}?rel=0" '
                   f'title="{E(s["title"])}" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>')
    out.append(f'<p class="lead">{E(s["description"])}</p>')
    for p in s["parts"]:
        out.append(f'<figure><img src="/{E(p["image"])}" alt="{E(p["alt"])}" loading="lazy" width="1094" height="604"></figure>')
        if p.get("heading"):
            out.append(f'<h2>{E(p["heading"])}</h2>')
        groups = []
        for who, text in p["lines"]:          # one speaker's sentences in a row become one paragraph
            if groups and groups[-1][0] == who:
                groups[-1][1].append(text)
            else:
                groups.append((who, [text]))
        for who, texts in groups:
            out.append(f'<div class="say"><span class="who w-{WHO.get(who, "a")}">{E(who)}</span><p>{E(" ".join(texts))}</p></div>')
        song = p.get("song")
        if song:
            secs = "".join(f'<h4>{E(label)}</h4><p>' + "<br>".join(E(x) for x in lines) + "</p>"
                           for label, lines in song["sections"])
            out.append(f'<div class="song"><h3>♪ {E(song["title"])}</h3>{secs}</div>')
    if s.get("note"):
        out.append(f'<p class="note">{E(s["note"])}</p>')
    url = f'{SECTION}{s["slug"]}/'
    share = "https://wa.me/?text=" + urllib.parse.quote(f'{s["title"]}\n{url}')
    out.append('<p>ಕಥೆ ನಿಮಗೆ ಇಷ್ಟ ಆಗಿದ್ದರೆ ನಿಮ್ಮವರ ಜೊತೆ ಹಂಚಿಕೊಳ್ಳಿ.</p>')
    btns = [f'<a class="btn" href="{E(share)}" target="_blank" rel="noopener">WhatsAppನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ</a>',
            f'<a class="btn o" href="{YT_SUB}" target="_blank" rel="noopener">YouTubeನಲ್ಲಿ ಸಬ್‌ಸ್ಕ್ರೈಬ್ ಮಾಡಿ</a>']
    if s.get("pdf"):
        btns.append(f'<a class="btn o" href="/{E(s["pdf"])}" download>ಕಥೆಯ PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ</a>')
    if s.get("play"):
        btns.append(f'<a class="btn o" href="/{E(s["play"][1])}">{E(s["play"][0])}</a>')
    out.append(f'<div class="btns">{"".join(btns)}</div>')
    if others:
        out.append('<h2>ಇನ್ನಷ್ಟು ಕಥೆಗಳು</h2><ul>' + "".join(
            f'<li><a href="/blog/kathegalu/{o["slug"]}/">{E(o["title"])}</a></li>' for o in others) + "</ul>")
    if s.get("coming"):
        out.append(f'<h2>ಮುಂದೆ ಬರುವ ಕಥೆಗಳು</h2><ol class="soon" start="{s["number"] + 1}" style="counter-reset:list-item {s["number"]}">'
                   + "".join(f"<li>{E(t)}</li>" for t in s["coming"]) + "</ol>")
    out.append(wa_block())
    return "\n".join(out)


def main():
    root = pathlib.Path(__file__).resolve().parents[2]
    today = dt.date.today()
    stories = []
    for f in sorted((root / "_stories").glob("*.json")):
        s = json.loads(f.read_text(encoding="utf-8"))
        if s.get("draft") or dt.date.fromisoformat(s["date"]) > today:
            continue
        stories.append(s)
    stories.sort(key=lambda s: (s["series"], s["number"]))
    out = root / "blog" / "kathegalu"
    out.mkdir(parents=True, exist_ok=True)
    for s in stories:
        url = f'{SECTION}{s["slug"]}/'
        image = bb.BASE + s["cover"]
        ld = {"@context": "https://schema.org", "@type": "BlogPosting", "headline": s["title"],
              "description": s["description"], "datePublished": s["date"], "url": url, "image": image,
              "inLanguage": "kn", "author": bb.ORG, "publisher": bb.ORG, "mainEntityOfPage": url}
        d = out / s["slug"]
        d.mkdir(exist_ok=True)
        (d / "index.html").write_text(page(s["title"] + " · ಕನ್ನಡ ಕಥೆಗಳು · World of Wonders", s["description"], url, image,
                                           story_body(s, [o for o in stories if o is not s]), ld), encoding="utf-8")
    body = ['<div class="crumb"><a href="/">World of Wonders</a> › <a href="/blog/">Blog</a></div>',
            '<h1>ಕನ್ನಡ ಕಥೆಗಳು</h1>',
            '<p class="meta">ಮನೆಮಂದಿಯೆಲ್ಲರೂ ಜೊತೆಯಾಗಿ ಓದೋಕೆ ಚಿತ್ರಗಳಿರುವ ಕಥೆಗಳು.</p>']
    for name in dict.fromkeys(s["series"] for s in stories):
        cards = "".join(f'<a class="card" href="/blog/kathegalu/{s["slug"]}/"><img src="/{E(s["cover"])}" alt="" loading="lazy">'
                        f'<div><b>{E(s["title"])}</b><span>ಕಥೆ {s["number"]} · {E(s["description"])}</span></div></a>'
                        for s in stories if s["series"] == name)
        body.append(f'<h2>{E(name)}</h2><div class="cards">{cards}</div>')
    body.append(wa_block())
    ld = {"@context": "https://schema.org", "@type": "CollectionPage", "name": "ಕನ್ನಡ ಕಥೆಗಳು", "url": SECTION,
          "publisher": bb.ORG, "inLanguage": "kn"}
    cover = bb.BASE + (stories[0]["cover"] if stories else "img/wow_logo.png")
    (out / "index.html").write_text(page("ಕನ್ನಡ ಕಥೆಗಳು · World of Wonders Blog",
                                         "ಮನೆಮಂದಿಯೆಲ್ಲರೂ ಜೊತೆಯಾಗಿ ಓದೋಕೆ ಚಿತ್ರಗಳಿರುವ ಕನ್ನಡ ಕಥೆಗಳು.", SECTION, cover,
                                         "\n".join(body), ld), encoding="utf-8")
    sm = root / "sitemap.xml"
    if sm.exists():
        x = sm.read_text(encoding="utf-8")
        rows = [(SECTION, today.isoformat(), 0.7)] + [(f'{SECTION}{s["slug"]}/', s["date"], 0.6) for s in stories]
        new = "".join(f"  <url><loc>{u}</loc><lastmod>{d}</lastmod><priority>{pr}</priority></url>\n"
                      for u, d, pr in rows if f"<loc>{u}</loc>" not in x)
        if new:
            sm.write_text(x.replace("</urlset>", new + "</urlset>"), encoding="utf-8")
    print(f"built {len(stories)} story page(s)")


if __name__ == "__main__":
    main()

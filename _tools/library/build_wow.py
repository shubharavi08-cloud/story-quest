"""World of Wonders: build library.html = one organised page of everything entertaining we have made.
   python3 build_wow.py <story-quest repo> <videos.json> <games.json>
Refresh: update videos.json (public videos only) and rerun; game list comes from game-info.js."""
import json, sys, os, datetime
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib_common import E, CSS, JS, MODAL, video_section, lang_chips, search_box, thumb

repo, vfile, gfile = sys.argv[1:4]
V = json.load(open(vfile))['wow']
G = json.load(open(gfile))
TODAY = datetime.date.today().isoformat()

CATS = [  # key, title, emoji (order on the page; finished festivals last)
 ('games', 'Game videos & how to play', '🎮'),
 ('albums', 'Albums & jukeboxes', '🎶'),
 ('ayyappa', 'Swami Ayyappa', '🛕'),
 ('weekday', 'Weekday devotional songs', '🌼'),
 ('heart', 'Songs for the heart', '💛'),
 ('thought', 'A Thought a Day · Gita stories', '🌱'),
 ('scripture', 'Shlokas & scripture series', '📿'),
 ('art', 'Watch it form · rangoli & art', '🎨'),
 ('mauna', 'Mauna · scam-alert stories (Jagruth Bharath)', '🦉'),
 ('ai', 'AI vs real India', '🤖'),
 ('more', 'More videos', '✨'),
 ('navratri', 'Navratri & Dasara', '🔱'),
 ('rajyotsava', 'Kannada Rajyotsava', '🟡'),
 ('deepavali', "Deepavali · Diya's Bharat Yatra", '🪔')]

GAME_GROUPS = [('ayyappa', 'Ayyappa season games', '🛕', '18 games, one for each of the 18 holy steps.'),
               ('traditional', 'Traditional Indian games', '🎲', 'The games our grandparents played, now on your phone.'),
               ('puzzles', 'Puzzle journeys', '🧩', 'Long-play puzzles that grow with new levels.'),
               ('scamalert', 'Scam Alert games · Jagruth Bharath', '🦉', 'Learn to spot real Indian scams with Mauna the owl.'),
               ('dasara', 'Navratri & Dasara games', '🔱', 'One game for each Devi of Navratri.'),
               ('deepavali', "Deepavali games · Diya's Bharat Yatra", '🪔', 'Watch each episode, then play its game.')]

EXTRA_GAMES = [
 {'cat': 'puzzles', 'name': 'Learn Hanuman Chalisa by playing', 'href': 'hanuman-chalisa/', 'img': 'img/games/hanuman-chalisa.webp',
  'hook': 'Hear each line, put the words in order and open the paintings.'},
 {'cat': 'traditional', 'name': 'All traditional games', 'href': 'traditional-indian-games.html', 'img': 'img/games/pallanguzhi.webp',
  'hook': 'Chowka Bhara, Pallanguzhi, Lagori, Navakankari and Snakes & Ladders, with their history.'},
 {'cat': 'puzzles', 'name': "Match Journey · Diya's Bharat Yatra", 'href': 'match-journey/', 'img': 'img/games/match-journey.webp',
  'hook': 'Match tiles of folk art and travel across India, state by state.'},
 {'cat': 'scamalert', 'name': "Mauna's Case Book", 'href': 'jagruth-bharath/cases/', 'img': 'jagruth-bharath/img/banner.webp',
  'hook': 'Watch a 1-minute case, spot the red flags and earn your Case Solved stamp.'},
]

HUBS = [  # pages that gather one theme (title, href, picture, one line)
 ('Ayyappa songs & games', 'ayyappa.html', 'img/ayyappa_hero.jpg', 'Mandala season songs in many languages and 18 games.'),
 ('Ayyappa stories', 'ayyappa-stories.html', 'img/ayyappa_steps.jpg', 'Harihara Sudhan, Manikanta of Pandalam, the tiger milk and more.'),
 ('Songs', 'index.html#songs', thumb('hjmwTk5WPKc'), 'Festival songs and bhajans, grouped by occasion.'),
 ('Weekday devotional songs', 'weekday-devotional-songs.html', thumb('GYXA58mC2eY'), 'A song and its story for every day of the week.'),
 ('Gita stories for children', 'bhagavad-gita-stories-for-children.html', thumb('9wi5h8KIJHk'), 'One story, one verse, five minutes.'),
 ('A Thought a Day', 'thought.html', 'img/thought/tile.jpg', 'One story, one shloka, one small step, every day.'),
 ('Scam Alert · Jagruth Bharath', 'jagruth-bharath/', 'jagruth-bharath/img/mauna.webp', 'Real scam cases with Mauna the detective owl.'),
 ('Blog', 'blog/', 'img/og_share.jpg', 'The stories behind our songs, albums and games.'),
 ('Dasara · Navratri hub', 'index.html#dasara', 'img/dasara/d1.jpg', 'Nine nights, nine Devis: videos and a game for each day.'),
 ('Deepavali hub', 'index.html#deepavali', 'img/S21_diya_night_fly.jpg', '8 story episodes, 8 games and the grand finale.'),
]


def game_card(g):
    q = (g['name'] + ' ' + g.get('hook', '') + ' ' + g.get('tag', '')).lower()
    return (f'<a class="gc" href="{E(g["href"])}" data-q="{E(q)}"><span class="gimg"><img loading="lazy" decoding="async" src="{E(g["img"])}" alt="" width="400" height="225"></span>'
            f'<b>{E(g["name"])}</b><span>{E(g.get("hook", ""))}</span>{f"<em>{E(g["players"])}</em>" if g.get("players") else ""}</a>')


games = [g for g in G if g['cat'] != 'vedicmaths'] + EXTRA_GAMES
ngames = len([g for g in games if g['href'] not in ('traditional-indian-games.html', 'jagruth-bharath/cases/')])
longs = sum(1 for v in V if not v['s']); shorts = sum(1 for v in V if v['s'])

parts = []
parts.append(f"""<h1>Everything on <span>World of Wonders</span></h1>
<p class="lede">Every game, song, story and video we have made, in one place. Free for the whole family, in English, ಕನ್ನಡ, हिन्दी, தமிழ், తెలుగు and മലയാളം.</p>
<div class="stats"><span><b>{ngames}</b> games</span><span><b>{longs}</b> videos & songs</span><span><b>{shorts}</b> Shorts</span><span><b>6</b> languages</span></div>
<div class="lib-tools">{search_box('Search a song, story, game or festival…')}{lang_chips(V)}</div>
<nav class="jump" aria-label="Jump to">
<a href="#games">🎮 Games</a><a href="#hubs">🗂 Collections</a><a href="#videos">🎬 Songs & videos</a>"""
             + ''.join(f'<a href="#v-{k}">{e} {E(n.split(" · ")[0])}</a>' for k, n, e in CATS if any(v['c'] == k for v in V)) + '</nav>')

parts.append('<h2 id="games">🎮 Play</h2>')
for key, name, emo, sub in GAME_GROUPS:
    gs = [g for g in games if g['cat'] == key]
    if not gs: continue
    parts.append(f'<section class="gsec" id="g-{key}"><h3><span class="em">{emo}</span> {E(name)} <small>{len(gs)}</small></h3><p class="sub">{E(sub)}</p>'
                 f'<div class="ggrid">{"".join(game_card(g) for g in gs)}</div></section>')

parts.append('<h2 id="hubs">🗂 Collections</h2><p class="sub">Pages that gather one festival or theme: the videos, the songs and the games together.</p>'
             '<section class="gsec"><div class="ggrid hubs">' + ''.join(game_card({'name': t, 'href': h, 'img': i, 'hook': d}) for t, h, i, d in HUBS) + '</div></section>')

parts.append(f"""<h2 id="videos">🎬 Songs & videos</h2>
<p class="sub">Tap any video to play it here. New uploads appear first in <a href="https://www.youtube.com/@WorldofWondersstudio/videos" target="_blank" rel="noopener">our YouTube channel</a>; the latest ones are just below.</p>
<div class="latest"><iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/videoseries?list=UUWoU0lHv5QaCD1BiidyE2ng" title="Latest World of Wonders uploads" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>""")
for k, n, e in CATS:
    vs = [v for v in V if v['c'] == k]
    if vs: parts.append(video_section(k, n, e, vs))
parts.append('<p class="empty">Nothing matches that search. Try another word, or <a href="https://www.youtube.com/@WorldofWondersstudio/search" target="_blank" rel="noopener">search our YouTube channel</a>.</p>')
parts.append("""<section class="ask"><h2>Which festival should we make next? 🙏</h2>
<p>Tell us in the comments of any video, or follow our WhatsApp channel for each new song and game the day it comes out.</p>
<p class="cta"><a class="btn" href="https://www.youtube.com/@WorldofWondersstudio?sub_confirmation=1" target="_blank" rel="noopener">▶ Subscribe on YouTube</a>
<a class="btn alt" href="https://whatsapp.com/channel/0029VbDbyex4o7qNAsIg0H21" target="_blank" rel="noopener">💬 Follow on WhatsApp</a></p>
<p class="small">Learning games and lessons (Vedic Maths, CBSE and NIOS) live on our sister site <a href="https://quadacademy.org/library/">QUAD Academy</a>.</p></section>""")

PAGE_CSS = r"""
:root{--night:#1c1442;--night-2:#2a1f5c;--ink:#fdf3dc;--muted:#c7bce6;--line:rgba(253,243,220,.16);--marigold:#f6a723;--flame:#ffd35a;--rose:#ff7aa8;
  --display:"Baloo 2","Trebuchet MS",system-ui,sans-serif;--body:"Mukta","Segoe UI",system-ui,sans-serif;color-scheme:dark;
  --lb-bg:#1c1442;--lb-card:#2a1f5c;--lb-ink:#fdf3dc;--lb-mute:#c7bce6;--lb-line:rgba(253,243,220,.18);--lb-accent:#ffd35a;--lb-on-accent:#1c1442;--lb-font:"Baloo 2","Trebuchet MS",sans-serif;--lb-body:"Mukta","Segoe UI",sans-serif}
*{box-sizing:border-box}html,body{background:var(--night)}
body{margin:0;color:var(--ink);font-family:var(--body);font-size:17px;line-height:1.55;
  background:radial-gradient(1200px 500px at 10% -10%,#3b2a85 0,transparent 60%),radial-gradient(900px 500px at 110% 10%,#5a1f5c 0,transparent 55%),var(--night)}
a{color:var(--flame)}
.wrap{max-width:1500px;margin:0 auto;padding:0 max(16px,env(safe-area-inset-left,0px)) 60px}
h1{font:800 clamp(32px,6vw,56px)/1.05 var(--display);margin:22px 0 8px} h1 span{background:linear-gradient(90deg,#ffd35a,#f6a723,#ff7aa8);-webkit-background-clip:text;background-clip:text;color:transparent}
h2{font:800 clamp(26px,4vw,36px)/1.1 var(--display);margin:40px 0 6px;color:var(--marigold);scroll-margin-top:64px}
.lede{color:var(--muted);margin:0 0 12px;max-width:62ch;font-size:1.1rem}
.sub{color:var(--muted);margin:0 0 14px}
.stats{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}
.stats span{background:linear-gradient(135deg,#3a2a7a,#5a2a6a);border:1px solid var(--line);border-radius:14px;padding:.55rem .9rem;font-size:1rem}
.stats b{font:800 1.5rem/1 var(--display);color:var(--flame);margin-right:4px}
.gsec{margin:18px 0 10px;scroll-margin-top:64px}
.gsec h3{font:800 1.35rem/1.2 var(--display);margin:0 0 2px;display:flex;align-items:baseline;gap:8px}
.gsec h3 small{font:600 .9rem/1 var(--body);background:var(--flame);color:var(--night);border-radius:999px;padding:.2rem .55rem}
.ggrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));gap:14px}
.gc{display:flex;flex-direction:column;gap:6px;text-decoration:none;color:var(--ink);background:linear-gradient(180deg,#33267a,#2a1f5c);border:1px solid var(--line);border-radius:18px;padding:10px 10px 14px;min-width:0;transition:transform .12s,box-shadow .12s}
.gc:hover{transform:translateY(-4px);box-shadow:0 10px 24px #0007}
.gimg{display:block;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#0003}
.gimg img{width:100%;height:100%;object-fit:cover;display:block}
.gc b{font:800 1.12rem/1.2 var(--display);color:var(--flame)} .gc span:not(.gimg){color:var(--muted);font-size:.95rem;line-height:1.4}
.gc em{font-style:normal;font-size:.8rem;color:var(--ink);opacity:.75}
.latest{position:relative;aspect-ratio:16/9;max-width:820px;border-radius:16px;overflow:hidden;border:1px solid var(--line);margin:8px 0 6px;background:#000}
.latest iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.ask{margin-top:44px;background:linear-gradient(135deg,#3b2a85,#6a2a6a);border-radius:22px;padding:22px 24px;border:1px solid var(--line)}
.ask h2{margin-top:0;color:var(--flame)} .cta{display:flex;flex-wrap:wrap;gap:12px}
.btn{display:inline-block;font:800 1rem/1 var(--display);padding:.9rem 1.2rem;border-radius:14px;text-decoration:none;background:var(--flame);color:var(--night)}
.btn.alt{background:#25d366;color:#05230f} .small{font-size:.95rem;color:var(--muted)}
.wow-top img{display:block;width:100%;max-height:170px;object-fit:cover}
@media (prefers-reduced-motion:reduce){.gc{transition:none}.gc:hover{transform:none}}
"""

desc = f"All World of Wonders games, songs, albums, stories and videos in one place: {ngames} free games and {longs + shorts} videos in Kannada, Hindi, English, Tamil, Telugu and Malayalam."
ld = json.dumps({"@context": "https://schema.org", "@type": "CollectionPage", "name": "Everything on World of Wonders",
                 "url": "https://worldofwondersstudio.com/library.html", "description": desc,
                 "isPartOf": {"@type": "WebSite", "name": "World of Wonders Studio", "url": "https://worldofwondersstudio.com/"}}, ensure_ascii=False)
html_out = f"""<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Everything on World of Wonders · All Games, Songs, Albums and Stories</title>
<meta name="description" content="{E(desc)}">
<link rel="canonical" href="https://worldofwondersstudio.com/library.html">
<meta property="og:type" content="website"><meta property="og:title" content="Everything on World of Wonders">
<meta property="og:description" content="{E(desc)}"><meta property="og:url" content="https://worldofwondersstudio.com/library.html">
<meta property="og:image" content="https://worldofwondersstudio.com/img/og_share.jpg">
<link rel="icon" href="img/wow_logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Mukta:wght@400;600;700&display=swap">
<link rel="stylesheet" href="family.css?v=20261105c">
<link rel="preconnect" href="https://i.ytimg.com">
<style>{PAGE_CSS}{CSS}</style>
<script type="application/ld+json">{ld}</script>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Marcellus&family=Figtree:wght@400;500;600;700;800&family=Noto+Serif+Devanagari:wght@500&family=Noto+Serif+Kannada:wght@500&family=Noto+Sans+Kannada:wght@400;600;700&display=swap">
<link rel="stylesheet" href="top.css?v=1">
<link rel="stylesheet" href="fest.css?v=3"><script src="fest.js?v=4"></script>
</head>
<body>
<a class="wow-top crest" href="index.html" aria-label="World of Wonders home"><img src="img/wow_logo_512.png" alt="" width="136" height="136"><span><b>World of Wonders</b><small>Music · Stories · Creation · Inspiration</small></span></a>
<div class="wrap">
{chr(10).join(parts)}
</div>
{MODAL}
<footer class="wow-foot"><div class="wf-in">
<a class="wf-brand" href="index.html"><img src="img/wow_logo.png" alt=""><span><b>World of Wonders Studio</b><small>Music · Stories · Creation · Inspiration</small></span></a>
<nav class="wf-links"><a href="index.html">Home</a> · <a href="library.html">Everything</a> · <a href="index.html#deepavali">Deepavali</a> · <a href="ayyappa.html">Ayyappa</a> · <a href="blog/">Blog</a> · <a href="https://www.youtube.com/@WorldofWondersstudio" target="_blank" rel="noopener">YouTube</a></nav>
<div class="wf-sis">Sister sites: <a href="https://ourschoolhouse.in" target="_blank" rel="noopener">OurSchoolHouse</a> · <a href="https://quadacademy.org" target="_blank" rel="noopener">QUAD Academy</a></div>
<div class="wf-c">© 2026 World of Wonders Studio · Watch the story, play the game, learn together. · Library updated {TODAY}</div>
</div></footer>
<script>{JS}</script>
<script src="join.js?v=2" defer></script>
</body>
</html>
"""
open(os.path.join(repo, 'library.html'), 'w').write(html_out)
print('library.html', len(html_out), 'bytes;', ngames, 'games,', longs, 'videos,', shorts, 'shorts')

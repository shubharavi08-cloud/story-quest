"""Hub pages for World of Wonders: static, crawlable, rich. Run via geo_sites (extra_files)."""
import html as h

def _shell(about, title, desc, canon, body):
    head, rest = about.split('<div class="wrap">', 1)
    tail = rest[rest.index('</div>\n<footer'):]
    head = head.replace('About World of Wonders Studio · Free festival stories, games and songs', h.escape(title))
    i = head.index('<meta name="description"'); j = head.index('>', i)
    head = head[:i] + f'<meta name="description" content="{h.escape(desc)}"><link rel="canonical" href="{canon}">' + head[j+1:]
    return head + '<div class="wrap">' + body + tail

def cards(items):
    return '<div class="grid">' + ''.join(
        f'<a href="{u}"><b>{h.escape(t)}</b><span>{h.escape(d)}</span></a>' for u, t, d in items) + '</div>'

def faq(items):
    return ''.join(f'<details><summary>{h.escape(q)}</summary><p>{h.escape(a)}</p></details>' for q, a in items)

HUBS = {}

HUBS['traditional-indian-games.html'] = dict(
 title="Traditional Indian Games Online: Chowka Bhara, Pallanguzhi, Lagori, Navakankari | World of Wonders",
 desc="Play traditional Indian games free online: Chowka Bhara, Pallanguzhi, Lagori, Navakankari and Snakes and Ladders (Moksha Patam), with their history and what they teach.",
 h1="Traditional <span>Indian Games</span>, free to play",
 lede="Old street and courtyard games of Bharat, rebuilt as free browser games with the history of each. No sign-up, works on a phone.",
 cards=[("chowka-bhara.html","Chowka Bhara","Karnataka's cowrie board game (Chowka Bara, Ashta Chamma). 5-house and 7-house boards."),
  ("pallanguzhi.html","Pallanguzhi · Lakshmi's Cowries","The South Indian shell-sowing game, played against Diya or a friend."),
  ("lagori.html","Lagori · Lagori Strike","Also called Pitthu or Seven Stones: knock the tower, rebuild it fast."),
  ("navakankari.html","Navakankari · Bali's Promise","Nine-lamp morris on three nested squares. Make a line of three."),
  ("road-to-ayodhya.html","Snakes and Ladders · Road to Ayodhya","Began in India as Moksha Patam. Race Shri Ram home across nine boards."),
  ("archery.html","Archery · Satyabhama's Arrow","Inspired by Dhanurveda, the old Indian science of archery.")],
 faq=[("Which traditional Indian games can I play online here?","Chowka Bhara, Pallanguzhi, Lagori, Navakankari, Snakes and Ladders (Moksha Patam) and an archery game, all free in the browser."),
  ("Are these games free?","Yes. They are free to play, with no sign-up, on a phone, tablet or computer."),
  ("What do children learn from them?","Counting, turn-taking, planning ahead and patience, along with the story and history of each game.")],
 name="Traditional Indian Games")

HUBS['weekday-devotional-songs.html'] = dict(
 title="Weekday Devotional Songs for Children: Sunday Surya to Saturday, with Meanings | World of Wonders",
 desc="A devotional song for every weekday: Surya on Sunday, Shiva on Monday, Mangala Gowri on Tuesday, Ganesha on Wednesday, Lakshmi on Friday. Free, with meanings and stories for children.",
 h1="A devotional song for <span>every weekday</span>",
 lede="Short family songs with the meaning and story behind each, so children know why we pray on a given day. Kannada songs with English explanations.",
 cards=[("blog/sunday-surya-song-for-children/","Sunday · Surya","Why we pray to the Sun, arghya and the 12 names of Surya Namaskar."),
  ("blog/monday-shiva-songs-kannada-album/","Monday · Shiva","A 33-minute Kannada album with meanings and the stories behind it."),
  ("blog/tuesday-mangala-gowri-song-for-children/","Tuesday · Mangala Gowri","The Gowri story and the Sarva Mangala mantra explained."),
  ("blog/wednesday-ganesha-song-for-children/","Wednesday · Ganesha","Kadala Teerada Ganapa and three seaside Ganesha temples."),
  ("blog/friday-lakshmi-song-for-children/","Friday · Lakshmi","A Kannada Mahalakshmi song and the 8 kinds of wealth."),
  ("blog/hanuman-chalisa-meaning-for-children-part-1/","Hanuman Chalisa meaning","Opening dohas and chaupais 1 to 10, line by line for children.")],
 faq=[("Why is each weekday linked to a deity?","In many Indian homes each day has a deity or planet connected to it, such as Sun on Sunday and Shiva on Monday. Customs differ between regions and families."),
  ("Are the songs free?","Yes, they are free to listen to on the World of Wonders Studio YouTube channel."),
  ("Which languages are they in?","The songs are mainly Kannada, with meanings explained in English on each page.")],
 name="Weekday Devotional Songs")

HUBS['bhagavad-gita-stories-for-children.html'] = dict(
 title="Bhagavad Gita Stories for Children: Short Tales with Verse Meanings | World of Wonders",
 desc="Short stories that teach one Bhagavad Gita verse each: balance (6.17), be the example (3.21), this will pass (2.14), calm action (2.48), lift yourself (6.5) and facing fear (2.3).",
 h1="Bhagavad Gita <span>stories for children</span>",
 lede="One small story, one verse, one step to try. Written for families to read together in five minutes.",
 cards=[("blog/just-right-aarav-laddoos-gita-6-17/","Just Right · Gita 6.17","Aarav's seven laddoos and the idea of balance."),
  ("blog/be-the-example-riya-shoes-gita-3-21/","Be the Example · Gita 3.21","Riya's shoes and why children copy what we do."),
  ("blog/this-will-pass-kabir-cold-pool-gita-2-14/","This Will Pass · Gita 2.14","Kabir's cold pool and handling hard moments."),
  ("blog/potter-steady-hands-calm-action-gita-2-48/","Steady Hands · Gita 2.48","The potter and calm action."),
  ("blog/lift-yourself-meera-bicycle-gita-6-5/","Lift Yourself · Gita 6.5","Meera's bicycle and self-effort."),
  ("blog/vivekananda-monkeys-face-fear-gita-2-3/","Face Fear · Gita 2.3","Swami Vivekananda and the monkeys.")],
 faq=[("Are these Bhagavad Gita stories suitable for children?","Yes. Each one is a short modern or traditional story that illustrates a single verse in simple words."),
  ("Do I need to know Sanskrit?","No. Each story explains the verse in plain English.")],
 name="Bhagavad Gita Stories for Children")

def build(about, base):
    out = {}
    for fn, d in HUBS.items():
        body = f'<h1>{d["h1"]}</h1><p class="lede">{h.escape(d["lede"])}</p>' + cards(d["cards"]) + \
               '<h2>Questions</h2>' + faq(d["faq"])
        out[fn] = _shell(about, d["title"], d["desc"], base + fn, body)
    return out

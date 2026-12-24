#!/usr/bin/env python3
"""One list of the 18 Padi Yatra steps (song + game + story) -> writes every place that shows them:
   ayyappa.html (PADI rows + games grid), ayy-kit.js (AY.GAMES + AY.STORY), game-info.js (gallery rows between /*AYY*/ markers), sitemap.xml.
   Run: python3 _tools/ayy_registry.py   (safe to run again)"""
import os,re,json
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P=lambda f:os.path.join(ROOT,f)
N=lambda en,kn,ta,te:{'en':en,'kn':kn,'ta':ta,'te':te}
STEPS=[
 dict(song='Harihara Suthane',lang='ಕನ್ನಡ',yt='UOGXzfLW8vc',key='mandala-deepam',game=N('Mandala Deepam','ಮಂಡಲ ದೀಪ','மண்டல தீபம்','మండల దీపం'),mech='Every day · 41 days',story='mandala'),
 dict(song='Huli Yeri Banda Manikanta',lang='ಕನ್ನಡ',yt='hfIpmrnAiIk',key='tiger-ride',game=N('Tiger Ride','ಹುಲಿ ಸವಾರಿ','புலிச் சவாரி','పులి స్వారీ'),mech='Runner',story='manikanta',
  hook='Ride the tiger home with Manikanta and the tigress milk!',how='Tap anywhere to jump, and tap again in the air for a second jump. Jump over thorn bushes, rocks and logs, collect the milk pots and golden bells, and reach the palace of Pandalam. You have three hearts.',
  fact='The queen of Pandalam was told only <b>tigress milk</b> could cure her. Young <b>Manikanta</b> went into the forest alone and came back riding a tiger.',learn=['Timing','Ayyappa stories','Focus']),
 dict(song='Pathinettam Padi',lang='ಕನ್ನಡ',yt='_Ig9Mpqf9hc',key='sharanam-steps',game=N('Sharanam Steps','ಶರಣಂ ಮೆಟ್ಟಿಲು','சரணம் படிகள்','శరణం మెట్లు'),mech='Rhythm',story='padi'),
 dict(song='Karunamaya Ayyappa',lang='ಕನ್ನಡ',yt='KplILYGBovg',key='irumudi',game=N('Pack the Irumudi','ಇರುಮುಡಿ ಕಟ್ಟು','இருமுடி கட்டு','ఇరుముడి కట్టు'),mech='Sorting',story='irumudi'),
 dict(song='Malai Azhaikuthada Ayyappa',lang='தமிழ்',yt='1Zo3yL76uYg',key='sabari-yatra',game=N('Sabarimala Yatra','ಶಬರಿಮಲೆ ಯಾತ್ರೆ','சபரிமலை யாத்திரை','శబరిమల యాత్ర'),mech='Runner',story='route'),
 dict(song='Ennai Thaangum Manikanta',lang='தமிழ்',yt='rn5pubakWH8',key='carry-irumudi',game=N('Carry the Irumudi','ಇರುಮುಡಿ ಹೊತ್ತು ನಡೆ','இருமுடி சுமந்து நட','ఇరుముడి మోసి నడువు'),mech='Balance',story='route',
  hook='Keep the Irumudi steady on the steep climb of Neelimala!',how='The bundle on the swami\'s head tips with the wind and the slope. Hold the other side of the screen to push it back. Keep the marker in the green zone to walk faster and earn Sharanam bells; tip too far and the swami stops to fix it. Reach the top of Neelimala.',
  fact='<b>Neelimala</b> is the steepest climb on the way from the Pamba to the temple. The Irumudi on the head must never touch the ground.',learn=['Balance','Patience','Sabarimala traditions']),
 dict(song='Malaippaathai Azhaikkudhe',lang='தமிழ்',yt=None,key='mountain-path',game=N('Mountain Path','ಮಲೆಯ ದಾರಿ','மலைப் பாதை','కొండ దారి'),mech='Puzzle',story='route',
  hook='Turn the path stones and join the Pamba to the temple!',how='Tap a path stone to turn it. Join the path from the river at the bottom left to the temple at the top right; joined stones glow gold. There are 25 hills with new surprises. Fewer turns earn more stars.',
  fact='The traditional forest path from <b>Erumeli</b> runs for over 40 km. Most pilgrims today walk the last 5 km uphill from <b>Pamba</b>.',learn=['Logic','Planning','Places of the yatra']),
 dict(song='Pambai Nadhiye Vazhikaattu',lang='தமிழ்',yt=None,key='pamba-lamps',game=N('Pamba Lamps','ಪಂಪಾ ದೀಪ','பம்பை விளக்கு','పంబ దీపాలు'),mech='Steering',story='pamba',
  hook='Float a lamp down the holy river Pamba at night!',how='Slide your finger left and right and the floating lamp follows. Keep away from rocks, logs and the banks: each knock dims the flame. Gather lotus petals and bring the lamp to the ghat with its flame still burning.',
  fact='The <b>Pamba</b> is called the Dakshina Ganga. On <b>Pamba Vilakku</b> night, lamps are floated on the river.',learn=['Steering','Calm hands','Caring for rivers']),
 dict(song='Pathinettam Padiye Un Vaasal',lang='தமிழ்',yt=None,key='steps-puzzle',game=N('Steps Puzzle','ಮೆಟ್ಟಿಲು ಒಗಟು','படிப் புதிர்','మెట్ల పజిల్'),mech='Sliding puzzle',story='padi',
  hook='Swap and turn the stones on the way to the 18 holy steps!',how='Tap two stones, or drag one onto another, to swap them. Tap the same stone twice to turn it. A right stone shines gold and stays. There are 12 pictures, and fewer moves earn more stars.',
  fact='Only a swami who has kept the 41-day vow and carries the Irumudi climbs the <b>18 steps</b>. On the way down, swamis walk backwards, facing Swami.',learn=['Logic','Patience','Sabarimala traditions']),
 dict(song='Thirumbum Paathaiyilum Neeye',lang='தமிழ்',yt=None,key='way-home',game=N('The Way Home','ಮನೆಯ ದಾರಿ','வீட்டுப் பாதை','ఇంటి దారి'),mech='Memory',story='home',
  hook='Learn the Sabarimala route stop by stop, then walk it home from memory!',how='Way up: tap the ten stops in order, from Erumeli to the temple, and read each one\'s story. Way home: walk back from the temple to Erumeli with the names hidden. Lamps: watch the stops light up and tap them in the same order.',
  fact='The old route, the <b>Peruvazhi</b>, passes Erumeli, Kalaketti, the Azhutha river, Kallidumkunnu, Karimala, Pamba, Neelimala, Sabari Peedam and Saramkuthi.',learn=['Memory','Places of the yatra','Order']),
 dict(song='Harihara Atmaja Saranam',lang='తెలుగు',yt=None,key='harihara-pairs',game=N('Harihara Pairs','ಹರಿಹರ ಜೋಡಿ','ஹரிஹர ஜோடி','హరిహర జంటలు'),mech='Memory cards',story='birth',
  hook='Flick each sacred symbol to its gate: Hari, Hara or Ayyappa!',how='A symbol comes on a card. Flick the card to its gate, or tap the gate. A new symbol is shown first, with its meaning. Be quick for more points. Three lamps burn for you, and a wrong gate puts one out.',
  fact='Ayyappa is <b>Harihara Sudhan</b>, the son of Hari (Vishnu, as Mohini) and Hara (Shiva).',learn=['Symbols and meanings', 'Quick thinking', 'Ayyappa stories']),
 dict(song='Deeparadhana Velalo',lang='తెలుగు',yt=None,key='deeparadhana',game=N('Deeparadhana','ದೀಪಾರಾಧನೆ','தீபாராதனை','దీపారాధన'),mech='Tracing',story='rituals',
  hook='Wave the aarti lamp in gentle circles with the temple bell!',how='Put your finger on the lamp plate and move it round the circle, clockwise, staying close to the moving golden spark. Each full circle rings the bell. There are twelve evenings, with new lamps, new paths and a faster drum.',
  fact='At dusk the lamp is waved before Swami: the <b>Deeparadhana</b>. At night the temple closes with the lullaby <b>Harivarasanam</b>.',learn=['Steady hands','Temple rituals','Rhythm']),
 dict(song='Dharmadeepamai',lang='తెలుగు',yt=None,key='lamp-of-dharma',game=N('Lamp of Dharma','ಧರ್ಮದ ದೀಪ','தர்ம தீபம்','ధర్మ దీపం'),mech='Story choices',story='values',
  hook='Choose kindness on the Sabarimala path and make your lamp shine!',how='Read eight moments from the pilgrimage and tap the choice you think is right and kind. Each good choice makes the lamp of dharma brighter, with a short note on why.',
  fact='Ayyappa is also <b>Dharma Sastha</b>, the teacher of what is right. At the temple is written <b>Tat Tvam Asi</b>: That thou art.',learn=['Values','Kindness','Sabarimala traditions']),
 dict(song='Sabarigiri Pilichindira',lang='తెలుగు',yt=None,key='sabarigiri-climb',game=N('Sabarigiri Climb','ಶಬರಿಗಿರಿ ಏರು','சபரிகிரி ஏற்றம்','శబరిగిరి ఎక్కుదల'),mech='Jumper',story='sabari',
  hook='Walk the Sabarimala forest route with little Appu, stop by stop!',how='The swamis walk up the hill by themselves and you look after them. Tap the log, the rock or the lamp just in time to help them. Each of the 15 levels ends at the next real stop of the yatra. Reach it before the lamp burns out.',
  fact='Sabarimala is named after <b>Sabari</b>, the forest devotee who waited for Lord Rama. It stands about 914 m above the sea in the Periyar Tiger Reserve.',learn=['Timing', 'Coordination', 'Places of the yatra']),
 dict(song='Saranam Ayyappa',lang='മലയാളം',yt=None,key='saranam-echo',game=N('Saranam Echo','ಶರಣಂ ಪ್ರತಿಧ್ವನಿ','சரணம் எதிரொலி','శరణం ప్రతిధ్వని'),mech='Music memory',story='sharanam',
  hook='Bell, chenda, conch, cymbals: echo the temple rhythm back!',how='Watch and listen as the bell, chenda drum, conch and cymbals play a pattern, then tap them in the same order. Each round adds one more sound. Reach 9 sounds to finish.',
  fact='On the way, one swami calls <b>"Swamiye!"</b> and all answer <b>"Sharanam Ayyappa!"</b>. This call and answer is the Sharanam vili.',learn=['Listening','Memory','Temple music']),
 dict(song='Mamateya Manikanta',lang='ಕನ್ನಡ',yt=None,key='pandalam-palace',game=N('Pandalam Palace','ಪಂದಳ ಅರಮನೆ','பந்தள அரண்மனை','పందళ రాజభవనం'),mech='Spot the difference',story='pandalam',
  hook='Spot the differences at the palace where Manikanta grew up!',how='Look at the two paintings of the Pandalam palace and tap anything that is different, on either picture. Find 5 differences in each of the 2 paintings. A hint glows if you are stuck.',
  fact='King <b>Rajasekhara</b> of Pandalam found a baby with a bell (mani) at his neck by the Pamba and named him <b>Manikanta</b>.',learn=['Observation','Focus','Ayyappa stories']),
 dict(song='Sabarigiri Kareyutide',lang='ಕನ್ನಡ',yt=None,key='sabarimala-jigsaw',game=N('Sabarimala Jigsaw','ಶಬರಿಮಲೆ ಜಿಗ್ಸಾ','சபரிமலை ஜிக்சா','శబరిమల జిగ్సా'),mech='Jigsaw',story='temple',
  hook='Piece together Sabarimala, one jigsaw piece at a time!',how='Drag a piece from the tray onto the board and drop it near its place; it snaps in. There are twelve pictures with 12, 20 or 35 pieces. Press Look to see the whole picture. You can stop half way and go on later.',
  fact='The temple opens for the 41-day <b>Mandala</b> season and for <b>Makaravilakku</b> in January, plus the first days of each Malayalam month.',learn=['Shapes','Patience','Sabarimala traditions']),
 dict(song='Swamiye Sharanam',lang='ಕನ್ನಡ',yt=None,key='names-mala',game=N('108 Names Mala','108 ನಾಮ ಮಾಲೆ','108 நாம மாலை','108 నామ మాల'),mech='Chanting',story='names',
  hook='Chant the 108 names of Ayyappa, bead by bead on the mala!',how='Tap or swipe the mala to move one bead, and read the name that appears: "Om … Namah". Names show in Sanskrit with Kannada or Telugu script and English letters. A bell rings every 27 names. Tap "Chant for me" to let it move by itself.',
  fact='A japa mala has <b>108 beads</b>. The swami wears the mala for the whole 41-day vrata.',learn=['Reading','Calm focus','Prayer']),
]
NEW=[s for s in STEPS if 'hook' in s]
def js(o):return json.dumps(o,ensure_ascii=False)
def sub(path,pat,rep,flags=re.S):
  s=open(P(path)).read();n=re.subn(pat,lambda m:rep,s,count=1,flags=flags)
  assert n[1]==1,(path,pat[:40]);open(P(path),'w').write(n[0])
# 1) ayyappa.html PADI rows
rows=[]
for s in STEPS:
  r={'song':s['song'],'lang':s['lang'],'game':s['game']['en'],'href':s['key']+'.html','key':s['key'],'story':s['story']}
  if s['yt']:r['yt']=s['yt']
  rows.append(r)
sub('ayyappa.html',r'const PADI=\[.*?\];','const PADI='+js(rows).replace('},{','},\n {')+';')
# 2) ayyappa.html games grid
s=open(P('ayyappa.html')).read();a=s.index('<div class="games">',s.index('<section id="games"'))+len('<div class="games">');b=s.index('\n  </div></section>',a)
old_hooks={m.group(1):m.group(2) for m in re.finditer(r'href="([\w-]+)\.html"><img[^>]*><div><i>[^<]*</i><b>[^<]*</b><span>([^<]*)</span>',s[a:b])}
cards=''.join(f'\n   <a class="gm" href="{x["key"]}.html"><img src="img/games/{x["key"]}.webp" alt="{x["game"]["en"]} game" loading="lazy"><div><i>Step {i+1} · {x["mech"]}</i><b>{x["game"]["en"]}</b><span>{x.get("hook") or old_hooks.get(x["key"],"")}</span></div></a>' for i,x in enumerate(STEPS))
s=s[:a]+cards+s[b:];open(P('ayyappa.html'),'w').write(s)
# 3) ayy-kit.js AY.GAMES in step order + AY.STORY anchors
games='AY.GAMES=[\n'+',\n'.join(' {key:%s,href:%s,name:%s}'%(js(x['key']),js(x['key']+'.html'),js(x['game'])) for x in STEPS)+'\n];'
sub('ayy-kit.js',r'AY\.GAMES=\[.*?\n\];',games)
k=open(P('ayy-kit.js')).read()
story='AY.STORY='+js({x['key']:x['story'] for x in STEPS})+';'
if 'AY.STORY=' in k:k=re.sub(r'AY\.STORY=\{.*?\};',lambda m:story,k,count=1)
else:k=k.replace('AY.ui={',story+'\nAY.ui={',1)
open(P('ayy-kit.js'),'w').write(k)
# 4) game-info.js rows for the new step games
blk='/*AYY*/\n'+''.join(' {id:%s,vid:%s,cat:\'ayyappa\',tag:%s,name:%s,href:%s,img:%s,players:\'1 player\',\n  hook:%s,\n  how:%s,\n  fact:%s,\n  learn:%s},\n'%(js(x['key']),js(x['yt'] or ''),js('Ayyappa · Step %d of 18'%(STEPS.index(x)+1)),js(x['game']['en']),js(x['key']+'.html'),js('img/games/%s.webp'%x['key']),js(x['hook']),js(x['how']),js(x['fact']),js(x['learn'])) for x in NEW)+'/*AYY-END*/\n'
g=open(P('game-info.js')).read()
if '/*AYY*/' in g:g=re.sub(r'/\*AYY\*/\n.*?/\*AYY-END\*/\n',lambda m:blk,g,count=1,flags=re.S)
else:
  i=g.index(" {id:'chowka-bhara'");g=g[:i]+blk+g[i:]
open(P('game-info.js'),'w').write(g)
# 5) sitemap
sm=open(P('sitemap.xml')).read()
for page in [x['key']+'.html' for x in NEW]+['ayyappa-stories.html']:
  if page not in sm:sm=sm.replace('<url><loc>https://worldofwondersstudio.com/mandala-deepam.html</loc><lastmod>2026-11-16</lastmod></url>','<url><loc>https://worldofwondersstudio.com/mandala-deepam.html</loc><lastmod>2026-11-16</lastmod></url>\n<url><loc>https://worldofwondersstudio.com/%s</loc><lastmod>2026-11-16</lastmod></url>'%page,1)
open(P('sitemap.xml'),'w').write(sm)
json.dump(STEPS,open(P('_tools/ayy_steps.json'),'w'),ensure_ascii=False,indent=1)
print('registry written:',len(STEPS),'steps,',len(NEW),'new game rows')

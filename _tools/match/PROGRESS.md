# Match Journey build log (daily run)

Game: match-journey/index.html (+ img/, sw.js). Live: worldofwondersstudio.com/match-journey/
Order still to build: none. ALL 36 states and union territories are in the game (3 Jan 2027).
**3 Jan 2027: the whole country is done. The daily run has nothing to write or draw: only check that the live game opens.**
Playable: all 36, ka to an.

## Status by state
| State | Text (facts, stops, 3 languages) | Art | Map (MAPL/GEO/map webp) | Wired into index.html | Tested | Live |
|---|---|---|---|---|---|---|
| hr Haryana | DONE 1 Jan 2027 (wip/hr/content.py, 22 sources) | DONE 2 Jan 2027 | DONE 2 Jan 2027 | DONE 2 Jan 2027 | DONE 2 Jan 2027 | 2 Jan 2027 |
| dl Delhi | DONE 2 Jan 2027 (wip/dl/content.py, 23 sources; map legs "abtatbataaa") | DONE 2 Jan 2027 | DONE 2 Jan 2027 | DONE 2 Jan 2027 | DONE 2 Jan 2027 | 2 Jan 2027 |
| ch Chandigarh | DONE 2 Jan 2027 (wip/ch/content.py) | DONE 2 Jan 2027 | DONE 2 Jan 2027 | DONE 2 Jan 2027 | DONE 2 Jan 2027 | 2 Jan 2027 |
| pb Punjab | DONE 2 Jan 2027 (wip/pb/content.json) | DONE | DONE | DONE | DONE | 2 Jan 2027 |
| jk Jammu and Kashmir | DONE 2 Jan 2027 (wip/jk/content.json) | DONE | DONE | DONE | DONE | 2 Jan 2027 |
| la Ladakh | DONE (wip/la/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| hp Himachal Pradesh | DONE (wip/hp/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| uk Uttarakhand | DONE (wip/uk/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| up Uttar Pradesh | DONE (wip/up/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| br Bihar | DONE (wip/br/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| jh Jharkhand | DONE (wip/jh/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| wb West Bengal | DONE (wip/wb/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| sk Sikkim | DONE (wip/sk/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| as Assam | DONE (wip/as/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| ar Arunachal Pradesh | DONE (wip/ar/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| nl Nagaland | DONE (wip/nl/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| mn Manipur | DONE (wip/mn/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| mz Mizoram | DONE (wip/mz/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| tr Tripura | DONE (wip/tr/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| ml Meghalaya | DONE (wip/ml/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| od Odisha | DONE (wip/od/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| cg Chhattisgarh | DONE (wip/cg/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| mp Madhya Pradesh | DONE (wip/mp/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| tg Telangana | DONE (wip/tg/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| ap Andhra Pradesh | DONE (wip/ap/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| py Puducherry | DONE (wip/py/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| tn Tamil Nadu | DONE (wip/tn/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| kl Kerala | DONE (wip/kl/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| ld Lakshadweep | DONE (wip/ld/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |
| an Andaman and Nicobar | DONE (wip/an/content.json) | DONE | DONE | DONE | DONE | 3 Jan 2027 |

## Run log
- 1 Jan 2027 (run 1): old build tools not on any branch (checked all 12 branches). Mapped the game's data (below).
  Wrote Haryana text: craft = Sanjhi wall art; 12 tiles + 12 look-alikes + 20 more with hi/kn names and 44 facts;
  3 story scenes; 12 map stops with real places; 6 heritage stickers; 11 train-ride beats; colours.
  Wrote integrate_text.py (inserts a state's text into index.html); tested on a copy: JS parses, page loads, live build unchanged.
  BLOCKED on art: this scheduled task runs in the cloud with no access to her Mac/Chrome, so Gemini can't be used.
  Fix: open the task in the Claude desktop app on her Mac and turn on "Require this computer". Added to PA needs.

- 2 Jan 2027 (run 2): still no Chrome in this cloud run (art blocked, same reason; already in PA needs, no new message sent).
  Wrote Delhi text: craft = Zardozi embroidery; 12 tiles + 12 look-alikes + 20 more, 44 facts, 3 stories, 12 stops, 6 stickers, 11 ride beats.
  Tested integrate_text.py with hr then dl on a copy: JS OK, loads with no errors, live file untouched.
  Tested Canva (approved backup) from the cloud: generate-image works (Murrah buffalo test, media MAHfeK4JOS4), but the
  cloud only gets a 200px preview; full-size download (media.canva.com) is blocked by this session's network. So Canva
  from the cloud is NOT good enough for painting/story art (1600x900); tiles would be soft. Used 1 generate + 1 upscale.
  Test run tip: serve with `python3 -m http.server` from repo root; file:// load hangs in headless Chromium.

## Journeys without end (added 2 Jan 2027)
- After the last built state Diya travels again (monsoon, festival, winter, spring ...). Code: block "journeys without end" in index.html; progress keys are `<state>@<journey>`; everything counts CH.length, so adding a state needs no change there.
- When a state is added, the first journey gets 12 more levels and the later journeys' level numbers move up by 12; stars stay with their state.

## Haryana is LIVE (2 Jan 2027, levels 73 to 84)
- Text, art (44 tiles, 6 stickers, painting, 3 stories, colouring page), painted map and India picture (`india7.webp`) are in the game. Do not redo them. There is no alive.mp4 for Haryana, so its CH entry has no `video`.
- Art was made in Gemini in her Chrome by the games-upgrade task, the map in Blender; scripts are kept in that task's project folder (`work/haryana`).
- The last story line of a state that is last for now must not name the next state (Haryana's Delhi line was taken out of the live text; it is still in wip/hr/content.json for when Delhi is added).

## Delhi is LIVE (2 Jan 2027, levels 85 to 96)
- Text, art (44 tiles, 6 stickers, painting, 3 stories, colouring page), painted map and India picture (`india8.webp`) are in the game. Do not redo them. No alive.mp4, so its CH entry has no `video`.
- Scripts are kept in the games-upgrade task's project folder (`work/delhi`). Delhi's place cards show tile pictures (`DLP` in index.html).
- Haryana's last story names Delhi again. Delhi's last story must not name Chandigarh until Chandigarh is added (the line is in wip/dl/content.json).
- Next state: Chandigarh, nothing written yet.

## Chandigarh is LIVE (2 Jan 2027, levels 97 to 108)
- Everything is in the game (`india9.webp`). Scripts are in the games-upgrade task's project folder (`work/chandigarh`).

## THE REST OF THE COUNTRY: being built by the games-upgrade task since 2 Jan 2027
- Shubha asked that task to finish every state (text, art, maps, tests, live). The daily run must NOT write or build any state now, so nothing is made twice. Nothing to do in the daily run until this note is removed.

## Next run
(Haryana and Delhi are finished, so skip step 1; go on with step 2, Chandigarh's text.)
0. Canva full-size works only if media.canva.com is allowed (her Settings > Capabilities) or from her Mac. Gemini in her Chrome is still plan A.
1. If Chrome is available: make Haryana art in Gemini with `art_style_prompt` (wip/hr/content.py): 36 tiles (names+look+first 12 of more, 512px PNG, transparent or plain bg like rj), painting.jpg, story_1..3.jpg, colour.png (line art), save under _tools/match/wip/hr/ until complete.
2. If not: write Chandigarh (ch) text the same way (copy dl/content.py layout; dl story 3 already points to Chandigarh).
3. Reverse-engineer the map data (MAPL = path pts, 12 stops, legs string of vehicles t/j/b/c/a/f/p, slots+items, lq = low-res webp data URI; GEO = size; map/<key>_c0-3, _l0-1, _r0-1 webp) and write _tools/match/make_map.py.

## Where each part lives in index.html (per state key)
- CH[] entry: name, art, paint, paintFallback, video (alive.mp4), avail:44, tiles (12 emoji), names{en,hi,kn}, look[12], more[20], story[3] {img, at, en, hi, kn}
- PLACES[key]: 12 stops [icon, en, hi, kn, fact_en, fact_hi, fact_kn]; PLOC[key]: 12 [lat,lon]; SPEC[key]: [tile#, lat, lon] x12
- XTRA[key]: 6 heritage stickers {ty:100-105, la, lo, n[3], f[3]}
- SB.visit[key] (tourism site), SB.lm[key] {hi,kn} names for look+more (32), SB.fact[key] 44 x [en,hi,kn]
- RIDE[key]: 11 legs x [[en1,en2],[hi1,hi2],[kn1,kn2]]
- PEEK[key] (teaser), MAPCOL, LANDC, RLAND (last item = scenery drawer: palm/hut/acacia/cactus), COLPAL (12 colours for the colouring page), JLB (optional)
- MAPL[key] (generated map path), GEO[key] {w,h}
- Images: img/match/<key>/tile_01..36.png, painting.jpg, story_1..3.jpg, colour.png, alive.mp4 (moving painting); img/map/<key>_c0..c3, _l0, _l1, _r0, _r1 .webp
- Unlocking: line `let NEXT_UP=null;CH.length=6;` and OPENS dates. Remove the cap/dates only when the next state is fully built.
- Publishing: bump `const V='mj-...'` in sw.js.

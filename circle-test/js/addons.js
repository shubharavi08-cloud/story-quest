/* Kitty Circle — Add-ons shelf (all free, each lady picks what shows on her Home),
   the daily Home card, the now-and-then "free add-on" highlight, and links to our family's other work. */
(() => {
const KP = window.KP;
const { $, esc, ic, store, t, toast, today, iso, waLink, ptitle, parseISO, daysUntil } = KP;
const C = KP.C;
/* r = route (#...), f = function name on KP, x = outside link. NEW = recently added, shown with a badge */
const AMZ = 'ourschoolhous-21';
KP.amzLink = q => 'https://www.amazon.in/s?k=' + encodeURIComponent(q) + '&tag=' + AMZ;
const LIST = [
  ['party', 'housie', 'ticket', '#game-housie'], ['party', 'games', 'games', '#games'], ['party', 'draw', 'gift', '#game-draw'], ['party', 'wheel', 'wheel', '#game-wheel'], ['party', 'food', 'food', '#food'], ['party', 'ideas', 'idea', '#ideas'],
  ['cal', 'cal', 'cal', '#act-calendar'], ['cal', 'celeb', 'cake', '#act-celebrations'], ['cal', 'fest', 'diya', '#mane-fest'],
  ['circle', 'polls', 'check', '#polls'], ['circle', 'biz', 'coin', '#biz'], ['circle', 'photos', 'photo', '#act-gallery'], ['circle', 'members', 'users', '#act-members'], ['circle', 'points', 'spark', 'f:pointsScreen'], ['circle', 'deals', 'cup', 'f:dealsScreen'],
  ['home', 'acct', 'coin', '#mane-acct'], ['home', 'bills', 'bolt', '#mane-bills'], ['home', 'safe', 'lock', '#mane-safe'], ['home', 'study', 'brain', '#mane-study']
];
const FAMILY = [
  ['songs', 'music', 'https://www.youtube.com/@WorldofWondersstudio'], ['games', 'games', 'https://worldofwondersstudio.com/'], ['gift', 'gift', 'https://geethupahar.com/'],
  ['osh', 'brain', 'https://ourschoolhouse.in/'], ['quad', 'abc', 'https://quadacademy.org/'], ['wa', 'wa', 'https://whatsapp.com/channel/0029VbDbyex4o7qNAsIg0H21']
];
const NEW = ['polls', 'biz'];
const GROUPS = [['party', 'adGParty'], ['cal', 'adGCal'], ['circle', 'adGCircle'], ['home', 'adGHome']];
const DEF = ['housie', 'games', 'cal', 'photos', 'polls', 'biz'];
const mine = () => store.get('myAddons', DEF);
const setMine = L => store.set('myAddons', L);
KP.addonOn = id => mine().includes(id);
const find = id => LIST.find(a => a[1] === id);
const href = a => a[3].startsWith('#') ? a[3] : '#addons';
const fx = a => a[3].startsWith('f:') ? a[3].slice(2) : '';
const open = id => { const a = find(id); if (!a) return; const f = fx(a); if (f) { if (KP[f] && KP.cloud && KP.cloud.user) KP[f](); else toast(t('needJoinShort')) } else location.hash = a[3].slice(1) };
KP.addonOpen = open;
const tag = x => x.includes('?') ? x : x + (x.includes('youtube.com') || x.includes('whatsapp.com') ? '' : '?ref=kittycircle');

/* tiles on Home: only what she switched on, plus one "more" tile */
KP.myAddonTiles = () => {
  const L = mine().map(find).filter(Boolean);
  return `<div class="quick">${L.map(a => { const f = fx(a); return f ? `<button type="button" class="tile" data-ad="${a[1]}"><span class="ic">${ic(a[2])}</span><b>${esc(t('a_' + a[1]))}</b></button>` : `<a class="tile" href="${a[3]}"><span class="ic">${ic(a[2])}</span><b>${esc(t('a_' + a[1]))}</b></a>` }).join('')}<a class="tile more" href="#addons"><span class="ic">${ic('plus')}</span><b>${esc(t('adMore'))}</b><span>${esc(t('adMoreS'))}</span></a></div>`;
};

/* "free add-on" highlight: every other day, one she has not switched on; never the same day after "Not now" */
KP.addonNudge = () => {
  const d = KP.today(), n = Math.floor(d / 864e5);
  if (n % 2 || store.get('nudgeOff', '') === KP.iso(d)) return '';
  const off = LIST.filter(a => !mine().includes(a[1]));
  if (!off.length) return '';
  const nw = off.filter(a => NEW.includes(a[1])); const a = (nw.length ? nw : off)[(n >> 1) % (nw.length || off.length)];
  return `<div class="card nudge"><div class="row"><span class="ic big">${ic(a[2])}</span><div class="grow"><span class="badge gold">${esc(t('adFree'))}</span> <span class="small muted">${esc(t('adNudgeT'))}</span><h3>${esc(t('a_' + a[1]))}</h3><p class="small">${esc(t('a_' + a[1] + 'S'))}</p></div></div>
    <div class="row" style="justify-content:flex-end;gap:8px"><button type="button" class="btn ghost sm" data-nudge-off>${esc(t('adLater'))}</button><button type="button" class="btn wine sm" data-nudge-add="${a[1]}">${ic('plus')}${esc(t('adAdd'))}</button></div></div>`;
};

/* daily Home card: one thing a day (birthday or festival first, else it rotates) */
const PICK = ['q', 'tip', 'game', 'q', 'family', 'tip', 'game'];
KP.dailyCard = () => {
  const d = KP.today(), n = Math.floor(d / 864e5);
  const bd = (KP.upcomingPeople ? KP.upcomingPeople(KP.D.members(), 0) : []).filter(p => p.n === 0)[0];
  const head = (k, i) => `<div class="dc-head"><span class="ic">${ic(i)}</span><span class="small">${esc(t('dcTitle'))} · <b>${esc(t(k))}</b></span></div>`;
  if (bd) {
    const msg = ((bd.k === 'bday' ? KP.tx(C.WISHES.bday) : KP.tx(C.WISHES.anniv)) || '').replace('{n}', bd.m.name);
    return `<div class="card daily">${head('dcBday', 'cake')}<h3>${esc(bd.m.name)} 🎂</h3><div class="row" style="gap:8px;flex-wrap:wrap"><a class="btn wine sm" href="${esc(waLink(msg, bd.m.phone))}" target="_blank" rel="noopener">${ic('wa')}${esc(t('dcWish'))}</a><a class="btn ghost sm" href="${tag('https://geethupahar.com/')}" target="_blank" rel="noopener">${ic('music')}${esc(t('dcGiftSong'))}</a></div></div>`;
  }
  const fest = C.FESTIVALS.map(f => ({ f, d: parseISO(f.d) })).filter(x => { const k = daysUntil(x.d); return k >= 0 && k <= 2 })[0];
  if (fest) return `<div class="card daily rose">${head('dcFest', 'diya')}<h3>${esc(KP.tx(fest.f))}</h3><p class="small">${esc(KP.tx(fest.f.idea) || '')}</p><div class="row" style="gap:8px;flex-wrap:wrap"><a class="btn wine sm" href="${esc(waLink(KP.tx(fest.f.wish) || KP.tx(fest.f)))}" target="_blank" rel="noopener">${ic('wa')}${esc(t('sendWish'))}</a><a class="btn ghost sm" href="#mane-fest">${ic('diya')}${esc(t('a_fest'))}</a></div></div>`;
  const kind = PICK[n % PICK.length];
  if (kind === 'q') { const Q = t('dQ'); const q = Q[n % Q.length]; return `<div class="card daily">${head('dcQ', 'chat')}<h3>${esc(q[0])}</h3><div class="row" style="gap:8px;flex-wrap:wrap"><span class="chip">${esc(q[1])}</span><span class="chip">${esc(q[2])}</span><button class="btn wine sm" type="button" data-dc-ask="${n % Q.length}">${ic('send')}${esc(t('dcAsk'))}</button></div></div>` }
  if (kind === 'tip') { const T = t('dTip'); return `<div class="card daily">${head('dcTip', 'idea')}<p class="dc-big">${esc(T[n % T.length])}</p></div>` }
  if (kind === 'game') { const G = C.MINUTE_GAMES.filter(g => g.id !== 'housie'); const g = G[n % G.length]; return `<div class="card daily">${head('dcGame', 'clock')}<h3>${esc(g[KP.L] ? g[KP.L][0] : g.en[0])}</h3><p class="small">${esc((g[KP.L] || g.en)[2])}</p><a class="btn wine sm" href="#game-team">${ic('games')}${esc(t('dcPlay'))}</a></div>` }
  const x = FAMILY[(n >> 1) % FAMILY.length];
  return `<div class="card daily fam">${head('dcFamily', x[1])}<h3>${esc(t('x_' + x[0]))}</h3><p class="small">${esc(t('x_' + x[0] + 'S'))}</p><a class="btn wine sm" href="${esc(tag(x[2]))}" target="_blank" rel="noopener">${esc(t('adOpen'))}${ic('right', 'chev')}</a></div>`;
};

/* Home clicks for the nudge, daily card and tiles */
KP.addonClicks = (e, redraw) => {
  const b = e.target.closest('[data-nudge-off],[data-nudge-add],[data-dc-ask],[data-ad]'); if (!b) return false;
  if (b.dataset.ad) { open(b.dataset.ad); return true }
  if (b.hasAttribute('data-nudge-off')) { store.set('nudgeOff', iso(today())); redraw(); return true }
  if (b.dataset.nudgeAdd) { setMine([...mine(), b.dataset.nudgeAdd]); toast(t('adAdded')); redraw(); return true }
  if (b.dataset.dcAsk != null) { const q = t('dQ')[+b.dataset.dcAsk]; KP.pollSend ? KP.pollSend('poll', q[0], [q[1], q[2]]).then(ok => { if (ok) toast(t('dcAsked')) }) : 0; return true }
  return false;
};

/* new add-ons not yet seen → small dot on the Add-ons tab */
KP.addonsDot = () => { const seen = store.get('adSeen', []); return NEW.some(x => !seen.includes(x)) };

KP.renderAddons = el => {
  store.set('adSeen', NEW); KP.drawNavDots && KP.drawNavDots();
  const M = mine();
  const card = a => { const on = M.includes(a[1]); const f = fx(a); const body = `<span class="ic">${ic(a[2])}</span><div class="grow"><b>${esc(t('a_' + a[1]))}${NEW.includes(a[1]) ? ` <span class="badge gold">${esc(t('adNew'))}</span>` : ''}</b><span class="small muted">${esc(t('a_' + a[1] + 'S'))}</span></div>`;
    return `<div class="adc ${on ? 'on' : ''}">${f ? `<button type="button" class="adopen" data-ad="${a[1]}">${body}</button>` : `<a class="adopen" href="${a[3]}">${body}</a>`}<button type="button" class="sw ${on ? 'on' : ''}" role="switch" data-tog="${a[1]}" aria-checked="${on}" aria-label="${esc(t('adAdd'))}: ${esc(t('a_' + a[1]))}"><i></i></button></div>` };
  el.innerHTML = ptitle(t('adTitle'), t('adSub')) + `<p class="small muted center" style="margin:-6px 0 4px">${esc(t('adSwHint'))}</p>` + GROUPS.map(([g, k]) => `<h3 class="adg">${esc(t(k))}</h3><div class="adlist">${LIST.filter(a => a[0] === g).map(card).join('')}</div>`).join('')
    + `<h3 class="adg">${esc(t('adGFamily'))}</h3><div class="adlist fam">${FAMILY.map(x => `<a class="adc" href="${esc(tag(x[2]))}" target="_blank" rel="noopener"><span class="ic">${ic(x[1])}</span><div class="grow"><b>${esc(t('x_' + x[0]))}</b><span class="small muted">${esc(t('x_' + x[0] + 'S'))}</span></div>${ic('right', 'chev')}</a>`).join('')}</div>`;
  el.onclick = e => {
    const tg = e.target.closest('[data-tog]'); if (tg) { const id = tg.dataset.tog; const L = mine(); setMine(L.includes(id) ? L.filter(x => x !== id) : [...L, id]); KP.renderAddons(el); return }
    const ad = e.target.closest('[data-ad]'); if (ad) open(ad.dataset.ad);
  };
};
})();

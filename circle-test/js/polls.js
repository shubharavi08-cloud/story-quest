/* Kitty Circle — "Important" board on top of chat, polls and "Who's coming?" replies, and the ladies' business corner.
   Polls, votes and business listings live on the server (each lady writes only her own vote/listing; server fills names). */
(() => {
const KP = window.KP;
const { $, $$, esc, ic, store, t, toast, ask, dlg, empty, fmtDate, waLink, ptitle } = KP;
const C = KP.cloud;
let polls = store.get('pollCache', []), votes = store.get('voteCache', []), chan = null;
const keep = () => { store.set('pollCache', polls.slice(0, 30)); store.set('voteCache', votes.filter(v => polls.some(p => p.id === v.poll_id))) };
const ready = () => C.sb && C.user;
const me = () => C.user && C.user.id;
const redraw = () => { const top = $('#chatTop'); if (top) KP.chatTop(top); const pv = $('#v-polls.on'); if (pv) KP.renderPolls(pv) };

KP.pollPull = async () => {
  if (!ready()) return;
  try {
    const p = await C.sb.from('polls').select('id,uid,name,kind,q,opts,closed,created_at').eq('circle_id', KP.CID()).order('id', { ascending: false }).limit(30); if (p.error) throw p.error;
    polls = p.data;
    const ids = polls.map(x => x.id);
    if (ids.length) { const v = await C.sb.from('votes').select('poll_id,uid,name,choice').in('poll_id', ids); if (v.error) throw v.error; votes = v.data } else votes = [];
    keep(); redraw();
  } catch (e) {}
};
KP.pollStart = () => {
  if (!ready() || chan) return;
  KP.pollPull();
  chan = C.sb.channel('polls-' + KP.CID())
    .on('postgres_changes', { event: '*', schema: 'public', table: 'polls', filter: 'circle_id=eq.' + KP.CID() }, () => KP.pollPull())
    .on('postgres_changes', { event: '*', schema: 'public', table: 'votes', filter: 'circle_id=eq.' + KP.CID() }, () => KP.pollPull())
    .subscribe();
};
KP.pollSend = async (kind, q, opts) => {
  if (!ready()) { toast(t('needJoinShort')); return false }
  try {
    const { error } = await C.sb.from('polls').insert({ circle_id: KP.CID(), kind, q: q.slice(0, 200), opts: opts.slice(0, 6).map(o => o.slice(0, 60)) }); if (error) throw error;
    try { await C.sb.from('messages').insert({ circle_id: KP.CID(), body: (kind === 'rsvp' ? '🙋 ' : '📊 ') + q.slice(0, 200) }) } catch (e) {}
    await KP.pollPull(); return true;
  } catch (e) { toast(t('plFail')); return false }
};
const vote = async (pid, choice) => {
  if (!ready()) { toast(t('needJoinShort')); return }
  const old = votes.find(v => v.poll_id === pid && v.uid === me());
  votes = votes.filter(v => !(v.poll_id === pid && v.uid === me())); votes.push({ poll_id: pid, uid: me(), name: store.get('myName', ''), choice }); redraw();
  try { const { error } = await C.sb.from('votes').upsert({ poll_id: pid, circle_id: KP.CID(), choice }, { onConflict: 'poll_id,uid' }); if (error) throw error; KP.pollPull() }
  catch (e) { votes = votes.filter(v => !(v.poll_id === pid && v.uid === me())); if (old) votes.push(old); redraw(); toast(t('plFail')) }
};
const pollCard = p => {
  const V = votes.filter(v => v.poll_id === p.id), my = V.find(v => v.uid === me()), tot = V.length;
  const canEnd = p.uid === me() || KP.isAdmin();
  return `<div class="poll ${p.closed ? 'closed' : ''}"><div class="row between"><b class="pq">${p.kind === 'rsvp' ? '🙋 ' : '📊 '}${esc(p.q)}</b>${p.closed ? `<span class="badge">${esc(t('plClosed'))}</span>` : ''}</div>
    <div class="small muted">${esc(p.name || '')} · ${esc(t('plVotes', tot))}</div>
    <div class="popts">${p.opts.map((o, i) => { const n = V.filter(v => v.choice === i).length, pc = tot ? Math.round(n / tot * 100) : 0; return `<button type="button" class="popt ${my && my.choice === i ? 'mine' : ''}" data-vote="${p.id}:${i}" ${p.closed ? 'disabled' : ''} aria-pressed="${!!(my && my.choice === i)}"><i style="width:${pc}%"></i><span>${my && my.choice === i ? ic('check') : ''}${esc(o)}</span><b>${n}</b></button>` }).join('')}</div>
    ${tot ? `<details class="pwho"><summary class="small">${esc(t('plWho'))}</summary><p class="small">${p.opts.map((o, i) => { const N = V.filter(v => v.choice === i).map(v => v.name || '?'); return N.length ? `<b>${esc(o)}:</b> ${esc(N.join(', '))}` : '' }).filter(Boolean).join('<br>')}</p></details>` : ''}
    ${canEnd ? `<div class="row" style="justify-content:flex-end;gap:6px">${p.closed ? '' : `<button type="button" class="btn ghost sm" data-pclose="${p.id}">${esc(t('plClose'))}</button>`}<button type="button" class="btn ghost sm icon" data-pdel="${p.id}" aria-label="${esc(t('delete'))}">${ic('trash')}</button></div>` : ''}</div>`;
};
KP.pollCard = pollCard;

/* the Important board: next party, kitty money still due, host notes, and open polls */
KP.importantHTML = () => {
  const out = []; const np = KP.nextParty && KP.nextParty();
  if (np && np.inv) { const d = np.inv; out.push(`<div class="imp"><span class="ic">${ic('cal')}</span><div><span class="small muted">${esc(t('impParty'))}</span><b>${esc(fmtDate(d.date, { weekday: 'short', day: 'numeric', month: 'long' }))}${d.time ? ' · ' + esc(KP.fmtTime ? KP.fmtTime(d.time) : d.time) : ''}</b><span class="small">${esc(d.venueType === 'home' ? t('atHome', d.host || t('cHostDef')) : (d.venueName || d.venue || t('hostedAt', d.host || t('cHostDef'))))}</span></div></div>`) }
  else if (np) out.push(`<div class="imp"><span class="ic">${ic('cal')}</span><div><span class="small muted">${esc(t('impParty'))}</span><b>${esc(KP.monthLabel(np.turn.y, np.turn.m))}</b><span class="small">${esc(t('hostedBy', np.host))}</span></div></div>`);
  const f = store.get('fund', null); const mem = KP.D.members();
  if (f && mem.length) { const n = KP.today(); const k = n.getFullYear() + '-' + String(n.getMonth() + 1).padStart(2, '0'); const r = (f.m || {})[k]; const amt = r && r.amt != null ? r.amt : f.amt; if (amt) { const due = mem.filter(m => !(r && r.paid && r.paid[m.id])).length; out.push(`<a class="imp" href="#mane-fund"><span class="ic">${ic('coin')}</span><div><span class="small muted">${esc(t('impDues'))}</span><b>${esc(due ? t('impDuesV', due, '₹' + amt) : t('impAllPaid'))}</b></div></a>`) } }
  store.get('ann', []).slice(0, 2).forEach(a => out.push(`<div class="imp"><span class="ic">${ic('pin')}</span><div><span class="small muted">${esc(t('impPins'))}</span><span style="white-space:pre-line">${esc(a.text.slice(0, 160))}</span></div></div>`));
  return out;
};
KP.chatTop = box => {
  const open = store.get('impOpen', true); const items = KP.importantHTML(); const live = polls.filter(p => !p.closed).slice(0, 1); const more = polls.length - live.length;
  box.innerHTML = `<div class="impbox"><button type="button" class="imphead" id="impTog" aria-expanded="${open}">${ic('pin')}<b>${esc(t('impTitle'))}</b><span class="badge gold">${items.length + live.length}</span><span class="grow"></span><span class="small">${esc(open ? t('impHide') : t('impShow'))}</span></button>
    ${open ? `<div class="impbody">${items.join('') || (live.length ? '' : `<p class="small muted" style="margin:4px 0">${esc(t('impNone'))}</p>`)}${live.map(pollCard).join('')}${more > 0 ? `<a class="small pmore" href="#polls">${esc(t('plMore', more))} →</a>` : ''}</div>` : ''}</div>`;
};

const newPoll = kind => {
  if (!ready()) { toast(t('needJoinShort')); return }
  if (kind === 'rsvp') { const np = KP.nextParty && KP.nextParty(); const dt = np && np.inv ? fmtDate(np.inv.date, { day: 'numeric', month: 'short' }) : ''; KP.pollSend('rsvp', t('rsQ', dt), [t('rsYes'), t('rsNo'), t('rsMaybe')]); return }
  const s = dlg.open(`<h3>${esc(t('plNew'))}</h3><label class="lab" for="plQ">${esc(t('plQ'))}</label><input id="plQ" maxlength="200" placeholder="${esc(t('plQPh'))}"><div id="plOpts">${[1, 2, 3].map(i => `<input class="plo" maxlength="60" placeholder="${esc(t('plOpt', i))}" style="margin-top:8px">`).join('')}</div>
    <button type="button" class="btn ghost sm" id="plMore" style="margin-top:8px">${ic('plus')}${esc(t('plAddOpt'))}</button><div class="row" style="justify-content:flex-end;margin-top:14px;gap:8px"><button class="btn ghost" data-close type="button">${esc(t('cancel'))}</button><button class="btn wine" id="plOk" type="button">${esc(t('plSend'))}</button></div>`);
  $('#plMore', s).onclick = () => { const n = $$('.plo', s).length; if (n >= 6) return; $('#plOpts', s).insertAdjacentHTML('beforeend', `<input class="plo" maxlength="60" placeholder="${esc(t('plOpt', n + 1))}" style="margin-top:8px">`) };
  $('#plOk', s).onclick = async () => { const q = $('#plQ', s).value.trim(); const o = $$('.plo', s).map(x => x.value.trim()).filter(Boolean); if (!q || o.length < 2) { toast(t('plNeed2')); return } const b = $('#plOk', s); b.disabled = true; if (await KP.pollSend('poll', q, o)) dlg.close(); else b.disabled = false };
};
KP.newPoll = newPoll;
/* clicks for polls anywhere (chat top, polls page) */
KP.pollClicks = e => {
  const v = e.target.closest('[data-vote]'); if (v) { const [p, c] = v.dataset.vote.split(':').map(Number); vote(p, c); return true }
  if (e.target.closest('#impTog')) { store.set('impOpen', !store.get('impOpen', true)); redraw(); return true }
  const cl = e.target.closest('[data-pclose]'); if (cl) { const id = +cl.dataset.pclose; C.sb.from('polls').update({ closed: true }).eq('id', id).then(r => { if (r.error) toast(t('plFail')); KP.pollPull() }); return true }
  const dl = e.target.closest('[data-pdel]'); if (dl) { const id = +dl.dataset.pdel; ask(t('plDel'), '', async () => { const r = await C.sb.from('polls').delete().eq('id', id); if (r.error) toast(t('plFail')); polls = polls.filter(x => x.id !== id); keep(); redraw() }, t('delete')); return true }
  const np = e.target.closest('[data-newpoll]'); if (np) { newPoll(np.dataset.newpoll); return true }
  return false;
};
KP.renderPolls = el => {
  el.innerHTML = ptitle(t('plTitle'), t('a_pollsS')) + `<div class="row" style="justify-content:center;gap:8px;margin-bottom:12px"><button type="button" class="btn wine sm" data-newpoll="poll">${ic('plus')}${esc(t('plNew'))}</button><button type="button" class="btn gold sm" data-newpoll="rsvp">${ic('users')}${esc(t('plRsvp'))}</button></div>`
    + (!ready() ? empty('check', t('needJoinShort')) : polls.length ? `<div class="stack">${polls.map(p => `<div class="card">${pollCard(p)}</div>`).join('')}</div>` : empty('check', t('plNone')));
  el.onclick = e => KP.pollClicks(e);
  if (ready() && !chan) KP.pollStart();
};

/* ---------- business corner ---------- */
let biz = store.get('bizCache', []);
const CATS = ['food', 'sarees', 'jewellery', 'beauty', 'home', 'tuition', 'crafts', 'other'];
const bizPull = async el => { if (!ready()) return; try { const { data, error } = await C.sb.from('biz').select('id,uid,name,title,cat,price,note,wa,created_at').eq('circle_id', KP.CID()).order('id', { ascending: false }).limit(200); if (error) throw error; biz = data; store.set('bizCache', biz); if (el && el.classList.contains('on')) drawBiz(el) } catch (e) {} };
function drawBiz(el) {
  const cats = t('bzCats'); const by = {}; biz.forEach(b => (by[b.cat] = by[b.cat] || []).push(b));
  el.innerHTML = ptitle(t('bzTitle'), t('bzSub')) + `<div class="row" style="justify-content:center;margin-bottom:12px"><button type="button" class="btn wine" id="bzAdd">${ic('plus')}${esc(t('bzAdd'))}</button></div>`
    + (!ready() ? empty('coin', t('needJoinShort')) : !biz.length ? empty('coin', t('bzNone')) : CATS.filter(c => by[c]).map(c => `<h3 class="adg">${esc(cats[c])}</h3><div class="bzgrid">${by[c].map(b => `<div class="card bz"><b class="bzt">${esc(b.title)}</b>${b.price ? `<span class="bzp">${esc(b.price)}</span>` : ''}<span class="small muted">${esc(t('bzBy', b.name || ''))}</span>${b.note ? `<p class="small">${esc(b.note)}</p>` : ''}
      <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px">${b.wa ? `<a class="btn wine sm" href="${esc(waLink(b.title + ' — ' + (store.get('myName', '') || ''), b.wa))}" target="_blank" rel="noopener">${ic('wa')}${esc(t('bzOrder'))}</a>` : `<a class="btn ghost sm" href="#chat">${ic('chat')}${esc(t('bzAsk'))}</a>`}${b.uid === me() ? `<button type="button" class="btn ghost sm" data-bzshare="${b.id}">${ic('send')}${esc(t('bzShare'))}</button>` : ''}${b.uid === me() || KP.isAdmin() ? `<button type="button" class="btn ghost sm icon" data-bzdel="${b.id}" aria-label="${esc(t('delete'))}">${ic('trash')}</button>` : ''}</div></div>`).join('')}</div>`).join(''));
}
KP.renderBiz = el => {
  drawBiz(el); bizPull(el);
  el.onclick = e => {
    if (e.target.closest('#bzAdd')) {
      if (!ready()) { toast(t('needJoinShort')); return }
      const cats = t('bzCats');
      const s = dlg.open(`<h3>${esc(t('bzAdd'))}</h3><label class="lab" for="bzT">${esc(t('bzItem'))}</label><input id="bzT" maxlength="60" placeholder="${esc(t('bzItemPh'))}">
        <label class="lab" for="bzC">${esc(t('bzCat'))}</label><select id="bzC">${CATS.map(c => `<option value="${c}">${esc(cats[c])}</option>`).join('')}</select>
        <label class="lab" for="bzP">${esc(t('bzPrice'))}</label><input id="bzP" maxlength="30" placeholder="${esc(t('bzPricePh'))}">
        <label class="lab" for="bzN">${esc(t('bzNote'))}</label><textarea id="bzN" maxlength="300" rows="2"></textarea>
        <label class="lab" for="bzW">${esc(t('bzWa'))}</label><input id="bzW" type="tel" inputmode="numeric" maxlength="13"><p class="small muted">${esc(t('bzWaNote'))}</p>
        <div class="row" style="justify-content:flex-end;margin-top:14px;gap:8px"><button class="btn ghost" data-close type="button">${esc(t('cancel'))}</button><button class="btn wine" id="bzOk" type="button">${esc(t('save'))}</button></div>`);
      $('#bzOk', s).onclick = async () => {
        const title = $('#bzT', s).value.trim(); if (!title) { toast(t('typeSomething')); return }
        const wa = $('#bzW', s).value.replace(/\D/g, ''); if (wa && !/^\d{10,13}$/.test(wa)) { toast(t('joinBadPhone')); return }
        if (biz.filter(b => b.uid === me()).length >= 10) { toast(t('bzLimit')); return }
        const b = $('#bzOk', s); b.disabled = true;
        try { const { error } = await C.sb.from('biz').insert({ circle_id: KP.CID(), title, cat: $('#bzC', s).value, price: $('#bzP', s).value.trim() || null, note: $('#bzN', s).value.trim() || null, wa: wa || null }); if (error) throw error; dlg.close(); await bizPull(el); drawBiz(el) }
        catch (x) { b.disabled = false; toast(t('bzFail')) }
      };
      return;
    }
    const sh = e.target.closest('[data-bzshare]'); if (sh) { const b = biz.find(x => x.id === +sh.dataset.bzshare); if (b) C.sb.from('messages').insert({ circle_id: KP.CID(), body: t('bzChat', b.name || '', b.title, b.price) }).then(r => { if (r.error) toast(t('bzFail')); else location.hash = 'chat' }); return }
    const dl = e.target.closest('[data-bzdel]'); if (dl) { const id = +dl.dataset.bzdel; ask(t('bzDel'), '', async () => { const r = await C.sb.from('biz').delete().eq('id', id); if (r.error) { toast(t('bzFail')); return } biz = biz.filter(x => x.id !== id); store.set('bizCache', biz); drawBiz(el) }, t('delete')) }
  };
};
})();

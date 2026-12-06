/* Kitty Circle (public) — venues and deals.
   ?venue=1 opens the free venue listing form. Members see live venues in their city and book a deal (booking ID KC-0001 → WhatsApp to the venue).
   New venues stay hidden until the app owner approves them. Sponsored venues are labelled. */
(() => {
const KP = window.KP; const { esc, ic, store } = KP;
const W = {
  en: { vTitle: 'Party venues & deals', vFormTitle: 'List your venue free', vFormSub: 'Kitty parties of 10–30 ladies every month. Listing is free; you pay a small commission only on bookings made through Kitty Circle.', vName: 'Venue name', vArea: 'Area', vCity: 'City', vMap: 'Google Maps link (optional)', vPrice: 'Price per plate (₹)', vCap: 'Seats for a group', vOffer: 'Special offer for kitty groups', vWa: 'WhatsApp number', vPhoto: 'Photo link (optional)', vSend: 'Send for listing', vSent: 'Thank you! Your venue will show in the app after a quick check.', vBad: 'Please fill name, area, city and a 10-digit WhatsApp number.', vFail: 'Could not send. Please check the internet and try again.', vNone: 'No venues in this city yet.', vCityPick: 'City', vSponsored: 'Sponsored', vPlate: 'per plate', vSeats: 'seats', vMapBtn: 'Map', vBook: 'Book this deal', vDate: 'Party date', vGuests: 'How many ladies', vBookGo: 'Get booking ID', vBooked: c => `Booking ID ${c}. Opening WhatsApp to the venue…`, vBookFail: 'Could not book. Check the date and try again.', vWaMsg: (c, v, d, n, circ) => `Hello ${v}, this is a Kitty Circle booking request. Booking ID: ${c}. Group: ${circ}. Date: ${d}. Ladies: ${n}. Please confirm the Kitty Circle offer.`, vAdmin: 'Approve venues', vPending: 'Waiting for approval', vLive: 'Live', vApprove: 'Approve', vHide: 'Hide', vSpon: 'Sponsored on/off', vBookings: 'Bookings', vOff: 'Needs the internet. Please connect and try again.', rwTitle: 'Bookings & points', rwShare: 'Ladies get this % of our commission as Circle Points', rwSave: 'Save', rwBill: 'Bill amount', rwComm: 'Our commission', rwConfirm: 'Confirm bill & give points', rwGave: (p, c) => `${p} points (${c}) given.`, rwBad: 'Check the bill and commission (commission cannot be more than the bill).', rwNone: 'No bookings yet.', rwCall: 'Call', rwWa: 'WhatsApp', rwSt: 'Status' },
  hi: { vTitle: 'पार्टी की जगहें और ऑफ़र', vFormTitle: 'अपनी जगह मुफ़्त में जोड़ें', vFormSub: 'हर महीने 10–30 महिलाओं की किटी पार्टियाँ। जोड़ना मुफ़्त है; किटी सर्कल से बुकिंग होने पर ही छोटा कमीशन।', vName: 'जगह का नाम', vArea: 'इलाका', vCity: 'शहर', vMap: 'गूगल मैप लिंक (ज़रूरी नहीं)', vPrice: 'एक प्लेट का दाम (₹)', vCap: 'ग्रुप के लिए सीटें', vOffer: 'किटी ग्रुप के लिए ख़ास ऑफ़र', vWa: 'व्हाट्सऐप नंबर', vPhoto: 'फ़ोटो लिंक (ज़रूरी नहीं)', vSend: 'जोड़ने के लिए भेजें', vSent: 'धन्यवाद! जाँच के बाद आपकी जगह ऐप में दिखेगी।', vBad: 'नाम, इलाका, शहर और 10 अंकों का व्हाट्सऐप नंबर भरें।', vFail: 'नहीं भेज पाए। इंटरनेट देखकर फिर कोशिश करें।', vNone: 'इस शहर में अभी कोई जगह नहीं।', vCityPick: 'शहर', vSponsored: 'प्रायोजित', vPlate: 'प्रति प्लेट', vSeats: 'सीटें', vMapBtn: 'मैप', vBook: 'यह ऑफ़र बुक करें', vDate: 'पार्टी की तारीख़', vGuests: 'कितनी महिलाएँ', vBookGo: 'बुकिंग आईडी लें', vBooked: c => `बुकिंग आईडी ${c}। जगह के व्हाट्सऐप पर भेज रहे हैं…`, vBookFail: 'बुक नहीं हुआ। तारीख़ देखकर फिर कोशिश करें।', vWaMsg: (c, v, d, n, circ) => `नमस्ते ${v}, यह किटी सर्कल से बुकिंग का अनुरोध है। बुकिंग आईडी: ${c}। ग्रुप: ${circ}। तारीख़: ${d}। महिलाएँ: ${n}। कृपया किटी सर्कल ऑफ़र पक्का करें।`, vAdmin: 'जगहों की मंज़ूरी', vPending: 'मंज़ूरी का इंतज़ार', vLive: 'चालू', vApprove: 'मंज़ूर करें', vHide: 'छिपाएँ', vSpon: 'प्रायोजित चालू/बंद', vBookings: 'बुकिंग', vOff: 'इंटरनेट चाहिए। जुड़कर फिर कोशिश करें।', rwTitle: 'बुकिंग और पॉइंट्स', rwShare: 'हमारे कमीशन का इतना % महिलाओं को सर्कल पॉइंट्स के रूप में', rwSave: 'सेव', rwBill: 'बिल की रकम', rwComm: 'हमारा कमीशन', rwConfirm: 'बिल पक्का करें और पॉइंट्स दें', rwGave: (p, c) => `${p} पॉइंट्स (${c}) दिए गए।`, rwBad: 'बिल और कमीशन जाँचें (कमीशन बिल से ज़्यादा नहीं हो सकता)।', rwNone: 'अभी कोई बुकिंग नहीं।', rwCall: 'कॉल', rwWa: 'व्हाट्सऐप', rwSt: 'स्थिति' },
  kn: { vTitle: 'ಪಾರ್ಟಿ ಸ್ಥಳಗಳು ಮತ್ತು ಆಫರ್‌ಗಳು', vFormTitle: 'ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಉಚಿತವಾಗಿ ಸೇರಿಸಿ', vFormSub: 'ಪ್ರತಿ ತಿಂಗಳು 10–30 ಮಹಿಳೆಯರ ಕಿಟ್ಟಿ ಪಾರ್ಟಿಗಳು. ಸೇರಿಸುವುದು ಉಚಿತ; ಕಿಟ್ಟಿ ಸರ್ಕಲ್ ಮೂಲಕ ಬುಕಿಂಗ್ ಆದರೆ ಮಾತ್ರ ಸಣ್ಣ ಕಮಿಷನ್.', vName: 'ಸ್ಥಳದ ಹೆಸರು', vArea: 'ಪ್ರದೇಶ', vCity: 'ನಗರ', vMap: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ ಲಿಂಕ್ (ಐಚ್ಛಿಕ)', vPrice: 'ಒಂದು ಪ್ಲೇಟ್ ದರ (₹)', vCap: 'ಗುಂಪಿಗೆ ಆಸನಗಳು', vOffer: 'ಕಿಟ್ಟಿ ಗುಂಪುಗಳಿಗೆ ವಿಶೇಷ ಆಫರ್', vWa: 'ವಾಟ್ಸಾಪ್ ಸಂಖ್ಯೆ', vPhoto: 'ಫೋಟೋ ಲಿಂಕ್ (ಐಚ್ಛಿಕ)', vSend: 'ಸೇರಿಸಲು ಕಳುಹಿಸಿ', vSent: 'ಧನ್ಯವಾದ! ಪರಿಶೀಲನೆಯ ನಂತರ ನಿಮ್ಮ ಸ್ಥಳ ಆಪ್‌ನಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.', vBad: 'ಹೆಸರು, ಪ್ರದೇಶ, ನಗರ ಮತ್ತು 10 ಅಂಕಿಯ ವಾಟ್ಸಾಪ್ ಸಂಖ್ಯೆ ತುಂಬಿ.', vFail: 'ಕಳುಹಿಸಲಾಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', vNone: 'ಈ ನಗರದಲ್ಲಿ ಇನ್ನೂ ಸ್ಥಳಗಳಿಲ್ಲ.', vCityPick: 'ನಗರ', vSponsored: 'ಪ್ರಾಯೋಜಿತ', vPlate: 'ಒಂದು ಪ್ಲೇಟ್', vSeats: 'ಆಸನಗಳು', vMapBtn: 'ಮ್ಯಾಪ್', vBook: 'ಈ ಆಫರ್ ಬುಕ್ ಮಾಡಿ', vDate: 'ಪಾರ್ಟಿ ದಿನಾಂಕ', vGuests: 'ಎಷ್ಟು ಮಹಿಳೆಯರು', vBookGo: 'ಬುಕಿಂಗ್ ಐಡಿ ಪಡೆಯಿರಿ', vBooked: c => `ಬುಕಿಂಗ್ ಐಡಿ ${c}. ಸ್ಥಳಕ್ಕೆ ವಾಟ್ಸಾಪ್ ತೆರೆಯುತ್ತಿದೆ…`, vBookFail: 'ಬುಕ್ ಆಗಲಿಲ್ಲ. ದಿನಾಂಕ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', vWaMsg: (c, v, d, n, circ) => `ನಮಸ್ಕಾರ ${v}, ಇದು ಕಿಟ್ಟಿ ಸರ್ಕಲ್ ಬುಕಿಂಗ್ ವಿನಂತಿ. ಬುಕಿಂಗ್ ಐಡಿ: ${c}. ಗುಂಪು: ${circ}. ದಿನಾಂಕ: ${d}. ಮಹಿಳೆಯರು: ${n}. ದಯವಿಟ್ಟು ಕಿಟ್ಟಿ ಸರ್ಕಲ್ ಆಫರ್ ದೃಢೀಕರಿಸಿ.`, vAdmin: 'ಸ್ಥಳಗಳ ಅನುಮೋದನೆ', vPending: 'ಅನುಮೋದನೆಗೆ ಕಾಯುತ್ತಿದೆ', vLive: 'ಲೈವ್', vApprove: 'ಅನುಮೋದಿಸಿ', vHide: 'ಮರೆಮಾಡಿ', vSpon: 'ಪ್ರಾಯೋಜಿತ ಆನ್/ಆಫ್', vBookings: 'ಬುಕಿಂಗ್‌ಗಳು', vOff: 'ಇಂಟರ್ನೆಟ್ ಬೇಕು. ಸಂಪರ್ಕಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', rwTitle: 'ಬುಕಿಂಗ್ ಮತ್ತು ಪಾಯಿಂಟ್ಸ್', rwShare: 'ನಮ್ಮ ಕಮಿಷನ್‌ನ ಇಷ್ಟು % ಮಹಿಳೆಯರಿಗೆ ಸರ್ಕಲ್ ಪಾಯಿಂಟ್ಸ್ ಆಗಿ', rwSave: 'ಉಳಿಸಿ', rwBill: 'ಬಿಲ್ ಮೊತ್ತ', rwComm: 'ನಮ್ಮ ಕಮಿಷನ್', rwConfirm: 'ಬಿಲ್ ದೃಢೀಕರಿಸಿ, ಪಾಯಿಂಟ್ಸ್ ನೀಡಿ', rwGave: (p, c) => `${p} ಪಾಯಿಂಟ್ಸ್ (${c}) ನೀಡಲಾಗಿದೆ.`, rwBad: 'ಬಿಲ್ ಮತ್ತು ಕಮಿಷನ್ ಪರಿಶೀಲಿಸಿ (ಕಮಿಷನ್ ಬಿಲ್‌ಗಿಂತ ಹೆಚ್ಚಿರಬಾರದು).', rwNone: 'ಇನ್ನೂ ಬುಕಿಂಗ್ ಇಲ್ಲ.', rwCall: 'ಕರೆ', rwWa: 'ವಾಟ್ಸಾಪ್', rwSt: 'ಸ್ಥಿತಿ' }
};
for (const L of ['en', 'kn', 'hi']) KP.W[L] = Object.assign(KP.W[L] || {}, Object.fromEntries(Object.entries(W[L]).filter(([, v]) => typeof v === 'string')));
const T = (k, ...a) => { const v = (W[KP.L] || W.en)[k] ?? W.en[k]; return typeof v === 'function' ? v(...a) : v };
const sb = () => KP.cloud && KP.cloud.sb;
const clean = (s, n) => String(s || '').trim().replace(/\s+/g, ' ').slice(0, n);
const phone = s => { let d = String(s || '').replace(/\D/g, ''); if (d.length === 12 && d.startsWith('91')) d = d.slice(2); if (d.length === 11 && d[0] === '0') d = d.slice(1); return d };
const field = (id, lab, attrs = '') => `<label class="lab" for="${id}">${esc(T(lab))}</label><input id="${id}" ${attrs}>`;

/* ---------- venue listing form (?venue=1) ---------- */
function venueForm() {
  const box = document.createElement('div'); box.className = 'kc-welcome'; document.body.appendChild(box); document.body.classList.add('kc-lock');
  box.innerHTML = `<div class="kc-in vf"><img src="logo.png" alt="" class="kc-logo"><h1>${esc(T('vFormTitle'))}</h1><p class="kc-tag">${esc(T('vFormSub'))}</p>
    <div class="vf-card">${field('vfN', 'vName', 'maxlength="80"')}${field('vfA', 'vArea', 'maxlength="60"')}${field('vfC', 'vCity', 'maxlength="40" value="Bengaluru"')}${field('vfP', 'vPrice', 'inputmode="numeric" maxlength="5"')}${field('vfS', 'vCap', 'inputmode="numeric" maxlength="4"')}${field('vfO', 'vOffer', 'maxlength="200"')}${field('vfW', 'vWa', 'inputmode="numeric" autocomplete="tel" maxlength="14"')}${field('vfM', 'vMap', 'inputmode="url" maxlength="300"')}${field('vfF', 'vPhoto', 'inputmode="url" maxlength="300"')}
    <p class="kc-err" id="vfE" hidden></p><button class="btn gold kc-go" id="vfGo" type="button">${esc(T('vSend'))}</button></div></div>`;
  const $ = s => box.querySelector(s), err = m => { const e = $('#vfE'); e.textContent = m; e.hidden = false };
  $('#vfGo').onclick = async () => {
    const url = s => { s = clean(s, 300); return /^https:\/\//.test(s) ? s : null };
    const v = { name: clean($('#vfN').value, 80), area: clean($('#vfA').value, 60), city: clean($('#vfC').value, 40), plate_price: +$('#vfP').value || null, capacity: +$('#vfS').value || null, offer: clean($('#vfO').value, 200) || null, whatsapp: phone($('#vfW').value), map_url: url($('#vfM').value), photo_url: url($('#vfF').value) };
    if (v.name.length < 2 || v.area.length < 2 || v.city.length < 2 || !/^[6-9]\d{9}$/.test(v.whatsapp)) { err(T('vBad')); return }
    if (!sb()) { err(T('vFail')); return }
    $('#vfGo').disabled = true;
    try { if (!KP.cloud.user) { const { data, error } = await sb().auth.signInAnonymously(); if (error) throw error; KP.cloud.user = data.user }
      const { error } = await sb().from('venues').insert(v); if (error) throw error;
      box.querySelector('.vf-card').innerHTML = `<h2 style="color:var(--wine);text-align:center">🎉</h2><p style="color:var(--ink);font-size:18px;text-align:center">${esc(T('vSent'))}</p>`;
    } catch (e) { err(T('vFail')); $('#vfGo').disabled = false }
  };
}
KP.venueForm = venueForm;

/* ---------- deals screen for circle members ---------- */
const card = v => `<div class="vd-card">${v.photo_url ? `<div class="vd-pic" style="background-image:url('${esc(v.photo_url)}')"></div>` : ''}<div class="vd-body">
  <div class="row between"><b class="vd-name">${esc(v.name)}</b>${v.sponsored ? `<span class="badge gold">${esc(T('vSponsored'))}</span>` : ''}</div>
  <div class="small muted">${esc(v.area)}, ${esc(v.city)}</div>
  <div class="vd-facts">${v.plate_price ? `<span>₹${v.plate_price} ${esc(T('vPlate'))}</span>` : ''}${v.capacity ? `<span>${v.capacity} ${esc(T('vSeats'))}</span>` : ''}</div>
  ${v.offer ? `<div class="vd-offer">🎁 ${esc(v.offer)}</div>` : ''}
  <div class="row" style="gap:8px;margin-top:8px">${v.map_url ? `<a class="btn ghost sm" target="_blank" rel="noopener" href="${esc(v.map_url)}">${ic('pin')}${esc(T('vMapBtn'))}</a>` : ''}<button class="btn wine sm" type="button" data-vbook="${v.id}">${esc(T('vBook'))}</button></div></div></div>`;
KP.venueCard = card;
KP.dealsScreen = async () => {
  if (!sb()) { KP.toast(T('vOff')); return }
  let L = []; try { const { data, error } = await sb().from('venues').select('id,name,area,city,map_url,plate_price,capacity,offer,whatsapp,photo_url,sponsored').eq('status', 'live').order('sponsored', { ascending: false }).limit(200); if (error) throw error; L = data } catch (e) { KP.toast(T('vOff')); return }
  const cities = [...new Set(L.map(v => v.city))].sort(); let city = store.get('dealCity', cities[0] || '');
  if (!cities.includes(city)) city = cities[0] || '';
  const draw = () => { const S = L.filter(v => v.city === city);
    KP.dlg.open(`<h3>${esc(T('vTitle'))}</h3>${cities.length > 1 ? `<label class="lab" for="vdC">${esc(T('vCityPick'))}</label><select id="vdC">${cities.map(c => `<option ${c === city ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>` : ''}
      <div class="vd-list">${S.length ? S.map(card).join('') : `<p class="muted">${esc(T('vNone'))}</p>`}</div><div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn ghost" data-close type="button">${esc(KP.t('close'))}</button></div>`);
    const sel = document.querySelector('#vdC'); if (sel) sel.onchange = () => { city = sel.value; store.set('dealCity', city); draw() };
    document.querySelectorAll('[data-vbook]').forEach(b => b.onclick = () => book(L.find(v => v.id === +b.dataset.vbook))) };
  draw();
};
function book(v) {
  if (!v) return;
  KP.dlg.open(`<h3>${esc(T('vBook'))}</h3><p><b>${esc(v.name)}</b> · ${esc(v.area)}</p>${field('bkD', 'vDate', `type="date" min="${new Date().toISOString().slice(0, 10)}"`)}${field('bkN', 'vGuests', 'inputmode="numeric" maxlength="3" value="15"')}<p class="small" id="bkE" style="color:var(--danger)" hidden></p><div class="row" style="justify-content:flex-end;gap:8px;margin-top:12px"><button class="btn ghost" data-close type="button">${esc(KP.t('close'))}</button><button class="btn wine" id="bkGo" type="button">${esc(T('vBookGo'))}</button></div>`);
  const go = document.querySelector('#bkGo');
  go.onclick = async () => { const d = document.querySelector('#bkD').value, n = +document.querySelector('#bkN').value; const e = document.querySelector('#bkE');
    go.disabled = true; let code = null;
    try { const r = await sb().rpc('book_deal', { vid: v.id, cid: KP.CID(), pdate: d, n }); if (r.error) throw r.error; code = r.data } catch (x) {}
    if (!code) { e.textContent = T('vBookFail'); e.hidden = false; go.disabled = false; return }
    KP.toast(T('vBooked', code)); KP.dlg.close();
    const circ = (KP.circle && KP.circle.name) || 'Kitty Circle';
    window.open('https://wa.me/91' + v.whatsapp + '?text=' + encodeURIComponent(T('vWaMsg', code, v.name, d, n, circ)), '_blank', 'noopener') };
}

/* ---------- owner approval screen ---------- */
KP.checkOwner = async () => { try { const { data } = await sb().rpc('is_owner'); KP.cloud.owner = data === true } catch (e) { KP.cloud.owner = false } return KP.cloud.owner };
KP.venueAdmin = async () => {
  if (!sb()) return;
  const [{ data: V }, { data: B }] = await Promise.all([sb().from('venues').select('*').order('created_at', { ascending: false }).limit(300), sb().from('bookings').select('code,venue_id,circle_id,party_date,guests,status,bill_amount').order('id', { ascending: false }).limit(200)]);
  const row = v => `<div class="vd-card"><div class="vd-body"><div class="row between"><b>${esc(v.name)}</b><span class="badge ${v.status === 'live' ? 'gold' : ''}">${esc(v.status)}${v.sponsored ? ' · ' + esc(T('vSponsored')) : ''}</span></div><div class="small muted">${esc(v.area)}, ${esc(v.city)} · ${esc(v.whatsapp)}${v.plate_price ? ' · ₹' + v.plate_price : ''}</div>${v.offer ? `<div class="small">🎁 ${esc(v.offer)}</div>` : ''}
    <div class="row" style="gap:6px;margin-top:6px">${v.status !== 'live' ? `<button class="btn wine sm" data-va="live" data-id="${v.id}">${esc(T('vApprove'))}</button>` : ''}${v.status !== 'hidden' ? `<button class="btn ghost sm" data-va="hidden" data-id="${v.id}">${esc(T('vHide'))}</button>` : ''}<button class="btn ghost sm" data-vs="${v.id}" data-on="${v.sponsored ? 0 : 1}">${esc(T('vSpon'))}</button></div></div></div>`;
  KP.dlg.open(`<h3>${esc(T('vAdmin'))}</h3><h4>${esc(T('vPending'))}</h4>${(V || []).filter(v => v.status === 'pending').map(row).join('') || '<p class="muted">—</p>'}<h4>${esc(T('vLive'))}</h4>${(V || []).filter(v => v.status !== 'pending').map(row).join('') || '<p class="muted">—</p>'}
    <h4>${esc(T('vBookings'))}</h4>${(B || []).map(b => `<div class="small">${esc(b.code)} · ${esc(((V || []).find(v => v.id === b.venue_id) || {}).name || '')} · ${esc(b.circle_id)} · ${esc(b.party_date)} · ${b.guests} · <b>${esc(b.status)}</b></div>`).join('') || '<p class="muted">—</p>'}
    <div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn ghost" data-close type="button">${esc(KP.t('close'))}</button></div>`);
  document.querySelectorAll('[data-va]').forEach(b => b.onclick = async () => { await sb().from('venues').update({ status: b.dataset.va }).eq('id', +b.dataset.id); KP.venueAdmin() });
  document.querySelectorAll('[data-vs]').forEach(b => b.onclick = async () => { await sb().from('venues').update({ sponsored: b.dataset.on === '1' }).eq('id', +b.dataset.vs); KP.venueAdmin() });
};
/* ---------- owner: bookings -> venue-confirmed bill -> Circle Points (Rewards v2, 6 Dec) ---------- */
const money = (n, c) => { try { return new Intl.NumberFormat(KP.locale ? KP.locale() : 'en-IN', { style: 'currency', currency: c || 'INR', maximumFractionDigits: 0 }).format(n) } catch (e) { return (c || '') + ' ' + n } };
const bkRow = b => `<div class="vd-card"><div class="vd-body"><div class="row between"><b>${esc(b.code)} · ${esc(b.venue)}</b><span class="badge ${b.status === 'done' ? 'gold' : ''}">${esc(b.status)}</span></div>
  <div class="small muted">${esc(b.name || '?')}${b.circle ? ' · ' + esc(b.circle) : ''} · ${esc(KP.fmtDate ? KP.fmtDate(b.party_date) : b.party_date)} · ${b.guests}</div>
  ${b.status === 'done' ? `<div class="small">${esc(T('rwBill'))}: ${esc(money(b.bill_amount, b.currency))} · ${esc(T('rwComm'))}: ${esc(money(b.commission_amount, b.currency))} · <b>+${b.points || 0} pts</b></div>`
   : b.status === 'cancelled' ? '' : `<div class="row" style="gap:6px;margin-top:6px;flex-wrap:wrap"><input class="inp sm" type="number" inputmode="decimal" min="1" placeholder="${esc(T('rwBill'))} (${esc(b.currency)})" data-bill="${b.id}"><input class="inp sm" type="number" inputmode="decimal" min="0" placeholder="${esc(T('rwComm'))}" data-comm="${b.id}"><button class="btn wine sm" type="button" data-bk="${b.id}" data-cur="${esc(b.currency)}">${esc(T('rwConfirm'))}</button></div>`}
  <div class="row" style="gap:6px;margin-top:6px;flex-wrap:wrap">${b.phone ? `<a class="btn ghost sm" href="tel:+91${esc(b.phone)}">${esc(T('rwCall'))}</a><a class="btn ghost sm" target="_blank" rel="noopener" href="https://wa.me/91${esc(b.phone)}">${esc(T('rwWa'))}</a>` : ''}</div></div></div>`;
KP.rewardsView = (B, pct) => `<h3>${esc(T('rwTitle'))}</h3>
  <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><label class="small" for="rwPct">${esc(T('rwShare'))}</label><select id="rwPct" class="inp sm">${[5, 6, 7, 8, 9, 10].map(n => `<option ${n === pct ? 'selected' : ''}>${n}</option>`).join('')}</select><button class="btn ghost sm" type="button" id="rwPctSave">${esc(T('rwSave'))}</button></div>
  ${B.length ? B.map(bkRow).join('') : `<p class="muted">${esc(T('rwNone'))}</p>`}<div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn ghost" data-close type="button">${esc(KP.t('close'))}</button></div>`;
KP.rewardsAdmin = async () => {
  if (!sb()) return; const [{ data, error }, st] = await Promise.all([sb().rpc('owner_bookings'), sb().rpc('my_points')]);
  if (error) { KP.toast(T('vOff')); return }
  KP.dlg.open(KP.rewardsView(data || [], (st.data && st.data.share_pct) || 10));
  const sv = document.getElementById('rwPctSave'); if (sv) sv.onclick = async () => { sv.disabled = true; const { data: ok } = await sb().rpc('set_points_share', { pct: +document.getElementById('rwPct').value }); KP.toast(ok ? '✓' : T('vOff')); sv.disabled = false };
  document.querySelectorAll('[data-bk]').forEach(b => b.onclick = async () => {
    const id = +b.dataset.bk, bill = +document.querySelector(`[data-bill="${id}"]`).value, comm = +document.querySelector(`[data-comm="${id}"]`).value;
    if (!(bill > 0) || !(comm >= 0) || comm > bill) { KP.toast(T('rwBad')); return }
    b.disabled = true; const { data: pts, error: e } = await sb().rpc('owner_confirm_bill', { bid: id, bill, commission: comm });
    if (e || pts == null) { KP.toast(T('rwBad')); b.disabled = false; return }
    KP.toast(T('rwGave', pts, b.dataset.cur)); KP.rewardsAdmin();
  });
};
if (KP.venueMode) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', venueForm); else venueForm() }
})();

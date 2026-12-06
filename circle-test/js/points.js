/* Kitty Circle (public) — Rewards v2 (Shubha, 6 Dec).
   Circle Points: real value, earned only by booking through the app (a share of our commission, credited after the venue confirms the bill). 1 point = 1 unit of that booking's currency.
   Game Coins: no money value; from games, activity and invited circles; for in-app items only.
   Everything is worked out on the server (my_points); this screen only shows it. */
(() => {
const KP = window.KP; const { esc, ic } = KP;
const W = {
  en: { cpTitle: 'My rewards', cpPts: 'Circle Points', cpPtsSub: 'money off your next booking', cpCoins: 'Game Coins', cpCoinsSub: 'for fun items in the app', cpHowPts: 'How Circle Points work', cpP1: 'Book a party venue or deal through Kitty Circle.', cpP2: p => `After the venue confirms your bill, you get points worth ${p}% of what Kitty Circle earns on that booking.`, cpP3: '1 point = 1 rupee (or 1 unit of your country\'s money). Points can only be used as money off your next booking in the app. No cash.', cpSoon: 'Using points on bookings opens soon. Your points are safe and keep adding up.', cpHowCoins: 'How to earn Game Coins', cpC1: 'Play games in the app: 5 coins for every game finished (up to 50 a day).', cpC2: 'Invite another group to start their own Kitty Circle. When it has 5 members and 2 parties, you get 100 coins.', cpC3: 'Coins have no money value. The coin shop (card frames, party themes) opens soon.', cpInvite: 'Invite a new circle', cpInvMsg: u => `Start your own Kitty Circle for your ladies group — housie, games, party plans, all free: ${u}`, cpMine: 'Circles you invited', cpNone: 'No circles yet. Share your invite and earn coins!', cpParties: 'parties', cpMembers: 'members', cpEarned: '+100 coins', cpHist: 'Recent', cpNoHist: 'Nothing yet.', cpOff: 'Rewards need the internet. Please connect and try again.' },
  hi: { cpTitle: 'मेरे इनाम', cpPts: 'सर्कल पॉइंट्स', cpPtsSub: 'अगली बुकिंग पर छूट', cpCoins: 'गेम कॉइन्स', cpCoinsSub: 'ऐप की मज़ेदार चीज़ों के लिए', cpHowPts: 'सर्कल पॉइंट्स कैसे मिलते हैं', cpP1: 'किटी सर्कल से पार्टी की जगह या ऑफ़र बुक कीजिए।', cpP2: p => `जगह आपका बिल पक्का करे, तो उस बुकिंग पर किटी सर्कल की कमाई का ${p}% आपको पॉइंट्स में मिलेगा।`, cpP3: '1 पॉइंट = 1 रुपया (या आपके देश की 1 इकाई)। पॉइंट्स सिर्फ़ ऐप में अगली बुकिंग पर छूट के लिए। नकद नहीं।', cpSoon: 'बुकिंग पर पॉइंट्स इस्तेमाल करना जल्द शुरू होगा। आपके पॉइंट्स सुरक्षित हैं और जुड़ते रहेंगे।', cpHowCoins: 'गेम कॉइन्स कैसे कमाएँ', cpC1: 'ऐप में खेल खेलिए: हर पूरे खेल पर 5 कॉइन्स (दिन में 50 तक)।', cpC2: 'किसी दूसरी मंडली को अपना किटी सर्कल शुरू करने के लिए बुलाइए। 5 सदस्य और 2 पार्टियाँ होने पर 100 कॉइन्स।', cpC3: 'कॉइन्स का कोई पैसा मूल्य नहीं। कॉइन दुकान (कार्ड फ़्रेम, पार्टी थीम) जल्द खुलेगी।', cpInvite: 'नया सर्कल बुलाएँ', cpInvMsg: u => `अपनी महिला मंडली के लिए अपना किटी सर्कल शुरू करें — हाउज़ी, खेल, पार्टी की योजना, सब मुफ़्त: ${u}`, cpMine: 'आपके बुलाए सर्कल', cpNone: 'अभी कोई नहीं। निमंत्रण भेजिए और कॉइन्स कमाइए!', cpParties: 'पार्टियाँ', cpMembers: 'सदस्य', cpEarned: '+100 कॉइन्स', cpHist: 'हाल का', cpNoHist: 'अभी कुछ नहीं।', cpOff: 'इनाम के लिए इंटरनेट चाहिए। जुड़कर फिर कोशिश करें।' },
  kn: { cpTitle: 'ನನ್ನ ಬಹುಮಾನಗಳು', cpPts: 'ಸರ್ಕಲ್ ಪಾಯಿಂಟ್ಸ್', cpPtsSub: 'ಮುಂದಿನ ಬುಕಿಂಗ್‌ನಲ್ಲಿ ರಿಯಾಯಿತಿ', cpCoins: 'ಗೇಮ್ ಕಾಯಿನ್ಸ್', cpCoinsSub: 'ಆ್ಯಪ್‌ನ ಮೋಜಿನ ವಸ್ತುಗಳಿಗೆ', cpHowPts: 'ಸರ್ಕಲ್ ಪಾಯಿಂಟ್ಸ್ ಹೇಗೆ ಸಿಗುತ್ತವೆ', cpP1: 'ಕಿಟ್ಟಿ ಸರ್ಕಲ್ ಮೂಲಕ ಪಾರ್ಟಿ ಸ್ಥಳ ಅಥವಾ ಆಫರ್ ಬುಕ್ ಮಾಡಿ.', cpP2: p => `ಸ್ಥಳದವರು ನಿಮ್ಮ ಬಿಲ್ ದೃಢೀಕರಿಸಿದ ನಂತರ, ಆ ಬುಕಿಂಗ್‌ನಲ್ಲಿ ಕಿಟ್ಟಿ ಸರ್ಕಲ್ ಗಳಿಸುವುದರ ${p}% ನಿಮಗೆ ಪಾಯಿಂಟ್ಸ್ ಆಗಿ ಸಿಗುತ್ತದೆ.`, cpP3: '1 ಪಾಯಿಂಟ್ = 1 ರೂಪಾಯಿ (ಅಥವಾ ನಿಮ್ಮ ದೇಶದ 1 ಘಟಕ). ಪಾಯಿಂಟ್ಸ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ಮುಂದಿನ ಬುಕಿಂಗ್ ರಿಯಾಯಿತಿಗೆ ಮಾತ್ರ. ನಗದು ಇಲ್ಲ.', cpSoon: 'ಬುಕಿಂಗ್‌ನಲ್ಲಿ ಪಾಯಿಂಟ್ಸ್ ಬಳಕೆ ಶೀಘ್ರದಲ್ಲೇ ಆರಂಭ. ನಿಮ್ಮ ಪಾಯಿಂಟ್ಸ್ ಸುರಕ್ಷಿತ, ಸೇರುತ್ತಲೇ ಇರುತ್ತವೆ.', cpHowCoins: 'ಗೇಮ್ ಕಾಯಿನ್ಸ್ ಗಳಿಸುವುದು ಹೇಗೆ', cpC1: 'ಆ್ಯಪ್‌ನಲ್ಲಿ ಆಟ ಆಡಿ: ಪ್ರತಿ ಮುಗಿದ ಆಟಕ್ಕೆ 5 ಕಾಯಿನ್ಸ್ (ದಿನಕ್ಕೆ 50ರವರೆಗೆ).', cpC2: 'ಇನ್ನೊಂದು ಗುಂಪನ್ನು ತಮ್ಮದೇ ಕಿಟ್ಟಿ ಸರ್ಕಲ್ ಆರಂಭಿಸಲು ಆಹ್ವಾನಿಸಿ. 5 ಸದಸ್ಯರು, 2 ಪಾರ್ಟಿಗಳಾದಾಗ 100 ಕಾಯಿನ್ಸ್.', cpC3: 'ಕಾಯಿನ್ಸ್‌ಗೆ ಹಣದ ಮೌಲ್ಯವಿಲ್ಲ. ಕಾಯಿನ್ ಅಂಗಡಿ (ಕಾರ್ಡ್ ಫ್ರೇಮ್, ಪಾರ್ಟಿ ಥೀಮ್) ಶೀಘ್ರದಲ್ಲೇ.', cpInvite: 'ಹೊಸ ಸರ್ಕಲ್ ಆಹ್ವಾನಿಸಿ', cpInvMsg: u => `ನಿಮ್ಮ ಮಹಿಳಾ ಗುಂಪಿಗಾಗಿ ನಿಮ್ಮದೇ ಕಿಟ್ಟಿ ಸರ್ಕಲ್ ಆರಂಭಿಸಿ — ಹೌಸಿ, ಆಟಗಳು, ಪಾರ್ಟಿ ಯೋಜನೆ, ಎಲ್ಲಾ ಉಚಿತ: ${u}`, cpMine: 'ನೀವು ಆಹ್ವಾನಿಸಿದ ಸರ್ಕಲ್‌ಗಳು', cpNone: 'ಇನ್ನೂ ಯಾವುದೂ ಇಲ್ಲ. ಆಹ್ವಾನ ಹಂಚಿ, ಕಾಯಿನ್ಸ್ ಗಳಿಸಿ!', cpParties: 'ಪಾರ್ಟಿಗಳು', cpMembers: 'ಸದಸ್ಯರು', cpEarned: '+100 ಕಾಯಿನ್ಸ್', cpHist: 'ಇತ್ತೀಚಿನದು', cpNoHist: 'ಇನ್ನೂ ಏನೂ ಇಲ್ಲ.', cpOff: 'ಬಹುಮಾನಗಳಿಗೆ ಇಂಟರ್ನೆಟ್ ಬೇಕು. ಸಂಪರ್ಕಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' }
};
for (const L of ['en', 'kn', 'hi']) KP.W[L] = Object.assign(KP.W[L] || {}, Object.fromEntries(Object.entries(W[L]).filter(([, v]) => typeof v === 'string')));
const T = (k, ...a) => { const v = (W[KP.L] || W.en)[k] ?? W.en[k]; return typeof v === 'function' ? v(...a) : v };
const bar = (n, of) => `<span class="cp-bar"><i style="width:${Math.min(100, Math.round(n / of * 100))}%"></i></span>`;
const loc = () => (KP.locale ? KP.locale() : 'en-IN');
const money = (n, c) => { try { return new Intl.NumberFormat(loc(), { style: 'currency', currency: c, maximumFractionDigits: 0 }).format(n) } catch (e) { return c + ' ' + n } };
const when = a => { try { return new Date(a).toLocaleDateString(loc(), { day: 'numeric', month: 'short' }) } catch (e) { return '' } };
function view(d) {
  const pts = d.points || [], circ = d.circles || [];
  const ptsMain = pts.length ? pts.map(p => `<b>${p.balance}</b><small>${esc(money(p.balance, p.currency))}</small>`).join('') : '<b>0</b>';
  const hist = [...(d.points_history || []).map(h => ({ at: h.at, txt: h.note || '', v: `${h.points > 0 ? '+' : ''}${h.points} ${esc(T('cpPts'))}` })),
                ...(d.coins_history || []).map(h => ({ at: h.at, txt: h.note || h.source, v: `${h.coins > 0 ? '+' : ''}${h.coins} 🪙` }))]
    .sort((a, b) => String(b.at).localeCompare(String(a.at))).slice(0, 8);
  const invUrl = KP.appUrl ? KP.appUrl() : location.origin + location.pathname;
  return `<div class="cp"><h3>${esc(T('cpTitle'))}</h3>
    <div class="cp-two"><div class="cp-hero">${ptsMain}<span>${esc(T('cpPts'))} · ${esc(T('cpPtsSub'))}</span></div>
      <div class="cp-hero coin"><b>${d.coins || 0}</b><span>🪙 ${esc(T('cpCoins'))} · ${esc(T('cpCoinsSub'))}</span></div></div>
    ${d.spend_on ? '' : `<div class="cp-note">${esc(T('cpSoon'))}</div>`}
    <h4>${esc(T('cpHist'))}</h4>${hist.length ? hist.map(h => `<div class="cp-hist"><span>${esc(h.txt)} <span class="muted">${esc(when(h.at))}</span></span><b>${h.v}</b></div>`).join('') : `<p class="muted">${esc(T('cpNoHist'))}</p>`}
    <h4>${esc(T('cpHowPts'))}</h4><ol class="small cp-rules"><li>${esc(T('cpP1'))}</li><li>${esc(T('cpP2', d.share_pct || 10))}</li><li>${esc(T('cpP3'))}</li></ol>
    <button class="btn wine" type="button" style="width:100%;justify-content:center" data-cpdeals>${esc(KP.t('vTitle') || 'Party venues & deals')}</button>
    <h4>${esc(T('cpHowCoins'))}</h4><ol class="small cp-rules"><li>${esc(T('cpC1'))}</li><li>${esc(T('cpC2'))}</li><li>${esc(T('cpC3'))}</li></ol>
    <a class="btn gold" style="width:100%;justify-content:center" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(T('cpInvMsg', invUrl))}">${ic('wa')}${esc(T('cpInvite'))}</a>
    <h4>${esc(T('cpMine'))}</h4>
    ${circ.length ? circ.map(c => `<div class="cp-circ"><div class="row between"><b>${esc(c.circle_name)}</b>${c.pts ? `<span class="badge gold">${esc(T('cpEarned'))}</span>` : ''}</div>
      <div class="small">${bar(c.parties, 2)} ${Math.min(c.parties, 2)}/2 ${esc(T('cpParties'))}</div><div class="small">${bar(c.members, 5)} ${Math.min(c.members, 5)}/5 ${esc(T('cpMembers'))}</div></div>`).join('') : `<p class="muted">${esc(T('cpNone'))}</p>`}
    <div class="row" style="justify-content:flex-end"><button class="btn ghost" data-close type="button">${esc(KP.t('close'))}</button></div></div>`;
}
KP.pointsScreen = async () => {
  let d; try { d = await KP.myPoints() } catch (e) { d = null }
  if (!d) { KP.toast(T('cpOff')); return }
  KP.dlg.open(view(d));
  const b = document.querySelector('[data-cpdeals]'); if (b) b.onclick = () => { KP.dlg.close ? KP.dlg.close() : null; KP.dealsScreen && KP.dealsScreen() };
};
KP.pointsView = view;   // for tests
})();

/* Kitty Party — host recovery code (6 Dec 2026). A new phone becomes the host again with the kitty code + this code. */
(() => {
const KP = window.KP, W = KP.W; W.hi = W.hi || {};
Object.assign(W.en, { hkTitle: 'Your host recovery code', hkSub: 'If you change or lose your phone, this code brings your Kitty Party back. Save it now: take a screenshot or send it to yourself on WhatsApp. Do not share it with anyone.', hkKitty: 'Kitty code', hkCode: 'Recovery code', hkWa: 'Save on WhatsApp', hkDone: 'I have saved it', hkMenu: 'My recovery code', hkNewQ: 'Make a new recovery code?', hkNewB: 'The old code will stop working. Save the new one.', hkNew: 'Make new code', hkFail: 'Could not make the code. Please check the internet.', hkWaMsg: (n, k, c) => `My Kitty Party host recovery code — ${n}\nKitty code: ${k}\nRecovery code: ${c}\n(Keep this private)` });
Object.assign(W.kn, { hkTitle: 'ನಿಮ್ಮ ಹೋಸ್ಟ್ ರಿಕವರಿ ಕೋಡ್', hkSub: 'ಫೋನ್ ಬದಲಾದರೆ ಅಥವಾ ಕಳೆದುಹೋದರೆ, ಈ ಕೋಡ್ ನಿಮ್ಮ ಕಿಟ್ಟಿ ಪಾರ್ಟಿಯನ್ನು ಮರಳಿ ತರುತ್ತದೆ. ಈಗಲೇ ಉಳಿಸಿ: ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆಯಿರಿ ಅಥವಾ ವಾಟ್ಸ್‌ಆಪ್‌ನಲ್ಲಿ ನಿಮಗೇ ಕಳುಹಿಸಿ. ಯಾರೊಂದಿಗೂ ಹಂಚಬೇಡಿ.', hkKitty: 'ಕಿಟ್ಟಿ ಕೋಡ್', hkCode: 'ರಿಕವರಿ ಕೋಡ್', hkWa: 'ವಾಟ್ಸ್‌ಆಪ್‌ನಲ್ಲಿ ಉಳಿಸಿ', hkDone: 'ಉಳಿಸಿದ್ದೇನೆ', hkMenu: 'ನನ್ನ ರಿಕವರಿ ಕೋಡ್', hkNewQ: 'ಹೊಸ ರಿಕವರಿ ಕೋಡ್ ಮಾಡಬೇಕೇ?', hkNewB: 'ಹಳೆಯ ಕೋಡ್ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ. ಹೊಸದನ್ನು ಉಳಿಸಿ.', hkNew: 'ಹೊಸ ಕೋಡ್ ಮಾಡಿ', hkFail: 'ಕೋಡ್ ಮಾಡಲು ಆಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ನೋಡಿ.', hkWaMsg: (n, k, c) => `ನನ್ನ ಕಿಟ್ಟಿ ಪಾರ್ಟಿ ಹೋಸ್ಟ್ ರಿಕವರಿ ಕೋಡ್ — ${n}\nಕಿಟ್ಟಿ ಕೋಡ್: ${k}\nರಿಕವರಿ ಕೋಡ್: ${c}\n(ಖಾಸಗಿಯಾಗಿಡಿ)` });
Object.assign(W.hi, { hkTitle: 'आपका होस्ट रिकवरी कोड', hkSub: 'फ़ोन बदलने या खोने पर यह कोड आपकी किटी पार्टी वापस लाता है। अभी सहेजें: स्क्रीनशॉट लें या व्हाट्सऐप पर खुद को भेजें। किसी से साझा न करें।', hkKitty: 'किटी कोड', hkCode: 'रिकवरी कोड', hkWa: 'व्हाट्सऐप पर सहेजें', hkDone: 'मैंने सहेज लिया', hkMenu: 'मेरा रिकवरी कोड', hkNewQ: 'नया रिकवरी कोड बनाएँ?', hkNewB: 'पुराना कोड काम नहीं करेगा। नया सहेजें।', hkNew: 'नया कोड बनाएँ', hkFail: 'कोड नहीं बन पाया। इंटरनेट देखें।', hkWaMsg: (n, k, c) => `मेरा किटी पार्टी होस्ट रिकवरी कोड — ${n}\nकिटी कोड: ${k}\nरिकवरी कोड: ${c}\n(निजी रखें)` });

const t = (k, ...a) => { const v = (W[KP.L] || W.en)[k] ?? W.en[k]; return typeof v === 'function' ? v(...a) : v };
const esc = KP.esc, C = () => KP.cloud || {}, CID = () => (KP.circleId && KP.circleId()) || '';
const pretty = c => c.slice(0, 4) + '-' + c.slice(4);

KP.showHostKey = code => {
  const cid = CID(), name = (KP.circle && KP.circle.name) || 'Kitty Party', p = pretty(code);
  KP.dlg.open(`<h3>🔑 ${esc(t('hkTitle'))}</h3><p>${esc(t('hkSub'))}</p>
    <div class="hk-box"><div><span>${esc(t('hkKitty'))}</span><b>${esc(cid)}</b></div><div><span>${esc(t('hkCode'))}</span><b class="hk-code">${esc(p)}</b></div></div>
    <div class="row" style="justify-content:space-between;margin-top:14px;flex-wrap:wrap;gap:8px"><a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(t('hkWaMsg', name, cid, p))}">${KP.ic ? KP.ic('wa') : ''}${esc(t('hkWa'))}</a><button class="btn wine" data-close type="button">${esc(t('hkDone'))}</button></div>`);
};
const makeKey = async () => { try { const { data, error } = await C().sb.rpc('set_host_key', { cid: CID() }); if (error || !data) throw error || new Error('no'); return data } catch (e) { KP.toast(t('hkFail')); return null } };

/* a host without a code gets one the first time the app opens with internet */
KP.ensureHostKey = async () => {
  const c = C(); if (!c.sb || !c.admin || !CID()) return;
  try { const { data, error } = await c.sb.rpc('has_host_key', { cid: CID() }); if (error || data === true) return } catch (e) { return }
  const code = await makeKey(); if (code) setTimeout(() => KP.showHostKey(code), 600);
};
/* menu: the plain code is never stored, so showing it again means making a new one */
KP.hostKeyMenu = () => KP.ask(t('hkNewQ'), t('hkNewB'), async () => { const code = await makeKey(); if (code) KP.showHostKey(code) }, t('hkNew'));

/* welcome screen: new phone claims the host role */
KP.claimHost = async (cid, code) => {
  try {
    if (!(C().sb) && KP.cloudStart) await KP.cloudStart();
    const c = C(); if (!c.sb) return 'net';
    if (!c.user) { const { data, error } = await c.sb.auth.signInAnonymously(); if (error) return 'net'; c.user = data.user }
    const { data, error } = await c.sb.rpc('claim_host', { cid, code }); if (error) return 'net';
    if (data !== 'ok') return data || 'no';
    let name = ''; try { const r = await c.sb.rpc('circle_name', { cid }); name = r.data || '' } catch (e) {}
    try { KP.store.set('circleMade', cid) } catch (e) {}
    return { ok: true, name };
  } catch (e) { return 'net' }
};
})();

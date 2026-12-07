/* Kitty Party — Privacy & Terms page and in-app "Report a problem" (en / kn / hi) */
(() => {
const W = window.KP.W; W.hi = W.hi || {};
Object.assign(W.en, {
  lgTitle: 'Privacy & Terms', fbBtn: 'Report a problem / feedback', lgClose: 'Close',
  lgBody: [
    ['What we save', 'Your kitty name and what the ladies add: member names, phone numbers and birthdays, party plans, the kitty money list, photos, chat and polls. It is saved on a secure online server so every lady in your kitty sees the same.'],
    ['Who can see it', 'Only the ladies who joined your kitty with its invite link or code. It is never public and we never sell it. The phone number a lady types when she joins is seen only by the lady who started the kitty.'],
    ['Money', 'The money list is only a notebook. The app never collects, holds or moves any money.'],
    ['Links', 'Some shopping links (like Amazon) may earn us a small commission. It costs you nothing extra.'],
    ['Delete your data', 'Tap "Report a problem / feedback", write "Delete my kitty" and send. We delete it within 7 days.'],
    ['Fair use', 'The app is free for personal use. Please be kind in chat. We may remove abusive content.'],
    ['Who makes it', 'Kitty Party is made by World of Wonders Studio, Bengaluru. Questions? Use "Report a problem / feedback".']
  ],
  fbTitle: 'Tell us', fbHelp: 'What happened? Which screen, what did you tap? Or share an idea.', fbSend: 'Send', fbThanks: 'Thank you! We got your message.', fbFail: 'Could not send. Please check the internet and try again.', fbShort: 'Please write a little more.'
});
Object.assign(W.kn, {
  lgTitle: 'ಖಾಸಗಿತನ ಮತ್ತು ನಿಯಮಗಳು', fbBtn: 'ತೊಂದರೆ / ಅಭಿಪ್ರಾಯ ತಿಳಿಸಿ', lgClose: 'ಮುಚ್ಚಿ',
  lgBody: [
    ['ನಾವು ಏನು ಉಳಿಸುತ್ತೇವೆ', 'ನಿಮ್ಮ ಕಿಟ್ಟಿಯ ಹೆಸರು ಮತ್ತು ಗೆಳತಿಯರು ಸೇರಿಸುವುದು: ಸದಸ್ಯರ ಹೆಸರು, ಫೋನ್ ನಂಬರ್, ಹುಟ್ಟುಹಬ್ಬ, ಪಾರ್ಟಿ ಯೋಜನೆ, ಕಿಟ್ಟಿ ಹಣದ ಪಟ್ಟಿ, ಫೋಟೋ, ಚಾಟ್ ಮತ್ತು ಮತದಾನ. ಎಲ್ಲ ಗೆಳತಿಯರಿಗೂ ಒಂದೇ ಕಾಣಲು ಇದು ಸುರಕ್ಷಿತ ಆನ್‌ಲೈನ್ ಸರ್ವರ್‌ನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ.'],
    ['ಯಾರು ನೋಡಬಹುದು', 'ಆಹ್ವಾನ ಲಿಂಕ್ ಅಥವಾ ಕೋಡ್‌ನಿಂದ ನಿಮ್ಮ ಕಿಟ್ಟಿಗೆ ಸೇರಿದ ಗೆಳತಿಯರು ಮಾತ್ರ. ಇದು ಸಾರ್ವಜನಿಕವಲ್ಲ, ನಾವು ಯಾರಿಗೂ ಮಾರುವುದಿಲ್ಲ. ಸೇರುವಾಗ ಹಾಕುವ ಫೋನ್ ನಂಬರ್ ಕಿಟ್ಟಿ ಆರಂಭಿಸಿದವರಿಗೆ ಮಾತ್ರ ಕಾಣುತ್ತದೆ.'],
    ['ಹಣ', 'ಹಣದ ಪಟ್ಟಿ ಕೇವಲ ಒಂದು ಪುಸ್ತಕ. ಆಪ್ ಯಾವುದೇ ಹಣವನ್ನು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ, ಇಟ್ಟುಕೊಳ್ಳುವುದಿಲ್ಲ, ಕಳುಹಿಸುವುದಿಲ್ಲ.'],
    ['ಲಿಂಕ್‌ಗಳು', 'ಕೆಲವು ಖರೀದಿ ಲಿಂಕ್‌ಗಳಿಂದ (ಉದಾ: Amazon) ನಮಗೆ ಸಣ್ಣ ಕಮಿಷನ್ ಸಿಗಬಹುದು. ನಿಮಗೆ ಹೆಚ್ಚುವರಿ ಖರ್ಚು ಇಲ್ಲ.'],
    ['ನಿಮ್ಮ ಮಾಹಿತಿ ಅಳಿಸಲು', '"ತೊಂದರೆ / ಅಭಿಪ್ರಾಯ ತಿಳಿಸಿ" ಒತ್ತಿ, "ನನ್ನ ಕಿಟ್ಟಿ ಅಳಿಸಿ" ಎಂದು ಬರೆದು ಕಳುಹಿಸಿ. 7 ದಿನಗಳಲ್ಲಿ ಅಳಿಸುತ್ತೇವೆ.'],
    ['ನ್ಯಾಯಯುತ ಬಳಕೆ', 'ಆಪ್ ವೈಯಕ್ತಿಕ ಬಳಕೆಗೆ ಉಚಿತ. ಚಾಟ್‌ನಲ್ಲಿ ಸೌಜನ್ಯದಿಂದಿರಿ. ಅಸಭ್ಯ ವಿಷಯವನ್ನು ನಾವು ತೆಗೆಯಬಹುದು.'],
    ['ಯಾರು ಮಾಡಿದ್ದು', 'ಕಿಟ್ಟಿ ಪಾರ್ಟಿ — World of Wonders Studio, ಬೆಂಗಳೂರು. ಪ್ರಶ್ನೆಗಳಿದ್ದರೆ "ತೊಂದರೆ / ಅಭಿಪ್ರಾಯ ತಿಳಿಸಿ" ಬಳಸಿ.']
  ],
  fbTitle: 'ನಮಗೆ ತಿಳಿಸಿ', fbHelp: 'ಏನಾಯಿತು? ಯಾವ ಪುಟ, ಏನು ಒತ್ತಿದಿರಿ? ಅಥವಾ ನಿಮ್ಮ ಸಲಹೆ ಬರೆಯಿರಿ.', fbSend: 'ಕಳುಹಿಸಿ', fbThanks: 'ಧನ್ಯವಾದ! ನಿಮ್ಮ ಸಂದೇಶ ತಲುಪಿದೆ.', fbFail: 'ಕಳುಹಿಸಲು ಆಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', fbShort: 'ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಬರೆಯಿರಿ.'
});
Object.assign(W.hi, {
  lgTitle: 'निजता और नियम', fbBtn: 'समस्या / सुझाव बताएँ', lgClose: 'बंद करें',
  lgBody: [
    ['हम क्या सहेजते हैं', 'आपकी किटी का नाम और सहेलियाँ जो जोड़ती हैं: सदस्यों के नाम, फ़ोन नंबर, जन्मदिन, पार्टी योजना, किटी पैसों की सूची, फ़ोटो, चैट और पोल। यह एक सुरक्षित ऑनलाइन सर्वर पर रहता है ताकि आपकी किटी की हर सहेली को एक जैसा दिखे।'],
    ['कौन देख सकता है', 'सिर्फ़ वे सहेलियाँ जो आमंत्रण लिंक या कोड से आपकी किटी में जुड़ी हैं। यह कभी सार्वजनिक नहीं होता और हम इसे बेचते नहीं। जुड़ते समय डाला गया फ़ोन नंबर सिर्फ़ किटी शुरू करने वाली सहेली देखती है।'],
    ['पैसा', 'पैसों की सूची सिर्फ़ एक नोटबुक है। ऐप कोई पैसा न लेता है, न रखता है, न भेजता है।'],
    ['लिंक', 'कुछ खरीदारी लिंक (जैसे Amazon) से हमें छोटा कमीशन मिल सकता है। आपको कोई अतिरिक्त खर्च नहीं।'],
    ['अपना डेटा हटाएँ', '"समस्या / सुझाव बताएँ" दबाएँ, "मेरी किटी हटाएँ" लिखकर भेजें। हम 7 दिनों में हटा देंगे।'],
    ['उचित उपयोग', 'ऐप निजी उपयोग के लिए मुफ़्त है। चैट में शालीन रहें। हम अपमानजनक सामग्री हटा सकते हैं।'],
    ['कौन बनाता है', 'किटी पार्टी — World of Wonders Studio, बेंगलुरु। सवाल हों तो "समस्या / सुझाव बताएँ" इस्तेमाल करें।']
  ],
  fbTitle: 'हमें बताएँ', fbHelp: 'क्या हुआ? कौन सा पेज, क्या दबाया? या अपना सुझाव लिखें।', fbSend: 'भेजें', fbThanks: 'धन्यवाद! आपका संदेश मिल गया।', fbFail: 'भेज नहीं पाए। इंटरनेट देखकर फिर कोशिश करें।', fbShort: 'थोड़ा और लिखें।'
});
/* correct privacy notes now that a kitty is shared online */
Object.assign(W.en, { membersPrivacy: 'Member details (names, phone numbers, birthdays) are shared only with the ladies of this kitty — never public. Add only numbers your ladies are happy to share.', privacyNote: 'Only the ladies who can edit this kitty see this draft. Members see it after you send it.' });
Object.assign(W.kn, { membersPrivacy: 'ಸದಸ್ಯರ ವಿವರ (ಹೆಸರು, ಫೋನ್ ನಂಬರ್, ಹುಟ್ಟುಹಬ್ಬ) ಈ ಕಿಟ್ಟಿಯ ಗೆಳತಿಯರಿಗೆ ಮಾತ್ರ ಕಾಣುತ್ತದೆ — ಸಾರ್ವಜನಿಕವಲ್ಲ. ಗೆಳತಿಯರು ಒಪ್ಪಿದ ನಂಬರ್‌ಗಳನ್ನು ಮಾತ್ರ ಸೇರಿಸಿ.', privacyNote: 'ಈ ಕಿಟ್ಟಿಯನ್ನು ಬದಲಿಸಬಲ್ಲ ಗೆಳತಿಯರಿಗೆ ಮಾತ್ರ ಈ ಕರಡು ಕಾಣುತ್ತದೆ. ನೀವು ಕಳುಹಿಸಿದ ನಂತರ ಸದಸ್ಯರಿಗೆ ಕಾಣುತ್ತದೆ.' });
Object.assign(W.hi, { membersPrivacy: 'सदस्यों की जानकारी (नाम, फ़ोन नंबर, जन्मदिन) सिर्फ़ इस किटी की सहेलियों को दिखती है — कभी सार्वजनिक नहीं। सिर्फ़ वही नंबर जोड़ें जिन्हें सहेलियाँ साझा करने को तैयार हों।', privacyNote: 'यह मसौदा सिर्फ़ इस किटी में बदलाव कर सकने वाली सहेलियाँ देखती हैं। भेजने के बाद सदस्य देखेंगी।' });

const t = k => { const L = KP.L || 'en'; return (W[L] && W[L][k] != null) ? W[L][k] : W.en[k] };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
KP.privacyPage = () => {
  const s = KP.dlg.open(`<h3>🔒 ${esc(t('lgTitle'))}</h3><div class="lg">${t('lgBody').map(([h, p]) => `<h4>${esc(h)}</h4><p>${esc(p)}</p>`).join('')}</div>
    <div class="row" style="justify-content:space-between;margin-top:14px;flex-wrap:wrap;gap:8px"><button class="btn ghost" type="button" id="lgFb">✉️ ${esc(t('fbBtn'))}</button><button class="btn wine" data-close type="button">${esc(t('lgClose'))}</button></div>`);
  const b = (s || document).querySelector('#lgFb'); if (b) b.onclick = () => { KP.dlg.close(); setTimeout(KP.feedback, 50) };
};
KP.feedback = () => {
  const s = KP.dlg.open(`<h3>✉️ ${esc(t('fbTitle'))}</h3><p class="small muted">${esc(t('fbHelp'))}</p><textarea id="fbT" maxlength="1000" rows="5" style="width:100%"></textarea><p class="small" id="fbE" style="color:var(--danger)" hidden></p>
    <div class="row" style="justify-content:flex-end;margin-top:12px;gap:8px"><button class="btn ghost" data-close type="button">${esc(t('lgClose'))}</button><button class="btn wine" type="button" id="fbS">${esc(t('fbSend'))}</button></div>`);
  const root = s || document, err = root.querySelector('#fbE');
  root.querySelector('#fbS').onclick = async () => {
    const msg = root.querySelector('#fbT').value.trim(); err.hidden = true;
    if (msg.length < 3) { err.textContent = t('fbShort'); err.hidden = false; return }
    if (!(KP.cloud && KP.cloud.sb) && KP.cloudStart) { try { await KP.cloudStart() } catch (e) {} }
    const C = KP.cloud || {}; const ver = ((document.querySelector('script[src*="core.js"]') || {}).src || '').split('v=')[1] || 'test';
    try {
      if (!C.sb) throw new Error('offline');
      if (!C.user) { const { data, error } = await C.sb.auth.signInAnonymously(); if (error) throw error; C.user = data.user }
      const { error } = await C.sb.from('feedback').insert({ circle_id: (KP.circleId && KP.circleId()) || null, msg: msg.slice(0, 1000), device: navigator.userAgent.slice(0, 200), ver: ver.slice(0, 30) });
      if (error) throw error;
      KP.dlg.close(); KP.toast(t('fbThanks'));
    } catch (e) { err.textContent = t('fbFail'); err.hidden = false }
  };
};
/* owner only: read feedback */
KP.feedbackInbox = async () => {
  const C = KP.cloud; if (!C || !C.sb) return;
  const { data, error } = await C.sb.from('feedback').select('id,circle_id,msg,ver,status,created_at').order('id', { ascending: false }).limit(100);
  KP.dlg.open(`<h3>✉️ Feedback (${error ? '!' : (data || []).length})</h3><div class="lg">${error ? esc(error.message) : (data || []).map(r => `<p><b>${esc(new Date(r.created_at).toLocaleString())}</b> · ${esc(r.circle_id || '-')} · ${esc(r.ver || '')}<br>${esc(r.msg)}</p>`).join('') || '—'}</div><div class="row" style="justify-content:flex-end"><button class="btn wine" data-close type="button">OK</button></div>`);
};
})();

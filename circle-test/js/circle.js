/* Kitty Circle (public) — start or join a circle. Runs before start.js.
   Each phone belongs to one circle: kp_circle = {id, name, role:'host'|'member', myName}.
   The circle id travels in the invite link (?c=ABC234). Server rules (task 4/5) keep circles apart. */
(() => {
const KP = window.KP; const { store, esc } = KP;
const W = {
  en: { cWelcome: 'Welcome to Kitty Circle', cTag: 'Housie, games, party plans and kitty records for your ladies group', cStart: 'Start a new Kitty Circle', cStartSub: 'You will be the host. Invite your ladies with one link.', cJoin: 'Join with an invite code', cJoinSub: 'Your host sent you a link or a 6-letter code.', cName: 'Circle name', cNameEg: 'e.g. Jayanagar Ladies Circle', cMy: 'Your name', cCode: 'Invite code', cCreate: 'Create my circle', cJoinBtn: 'Join', cBad: 'Code not right. Please type the 6 letters from your invite.', cNeed: 'Please fill both boxes.', cDone: 'Your circle is ready!', cShare: 'Share invite on WhatsApp', cOpen: 'Open the app', cInvMsg: (n, u) => `Join our Kitty Circle "${n}" — housie, games and party plans in one app: ${u}`, cBack: 'Back', cOwn: 'Start your own Kitty Circle', secure: 'Keep my circle safe (email)', secureSub: 'If you change or lose your phone, you can get your circle back with this email.', secureEmail: 'Your email', secureBtn: 'Send link', secureSent: 'Check your email and tap the link to confirm.', secureFail: 'Could not send. Check the email and try again.', secured: 'Circle is safe with', appName: 'Kitty Circle', appTag: 'Kitty Circle', f1: 'Housie', f2: 'Party games', f3: 'Party calendar', f4: 'Kitty records' },
  hi: { cWelcome: 'किटी सर्कल में आपका स्वागत है', cTag: 'आपकी महिला मंडली के लिए हाउज़ी, खेल, पार्टी की योजना और किटी का हिसाब', cStart: 'नया किटी सर्कल शुरू करें', cStartSub: 'आप होस्ट होंगी। एक लिंक से सबको बुलाइए।', cJoin: 'निमंत्रण कोड से जुड़ें', cJoinSub: 'होस्ट ने आपको लिंक या 6 अक्षर का कोड भेजा है।', cName: 'सर्कल का नाम', cNameEg: 'जैसे: जयनगर महिला सर्कल', cMy: 'आपका नाम', cCode: 'निमंत्रण कोड', cCreate: 'मेरा सर्कल बनाएँ', cJoinBtn: 'जुड़ें', cBad: 'कोड सही नहीं है। निमंत्रण में लिखे 6 अक्षर टाइप करें।', cNeed: 'कृपया दोनों खाने भरें।', cDone: 'आपका सर्कल तैयार है!', cShare: 'व्हाट्सऐप पर निमंत्रण भेजें', cOpen: 'ऐप खोलें', cInvMsg: (n, u) => `हमारे किटी सर्कल "${n}" से जुड़िए — हाउज़ी, खेल और पार्टी की योजना एक ही ऐप में: ${u}`, cBack: 'वापस', cOwn: 'अपना किटी सर्कल शुरू करें', secure: 'मेरा सर्कल सुरक्षित करें (ईमेल)', secureSub: 'फ़ोन बदलने या खोने पर इस ईमेल से अपना सर्कल वापस पा सकती हैं।', secureEmail: 'आपका ईमेल', secureBtn: 'लिंक भेजें', secureSent: 'ईमेल देखें और लिंक दबाकर पक्का करें।', secureFail: 'नहीं भेज पाए। ईमेल जाँचकर फिर कोशिश करें।', secured: 'सर्कल सुरक्षित:', appName: 'किटी सर्कल', appTag: 'किटी सर्कल', f1: 'हाउज़ी', f2: 'पार्टी के खेल', f3: 'पार्टी कैलेंडर', f4: 'किटी का हिसाब' },
  kn: { cWelcome: 'ಕಿಟ್ಟಿ ಸರ್ಕಲ್‌ಗೆ ಸ್ವಾಗತ', cTag: 'ನಿಮ್ಮ ಮಹಿಳಾ ಗುಂಪಿಗೆ ಹೌಸಿ, ಆಟಗಳು, ಪಾರ್ಟಿ ಯೋಜನೆ ಮತ್ತು ಕಿಟ್ಟಿ ಲೆಕ್ಕ', cStart: 'ಹೊಸ ಕಿಟ್ಟಿ ಸರ್ಕಲ್ ಆರಂಭಿಸಿ', cStartSub: 'ನೀವೇ ಹೋಸ್ಟ್. ಒಂದೇ ಲಿಂಕ್‌ನಿಂದ ಎಲ್ಲರನ್ನೂ ಆಹ್ವಾನಿಸಿ.', cJoin: 'ಆಹ್ವಾನ ಕೋಡ್‌ನಿಂದ ಸೇರಿ', cJoinSub: 'ಹೋಸ್ಟ್ ಕಳುಹಿಸಿದ ಲಿಂಕ್ ಅಥವಾ 6 ಅಕ್ಷರದ ಕೋಡ್.', cName: 'ಸರ್ಕಲ್ ಹೆಸರು', cNameEg: 'ಉದಾ: ಜಯನಗರ ಮಹಿಳಾ ಸರ್ಕಲ್', cMy: 'ನಿಮ್ಮ ಹೆಸರು', cCode: 'ಆಹ್ವಾನ ಕೋಡ್', cCreate: 'ನನ್ನ ಸರ್ಕಲ್ ರಚಿಸಿ', cJoinBtn: 'ಸೇರಿ', cBad: 'ಕೋಡ್ ಸರಿಯಿಲ್ಲ. ಆಹ್ವಾನದಲ್ಲಿರುವ 6 ಅಕ್ಷರಗಳನ್ನು ಟೈಪ್ ಮಾಡಿ.', cNeed: 'ದಯವಿಟ್ಟು ಎರಡೂ ಬಾಕ್ಸ್ ತುಂಬಿ.', cDone: 'ನಿಮ್ಮ ಸರ್ಕಲ್ ಸಿದ್ಧ!', cShare: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆಹ್ವಾನ ಕಳುಹಿಸಿ', cOpen: 'ಆಪ್ ತೆರೆಯಿರಿ', cInvMsg: (n, u) => `ನಮ್ಮ ಕಿಟ್ಟಿ ಸರ್ಕಲ್ "${n}" ಗೆ ಸೇರಿ — ಹೌಸಿ, ಆಟಗಳು, ಪಾರ್ಟಿ ಯೋಜನೆ ಒಂದೇ ಆಪ್‌ನಲ್ಲಿ: ${u}`, cBack: 'ಹಿಂದೆ', cOwn: 'ನಿಮ್ಮದೇ ಕಿಟ್ಟಿ ಸರ್ಕಲ್ ಆರಂಭಿಸಿ', secure: 'ನನ್ನ ಸರ್ಕಲ್ ಸುರಕ್ಷಿತಗೊಳಿಸಿ (ಇಮೇಲ್)', secureSub: 'ಫೋನ್ ಬದಲಾದರೆ ಅಥವಾ ಕಳೆದುಹೋದರೆ, ಈ ಇಮೇಲ್‌ನಿಂದ ಸರ್ಕಲ್ ಮರಳಿ ಪಡೆಯಬಹುದು.', secureEmail: 'ನಿಮ್ಮ ಇಮೇಲ್', secureBtn: 'ಲಿಂಕ್ ಕಳುಹಿಸಿ', secureSent: 'ಇಮೇಲ್ ನೋಡಿ, ಲಿಂಕ್ ಒತ್ತಿ ದೃಢೀಕರಿಸಿ.', secureFail: 'ಕಳುಹಿಸಲಾಗಲಿಲ್ಲ. ಇಮೇಲ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', secured: 'ಸರ್ಕಲ್ ಸುರಕ್ಷಿತ:', appName: 'ಕಿಟ್ಟಿ ಸರ್ಕಲ್', appTag: 'ಕಿಟ್ಟಿ ಸರ್ಕಲ್', f1: 'ಹೌಸಿ', f2: 'ಪಾರ್ಟಿ ಆಟಗಳು', f3: 'ಪಾರ್ಟಿ ಕ್ಯಾಲೆಂಡರ್', f4: 'ಕಿಟ್ಟಿ ಲೆಕ್ಕ' }
};
KP.W = KP.W || {}; for (const L of ['en', 'kn', 'hi']) KP.W[L] = Object.assign(KP.W[L] || {}, W[L]);
const T = (k, ...a) => { const v = (W[KP.L] || W.en)[k] ?? W.en[k]; return typeof v === 'function' ? v(...a) : v };
const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';           // no 0/O, 1/I/L
const okCode = c => new RegExp(`^[${ABC}]{6}$`).test(c);
const newCode = () => { const a = new Uint32Array(6); crypto.getRandomValues(a); return [...a].map(x => ABC[x % ABC.length]).join('') };
const clean = s => String(s || '').trim().replace(/\s+/g, ' ').slice(0, 40);
const inviteUrl = id => location.origin + location.pathname + '?c=' + id;
KP.inviteUrl = inviteUrl; KP.circleCodeOk = okCode;

let C = store.get('circle', null);
const q = new URLSearchParams(location.search);
if (q.has('venue')) { KP.venueMode = true; KP.circleId = () => ''; return }   // venue listing page, not a circle
const fromLink = (q.get('c') || '').toUpperCase();
if (okCode(fromLink) && (!C || C.id !== fromLink)) C = { id: fromLink, name: '', role: 'member', myName: '' }, store.set('circle', C);
const refIn = (q.get('ref') || '').toUpperCase(); if (okCode(refIn) && !C) store.set('refBy', refIn);
KP.circle = C; KP.circleId = () => KP.circle && KP.circle.id;
/* the header shows this circle's own name */
KP.setCircleName = n => { n = clean(n); if (!n) return; for (const L of ['en', 'kn', 'hi']) KP.W[L].appName = n;
  if (KP.circle && KP.circle.name !== n) { KP.circle.name = n; store.set('circle', KP.circle) } if (KP.applyWords) KP.applyWords() };
if (C && C.name) for (const L of ['en', 'kn', 'hi']) KP.W[L].appName = C.name;
if (C && C.id) return;                                     // already in a circle: normal start

/* ---------- welcome screen ---------- */
const box = document.createElement('div'); box.className = 'kc-welcome'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
document.body.appendChild(box); document.body.classList.add('kc-lock');
const lang = () => `<button class="kc-lang" type="button" id="kcLang">${KP.nextLangLabel()}</button>`;
const head = sub => `${lang()}<img src="logo.png" alt="" class="kc-logo"><h1>${esc(T('cWelcome'))}</h1><p class="kc-tag">${esc(sub || T('cTag'))}</p>`;
const done = c => { store.set('circle', c); if (c.myName) store.set('myName', c.myName); KP.circle = c; location.replace(location.pathname + '?c=' + c.id + '#home') };
const screen = {
  home() { box.innerHTML = `<div class="kc-in">${head()}<button class="kc-card" id="kcS" type="button"><b>✨ ${esc(T('cStart'))}</b><span>${esc(T('cStartSub'))}</span></button><button class="kc-card" id="kcJ" type="button"><b>💌 ${esc(T('cJoin'))}</b><span>${esc(T('cJoinSub'))}</span></button><div class="kc-feats">${[['🎱','f1'],['🎲','f2'],['📅','f3'],['📒','f4']].map(([e,k])=>`<div><i>${e}</i><b>${esc(T(k))}</b></div>`).join('')}</div></div>`;
    box.querySelector('#kcS').onclick = screen.start; box.querySelector('#kcJ').onclick = screen.join },
  start() { box.innerHTML = `<div class="kc-in">${head(T('cStartSub'))}<label>${esc(T('cName'))}<input id="kcN" maxlength="40" placeholder="${esc(T('cNameEg'))}"></label><label>${esc(T('cMy'))}<input id="kcM" maxlength="40" autocomplete="name"></label><p class="kc-err" id="kcE" hidden></p><button class="btn gold kc-go" id="kcGo" type="button">${esc(T('cCreate'))}</button><button class="kc-back" id="kcB" type="button">${esc(T('cBack'))}</button></div>`;
    box.querySelector('#kcB').onclick = screen.home;
    box.querySelector('#kcGo').onclick = () => { const n = clean(box.querySelector('#kcN').value), m = clean(box.querySelector('#kcM').value);
      if (!n || !m) { const e = box.querySelector('#kcE'); e.textContent = T('cNeed'); e.hidden = false; return }
      screen.ready({ id: newCode(), name: n, role: 'host', myName: m, created: Date.now() }) } },
  ready(c) { const u = inviteUrl(c.id); store.set('circle', c); KP.circle = c;
    box.innerHTML = `<div class="kc-in">${head(c.name)}<h2>${esc(T('cDone'))}</h2><div class="kc-code">${c.id}</div><p class="kc-link">${esc(u)}</p><a class="btn gold kc-go" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(T('cInvMsg', c.name, u))}">${esc(T('cShare'))}</a><button class="kc-back" id="kcO" type="button">${esc(T('cOpen'))}</button></div>`;
    box.querySelector('#kcO').onclick = () => done(c) },
  join() { box.innerHTML = `<div class="kc-in">${head(T('cJoinSub'))}<label>${esc(T('cCode'))}<input id="kcC" maxlength="6" autocapitalize="characters" autocomplete="off" class="kc-codein"></label><label>${esc(T('cMy'))}<input id="kcM" maxlength="40" autocomplete="name"></label><p class="kc-err" id="kcE" hidden></p><button class="btn gold kc-go" id="kcGo" type="button">${esc(T('cJoinBtn'))}</button><button class="kc-back" id="kcB" type="button">${esc(T('cBack'))}</button></div>`;
    box.querySelector('#kcB').onclick = screen.home;
    box.querySelector('#kcGo').onclick = () => { const c = box.querySelector('#kcC').value.toUpperCase().replace(/[^A-Z0-9]/g, ''), m = clean(box.querySelector('#kcM').value), e = box.querySelector('#kcE');
      if (!okCode(c)) { e.textContent = T('cBad'); e.hidden = false; return } if (!m) { e.textContent = T('cNeed'); e.hidden = false; return }
      done({ id: c, name: '', role: 'member', myName: m }) } }
};
box.addEventListener('click', e => { if (e.target.id === 'kcLang') { KP.L = KP.nextLang(); store.set('lang', KP.L); document.documentElement.lang = KP.L; screen.home() } });
screen.home();
})();

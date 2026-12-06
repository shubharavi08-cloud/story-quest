/* Kitty Party (public) — start or join a circle. Runs before start.js.
   Each phone belongs to one circle: kp_circle = {id, name, role:'host'|'member', myName}.
   The circle id travels in the invite link (?c=ABC234). Server rules (task 4/5) keep circles apart. */
(() => {
const KP = window.KP; const { store, esc } = KP;
const W = {
  en: { cMine: 'My Kitty Parties', cInstall: 'Install the app on my phone', cHostIn: 'Already a host? Use your recovery code', cHostSub: 'Type the email you saved in your Kitty Party. We will send you a sign-in link.', cEmail: 'Your email', cSendLink: 'Send me the link', cEmailBad: 'Please type a correct email.', cLinkSent: 'Done! Open your email and tap the link. Your Kitty Party will open.', cLinkFail: 'We could not find a Kitty Party for this email, or the internet is off. Check the email and try again.', cMotto: 'Your Kitty. Your Friends. Your Fun.', cQuick: 'Everything for your kitty', q1: 'Kitty Housie', q2: 'Party Games', q3: 'Kitty Accounts', q4: 'Member Directory', q5: 'Party Planner', q6: 'Past Kitty Records', cMore: '+ 19 more free add-ons inside: polls, panchanga calendar, business corner and more', cWelcome: 'Welcome to Kitty Party', cTag: 'Housie, games, party plans and kitty records for your ladies group', cStart: 'Start a new Kitty Party', cStartSub: 'You will be the host. Invite your ladies with one link.', cJoin: 'Join with an invite code', cJoinSub: 'Your host sent you a link or a 6-letter code.', cName: 'Circle name', cNameEg: 'e.g. Jayanagar Ladies Circle', cMy: 'Your name', cCode: 'Invite code', cCreate: 'Create my circle', cJoinBtn: 'Join', cBad: 'Code not right. Please type the 6 letters from your invite.', cNeed: 'Please fill both boxes.', cDone: 'Your circle is ready!', cShare: 'Share invite on WhatsApp', cOpen: 'Open the app', cInvMsg: (n, u) => `Join our Kitty Party "${n}" — housie, games and party plans in one app: ${u}`, cBack: 'Back', cOwn: 'Start your own Kitty Party', secure: 'Keep my circle safe (email)', secureSub: 'If you change or lose your phone, you can get your circle back with this email.', secureEmail: 'Your email', secureBtn: 'Send link', secureSent: 'Check your email and tap the link to confirm.', secureFail: 'Could not send. Check the email and try again.', secured: 'Circle is safe with', appName: 'Kitty Party', appTag: 'Kitty Party', f1: 'Housie', f2: 'Party games', f3: 'Party calendar', f4: 'Kitty records' },
  hi: { cMine: 'मेरी किटी पार्टियाँ', cInstall: 'ऐप फ़ोन में डालें', cHostIn: 'पहले से होस्ट हैं? अपना रिकवरी कोड डालें', cHostSub: 'वही ईमेल लिखें जो आपने अपनी किटी पार्टी में सेव किया था। हम साइन-इन लिंक भेजेंगे।', cEmail: 'आपका ईमेल', cSendLink: 'लिंक भेजें', cEmailBad: 'सही ईमेल लिखें।', cLinkSent: 'हो गया! अपना ईमेल खोलकर लिंक दबाएँ। आपकी किटी पार्टी खुल जाएगी।', cLinkFail: 'इस ईमेल से कोई किटी पार्टी नहीं मिली, या इंटरनेट बंद है। ईमेल जाँचकर फिर कोशिश करें।', cMotto: 'आपकी किटी। आपकी सहेलियाँ। आपकी मस्ती।', cQuick: 'किटी के लिए सब कुछ', q1: 'किटी हाउज़ी', q2: 'पार्टी गेम्स', q3: 'किटी का हिसाब', q4: 'सदस्य सूची', q5: 'पार्टी प्लानर', q6: 'पिछले किटी रिकॉर्ड', cMore: '+ अंदर 19 और मुफ़्त सुविधाएँ: वोटिंग, पंचांग कैलेंडर, बिज़नेस कॉर्नर और भी', cWelcome: 'किटी पार्टी में आपका स्वागत है', cTag: 'आपकी महिला मंडली के लिए हाउज़ी, खेल, पार्टी की योजना और किटी का हिसाब', cStart: 'नया किटी पार्टी शुरू करें', cStartSub: 'आप होस्ट होंगी। एक लिंक से सबको बुलाइए।', cJoin: 'निमंत्रण कोड से जुड़ें', cJoinSub: 'होस्ट ने आपको लिंक या 6 अक्षर का कोड भेजा है।', cName: 'सर्कल का नाम', cNameEg: 'जैसे: जयनगर महिला सर्कल', cMy: 'आपका नाम', cCode: 'निमंत्रण कोड', cCreate: 'मेरा सर्कल बनाएँ', cJoinBtn: 'जुड़ें', cBad: 'कोड सही नहीं है। निमंत्रण में लिखे 6 अक्षर टाइप करें।', cNeed: 'कृपया दोनों खाने भरें।', cDone: 'आपका सर्कल तैयार है!', cShare: 'व्हाट्सऐप पर निमंत्रण भेजें', cOpen: 'ऐप खोलें', cInvMsg: (n, u) => `हमारे किटी पार्टी "${n}" से जुड़िए — हाउज़ी, खेल और पार्टी की योजना एक ही ऐप में: ${u}`, cBack: 'वापस', cOwn: 'अपना किटी पार्टी शुरू करें', secure: 'मेरा सर्कल सुरक्षित करें (ईमेल)', secureSub: 'फ़ोन बदलने या खोने पर इस ईमेल से अपना सर्कल वापस पा सकती हैं।', secureEmail: 'आपका ईमेल', secureBtn: 'लिंक भेजें', secureSent: 'ईमेल देखें और लिंक दबाकर पक्का करें।', secureFail: 'नहीं भेज पाए। ईमेल जाँचकर फिर कोशिश करें।', secured: 'सर्कल सुरक्षित:', appName: 'किटी पार्टी', appTag: 'किटी पार्टी', f1: 'हाउज़ी', f2: 'पार्टी के खेल', f3: 'पार्टी कैलेंडर', f4: 'किटी का हिसाब' },
  kn: { cMine: 'ನನ್ನ ಕಿಟ್ಟಿ ಪಾರ್ಟಿಗಳು', cInstall: 'ಆಪ್ ಫೋನಿಗೆ ಹಾಕಿಕೊಳ್ಳಿ', cHostIn: 'ಈಗಾಗಲೇ ಹೋಸ್ಟ್ ಆಗಿದ್ದೀರಾ? ನಿಮ್ಮ ರಿಕವರಿ ಕೋಡ್ ಹಾಕಿ', cHostSub: 'ನಿಮ್ಮ ಕಿಟ್ಟಿ ಪಾರ್ಟಿಯಲ್ಲಿ ಉಳಿಸಿದ ಇಮೇಲ್ ಬರೆಯಿರಿ. ನಾವು ಲಿಂಕ್ ಕಳುಹಿಸುತ್ತೇವೆ.', cEmail: 'ನಿಮ್ಮ ಇಮೇಲ್', cSendLink: 'ಲಿಂಕ್ ಕಳುಹಿಸಿ', cEmailBad: 'ಸರಿಯಾದ ಇಮೇಲ್ ಬರೆಯಿರಿ.', cLinkSent: 'ಆಯಿತು! ಇಮೇಲ್ ತೆರೆದು ಲಿಂಕ್ ಒತ್ತಿ. ನಿಮ್ಮ ಕಿಟ್ಟಿ ಪಾರ್ಟಿ ತೆರೆಯುತ್ತದೆ.', cLinkFail: 'ಈ ಇಮೇಲ್‌ಗೆ ಕಿಟ್ಟಿ ಪಾರ್ಟಿ ಸಿಗಲಿಲ್ಲ ಅಥವಾ ಇಂಟರ್ನೆಟ್ ಇಲ್ಲ. ಇಮೇಲ್ ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', cMotto: 'ನಿಮ್ಮ ಕಿಟ್ಟಿ. ನಿಮ್ಮ ಗೆಳತಿಯರು. ನಿಮ್ಮ ಮೋಜು.', cQuick: 'ಕಿಟ್ಟಿಗೆ ಬೇಕಾದ ಎಲ್ಲವೂ', q1: 'ಕಿಟ್ಟಿ ಹೌಸಿ', q2: 'ಪಾರ್ಟಿ ಆಟಗಳು', q3: 'ಕಿಟ್ಟಿ ಲೆಕ್ಕ', q4: 'ಸದಸ್ಯರ ಪಟ್ಟಿ', q5: 'ಪಾರ್ಟಿ ಯೋಜನೆ', q6: 'ಹಿಂದಿನ ಕಿಟ್ಟಿ ದಾಖಲೆ', cMore: '+ ಒಳಗೆ ಇನ್ನೂ 19 ಉಚಿತ ಸೌಲಭ್ಯಗಳು: ಮತದಾನ, ಪಂಚಾಂಗ ಕ್ಯಾಲೆಂಡರ್, ವ್ಯಾಪಾರದ ಮೂಲೆ ಮತ್ತು ಇನ್ನಷ್ಟು', cWelcome: 'ಕಿಟ್ಟಿ ಪಾರ್ಟಿ‌ಗೆ ಸ್ವಾಗತ', cTag: 'ನಿಮ್ಮ ಮಹಿಳಾ ಗುಂಪಿಗೆ ಹೌಸಿ, ಆಟಗಳು, ಪಾರ್ಟಿ ಯೋಜನೆ ಮತ್ತು ಕಿಟ್ಟಿ ಲೆಕ್ಕ', cStart: 'ಹೊಸ ಕಿಟ್ಟಿ ಪಾರ್ಟಿ ಆರಂಭಿಸಿ', cStartSub: 'ನೀವೇ ಹೋಸ್ಟ್. ಒಂದೇ ಲಿಂಕ್‌ನಿಂದ ಎಲ್ಲರನ್ನೂ ಆಹ್ವಾನಿಸಿ.', cJoin: 'ಆಹ್ವಾನ ಕೋಡ್‌ನಿಂದ ಸೇರಿ', cJoinSub: 'ಹೋಸ್ಟ್ ಕಳುಹಿಸಿದ ಲಿಂಕ್ ಅಥವಾ 6 ಅಕ್ಷರದ ಕೋಡ್.', cName: 'ಸರ್ಕಲ್ ಹೆಸರು', cNameEg: 'ಉದಾ: ಜಯನಗರ ಮಹಿಳಾ ಸರ್ಕಲ್', cMy: 'ನಿಮ್ಮ ಹೆಸರು', cCode: 'ಆಹ್ವಾನ ಕೋಡ್', cCreate: 'ನನ್ನ ಸರ್ಕಲ್ ರಚಿಸಿ', cJoinBtn: 'ಸೇರಿ', cBad: 'ಕೋಡ್ ಸರಿಯಿಲ್ಲ. ಆಹ್ವಾನದಲ್ಲಿರುವ 6 ಅಕ್ಷರಗಳನ್ನು ಟೈಪ್ ಮಾಡಿ.', cNeed: 'ದಯವಿಟ್ಟು ಎರಡೂ ಬಾಕ್ಸ್ ತುಂಬಿ.', cDone: 'ನಿಮ್ಮ ಸರ್ಕಲ್ ಸಿದ್ಧ!', cShare: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆಹ್ವಾನ ಕಳುಹಿಸಿ', cOpen: 'ಆಪ್ ತೆರೆಯಿರಿ', cInvMsg: (n, u) => `ನಮ್ಮ ಕಿಟ್ಟಿ ಪಾರ್ಟಿ "${n}" ಗೆ ಸೇರಿ — ಹೌಸಿ, ಆಟಗಳು, ಪಾರ್ಟಿ ಯೋಜನೆ ಒಂದೇ ಆಪ್‌ನಲ್ಲಿ: ${u}`, cBack: 'ಹಿಂದೆ', cOwn: 'ನಿಮ್ಮದೇ ಕಿಟ್ಟಿ ಪಾರ್ಟಿ ಆರಂಭಿಸಿ', secure: 'ನನ್ನ ಸರ್ಕಲ್ ಸುರಕ್ಷಿತಗೊಳಿಸಿ (ಇಮೇಲ್)', secureSub: 'ಫೋನ್ ಬದಲಾದರೆ ಅಥವಾ ಕಳೆದುಹೋದರೆ, ಈ ಇಮೇಲ್‌ನಿಂದ ಸರ್ಕಲ್ ಮರಳಿ ಪಡೆಯಬಹುದು.', secureEmail: 'ನಿಮ್ಮ ಇಮೇಲ್', secureBtn: 'ಲಿಂಕ್ ಕಳುಹಿಸಿ', secureSent: 'ಇಮೇಲ್ ನೋಡಿ, ಲಿಂಕ್ ಒತ್ತಿ ದೃಢೀಕರಿಸಿ.', secureFail: 'ಕಳುಹಿಸಲಾಗಲಿಲ್ಲ. ಇಮೇಲ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', secured: 'ಸರ್ಕಲ್ ಸುರಕ್ಷಿತ:', appName: 'ಕಿಟ್ಟಿ ಪಾರ್ಟಿ', appTag: 'ಕಿಟ್ಟಿ ಪಾರ್ಟಿ', f1: 'ಹೌಸಿ', f2: 'ಪಾರ್ಟಿ ಆಟಗಳು', f3: 'ಪಾರ್ಟಿ ಕ್ಯಾಲೆಂಡರ್', f4: 'ಕಿಟ್ಟಿ ಲೆಕ್ಕ' }
};
/* host recovery code screen words (6 Dec: email only reaches the app owner) */
Object.assign(W.en, { cRecSub: 'New phone? Type your kitty code and the recovery code you saved when you started the kitty.', cKCode: 'Kitty code (6 letters)', cRCode: 'Recovery code (8 letters)', cRecover: 'Bring back my Kitty Party', cRecBad: 'The code is not right. Please check and try again.', cRecWait: 'Too many tries. Please wait one hour and try again.', cRecNet: 'No internet. Please try again.', cOwner: 'App owner? Sign in with email' });
Object.assign(W.kn, { cRecSub: 'ಹೊಸ ಫೋನ್? ನಿಮ್ಮ ಕಿಟ್ಟಿ ಕೋಡ್ ಮತ್ತು ಕಿಟ್ಟಿ ಆರಂಭಿಸಿದಾಗ ಉಳಿಸಿದ ರಿಕವರಿ ಕೋಡ್ ಹಾಕಿ.', cKCode: 'ಕಿಟ್ಟಿ ಕೋಡ್ (6 ಅಕ್ಷರ)', cRCode: 'ರಿಕವರಿ ಕೋಡ್ (8 ಅಕ್ಷರ)', cRecover: 'ನನ್ನ ಕಿಟ್ಟಿ ಪಾರ್ಟಿ ಮರಳಿ ತನ್ನಿ', cRecBad: 'ಕೋಡ್ ಸರಿಯಿಲ್ಲ. ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', cRecWait: 'ತುಂಬಾ ಪ್ರಯತ್ನಗಳು. ಒಂದು ಗಂಟೆ ಬಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', cRecNet: 'ಇಂಟರ್ನೆಟ್ ಇಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', cOwner: 'ಆಪ್ ಮಾಲೀಕರೇ? ಇಮೇಲ್‌ನಿಂದ ಒಳಗೆ ಬನ್ನಿ' });
Object.assign(W.hi, { cRecSub: 'नया फ़ोन? अपना किटी कोड और किटी शुरू करते समय सहेजा गया रिकवरी कोड डालें।', cKCode: 'किटी कोड (6 अक्षर)', cRCode: 'रिकवरी कोड (8 अक्षर)', cRecover: 'मेरी किटी पार्टी वापस लाएँ', cRecBad: 'कोड सही नहीं है। जाँचकर फिर कोशिश करें।', cRecWait: 'बहुत बार कोशिश हुई। एक घंटे बाद फिर कोशिश करें।', cRecNet: 'इंटरनेट नहीं है। फिर कोशिश करें।', cOwner: 'ऐप मालिक? ईमेल से साइन इन करें' });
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
/* ---------- many Kitty Parties on one phone (6 Dec: ladies are in 3-4 kitties) ----------
   Each circle's data is kept in its own box (kc_snap_<code>); the open circle's data sits in the normal keys. */
const GLOBAL = ['lang', 'myName', 'myPhone', 'acct', 'adSeen', 'inAppSeen', 'myAddons', 'nudgeOff', 'cardFrame', 'fsTick', 'refBy', 'myRef', 'circles', 'adminEmail', 'dealCity', 'circle'];
const isCircleKey = k => k.startsWith('kc_') && !k.startsWith('kc_auth') && !k.startsWith('kc_snap_') && !GLOBAL.includes(k.slice(3));
const myList = () => { const L = store.get('circles', []) || []; return Array.isArray(L) ? L : [] };
const remember = c => { if (!c || !c.id) return; const L = myList().filter(x => x.id !== c.id); L.unshift({ id: c.id, name: c.name || '', role: c.role || 'member' }); store.set('circles', L.slice(0, 12)) };
const packAway = () => { const cur = store.get('circle', null); if (!cur || !cur.id) return; const box = {};
  Object.keys(localStorage).filter(isCircleKey).forEach(k => { box[k] = localStorage.getItem(k) }); remember(cur);
  try { localStorage.setItem('kc_snap_' + cur.id, JSON.stringify(box)) } catch (e) {}
  Object.keys(localStorage).filter(isCircleKey).forEach(k => localStorage.removeItem(k)) };
const unpack = id => { let box = null; try { box = JSON.parse(localStorage.getItem('kc_snap_' + id) || 'null') } catch (e) {}
  if (box) { Object.keys(box).forEach(k => { if (isCircleKey(k)) localStorage.setItem(k, box[k]) }); localStorage.removeItem('kc_snap_' + id) } };
const openCircle = c => { packAway(); unpack(c.id); store.set('circle', { id: c.id, name: c.name || '', role: c.role || 'member', myName: store.get('myName', '') }); remember(c); };
KP.myCircles = () => { const cur = store.get('circle', null); const L = myList(); if (cur && cur.id && !L.some(x => x.id === cur.id)) L.unshift({ id: cur.id, name: cur.name || '', role: cur.role }); return L };
KP.switchCircle = id => { const c = KP.myCircles().find(x => x.id === id); if (!c) return; openCircle(c); location.replace(location.pathname + '?c=' + id + '#home') };
KP.newCircle = () => { packAway(); store.del('circle'); location.replace(location.pathname + '?new=1') };
const fromLink = (q.get('c') || '').toUpperCase();
if (okCode(fromLink) && (!C || C.id !== fromLink)) { const known = myList().find(x => x.id === fromLink); if (C && C.id) openCircle(known || { id: fromLink, name: '', role: 'member' }); C = { id: fromLink, name: known ? known.name : '', role: known ? known.role : 'member', myName: store.get('myName', '') }; store.set('circle', C) }
if (C && C.id) remember(C);
const refIn = (q.get('ref') || '').toUpperCase(); if (okCode(refIn) && !C) store.set('refBy', refIn);
KP.circle = C; KP.circleId = () => KP.circle && KP.circle.id;
/* the header shows this circle's own name */
KP.setCircleName = n => { n = clean(n); if (!n) return; for (const L of ['en', 'kn', 'hi']) KP.W[L].appName = n;
  if (KP.circle && KP.circle.name !== n) { KP.circle.name = n; store.set('circle', KP.circle); remember(KP.circle) } if (KP.applyWords) KP.applyWords() };
if (C && C.name) for (const L of ['en', 'kn', 'hi']) KP.W[L].appName = C.name;
if (C && C.id) return;                                     // already in a circle: normal start

/* ---------- welcome screen ---------- */
const box = document.createElement('div'); box.className = 'kc-welcome'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
document.body.appendChild(box); document.body.classList.add('kc-lock');
const lang = () => `<button class="kc-lang" type="button" id="kcLang">${KP.nextLangLabel()}</button>`;
const head = sub => `${lang()}<img src="logo.png" alt="" class="kc-logo"><h1>${esc(T('cWelcome'))}</h1><p class="kc-tag">${esc(sub || T('cTag'))}</p>`;
const done = c => { store.set('circle', c); remember(c); if (c.myName) store.set('myName', c.myName); KP.circle = c; location.replace(location.pathname + '?c=' + c.id + '#home') };
const screen = {
  home() { box.innerHTML = `<div class="kc-in">${lang()}<img src="logo.png" alt="Kitty Party" class="kc-logo"><h1>Kitty Party</h1><p class="kc-motto">${esc(T('cMotto'))}</p>
    <button class="kc-primary" id="kcS" type="button"><b>✨ ${esc(T('cStart'))}</b><span>${esc(T('cStartSub'))}</span></button>
    <button class="kc-secondary" id="kcJ" type="button"><b>💌 ${esc(T('cJoin'))}</b><span>${esc(T('cJoinSub'))}</span></button>
    ${KP.isStandalone && KP.isStandalone() ? '' : `<button class="kc-install" id="kcI" type="button">📲 ${esc(T('cInstall'))}</button>`}
    <h2 class="kc-qh">${esc(T('cQuick'))}</h2>
    <div class="kc-feats six">${[['🎱','q1'],['🎲','q2'],['💰','q3'],['👭','q4'],['🗓️','q5'],['📒','q6']].map(([e,k])=>`<div><i>${e}</i><b>${esc(T(k))}</b></div>`).join('')}</div>
    <p class="kc-more">${esc(T('cMore'))}</p><button class="kc-back" id="kcH" type="button">🔑 ${esc(T('cHostIn'))}</button><div class="kc-legal"><button type="button" id="kcP">🔒 ${esc(KP.t('lgTitle'))}</button> · <button type="button" id="kcF">✉️ ${esc(KP.t('fbBtn'))}</button></div>${myList().length ? `<div class="kc-mine"><b>${esc(T('cMine'))}</b>${myList().map(x => `<button type="button" class="kc-pill" data-go="${x.id}">🎉 ${esc(x.name || x.id)}</button>`).join('')}</div>` : ''}</div>`;
    box.querySelectorAll('[data-go]').forEach(b => b.onclick = () => KP.switchCircle(b.dataset.go));
    box.querySelector('#kcS').onclick = screen.start; box.querySelector('#kcJ').onclick = screen.join; box.querySelector('#kcH').onclick = screen.host; box.querySelector('#kcP').onclick = () => KP.privacyPage(); box.querySelector('#kcF').onclick = () => KP.feedback();
    const ib = box.querySelector('#kcI'); if (ib) ib.onclick = () => KP.install && KP.install() },
  host() { box.innerHTML = `<div class="kc-in">${head(T('cRecSub'))}<label>${esc(T('cKCode'))}<input id="kcKC" maxlength="6" autocapitalize="characters" autocomplete="off" style="text-transform:uppercase;letter-spacing:3px"></label><label>${esc(T('cRCode'))}<input id="kcRC" maxlength="9" autocapitalize="characters" autocomplete="off" style="text-transform:uppercase;letter-spacing:3px"></label><p class="kc-err" id="kcE" hidden></p><button class="btn gold kc-go" id="kcGo" type="button">${esc(T('cRecover'))}</button><button class="kc-back" id="kcOw" type="button">${esc(T('cOwner'))}</button><button class="kc-back" id="kcB" type="button">${esc(T('cBack'))}</button></div>`;
    box.querySelector('#kcB').onclick = screen.home; box.querySelector('#kcOw').onclick = screen.owner;
    box.querySelector('#kcGo').onclick = async () => { const cid = box.querySelector('#kcKC').value.trim().toUpperCase(), code = box.querySelector('#kcRC').value.replace(/[^A-Za-z0-9]/g, '').toUpperCase(), e = box.querySelector('#kcE'), b = box.querySelector('#kcGo');
      if (!okCode(cid) || code.length !== 8) { e.textContent = T('cRecBad'); e.hidden = false; return }
      b.disabled = true; const r = KP.claimHost ? await KP.claimHost(cid, code) : 'net'; b.disabled = false;
      if (r && r.ok) { done({ id: cid, name: r.name || '', role: 'host', myName: store.get('myName', '') || '', created: Date.now() }); return }
      e.textContent = T(r === 'wait' ? 'cRecWait' : r === 'no' ? 'cRecBad' : 'cRecNet'); e.hidden = false } },
  owner() { box.innerHTML = `<div class="kc-in">${head(T('cHostSub'))}<label>${esc(T('cEmail'))}<input id="kcEm" type="email" autocomplete="email" maxlength="120"></label><p class="kc-err" id="kcE" hidden></p><button class="btn gold kc-go" id="kcGo" type="button">${esc(T('cSendLink'))}</button><button class="kc-back" id="kcB" type="button">${esc(T('cBack'))}</button></div>`;
    box.querySelector('#kcB').onclick = screen.home;
    box.querySelector('#kcGo').onclick = async () => { const em = box.querySelector('#kcEm').value.trim().toLowerCase(), e = box.querySelector('#kcE'), b = box.querySelector('#kcGo');
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { e.textContent = T('cEmailBad'); e.hidden = false; return }
      b.disabled = true; const ok = KP.emailLogin ? await KP.emailLogin(em) : false; b.disabled = false;
      e.textContent = ok ? T('cLinkSent') : T('cLinkFail'); e.hidden = false; e.classList.toggle('ok', ok) } },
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

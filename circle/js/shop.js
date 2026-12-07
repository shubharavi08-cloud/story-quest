/* Kitty Party — small "Shop on Amazon" strip on pages where ladies need things (7 Dec 2026, approved by Shubha).
   One strip per page, at the bottom, never a pop-up. Taps are counted in our own server (aff_clicks) to see what works. */
(() => {
const KP = window.KP, W = KP.W; W.hi = W.hi || {};
Object.assign(W.en, { shTitle: 'Need things for this?', shDeco: 'Party decorations', shGift: 'Return gifts', shPlate: 'Plates & cups', shTicket: 'Housie tickets', shBoard: 'Housie board set', shProps: 'Party game props', shServe: 'Serving bowls', shFoil: 'Food boxes & foil', shBday: 'Birthday gifts for her', shCake: 'Cake & candles', shTheme: 'Theme party items', shDress: 'Party sarees & kurtis' });
Object.assign(W.kn, { shTitle: 'ಇದಕ್ಕೆ ಬೇಕಾದ ವಸ್ತುಗಳು?', shDeco: 'ಪಾರ್ಟಿ ಅಲಂಕಾರ', shGift: 'ರಿಟರ್ನ್ ಗಿಫ್ಟ್', shPlate: 'ತಟ್ಟೆ ಮತ್ತು ಕಪ್', shTicket: 'ಹೌಸಿ ಟಿಕೆಟ್', shBoard: 'ಹೌಸಿ ಬೋರ್ಡ್ ಸೆಟ್', shProps: 'ಆಟದ ಸಾಮಗ್ರಿ', shServe: 'ಬಡಿಸುವ ಬಟ್ಟಲು', shFoil: 'ಊಟದ ಡಬ್ಬಿ, ಫಾಯಿಲ್', shBday: 'ಹುಟ್ಟುಹಬ್ಬದ ಉಡುಗೊರೆ', shCake: 'ಕೇಕ್ ಮತ್ತು ಮೇಣದಬತ್ತಿ', shTheme: 'ಥೀಮ್ ಪಾರ್ಟಿ ವಸ್ತುಗಳು', shDress: 'ಪಾರ್ಟಿ ಸೀರೆ, ಕುರ್ತಿ' });
Object.assign(W.hi, { shTitle: 'इसके लिए सामान चाहिए?', shDeco: 'पार्टी सजावट', shGift: 'रिटर्न गिफ़्ट', shPlate: 'प्लेट और कप', shTicket: 'हाउज़ी टिकट', shBoard: 'हाउज़ी बोर्ड सेट', shProps: 'खेल का सामान', shServe: 'परोसने के बर्तन', shFoil: 'खाने के डिब्बे, फ़ॉइल', shBday: 'उसके लिए जन्मदिन तोहफ़े', shCake: 'केक और मोमबत्ती', shTheme: 'थीम पार्टी सामान', shDress: 'पार्टी साड़ी, कुर्ती' });

/* page → [label key, Amazon search words] */
const PLACES = {
  invite: [['shDeco', 'kitty party decoration items'], ['shGift', 'return gifts for ladies kitty party'], ['shPlate', 'disposable party plates and cups']],
  ideas: [['shTheme', 'kitty party theme decoration'], ['shDress', 'party wear saree for women']],
  'games:housie': [['shTicket', 'housie tickets tambola'], ['shBoard', 'tambola housie board game set']],
  games: [['shProps', 'kitty party games props'], ['shGift', 'small prizes for party games ladies']],
  food: [['shServe', 'serving bowls set for party'], ['shFoil', 'food containers with lid disposable']],
  'act:celebrations': [['shBday', 'birthday gift for women'], ['shCake', 'birthday candles and cake topper']]
};
const t = k => (W[KP.L] || W.en)[k] ?? W.en[k];
const esc = KP.esc;

KP.shopStrip = (el, top, sub) => {
  if (!KP.amzLink || !el) return;
  const key = PLACES[top + ':' + sub] ? top + ':' + sub : !sub ? top : null;   // other game screens stay clean while playing
  const list = key && PLACES[key]; if (!list) return;
  el.querySelectorAll('.shop-strip').forEach(x => x.remove());
  const d = document.createElement('div'); d.className = 'card shop-strip';
  d.innerHTML = `<p class="sh-t">🛍️ ${esc(t('shTitle'))}</p><div class="sh-row">${list.map(([k, q]) => `<a class="chip sh-a" target="_blank" rel="noopener sponsored" data-aff="${esc(key)}:${esc(k)}" href="${esc(KP.amzLink(q))}">${esc(t(k))}</a>`).join('')}</div><p class="small muted sh-n">${esc(t('amzNote'))}</p>`;
  el.appendChild(d);
};
/* count taps (no personal data: page + kitty code only) */
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[data-aff]'); if (!a) return;
  const C = KP.cloud; if (!C || !C.sb || !C.user) return;
  try { C.sb.from('aff_clicks').insert({ place: a.dataset.aff.slice(0, 60), circle_id: (KP.circleId && KP.circleId()) || null }).then(() => {}, () => {}) } catch (err) {}
}, true);
})();

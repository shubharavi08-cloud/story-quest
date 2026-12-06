/* Kitty Circle (public) — share cards: housie winner, birthday / anniversary wish, photo collage.
   Every card carries "Start your own Kitty Circle" + the app link, so each share brings new hosts. */
(() => {
const KP = window.KP; const { store, esc } = KP;
const W = {
  en: { scWin: 'Housie Winner!', scBday: 'Happy Birthday', scAnniv: 'Happy Anniversary', scColl: 'Party memories', scOwn: 'Start your own Kitty Circle', scBtn: 'Share card', scCollBtn: 'Make a collage card', scMaking: 'Making your card…', scFail: 'Could not make the card. Please try again.', scText: (u) => `Made with Kitty Circle 💖 Start your own Kitty Circle: ${u}` },
  hi: { scWin: 'हाउज़ी विजेता!', scBday: 'जन्मदिन मुबारक', scAnniv: 'शादी की सालगिरह मुबारक', scColl: 'पार्टी की यादें', scOwn: 'अपना किटी सर्कल शुरू करें', scBtn: 'कार्ड भेजें', scCollBtn: 'कोलाज कार्ड बनाएँ', scMaking: 'कार्ड बन रहा है…', scFail: 'कार्ड नहीं बना। फिर कोशिश करें।', scText: (u) => `किटी सर्कल ऐप से 💖 अपना किटी सर्कल शुरू करें: ${u}` },
  kn: { scWin: 'ಹೌಸಿ ವಿಜೇತೆ!', scBday: 'ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು', scAnniv: 'ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವದ ಶುಭಾಶಯಗಳು', scColl: 'ಪಾರ್ಟಿ ನೆನಪುಗಳು', scOwn: 'ನಿಮ್ಮದೇ ಕಿಟ್ಟಿ ಸರ್ಕಲ್ ಆರಂಭಿಸಿ', scBtn: 'ಕಾರ್ಡ್ ಹಂಚಿ', scCollBtn: 'ಕೊಲಾಜ್ ಕಾರ್ಡ್ ಮಾಡಿ', scMaking: 'ಕಾರ್ಡ್ ತಯಾರಾಗುತ್ತಿದೆ…', scFail: 'ಕಾರ್ಡ್ ಮಾಡಲಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', scText: (u) => `ಕಿಟ್ಟಿ ಸರ್ಕಲ್ ಆಪ್‌ನಿಂದ 💖 ನಿಮ್ಮದೇ ಕಿಟ್ಟಿ ಸರ್ಕಲ್ ಆರಂಭಿಸಿ: ${u}` }
};
for (const L of ['en', 'kn', 'hi']) KP.W[L] = Object.assign(KP.W[L] || {}, W[L]);
const T = (k, ...a) => { const v = (W[KP.L] || W.en)[k] ?? W.en[k]; return typeof v === 'function' ? v(...a) : v };
const appUrl = () => { const r = store.get('myRef', ''); return location.origin + location.pathname + (r ? '?ref=' + r : '') };   // no circle code: new hosts start their own; ref = who invited them
const loadImg = src => new Promise(res => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => res(i); i.onerror = () => res(null); i.src = src });
const FONT = KP.L === 'kn' ? '"Noto Serif Kannada","Noto Sans Kannada",serif' : '"Playfair Display",Georgia,serif';
const BODY = '"Noto Sans Kannada",Inter,system-ui,sans-serif';
function fit(x, text, max, size, weight, fam) { let s = size; do { x.font = `${weight} ${s}px ${fam}`; s -= 4 } while (x.measureText(text).width > max && s > 24); }
function cover(x, img, dx, dy, dw, dh) { const r = Math.max(dw / img.width, dh / img.height), sw = dw / r, sh = dh / r; x.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, dx, dy, dw, dh) }
function rr(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath() }

/* card designs: 'classic' is free; the others are bought with Game Coins in My rewards (item id = 'frame:<id>') */
const THEMES = {
  classic: { cost: 0,  bg: ['#7A1440', '#520B2B', '#33061A'], acc: '#D6AD62', soft: '#F1E1BE', dots: ['#D6AD62', '#B21F58', '#F1E1BE', '#087F73'], band: '#D6AD62', bandText: '#520B2B', n: { en: 'Classic wine', kn: 'ಕ್ಲಾಸಿಕ್ ವೈನ್', hi: 'क्लासिक वाइन' } },
  rose:    { cost: 30, bg: ['#F06292', '#C2185B', '#6A0F3A'], acc: '#FFE0EC', soft: '#FFF0F5', dots: ['#FFFFFF', '#FFC1D6', '#F8BBD0', '#FFD54F'], band: '#FFE0EC', bandText: '#8A1043', n: { en: 'Rose garden', kn: 'ಗುಲಾಬಿ ತೋಟ', hi: 'गुलाब बाग़' } },
  peacock: { cost: 40, bg: ['#11998E', '#0B5E6B', '#06303F'], acc: '#F4C430', soft: '#D7F5EF', dots: ['#F4C430', '#38EF7D', '#6DD5FA', '#1E88E5'], band: '#F4C430', bandText: '#06303F', n: { en: 'Peacock', kn: 'ನವಿಲು', hi: 'मोर' } },
  mogra:   { cost: 40, bg: ['#FFFDF7', '#F6EBD3', '#E8D5A8'], acc: '#2E7D32', soft: '#5D4037', dots: ['#FFFFFF', '#A5D6A7', '#FFE082', '#C8E6C9'], band: '#2E7D32', bandText: '#FFFDF7', n: { en: 'Mogra white', kn: 'ಮಲ್ಲಿಗೆ ಬಿಳಿ', hi: 'मोगरा सफ़ेद' } },
  diwali:  { cost: 50, bg: ['#FF8F00', '#B23C00', '#3E0A00'], acc: '#FFD54F', soft: '#FFF3C4', dots: ['#FFD54F', '#FF7043', '#FFF176', '#FFAB40'], band: '#FFD54F', bandText: '#3E0A00', n: { en: 'Diya glow', kn: 'ದೀಪದ ಬೆಳಕು', hi: 'दीये की रौशनी' } }
};
const theme = () => THEMES[store.get('cardFrame', 'classic')] || THEMES.classic;
KP.CARD_THEMES = THEMES;
async function makeCard(kind, o = {}) {
  const TH = theme();
  try { await document.fonts.ready } catch (e) {}
  const c = document.createElement('canvas'); const Wd = c.width = 1080, Ht = c.height = 1350; const x = c.getContext('2d');
  const g = x.createRadialGradient(540, 300, 60, 540, 600, 900); g.addColorStop(0, TH.bg[0]); g.addColorStop(.55, TH.bg[1]); g.addColorStop(1, TH.bg[2]);
  x.fillStyle = g; x.fillRect(0, 0, Wd, Ht);
  // confetti dots
  const cols = TH.dots; let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 90; i++) { x.globalAlpha = .35 + rnd() * .4; x.fillStyle = cols[i % 4]; x.beginPath(); x.ellipse(rnd() * Wd, rnd() * 420, 4 + rnd() * 7, 3 + rnd() * 4, rnd() * 6, 0, 7); x.fill() } x.globalAlpha = 1;
  // gold frame
  x.strokeStyle = TH.acc; x.lineWidth = 6; rr(x, 30, 30, Wd - 60, Ht - 60, 36); x.stroke(); x.lineWidth = 2; rr(x, 46, 46, Wd - 92, Ht - 92, 28); x.stroke();
  // logo
  const logo = await loadImg('logo.png');
  if (logo) { x.save(); x.beginPath(); x.arc(540, 200, 110, 0, 7); x.clip(); cover(x, logo, 430, 90, 220, 220); x.restore(); x.lineWidth = 8; x.strokeStyle = TH.acc; x.beginPath(); x.arc(540, 200, 112, 0, 7); x.stroke() }
  x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  const title = { win: T('scWin'), bday: T('scBday'), anniv: T('scAnniv'), collage: T('scColl') }[kind] || '';
  x.fillStyle = TH.soft; fit(x, title, 900, 76, 700, FONT); x.fillText(title, 540, 395);
  const gl = x.createLinearGradient(240, 0, 840, 0); gl.addColorStop(0, 'rgba(214,173,98,0)'); gl.addColorStop(.5, TH.acc); gl.addColorStop(1, 'rgba(214,173,98,0)'); x.fillStyle = gl; x.fillRect(240, 420, 600, 3); x.fillStyle = TH.acc; x.save(); x.translate(540, 421); x.rotate(Math.PI / 4); x.fillRect(-9, -9, 18, 18); x.restore();
  let y = 470;
  if (kind === 'collage' && o.photos && o.photos.length) {
    const imgs = (await Promise.all(o.photos.slice(0, 4).map(p => loadImg(p.src)))).filter(Boolean);
    const n = imgs.length, box = { x: 110, y: 440, w: 860, h: 600 };
    const cells = n === 1 ? [[0, 0, 1, 1]] : n === 2 ? [[0, 0, .5, 1], [.5, 0, .5, 1]] : n === 3 ? [[0, 0, .5, 1], [.5, 0, .5, .5], [.5, .5, .5, .5]] : [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]];
    imgs.forEach((im, i) => { const [a, b, w, h] = cells[i]; const px = box.x + a * box.w + 8, py = box.y + b * box.h + 8, pw = w * box.w - 16, ph = h * box.h - 16;
      x.save(); rr(x, px, py, pw, ph, 20); x.clip(); cover(x, im, px, py, pw, ph); x.restore(); x.lineWidth = 4; x.strokeStyle = TH.acc; rr(x, px, py, pw, ph, 20); x.stroke() });
    y = 1100; if (o.name) { x.fillStyle = TH.acc; fit(x, o.name, 860, 54, 700, FONT); x.fillText(o.name, 540, y) }
  } else {
    x.font = `190px ${BODY}`; x.fillText(kind === 'win' ? '🏆' : kind === 'anniv' ? '💐' : '🎂', 540, 650);
    if (o.name) { x.fillStyle = TH.acc; fit(x, o.name, 880, 124, 800, FONT); x.fillText(o.name, 540, 830) }
    if (o.sub) { x.fillStyle = TH.soft; fit(x, o.sub, 860, 48, 500, BODY); x.fillText(o.sub, 540, 915) }
  }
  const cname = (KP.circle && KP.circle.name) || '';
  if (cname) { x.fillStyle = TH.soft; fit(x, cname, 860, 40, 600, BODY); x.fillText(cname, 540, kind === 'collage' ? 1165 : 1050) }
  // footer band: the invitation to start your own circle
  x.fillStyle = TH.band; rr(x, 110, 1195, 860, 100, 50); x.fill();
  x.fillStyle = TH.bandText; fit(x, '✨ ' + T('scOwn'), 800, 40, 700, BODY); x.fillText('✨ ' + T('scOwn'), 540, 1240);
  x.font = `600 26px ${BODY}`; x.fillText(appUrl().replace(/^https?:\/\//, '').replace(/\?.*$/, ''), 540, 1278);
  return new Promise((res, rej) => { try { c.toBlob(b => b ? res(b) : rej(new Error('blob')), 'image/png') } catch (e) { rej(e) } });
}
KP.makeCard = makeCard; KP.appUrl = appUrl;
KP.shareCard = async (kind, o) => {
  try { KP.toast && KP.toast(T('scMaking')); const b = await makeCard(kind, o); return KP.shareFile(b, 'kitty-circle-card.png', T('scText', appUrl())) }
  catch (e) { KP.toast && KP.toast(T('scFail')); return 'fail' }
};
/* buttons anywhere: <button data-kccard="bday|anniv|win|collage" data-name=".." data-sub=".." data-alb=".."> */
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-kccard]'); if (!b) return; e.preventDefault();
  const kind = b.dataset.kccard, o = { name: b.dataset.name || '', sub: b.dataset.sub || '' };
  if (kind === 'collage') { try { const ps = await KP.photos.all(); o.photos = ps.filter(p => p.album === b.dataset.alb).slice(-4) } catch (x) { o.photos = [] } }
  KP.shareCard(kind, o);
});
})();

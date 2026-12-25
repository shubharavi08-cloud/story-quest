/* Family Money Manager — app (all data stays on this phone, keys start with fm_) */
(function () {
'use strict';
const C = window.FMCalc, W = window.FMW;
const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PFX = 'fm_';
const store = {
  get(k, d) { try { const v = localStorage.getItem(PFX + k); return v == null ? d : JSON.parse(v) } catch (e) { return d } },
  set(k, v) { if (k === 'fest') festMap = null; try { localStorage.setItem(PFX + k, JSON.stringify(v)); return true } catch (e) { fullMsg(); return false } },
  del(k) { if (k === 'fest') festMap = null; try { localStorage.removeItem(PFX + k) } catch (e) {} }
};
let fullAt = 0; /* time of last 'storage full' message: shown 6 s, other toasts wait so 'Saved' never hides it */
function fullMsg() { fullAt = 0; toast(t('storeFull')); fullAt = Date.now(); clearTimeout(toastT); toastT = setTimeout(() => $('#toast').classList.remove('show'), 6000) }
const MAXAMT = 1e8; /* ₹10 crore: biggest amount for one entry, budget, goal or bill */
const KEYS = ['entries', 'budgets', 'goals', 'bills', 'meta', 'mycats', 'hc', 'quiz', 'chal', 'kids', 'fest', 'lend'];
let lang = store.get('lang', null) || ((navigator.language || '').startsWith('hi') ? 'hi' : (navigator.language || '').startsWith('kn') ? 'kn' : 'en');
const t = (k, ...a) => { const v = (W[lang] && W[lang][k] !== undefined) ? W[lang][k] : W.en[k]; return typeof v === 'function' ? v(...a) : v };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pad = n => String(n).padStart(2, '0');
const isoOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => isoOf(new Date());
const ym = iso => iso.slice(0, 7);
const rupee = (v, dec) => { const n = Number(v) || 0; const neg = n < 0; const s = Math.abs(n).toLocaleString('en-IN', { maximumFractionDigits: dec ? 2 : 0, minimumFractionDigits: dec && Math.round(n) !== n ? 2 : 0 }); return (neg ? '−₹' : '₹') + s };
/* run 87: a phone keyboard in Hindi/Kannada can type native digits (१२५० / ೧೨೫೦). The money boxes dropped them (box stayed empty). In number boxes only (money, numeric-keypad, PIN) turn them into 0-9 as she types. Notes stay as typed. */
const NATD = /[\u0660-\u0669\u0966-\u096F\u0CE6-\u0CEF]/g, natD = c => { const d = c.charCodeAt(0); return String.fromCharCode(48 + d - (d >= 0xCE6 ? 0xCE6 : d >= 0x966 ? 0x966 : 0x660)) };
document.addEventListener('input', e => { const el = e.target; if (!el || el.tagName !== 'INPUT' || !(el.hasAttribute('data-money') || /^(numeric|decimal)$/.test(el.getAttribute('inputmode') || ''))) return; NATD.lastIndex = 0; if (!NATD.test(el.value)) return; const pos = el.selectionStart; el.value = el.value.replace(NATD, natD); try { if (pos != null) el.setSelectionRange(pos, pos) } catch (_) { } }, true);
/* Indian commas while typing in money boxes (data-money) */
const inGroup = d => d.length > 3 ? d.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + d.slice(-3) : d;
const fmtMoneyStr = v => { let s = String(v == null ? '' : v).replace(/[^\d.]/g, ''); const k = s.indexOf('.'); if (k >= 0) s = s.slice(0, k + 1) + s.slice(k + 1).replace(/\./g, '').slice(0, 2); const [a, b] = s.split('.'); const ip = (a || '').replace(/^0+(?=\d)/, '').slice(0, 10); return inGroup(ip) + (b !== undefined ? '.' + b : '') };
document.addEventListener('input', e => { const el = e.target; if (!el || !el.matches || !el.matches('input[data-money]')) return; const pos = el.selectionStart == null ? el.value.length : el.selectionStart; const before = el.value.slice(0, pos).replace(/[^\d.]/g, '').length; const nv = fmtMoneyStr(el.value); if (nv === el.value) return; el.value = nv; let n = 0, c = 0; while (c < nv.length && n < before) { if (/[\d.]/.test(nv[c])) n++; c++ } try { el.setSelectionRange(c, c) } catch (_) { } });
const monName = m => { const [y, mm] = m.split('-').map(Number); return `${t('months_')[mm - 1]} ${y}` };
const shiftMonth = (m, k) => { const [y, mm] = m.split('-').map(Number); const d = new Date(y, mm - 1 + k, 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}` };
const dayLabel = iso => { if (iso === today()) return t('today'); const y = new Date(); y.setDate(y.getDate() - 1); if (iso === isoOf(y)) return t('yesterday'); const [Y, M, D] = iso.split('-').map(Number); return `${D} ${t('months_')[M - 1]}${Y !== new Date().getFullYear() ? ' ' + Y : ''}` };

/* categories (emoji + colour) */
const CATS = [['kirana', '🛒', '#FFE3C2'], ['veg', '🥕', '#DDF5E1'], ['milk', '🥛', '#E6F0FF'], ['gas', '🔥', '#FFE0DA'], ['power', '💡', '#FFF4BF'], ['phone', '📱', '#E5E3FF'], ['rent', '🏠', '#E0F2F1'], ['help', '🧹', '#F5E6D8'], ['school', '🎒', '#E3EEFF'], ['medical', '💊', '#FFE1EA'], ['travel', '⛽', '#E1F3F8'], ['clothes', '👗', '#F7E1FF'], ['festival', '🪔', '#FFE9C7'], ['temple', '🛕', '#FFF0D9'], ['eatout', '🍛', '#FFE6D5'], ['home', '🧺', '#EAF2DC'], ['emi', '🏦', '#E2E8F0'], ['savings', '🐷', '#FFE0EC'], ['fun', '🎬', '#FFE4F2'], ['invest', '📈', '#E0F5EC'], ['other', '✨', '#EEEEEE']];
const OTHER = CATS[CATS.length - 1];
const ICATS = [['salary', '💼', '#DDF5E7'], ['business', '🏪', '#E3F2FF'], ['rentin', '🔑', '#FFF2CC'], ['gift', '🎁', '#FFE3EE'], ['iother', '💰', '#E8F5E0']];
/* her own spend categories (fm_mycats): [{id:'u_xxx', name, emoji}] */
const MYEMO = ['📚', '🐶', '🏋️', '🎮', '🎨', '💇', '🍼', '🚗', '🎂', '🧴', '🔧', '📦'], MYMAX = 12;
const myCats = () => store.get('mycats', []).filter(c => c && /^u_[a-z0-9]{4,24}$/.test(c.id));
const spCats = () => CATS.slice(0, -1).concat(myCats().map(c => [c.id, c.emoji || '📦', '#EFE8FF']), [OTHER]);
const catInfo = (id, inc) => (inc ? ICATS : spCats()).find(c => c[0] === id) || (inc ? ICATS[4] : OTHER);
const catName = (id, inc) => { if (!inc && /^u_/.test(id || '')) { const c = myCats().find(x => x.id === id); return c ? c.name : t('cats').other } return (inc ? t('icats') : t('cats'))[id] || (inc ? t('icats')[ICATS[4][0]] : t('cats').other) };
function addMyCat(name, emoji) {
  name = String(name || '').trim().replace(/\s+/g, ' ').slice(0, 20); if (!name) { toast(t('needName')); return null }
  const L = myCats(); if (L.length >= MYMAX) { toast(t('catMax')); return null }
  const low = name.toLowerCase(); if (spCats().some(c => catName(c[0]).toLowerCase() === low)) { toast(t('catSame')); return null }
  const c = { id: 'u_' + uid(), name, emoji: MYEMO.includes(emoji) ? emoji : '📦' }; L.push(c); store.set('mycats', L); return c;
}
const catUsed = id => D.entries().some(e => e.cat === id) || D.bills().some(b => b.cat === id);
const COLORS = ['#0E7C7B', '#F4A51C', '#E25A7A', '#6A3FA0', '#2F80ED', '#1E9E62', '#EB6B2F', '#8E6C3A', '#9AA5B1'];

/* data */
const arrO = v => Array.isArray(v) ? v.filter(x => x && typeof x === 'object' && !Array.isArray(x)) : [], objO = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
const okN = v => typeof v === 'number' && Number.isFinite(v) && v > 0; /* run 47: read-time guard - an amount that is not a real number (data changed outside the app after start) is skipped, never drawn as NaN */
const D = {
  entries: () => arrO(store.get('entries', [])).filter(e => okN(e.amt) && typeof e.date === 'string'), budgets: () => objO(store.get('budgets', {})), goals: () => arrO(store.get('goals', [])).filter(g => okN(g.target) && (g.saved == null || Number.isFinite(g.saved))), bills: () => arrO(store.get('bills', [])).filter(b => okN(b.amt)), meta: () => objO(store.get('meta', {})),
  monthEntries(m) { return D.entries().filter(e => ym(e.date) === m) },
  totals(m) { const L = D.monthEntries(m); let sp = 0, inc = 0; const by = {}; L.forEach(e => { if (e.type === 'in') inc += e.amt; else { sp += e.amt; by[e.cat] = (by[e.cat] || 0) + e.amt } }); return { sp, inc, by, n: L.length } },
  budgetFor(m) { const B = D.budgets(); return B[m] || null },
  fests: () => arrO(store.get('fest', [])).filter(f => okN(f.amt) && typeof f.id === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(f.from || '') && /^\d{4}-\d{2}-\d{2}$/.test(f.to || '') && f.to >= f.from)
};
/* run 50: festival budgets - one-off budget for Diwali, a wedding, a trip; spends are normal entries tagged ev = festival id */
const FPRE = [['diwali', '🪔'], ['dasara', '🐘'], ['ugadi', '🌿'], ['sankranti', '🪁'], ['ganesha', '🌺'], ['wedding', '💍'], ['birthday', '🎂'], ['trip', '✈️'], ['other', '🎉']], FEMO = FPRE.map(x => x[1]), FMAX = 8, FDAYS = 92;
let festMap = null; const festById = id => { if (!id) return null; if (!festMap) festMap = new Map(D.fests().map(f => [f.id, f])); return festMap.get(id) || null };

/* toast, sheet, confirm */
let toastT;
/* run 76: with a sheet open, the toast sits just above the sheet (or at the top if the sheet is tall) so it never covers the PIN box or the question being asked */
function tPos() { const el = $('#toast'), s = $('#sheet'); if (s.hidden) { el.style.top = el.style.bottom = ''; return } const top = s.getBoundingClientRect().top, h = el.offsetHeight || 48; if (top >= h + 16) { el.style.top = ''; el.style.bottom = Math.round(innerHeight - top + 8) + 'px' } else { el.style.bottom = 'auto'; el.style.top = 'calc(8px + env(safe-area-inset-top))' } }
function toast(msg) { if (Date.now() - fullAt < 6000) return; const el = $('#toast'); el.textContent = msg; el.dataset.w = ['needName', 'needAmount', 'amtMax', 'emiMore'].some(k => t(k) === msg) ? '1' : ''; el.classList.remove('act'); el.classList.add('show'); tPos(); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2600) }
function toastUndo(msg, fn) { if (Date.now() - fullAt < 6000) return; const el = $('#toast'); el.textContent = msg + ' '; el.dataset.w = ''; const b = document.createElement('button'); b.type = 'button'; b.className = 'undo'; b.id = 'undoB'; b.textContent = t('undo'); b.onclick = () => { clearTimeout(toastT); el.classList.remove('show', 'act'); fn() }; el.appendChild(b); el.classList.add('show', 'act'); tPos(); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show', 'act'), 5000) }
/* run 78: a 'please type a name/amount' warning goes away once she types, saves or moves on - it no longer stays over the next screen */
function warnOff() { const el = $('#toast'); if (el.dataset.w === '1' && el.classList.contains('show')) { clearTimeout(toastT); el.classList.remove('show'); el.dataset.w = '' } }
document.addEventListener('input', e => { if (e.target && e.target.matches && e.target.matches('input,textarea,select')) warnOff() }, true);
/* run 99: Undo after a delete - the same record goes back to its place (never twice) */
function putBack(key, rec, at) { const L = store.get(key, []); if (L.some(x => x && x.id === rec.id)) return false; L.splice(Math.min(at, L.length), 0, rec); return store.set(key, L) }
let askedPersist = false;
function keepSafe() { if (askedPersist) return; askedPersist = true; try { if (navigator.storage && navigator.storage.persist) navigator.storage.persisted().then(p => p || navigator.storage.persist()).catch(() => {}) } catch (e) {} }
/* run 87: phone Back button while a sheet is open used to leave the screen (Add bill sheet -> Back = went to the previous screen). Opening a sheet now adds one history step; Back closes just the sheet. A leftover step is skipped on the next Back. */
let shPush = false, skipA = ''; try { if (history.state && history.state.fmSheet) skipA = location.hash || '#' } catch (x) {}
/* run 87: keyboard / screen-reader help for sheets: named by its heading, focus moves in and returns, Tab stays inside, Esc closes (desktop). Phone typing is untouched (no input is focused for her). */
let shPrev = null;
function sheet(html, onMount) { const s = $('#sheet'); const opening = s.hidden; if (opening) { shPrev = document.activeElement; try { history.pushState({ fmSheet: 1 }, ''); shPush = true } catch (x) {} } s.innerHTML = '<div class="grab"></div>' + html; s.hidden = false; $('#sheetBg').hidden = false; s.scrollTop = 0; onMount && onMount(s); tPos(); try { const h = s.querySelector('h3'); if (h) { h.id = 'shT'; s.setAttribute('aria-labelledby', 'shT') } else s.removeAttribute('aria-labelledby'); s.tabIndex = -1; if (!s.contains(document.activeElement)) s.focus({ preventScroll: true }) } catch (x) {} return s }
function closeSheet() { try { const f = shPrev; shPrev = null; if (!$('#sheet').hidden && f && f !== document.body && document.contains(f) && !/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)) setTimeout(() => { try { f.focus({ preventScroll: true }) } catch (x) {} }, 0) } catch (x) {} if (shPush) { shPush = false; skipA = location.hash || '#' } warnOff(); $('#sheet').hidden = true; $('#sheetBg').hidden = true; $('#sheet').innerHTML = ''; tPos() }
function ask(msg, yesLabel, danger) { return new Promise(res => { sheet(`<h3 style="margin-bottom:10px">${esc(msg)}</h3><div class="btns"><button class="btn line" id="aN" type="button">${esc(t('no'))}</button><button class="btn ${danger ? 'red' : ''}" id="aY" type="button">${esc(yesLabel || t('yes'))}</button></div>`, s => { s.querySelector('#aN').onclick = () => { closeSheet(); res(false) }; s.querySelector('#aY').onclick = () => { closeSheet(); res(true) } }) }) }
$('#sheetBg').onclick = closeSheet;
const kbMark = () => { try { document.querySelectorAll('#view .tap:not([tabindex])').forEach(x => { x.tabIndex = 0; x.setAttribute('role', 'button') }) } catch (x) {} };
try { const vw = document.getElementById('view'); if (vw && window.MutationObserver) new MutationObserver(kbMark).observe(vw, { childList: true, subtree: true }) } catch (x) {}
document.addEventListener('keydown', e => { try { const sh = $('#sheet'), tg = e.target; if ((e.key === 'Enter' || e.key === ' ') && tg && tg.classList && tg.classList.contains('tap') && tg.getAttribute('role') === 'button' && !e.isComposing) { e.preventDefault(); tg.click(); return } if (e.key === 'Enter' && !e.isComposing && !e.defaultPrevented && sh && !sh.hidden && tg && tg.tagName === 'INPUT' && sh.contains(tg) && !/^(button|submit|checkbox|radio|file|range|color)$/.test(tg.type)) { const pb = sh.querySelectorAll('.btns .btn.gold'); if (pb.length === 1 && !pb[0].disabled && pb[0].offsetParent) { e.preventDefault(); pb[0].click() } return } if (e.key === 'Escape') { const g = $('#guide'); if (g && !g.hidden) { g.hidden = true; return } if (sh && !sh.hidden) { e.preventDefault(); closeSheet() } return } if (e.key === 'Tab' && sh && !sh.hidden) { const f = [...sh.querySelectorAll('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(x => !x.disabled && x.offsetParent); if (!f.length) return; const a = document.activeElement, i = f.indexOf(a); if (e.shiftKey && (i <= 0)) { e.preventDefault(); f[f.length - 1].focus() } else if (!e.shiftKey && (i === f.length - 1 || i < 0 && !sh.contains(a))) { e.preventDefault(); f[0].focus() } } } catch (x) {} });

/* ---------- views ---------- */
const V = {};
let cur = 'home', monthSel = ym(today());

function heroArt() {
  return `<svg class="art" viewBox="0 0 150 120" aria-hidden="true">
  <ellipse cx="88" cy="112" rx="60" ry="7" fill="rgba(0,0,0,.18)"/>
  <path d="M40 60 L80 30 L120 60 V108 H40 Z" fill="#FFF3DC"/><path d="M33 63 L80 25 L127 63" fill="none" stroke="#F4A51C" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="70" y="78" width="20" height="30" rx="3" fill="#E9A23B"/><rect x="48" y="70" width="16" height="14" rx="2" fill="#7FD3CB"/><rect x="96" y="70" width="16" height="14" rx="2" fill="#7FD3CB"/>
  <g transform="translate(96 74)"><ellipse cx="22" cy="22" rx="24" ry="19" fill="#FF8FB1"/><circle cx="42" cy="18" r="8" fill="#FF8FB1"/><circle cx="44" cy="18" r="2" fill="#B23A62"/><rect x="8" y="36" width="7" height="8" rx="2" fill="#E5739A"/><rect x="28" y="36" width="7" height="8" rx="2" fill="#E5739A"/><rect x="15" y="4" width="14" height="4" rx="2" fill="#B23A62"/><circle cx="34" cy="14" r="2" fill="#4a1a2a"/></g>
  <g><circle cx="22" cy="100" r="11" fill="#FFC94A" stroke="#D18B00" stroke-width="2"/><text x="22" y="105" font-size="13" text-anchor="middle" fill="#8a5a00" font-weight="800">₹</text>
  <circle cx="30" cy="84" r="9" fill="#FFD66B" stroke="#D18B00" stroke-width="2"/><text x="30" y="88" font-size="11" text-anchor="middle" fill="#8a5a00" font-weight="800">₹</text></g>
  <path d="M132 20 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#FFE08A"/><path d="M18 30 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#FFE08A" opacity=".8"/></svg>`;
}

function rowEntry(e) {
  const inc = e.type === 'in', c = catInfo(e.cat, inc);
  return `<div class="row tap" data-eid="${esc(e.id)}"><div class="ci" style="background:${c[2]}">${c[1]}</div><div class="tx"><b>${esc(e.note || catName(e.cat, inc))}</b><small>${esc(e.note ? catName(e.cat, inc) + ' · ' : '')}${esc(dayLabel(e.date))}${e.pay ? ' · ' + esc(t(e.pay)) : ''}${!inc && festById(e.ev) ? `<span class="evtag"> · ${esc(festById(e.ev).emo)} ${esc(festById(e.ev).name)}</span>` : ''}</small></div><div class="am ${inc ? 'inamt' : ''}">${inc ? '+' : ''}${rupee(e.amt)}</div></div>`;
}
function bindEntryRows(root) { root.querySelectorAll('[data-eid]').forEach(r => r.onclick = () => openEntry(r.dataset.eid)) }

function dueChip(iso) {
  const d = C.daysBetween(today(), iso);
  if (d < 0) return `<span class="due late">${esc(t('overdue', -d))}</span>`;
  if (d === 0) return `<span class="due today">${esc(t('dueToday'))}</span>`;
  return `<span class="due ${d <= 7 ? 'soon' : 'later'}">${esc(t('dueIn', d))}</span>`;
}
function billDue(b) { if (b && b.gl) { const g = D.goals().find(x => x && x.id === b.gl); if (g && ((Number(g.saved) || 0) >= (Number(g.target) || 0) || (g.due && today() > g.due))) return null } return C.nextDue(b, today()) } /* run 40: goal reminder ends when the goal is reached */
function emiInfo(b) { if (!b.emi || !(b.emi.total > 0)) return ''; const left = Math.max(0, b.emi.total - (b.emi.paid || 0)); return ' · ' + (left ? t('emiLeft', left) : t('emiAll')) /* run 99: a finished loan said '0 EMIs left' */ }

/* Stage B2: Home overview — Week / Month / Year, income vs spending bars, savings %, goals total, money health */
let dashP = 'm';
const sumRange = (from, to) => D.entries().reduce((a, e) => { if (e.date >= from && e.date <= to) { if (e.type === 'in') a.inc += e.amt; else a.sp += e.amt } return a }, { inc: 0, sp: 0 });
const addDays = (iso, k) => { const d = new Date(iso + 'T00:00:00'); d.setDate(d.getDate() + k); return isoOf(d) };
const monEnd = m => { const [y, mm] = m.split('-').map(Number); return isoOf(new Date(y, mm, 0)) };
function dashData(p) {
  const td = today(), M = t('monS');
  if (p === 'w') {
    const ws = C.weekStart(td);
    const bars = [-21, -14, -7, 0].map(k => { const s = addDays(ws, k), e = addDays(s, 6), d = s.split('-').map(Number); return Object.assign({ l: `${d[2]} ${M[d[1] - 1]}`, cur: k === 0 }, sumRange(s, e)) });
    return { title: t('perWeek'), cur: sumRange(ws, td), bars };
  }
  if (p === 'y') {
    const y = td.slice(0, 4);
    const bars = Array.from({ length: 12 }, (_, i) => { const m = `${y}-${pad(i + 1)}`; return Object.assign({ l: i % 3 === 0 ? M[i] : '', cur: m === ym(td) }, sumRange(m + '-01', monEnd(m))) });
    return { title: `${t('perYear')} · ${y}`, cur: sumRange(y + '-01-01', y + '-12-31'), bars };
  }
  const m = ym(td);
  const bars = [-5, -4, -3, -2, -1, 0].map(k => { const mm = shiftMonth(m, k); return Object.assign({ l: M[Number(mm.slice(5)) - 1], cur: k === 0 }, sumRange(mm + '-01', monEnd(mm))) });
  return { title: `${t('perMonth_')} · ${monName(m)}`, cur: sumRange(m + '-01', monEnd(m)), bars };
}
function healthNow() {
  const m = ym(today()), T = D.totals(m), B = D.budgetFor(m), btot = B ? Object.values(B).reduce((a, b) => a + (Number(b) || 0), 0) : 0;
  const late = D.bills().map(billDue).filter(d => d && C.daysBetween(today(), d) < 0).length, G = D.goals();
  return { n: T.n, h: C.healthScore({ inc: T.inc, sp: T.sp, budget: btot, late, goals: G.length, goalSaved: G.reduce((a, g) => a + (Number(g.saved) || 0), 0) }) };
}
const HCOL = ['var(--over)', '#B36B00', 'var(--teal2)', 'var(--ok)'], HRING = ['#D6453D', '#E8A000', '#0E7C7B', '#1E9E62'];
function dashCard() {
  const d = dashData(dashP), c = d.cur, sv = c.inc - c.sp, pct = C.savePct(c.inc, c.sp);
  const mx = Math.max(1, ...d.bars.map(b => Math.max(b.inc, b.sp))), hgt = v => v > 0 ? Math.max(3, Math.round(v / mx * 100)) : 0;
  const any = d.bars.some(b => b.inc || b.sp), G = D.goals(), gTot = G.reduce((a, g) => a + (Number(g.saved) || 0), 0), H = healthNow();
  // no income in this period: no saved/spent-more row (a salary-less week is normal); month/year ask for income, week says nothing
  const pctLine = pct == null ? (dashP === 'w' ? '' : `<div class="dpct mute" id="dPct">${esc(t('noIncPct'))}</div>`) : pct >= 0 ? `<div class="dpct" id="dPct"><div class="pm"><i style="width:${Math.min(100, pct)}%"></i></div><span>${esc(t('savePctL', pct))}</span></div>` : `<div class="dpct neg" id="dPct"><span>${esc(t('overPctL', -pct))}</span></div>`;
  return `<div class="card dash" id="dash"><h2>📊 <span class="sp">${esc(t('dashTitle'))}</span></h2>
  <div class="seg dseg" id="dSeg" role="tablist">${[['w', 'pWeek'], ['m', 'pMonth'], ['y', 'pYear']].map(([k, w]) => `<button type="button" role="tab" data-p="${k}" class="${dashP === k ? 'on' : ''}" aria-selected="${dashP === k}">${esc(t(w))}</button>`).join('')}</div>
  <div class="dper" id="dPer">${esc(d.title)}</div>
  <div class="dsum"><div><span class="dot di"></span><span class="k">${esc(t('income'))}</span><b id="dInc">${rupee(c.inc)}</b></div><div><span class="dot ds"></span><span class="k">${esc(t('spent'))}</span><b id="dSp">${rupee(c.sp)}</b></div>
  ${c.inc > 0 ? `<div class="${sv < 0 ? 'neg' : 'pos'}"><span class="dot dv"></span><span class="k">${esc(sv < 0 ? t('overAmt') : t('savedAmt'))}</span><b id="dSv">${rupee(Math.abs(sv))}</b></div>` : ''}</div>
  ${pctLine}
  ${any ? `<div class="ivb" id="dBars" role="img" aria-label="${esc(t('chartLbl'))}"><div class="lg"><span><i class="di"></i>${esc(t('income'))}</span><span><i class="ds"></i>${esc(t('spent'))}</span></div><div class="cols${d.bars.length > 6 ? ' many' : ''}">${d.bars.map(b => `<div class="col${b.cur ? ' cur' : ''}"><div class="pr"><i class="di" style="height:${hgt(b.inc)}%"></i><i class="ds" style="height:${hgt(b.sp)}%"></i></div><small>${esc(b.l)}</small></div>`).join('')}</div></div>` : `<div class="empty sm" id="dBars">${esc(t('noDash'))}</div>`}
  ${G.length ? `<div class="dgoal" id="dGoal"><span class="e">🐷</span><span>${esc(t('inGoals', rupee(gTot)))}</span></div>` : ''}
  ${H.n ? `<button class="health" id="hBtn" type="button"><span class="hr">${ring(H.h.score / 100, HRING[H.h.level])}<b id="hScore">${H.h.score}</b></span><span class="tx"><b>${esc(t('healthTitle'))}: <em id="hLvl" style="color:${HCOL[H.h.level]}">${esc(t('healthLv')[H.h.level])}</em></b><small>${esc(t('healthSub'))}</small></span><span class="arr">›</span></button>`
        : `<div class="health off" id="hBtn"><span class="hr">❤️</span><span class="tx"><b>${esc(t('healthTitle'))}</b><small>${esc(t('healthEmpty'))}</small></span></div>`}
  </div>`;
}
function healthSheet() {
  const H = healthNow().h, P = t('hParts'), TP = t('hTips');
  sheet(`<h3>❤️ ${esc(t('healthTitle'))}</h3><div class="hbig"><span class="hr">${ring(H.score / 100, HRING[H.level])}<b>${H.score}</b></span><div><b class="lv" style="color:${HCOL[H.level]}">${esc(t('healthLv')[H.level])}</b><small>${H.score} / 100</small></div></div>
  <div class="hparts"><div class="hh">${esc(t('howCount'))}</div>${H.parts.map(x => `<div class="hp" data-hk="${x.k}"><div class="t"><b>${esc(P[x.k])}</b><span>${x.p} / 25</span></div><div class="pm"><i style="width:${x.p * 4}%;background:${x.p >= 25 ? 'var(--ok)' : x.p > 0 ? 'var(--warn)' : 'var(--over)'}"></i></div><small>${x.tip ? '💡 ' + esc(TP[x.tip]) : '✔ ' + esc(TP.ok)}</small></div>`).join('')}</div>
  <p class="note" id="hNote">ℹ️ ${esc(t('notCredit'))}</p><div class="btns"><button class="btn gold" id="hOk" type="button">${esc(t('gOk'))}</button></div>`, s => { s.querySelector('#hOk').onclick = closeSheet });
}
function dashMount(r) {
  const box = r.querySelector('#dash'); if (!box) return;
  box.querySelectorAll('#dSeg button').forEach(b => b.onclick = () => { dashP = b.dataset.p; box.outerHTML = dashCard(); dashMount(r) });
  const h = box.querySelector('button#hBtn'); if (h) h.onclick = healthSheet;
}

/* run 35: gentle in-app evening nudge when nothing is noted today (no notifications). Shown from 5 pm, only for people who already use the app (3+ own entries). */
const nsdList = () => { const v = D.meta().nsd; return Array.isArray(v) ? Array.from(new Set(v.filter(x => typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x) && isoOf(new Date(x + 'T00:00:00')) === x))).sort().slice(-60) : [] }; /* newest 60, oldest first */
function streakTo(E, iso) { /* days in a row ending at iso that have an own entry or a 'no spends' mark; only looks at the last 400 days */
  const from = addDays(iso, -400), S = new Set(nsdList()); E.forEach(e => { if (!e.sample && typeof e.date === 'string' && e.date > from && e.date <= iso) S.add(e.date) });
  let n = 0, d = iso; while (S.has(d) && n < 400) { n++; d = addDays(d, -1) } return n }
let nudgeKey = '';
const nudgeState = () => today() + (new Date().getHours() >= 17 ? 'e' : 'm');
function nudgeCard() {
  nudgeKey = nudgeState(); const td = today(); if (new Date().getHours() < 17) return '';
  const E = D.entries(); let own = 0, done = false; for (const e of E) { if (e.sample) continue; own++; if (e.date === td) { done = true; break } }
  if (done || own < 3 || nsdList().includes(td)) return '';
  const st = streakTo(E, addDays(td, -1));
  return `<div class="nudge" id="nudge"><div class="nt"><span class="e">📝</span><span><b>${esc(t('nudgeT'))}</b><small>${esc(t('nudgeTx'))}</small></span></div>${st >= 2 ? `<div class="nst" id="nudgeSt">🔥 ${esc(t('streakN', st))}</div>` : ''}<div class="nb"><a class="btn sm" href="#add" id="nudgeAdd">➖ ${esc(t('qSpend'))}</a><button class="btn line sm" type="button" id="nudgeNone">✔ ${esc(t('nudgeNone'))}</button></div></div>`;
}
/* app reopened from the background later (e.g. after 5 pm or the next day): redraw Home so the card is right */
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && cur === 'home' && $('#sheet').hidden && nudgeKey && nudgeKey !== nudgeState()) render() });
function markNoSpend() { const td = today(), m = D.meta(); m.nsd = nsdList().filter(x => x !== td).concat(td).slice(-60); if (!store.set('meta', m)) return; const n = streakTo(D.entries(), td); toast(n >= 2 ? t('nudgeOkN', n) : t('nudgeOk')); render() }
/* run 36: month-end check card on Home (last 3 days of the month; in-app only). Shows saved so far / budget left; one tap puts the savings in a goal. */
const meAmt = sv => sv >= 100 ? Math.floor(sv / 100) * 100 : Math.floor(sv);
function monthEndCard() {
  const td = today(), m = ym(td), n = C.daysBetween(td, monEnd(m)); if (n > 2 || n < 0 || D.meta().meh === m) return '';
  let own = 0; for (const e of D.entries()) if (!e.sample && typeof e.date === 'string' && e.date.slice(0, 7) === m) own++;
  if (own < 3) return '';
  const T = D.totals(m), B = D.budgetFor(m), btot = B ? Object.values(B).reduce((a, b) => a + (Number(b) || 0), 0) : 0, sv = T.inc - T.sp, put = T.inc > 0 ? meAmt(sv) : 0;
  const L = []; if (T.inc > 0) L.push(sv >= 0 ? ['ok', t('meSaved', rupee(sv))] : ['bad', t('meOver', rupee(-sv))]);
  if (btot) L.push(T.sp <= btot ? ['ok', t('meBud', rupee(btot - T.sp))] : ['bad', t('meBudOver', rupee(T.sp - btot))]);
  const open = D.goals().filter(g => (Number(g.saved) || 0) < (Number(g.target) || 0));
  return `<div class="mend" id="mEnd"><button class="mx" type="button" id="mEndX" aria-label="${esc(t('meHide'))}" title="${esc(t('meHide'))}">✕</button><div class="nt"><span class="e">🗓️</span><span><b id="mEndT">${esc(t('meT', t('months_')[Number(m.slice(5)) - 1], n))}</b><small>${esc(t('meTx'))}</small></span></div>
  ${L.length ? `<ul class="ml" id="mEndL">${L.map(x => `<li class="${x[0]}">${x[0] === 'ok' ? '✔' : '⚠️'} ${esc(x[1])}</li>`).join('')}</ul>` : ''}
  <div class="nb">${put >= 1 && open.length ? `<button class="btn gold sm" type="button" id="mEndG" data-amt="${put}">🐷 ${esc(t('meGoal', rupee(put)))}</button>` : ''}<a class="btn line sm" href="#report" id="mEndR">📈 ${esc(t('meRep'))}</a></div></div>`;
}
function meHide() { const m = D.meta(); m.meh = ym(today()); return store.set('meta', m) }
function meGoal(amt) {
  const open = D.goals().filter(g => (Number(g.saved) || 0) < (Number(g.target) || 0)); if (!open.length) return;
  const done = (g, a) => { meHide(); toast(t('meDone', rupee(a), g.name)) };
  if (open.length === 1) return goalMoney(open[0].id, amt, done);
  sheet(`<h3>${esc(t('mePick'))}</h3><div class="mpick" id="mPick">${open.map(g => `<button class="mi" type="button" data-mg="${esc(g.id)}"><span class="ci c3">${esc(g.emoji || '🎯')}</span><span class="tx">${esc(g.name)}<small>${rupee(g.saved)} / ${rupee(g.target)}</small></span><span class="arr">›</span></button>`).join('')}</div>`, s => s.querySelectorAll('[data-mg]').forEach(b => b.onclick = () => goalMoney(b.dataset.mg, amt, done)));
}
/* run 37: 'Every month' helper on Home. Spends/income she noted once in each of the last 2 months with the same category + amount
   (rent, maid, milk bill, salary...) are offered again from the day of the month she added them last time; one tap adds it for today (Undo). In-app only. */
const rgKey = e => e.type + '|' + e.cat + '|' + Number(e.amt);
const rgDay = (iso) => { const d = Number(iso.slice(8)); return d >= 28 && d === Number(monEnd(iso.slice(0, 7)).slice(8)) ? 31 : d }; /* month's last day counts as 31 */
function rgList() {
  const td = today(), m = ym(td), p1 = shiftMonth(m, -1), p2 = shiftMonth(m, -2), day = Number(td.slice(8)), dim = Number(monEnd(m).slice(8));
  if (D.meta().rgh === m) return [];
  const A = {}, B = {}, cur = [];
  for (const e of D.entries()) {
    if (!e || e.sample || typeof e.date !== 'string' || !(Number(e.amt) > 0) || (e.type !== 'sp' && e.type !== 'in')) continue;
    const mm = e.date.slice(0, 7);
    if (mm === p1) (A[rgKey(e)] = A[rgKey(e)] || []).push(e); else if (mm === p2) (B[rgKey(e)] = B[rgKey(e)] || []).push(e); else if (mm === m) cur.push(e);
  }
  const bills = D.bills(), n1 = {}; for (const k in A) { const c = k.slice(0, k.lastIndexOf('|')); n1[c] = (n1[c] || 0) + A[k].length }
  const out = [];
  for (const k in A) {
    if (A[k].length !== 1 || !B[k] || B[k].length !== 1) continue; /* once a month, both months: not daily/weekly things */
    const e = A[k][0], f = B[k][0], usual = Number(e.date.slice(8)), en = String(e.note || '').trim(), fn = String(f.note || '').trim();
    if (!(en && en === fn) && (Math.abs(rgDay(e.date) - rgDay(f.date)) > 5 || n1[e.type + '|' + e.cat] >= 4)) continue; /* same note, or about the same day both months in a not-busy category */
    if (day < Math.min(usual, dim)) continue; /* not due yet this month */
    if (e.type === 'sp' && bills.some(b => b && b.repeat === 'monthly' && (b.rg === k || (b.cat === e.cat && (Number(b.amt) === Number(e.amt) || String(b.rg || '').startsWith('sp|' + e.cat + '|')))))) continue; /* bills screen already reminds */
    if (cur.some(x => x.type === e.type && x.cat === e.cat && Number(x.amt) >= e.amt * 0.8 && Number(x.amt) <= e.amt * 1.25 && (!en || String(x.note || '').trim() === en))) continue; /* already noted this month (maybe a new amount) */
    out.push({ type: e.type, cat: e.cat, amt: Number(e.amt), pay: e.pay || '', note: typeof e.note === 'string' ? e.note.slice(0, 60) : '', last: e.date, usual });
  }
  return out.sort((a, b) => a.usual - b.usual || b.amt - a.amt).slice(0, 4);
}
function regularsCard() {
  const rgShown = rgList(); if (!rgShown.length) return '';
  return `<div class="regs" id="rg"><button class="mx" type="button" id="rgX" aria-label="${esc(t('rgHide'))}" title="${esc(t('rgHide'))}">✕</button><div class="nt"><span class="e">🔁</span><span><b id="rgT">${esc(t('rgT'))}</b><small>${esc(t(rgShown.some(r => r.type === 'sp') ? 'rgTx2' : 'rgTx'))}</small></span></div>
  <div class="rl" id="rgL">${rgShown.map(r => { const inc = r.type === 'in', nm = catName(r.cat, inc); return `<div class="ri${inc ? ' inc' : ''}"><span class="ci" style="background:${catInfo(r.cat, inc)[2]}" aria-hidden="true">${esc(catInfo(r.cat, inc)[1])}</span><span class="tx"><b>${esc(r.note && r.note !== nm ? r.note : nm)}</b><small>${inc ? '+' : ''}${rupee(r.amt, true)} · ${esc(t('rgLast', dayLabel(r.last)))}</small></span><span class="rb"><button class="btn sm" type="button" data-rg="${esc(rgKey(r))}" aria-label="${esc(t('rgAddL', r.note || nm, rupee(r.amt, true)))}">➕ ${esc(t('rgAdd'))}</button>${inc ? '' : `<button class="btn sm line" type="button" data-rgb="${esc(rgKey(r))}" aria-label="${esc(t('rgBillL', r.note || nm))}">🔔 ${esc(t('rgBill'))}</button>`}</span></div>` }).join('')}</div></div>`;
}
function rgAdd(k) {
  const r = rgList().find(x => rgKey(x) === k); if (!r) { render(); return } /* looked up again: a double tap or a new day never adds the wrong one */ const nm = r.note || catName(r.cat, r.type === 'in');
  const L = D.entries(), rec = { id: uid(), at: Date.now(), type: r.type, amt: r.amt, cat: r.cat, pay: r.pay, date: today(), note: r.note };
  L.push(rec); if (!store.set('entries', L)) return; keepSafe();
  render(); toastUndo(t('rgDone', nm, rupee(r.amt, true)), () => { store.set('entries', D.entries().filter(x => x.id !== rec.id)); toast(t('undone')); render() });
}
function rgHide() { const m = D.meta(); m.rgh = ym(today()); return store.set('meta', m) }
/* run 38: 'Remind' on an every-month spend opens the bill form already filled (name, amount, usual day, category); this month's due day is kept so an unpaid one shows as due/late in Bills */
function rgBill(k) {
  const r = rgList().find(x => rgKey(x) === k && x.type === 'sp'); if (!r) { render(); return }
  billForm(null, { name: (r.note.trim() || catName(r.cat)).slice(0, 40), amt: r.amt, repeat: 'monthly', day: Math.min(31, Math.max(1, r.usual)), date: today(), cat: r.cat, emi: null, rg: k });
}
/* run 64: Home 'same days last month' line - spends from the 1st to today vs the same days last month (day clamped to last month's end).
   Same thresholds + reviewed words as the coach tips tUp/tDown; hidden when last month has no spends in those days or this month has none. Tap = Report. */
function paceData() {
  const td = today(), m = ym(td), pm = shiftMonth(m, -1), d = Number(td.slice(8)), pd = Math.min(d, Number(monEnd(pm).slice(8)));
  let sp = 0, lm = 0, n = 0;
  for (const e of D.entries()) { if (e.type === 'in') continue; const mm = e.date.slice(0, 7), dd = Number(e.date.slice(8)); if (mm === m && e.date <= td) { sp += e.amt; n++ } else if (mm === pm && dd <= pd) lm += e.amt }
  if (!(lm > 0) || !n) return null; const diff = sp - lm;
  const k = diff > Math.max(500, lm * 0.2) ? 'tUp' : -diff > Math.max(500, lm * 0.1) ? 'tDown' : '';
  return k ? { k, amt: Math.round(Math.abs(diff)), sp, lm, d, pd, m, pm } : null;
}
function paceLine() {
  const P = paceData(); if (!P) return ''; const M = t('months_'), up = P.k === 'tUp';
  return `<a class="pace ${up ? 'up' : 'down'}" id="pace" href="#report"><span class="e">${up ? '📈' : '👏'}</span><span class="tx"><b id="paceT">${esc(t(P.k, rupee(P.amt)))}</b><small id="paceS"><span>${esc(M[Number(P.m.slice(5)) - 1])} 1–${P.d}: ${rupee(P.sp)}</span> · <span>${esc(M[Number(P.pm.slice(5)) - 1])} 1–${P.pd}: ${rupee(P.lm)}</span></small></span><span class="arr">›</span></a>`;
}
V.home = () => {
  const m = ym(today()), T = D.totals(m), B = D.budgetFor(m), btot = B ? Object.values(B).reduce((a, b) => a + (Number(b) || 0), 0) : 0;
  const pct = btot ? Math.min(100, Math.round(T.sp / btot * 100)) : 0, lvl = C.budgetLevel(T.sp, btot);
  const planAmt = T.sp - spTo(m, today()).sp; /* run 67: spends dated after today are already inside 'Spent' / budget left - say how much is planned, so it matches the 'same days' line below */
  const leftAmt = btot ? btot - T.sp : T.inc - T.sp;
  const heroAmt = btot ? Math.abs(leftAmt) : (T.inc ? Math.abs(leftAmt) : T.sp), heroNeg = leftAmt < 0 && (btot || T.inc);
  const heroLbl = btot ? (leftAmt < 0 ? t('overBudget') : t('budgetLeft')) : (T.inc ? (leftAmt < 0 ? t('overspent') : t('left')) : t('spent'));
  const pm = shiftMonth(m, -1), PT = D.totals(pm), pmName = t('months_')[Number(pm.slice(5)) - 1];
  const PB = !btot ? D.budgetFor(pm) : null, pbTot = PB ? Object.values(PB).reduce((a, b) => a + (Number(b) || 0), 0) : 0;
  const lastLine = (PT.inc > 0 && PT.n) ? (PT.inc >= PT.sp ? t('lastSaved', pmName, rupee(PT.inc - PT.sp)) : t('lastOver', pmName, rupee(PT.sp - PT.inc))) : '';
  const billBadge = D.bills().map(billDue).filter(d => d && C.daysBetween(today(), d) <= 3).reduce((a, d) => ({ n: a.n + 1, late: a.late || C.daysBetween(today(), d) <= 0 }), { n: 0, late: false });
  const bills = D.bills().map(b => ({ b, due: billDue(b) })).filter(x => x.due && C.daysBetween(today(), x.due) <= 7).sort((a, b) => a.due < b.due ? -1 : 1); /* run 94: Home shows the first HBILLS (late first); the rest via '+N more bills' (17 due bills made Home 3,000 px long) */
  const recent = D.entries().slice().sort((a, b) => (b.date + b.at) > (a.date + a.at) ? 1 : -1).slice(0, 5);
  const meta = D.meta(), E0 = D.entries().filter(e => !e.sample), oldest = E0.reduce((a, e) => Math.min(a, e.at || Date.now()), Date.now()), needBk = E0.length >= 5 && (meta.lastBackup ? (Date.now() - meta.lastBackup) > 14 * 864e5 : (Date.now() - oldest) > 7 * 864e5);
  /* run 87: gentle one-time nudge to put the app on the home screen (after 3 real entries and 2 days of use, never inside the installed app; 'x' or opening the guide hides it for 30 days) */
  /* run 90: on iPhone/iPad, records kept in the browser (not on the home screen) can be cleared by the phone after 7 days without opening the page -> show the card from the first real entry, with an iPhone line, and come back after 7 days (not 30) */
  const inIos = isIOS && !isStandalone(), needIn = !isStandalone() && (inIos ? E0.length >= 1 : E0.length >= 3 && (Date.now() - oldest) > 2 * 864e5) && !(meta.inAt && Date.now() - meta.inAt < (inIos ? 7 : 30) * 864e5);
  return `
  <section class="hero">${heroArt()}
    <div class="hi" role="heading" aria-level="1">${esc(t('hello'))} 🙏</div><div class="mon">${esc(t('thisMonth'))} · ${esc(monName(m))}</div>
    <div class="big${heroNeg ? ' neg' : ''}" id="heroLeft">${rupee(heroAmt)}</div><div class="lbl" id="heroLbl">${esc(heroLbl)}${btot && leftAmt >= 0 ? ' · ' + pct + '% ' + esc(t('ofBudget')) : ''}</div>
    ${btot ? `<div class="bar"><i class="${lvl}" style="width:${pct}%"></i></div>` : (pbTot > 0 ? `<button class="btn sm carry" id="homeCopyB" type="button">📋 ${esc(t('useLastBudget', pmName, rupee(pbTot)))}</button>` : `<div class="hint">${esc(t('noBudget'))} · <a class="hlink" href="#budget">${esc(t('setBudget'))} ›</a></div>`)}
    <div class="row3"><div class="pill"><small>${esc(t('spent'))}</small><b>${rupee(T.sp)}</b></div><div class="pill"><small>${esc(t('income'))}</small><b>${rupee(T.inc)}</b></div></div>
    ${planAmt > 0 ? `<a class="plan" id="heroPlan" href="#entries"><span class="e">📅</span><span>${esc(t('plN', rupee(planAmt)))}</span></a>` : ''}
  </section>
  ${lastLine ? `<div class="lastm"><span class="e">${PT.inc >= PT.sp ? '🐷' : '⚠️'}</span><span id="heroLast">${esc(lastLine)}</span></div>` : ''}
  ${paceLine()}
  ${festHome()}
  ${lnHome()}
  ${monthEndCard()}
  ${regularsCard()}
  ${nudgeCard()}
  ${needBk ? `<button class="banner" id="bkBan" type="button"><span class="e" aria-hidden="true">💾</span><span>${esc(t('backupDue'))}</span></button>` : ''}
  ${!needBk && needIn ? `<div class="banner inb" id="inBan"><button class="inbtn" id="inGo" type="button"><span class="e" aria-hidden="true">📲</span><span>${esc(t(inIos ? 'inNudgeIos' : 'inNudge'))}</span></button><button class="inx" id="inNo" type="button" aria-label="${esc(t('inNot'))}">✕</button></div>` : ''}
  <div class="tiles">
    <a class="tile" href="#add"><span class="ic c1">➖</span>${esc(t('qSpend'))}</a>
    <a class="tile" href="#add/in"><span class="ic c2">➕</span>${esc(t('qIncome'))}</a>
    <a class="tile" href="#bills"${billBadge.n ? ` aria-label="${esc(t('qBills') + ' · ' + t('billsBadge', billBadge.n))}"` : ''}><span class="ic c3">🧾${billBadge.n ? `<i id="billBadge" class="badge ${billBadge.late ? 'late' : 'soon'}">${billBadge.n > 9 ? '9+' : billBadge.n}</i>` : ''}</span>${esc(t('qBills'))}</a>
    <a class="tile" href="#calc"><span class="ic c4">🧮</span>${esc(t('qCalc'))}</a>
    <a class="tile" href="#report"><span class="ic c5">📈</span>${esc(t('qReport'))}</a>
    <a class="tile" href="#entries"><span class="ic c6">📒</span>${esc(t('qEntries'))}</a>
  </div>
  ${dashCard()}
  <div class="card"><h2>🔔 <span class="sp">${esc(t('dueSoon'))}</span><a href="#bills">${esc(t('seeAll'))} ›</a></h2>
    ${bills.length ? bills.slice(0, HBILLS).map(x => `<div class="row"><div class="ci" style="background:${catInfo(x.b.cat)[2]}">${catInfo(x.b.cat)[1]}</div><div class="tx"><b>${esc(x.b.name)}</b><small><span class="nwr">${rupee(x.b.amt)}</span> · <span class="nwr">${esc(dayLabel(x.due))}</span></small></div>${dueChip(x.due)}</div>`).join('') + (bills.length > HBILLS ? `<a class="lhmore bhmore" id="billMore" href="#bills">${esc(t('billHMore', bills.length - HBILLS))} ›</a>` : '') : `<div class="empty">${esc(t('noDue'))}</div>`}
  </div>
  <div class="card"><h2>🕘 <span class="sp">${esc(t('recent'))}</span><a href="#entries">${esc(t('seeAll'))} ›</a></h2>
    ${recent.length ? recent.map(rowEntry).join('') : `<div class="empty"><span class="e">📝</span>${esc(t('noEntries'))}<div class="fstb"><button class="btn line sm" id="sampleBtn" type="button">${esc(t('sample'))}</button>${D.entries().length || D.bills().length || D.goals().length ? '' : `<button class="btn line sm" id="homeRs" type="button"><span aria-hidden="true">📂</span> ${esc(t('restore'))}</button>`}</div></div>`}
  </div>${lgFoot()}`;
};
const HBILLS = 5;
V.home.mount = r => { bindEntryRows(r); const inGo = r.querySelector('#inGo'), inNo = r.querySelector('#inNo'), inSeen = () => { const m = D.meta(); m.inAt = Date.now(); store.set('meta', m) }; if (inGo) inGo.onclick = () => { inSeen(); install() }; if (inNo) inNo.onclick = () => { inSeen(); render() }; dashMount(r); r.querySelectorAll('[data-fhome]').forEach(b => b.onclick = () => festOpen(b.dataset.fhome)); const mx = r.querySelector('#mEndX'); if (mx) mx.onclick = () => { if (meHide()) render() }; const mg = r.querySelector('#mEndG'); if (mg) mg.onclick = () => meGoal(Number(mg.dataset.amt)); const rx = r.querySelector('#rgX'); if (rx) rx.onclick = () => { if (rgHide()) render() }; r.querySelectorAll('[data-rg]').forEach(b => b.onclick = () => rgAdd(b.dataset.rg)); r.querySelectorAll('[data-rgb]').forEach(b => b.onclick = () => rgBill(b.dataset.rgb)); const nn = r.querySelector('#nudgeNone'); if (nn) nn.onclick = markNoSpend; const b = r.querySelector('#bkBan'); if (b) b.onclick = backup; const s = r.querySelector('#sampleBtn'); if (s) s.onclick = addSample; const hr = r.querySelector('#homeRs'); if (hr) hr.onclick = () => $('#restoreFile').click(); const c = r.querySelector('#homeCopyB'); if (c) c.onclick = () => { const m = ym(today()), all = D.budgets(), pv = all[shiftMonth(m, -1)]; if (!pv) return; all[m] = Object.assign({}, pv); store.set('budgets', all); toast(t('saved') + ' ✔'); render() } };

/* My Money hub (Stage B1): month summary + entries, budget, bills, report */
V.money = () => {
  const m = ym(today()), T = D.totals(m), B = D.budgetFor(m), btot = B ? Object.values(B).reduce((a, b) => a + (Number(b) || 0), 0) : 0, left = btot - T.sp;
  const nb = D.bills().map(billDue).filter(Boolean).sort()[0];
  const LS = lnSum();
  const badge = D.bills().map(billDue).filter(d => d && C.daysBetween(today(), d) <= 3).reduce((a, d) => ({ n: a.n + 1, late: a.late || C.daysBetween(today(), d) <= 0 }), { n: 0, late: false });
  return `<div class="ptitle"><h1>${esc(t('moneyTitle'))}</h1><p>${esc(t('moneySub'))}</p></div>
  <section class="msum" id="mSum"><div class="mon">${esc(monName(m))}</div><div class="ms3">
    <div><small>${esc(t('spent'))}</small><b>${rupee(T.sp)}</b></div><div><small>${esc(t('income'))}</small><b>${rupee(T.inc)}</b></div>
    <div class="${btot && left < 0 ? 'neg' : ''}"><small>${esc(btot ? (left < 0 ? t('overBudget') : t('budgetLeft')) : t('budget'))}</small><b>${btot ? rupee(Math.abs(left)) : '—'}</b></div></div></section>
  <div class="hub">
    <a class="htile" href="#entries" id="hEnt"><span class="ic c6">📒</span><b>${esc(t('qEntries'))}</b><small>${esc(t('nEntries', T.n))}</small></a>
    <a class="htile" href="#budget" id="hBud"><span class="ic c4">📊</span><b>${esc(t('budgetTitle'))}</b><small>${esc(btot ? t('budgetUsed', Math.round(T.sp / btot * 100)) : t('noBudgetShort'))}</small></a>
    <a class="htile" href="#bills" id="hBil"><span class="ic c3">🧾${badge.n ? `<i class="badge ${badge.late ? 'late' : 'soon'}">${badge.n > 9 ? '9+' : badge.n}</i>` : ''}</span><b>${esc(t('qBills'))}</b><small>${esc(nb ? t('nextBill', dayLabel(nb)) : t('noBillsShort'))}</small></a>
    <a class="htile" href="#report" id="hRep"><span class="ic c5">📈</span><b>${esc(t('qReport'))}</b><small>${esc(t('seeReport'))}</small></a>
  </div>
  <div class="card"><a class="mi" href="#lend" id="hLend"><span class="ci c4">🤝</span><span class="tx">${esc(t('lnT'))}<small>${esc(LS.get || LS.give ? t('lnHub', rupee(LS.get), rupee(LS.give)) : t('lnHub0'))}</small></span><span class="arr">›</span></a><a class="mi" href="#more" id="hSet"><span class="ci c2">⚙️</span><span class="tx">${esc(t('settings'))}<small>${esc(t('setSub'))}</small></span><span class="arr">›</span></a></div>`;
};
V.learn = () => `<div class="ptitle"><h1>${esc(t('learnTitle'))}</h1><p>${esc(t('learnSub'))}</p></div>
  <div class="card"><a class="mi" href="#calc" id="lCalc"><span class="ci c4">🧮</span><span class="tx">${esc(t('qCalc'))}<small>${esc(t('calcList'))}</small></span><span class="arr">›</span></a>
  <a class="mi" href="#whatif" id="lWhat"><span class="ci c5">🔮</span><span class="tx">${esc(t('wiTitle'))}<small>${esc(t('wiList'))}</small></span><span class="arr">›</span></a>
  <a class="mi" href="#hcheck" id="lHc"><span class="ci c3">🩺</span><span class="tx">${esc(t('hcTitle'))}<small id="lHcSub">${esc(hcSub())}</small></span><span class="arr">›</span></a>
  <a class="mi" href="#mtest" id="lMt"><span class="ci c6">📝</span><span class="tx">${esc(t('mtTitle'))}<small id="lMtSub">${esc(mtSub())}</small></span><span class="arr">›</span></a>
  <a class="mi" href="#coach" id="lCo"><span class="ci c2">💬</span><span class="tx">${esc(t('coTitle'))}<small>${esc(t('coList'))}</small></span><span class="arr">›</span></a>
  <a class="mi" href="#chal" id="lCh"><span class="ci c1">🏆</span><span class="tx">${esc(t('chTitle'))}<small>${esc(t('chList'))}</small></span><span class="arr">›</span></a></div>${lgFoot()}`;


/* Stage E2: family challenges (fm_chal). Pure rules in calc.js (chState/chClean); nothing leaves the phone. */
const CHK = C.CHK, CHI = { save30: '🐷', noshop7: '🛍️', pocket4: '🧒', nw: '🤔' }, CHC = { save30: 'c3', noshop7: 'c1', pocket4: 'c2', nw: 'c5' }, CHAMT = { save30: [10, 20, 50, 100], pocket4: [10, 20, 50, 100] }, WANTS = ['clothes', 'eatout', 'fun'];
const chData = () => C.chClean(store.get('chal', null)) || { act: {}, past: [], nw: null };
const chPut = d => { const c = C.chClean(d); c ? store.set('chal', c) : store.del('chal') };
const chStepLbl = (k, i, N) => k === 'pocket4' ? t('chWeekN', i, N) : t('chDayN', i, N);
function chActiveLine() { const d = chData(); const k = CHK.find(x => d.act[x]); if (!k) return ''; const S = C.chState(d.act[k], k, today()); return `${CHI[k]} ${t('chNames')[k]} · ${S.ended ? (S.full ? t('chDoneT') : t('chEndT')) : chStepLbl(k, S.cur + 1, S.N)}` }
let nwA = [], nwJ = 0;
V.chal = arg => {
  const d = chData(), td = today();
  if (arg === 'nw') return chNw(d);
  if (CHK.includes(arg)) return chOne(arg, d, td);
  const row = k => { const c = d.act[k], S = c ? C.chState(c, k, td) : null;
    return `<a class="card chc" href="#chal/${k}" id="ch-${k}"><span class="ci ${CHC[k]}">${CHI[k]}</span><span class="tx"><b>${esc(t('chNames')[k])}</b><small>${esc(t('chDesc')[k])}</small>${S ? `<span class="chpro"><span class="pm"><i style="width:${S.pct}%"></i></span><em>${esc(S.ended ? (S.full ? t('chDoneT') : t('chEndT')) : t('chInProg') + ' · ' + chStepLbl(k, S.cur + 1, S.N))}</em></span>` : k === 'nw' && d.nw ? `<span class="chpro"><em>⭐ ${esc(t('chBest', d.nw.b, C.NWN))}</em></span>` : ''}</span><span class="arr">›</span></a>` };
  return `<div class="ptitle"><h1>🏆 ${esc(t('chTitle'))}</h1><p>${esc(t('chIntro'))}</p></div>
  <div id="chL">${CHK.concat('nw').map(row).join('')}</div>
  ${d.past.length ? `<div class="card" id="chPast"><h2>🏅 ${esc(t('chPast'))}</h2>${d.past.slice().reverse().map(x => `<div class="row"><div class="ci ${CHC[x.k]}">${CHI[x.k]}</div><div class="tx"><b>${esc(t('chNames')[x.k])}</b><small>${esc(dayLabel(x.start))} – ${esc(dayLabel(x.end))} · ${esc(t('chPastRow', x.n, x.of))}</small></div>${x.saved ? `<b class="amt0">${rupee(x.saved)}</b>` : ''}</div>`).join('')}</div>` : ''}
  <p class="note">👨‍👩‍👧 ${esc(t('chTogether'))}</p>`;
};
function chOne(k, d, td) {
  const c = d.act[k], nm = t('chNames')[k];
  if (!c) {
    const A = CHAMT[k];
    return `<div class="ptitle"><h1>${CHI[k]} ${esc(nm)}</h1><p>${esc(t('chDesc')[k])}</p></div>
    <div class="card" id="chHow"><ol class="chhow">${t('chHow')[k].map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
    <div class="card" id="chForm">${k === 'pocket4' ? `<label class="f" for="chWho">${esc(t('chWho'))}</label><input class="in" id="chWho" maxlength="20" placeholder="${esc(t('chWhoPh'))}">` : ''}
    ${A ? `<label class="f" for="chAmt">${esc(k === 'pocket4' ? t('chAmtWeek') : t('chAmtDay'))}</label><div class="chips" id="chAm">${A.map(v => `<button type="button" class="chip${v === 20 ? ' on' : ''}" data-v="${v}">₹${v}</button>`).join('')}</div>
    <div class="amt chamt"><span>₹</span><input id="chAmt" data-money inputmode="numeric" value="20" aria-label="${esc(t('chSaveAmt'))}"></div><p class="chgl" id="chGl">${esc(t('chGoalLine', rupee(20 * C.CHN[k][0])))}</p>` : ''}
    <button class="btn gold full" id="chGo" type="button">▶ ${esc(t('chStart'))}</button></div>
    <div class="card hctip" id="chTip"><p>💡 ${esc(t('chTip')[k])}</p></div>`;
  }
  const S = C.chState(c, k, td), wk = k === 'pocket4', who = c.who;
  const col = S.full ? '#1E9E62' : '#F4A51C', tk = new Set(S.ticks);
  const grid = Array.from({ length: S.N }, (_, i) => { const fut = i > S.now, on = tk.has(i), now = i === S.now; return `<button type="button" class="chd${on ? ' on' : ''}${now ? ' now' : ''}${fut ? ' fut' : ''}" data-i="${i}"${fut ? ' disabled' : ''} aria-pressed="${on}" aria-label="${esc(wk ? t('chWeek', i + 1) : t('chDay', i + 1))}">${on ? (wk ? '✔ ' + esc(t('chWeek', i + 1)) : '✔') : wk ? esc(t('chWeek', i + 1)) : i + 1}</button>` }).join('');
  let wants = '';
  if (k === 'noshop7') { const end = S.endIso < td ? S.endIso : td; let w = 0; D.entries().forEach(e => { if (e.type !== 'in' && WANTS.includes(e.cat) && e.date >= c.start && e.date <= end) w += e.amt }); wants = `<div class="card chw ${w ? 'bad' : 'ok'}" id="chWants"><p>${esc(w ? t('chWants', rupee(w)) : t('chWantsNone'))}</p></div>` }
  const goals = D.goals();
  return `<div class="ptitle"><h1>${CHI[k]} ${esc(nm)}</h1><p>${esc(wk && c.who ? c.who + ' · ' : '')}${esc(t('chEnds', dayLabel(S.endIso)))}</p></div>
  <div class="card chtop" id="chTop"><div class="hbig"><span class="hr">${ring(S.n / S.N, col)}<b id="chN">${S.n}</b></span><div><b class="lv" id="chStep">${esc(S.ended ? (S.full ? t('chDoneT') : t('chEndT')) : chStepLbl(k, S.cur + 1, S.N))}</b><small id="chOf">${esc(t('chResult', S.n, S.N))}</small>
  ${c.amt ? `<small class="chsv" id="chSv">🐷 ${esc(t('chSaved', rupee(S.saved)))}</small>` : ''}${S.streak > 1 && !S.full ? `<small class="chst" id="chSt">${esc(t('chStreak', S.streak))}</small>` : ''}</div></div>
  ${!S.ended ? (tk.has(S.cur) ? `<p class="chdone" id="chDone">${esc(wk ? t('chTickedWeek') : t('chTickedDay'))}</p>` : `<div class="chask" id="chAsk"><b>${esc(k === 'pocket4' ? t('chQpocket4', who) : t('chQ' + k))}</b><button class="btn gold" id="chTick" type="button">✔ ${esc(t('chTick'))}</button></div>`) : ''}
  ${S.missed && !S.ended ? `<p class="chmis" id="chMis">${esc(t('chMissed', S.missed))}</p>` : ''}</div>
  ${S.ended ? `<div class="card chend" id="chEnd"><h2>${esc(S.full ? t('chDoneT') : t('chEndT'))}</h2><p>${esc(t('chResult', S.n, S.N))}${S.saved ? ' · ' + esc(t('chSaved', rupee(S.saved))) : ''}</p>
    ${S.saved && goals.length ? `<button class="btn gold full" id="chGoal" type="button">🎯 ${esc(t('chToGoal', rupee(S.saved)))}</button>` : ''}<button class="btn ${S.saved && goals.length ? 'line ' : ''}full" id="chFin" type="button">✔ ${esc(t('chFinish'))}</button></div>` : ''}
  <div class="card"><div class="chgrid${wk ? ' wk' : ''}" id="chG">${grid}</div><p class="note">👆 ${esc(t('chTapHint'))}</p></div>
  ${wants}
  <div class="card hctip" id="chTip"><p>💡 ${esc(t('chTip')[k])}</p></div>
  ${!S.ended ? `<button class="btn line full chstop" id="chStop" type="button">${esc(t('chStop'))}</button>` : ''}`;
}
function chArchive(k) { const d = chData(), c = d.act[k]; if (!c) return null; const S = C.chState(c, k, today()); d.past.push({ k, start: c.start, end: S.endIso < today() ? S.endIso : today(), n: S.n, of: S.N, saved: S.saved }); delete d.act[k]; chPut(d); return S }
V.chal.mount = (r, arg) => {
  if (arg === 'nw') return chNwMount(r);
  if (!CHK.includes(arg)) return;
  const k = arg, go = r.querySelector('#chGo');
  if (go) {
    const amt = r.querySelector('#chAmt'), gl = r.querySelector('#chGl'), num = () => amt ? parseFloat(amt.value.replace(/[,₹\s]/g, '')) : 0;
    const upd = () => { if (gl) gl.textContent = t('chGoalLine', rupee((num() || 0) * C.CHN[k][0])); r.querySelectorAll('#chAm .chip').forEach(b => b.classList.toggle('on', Number(b.dataset.v) === num())) };
    r.querySelectorAll('#chAm .chip').forEach(b => b.onclick = () => { amt.value = b.dataset.v; upd() });
    if (amt) amt.addEventListener('input', upd);
    go.onclick = () => { const a = num(); if (amt && !(a > 0 && a <= 100000)) { toast(t('needAmount')); amt.focus(); return } const who = r.querySelector('#chWho'); const nm = who ? who.value.trim() : '';
      if (who && !nm) { toast(t('needName')); who.focus(); return }
      const d = chData(); d.act[k] = { start: today(), amt: amt ? Math.round(a * 100) / 100 : 0, who: nm, ticks: [] }; chPut(d); keepSafe(); render(); scrollTo(0, 0) };
    return;
  }
  const tick = i => { const d = chData(), c = d.act[k]; if (!c) return; const was = C.chState(c, k, today()); if (i > was.now || i >= was.N) return toast(t('chOnlyNow'));
    c.ticks = c.ticks.includes(i) ? c.ticks.filter(x => x !== i) : c.ticks.concat(i); chPut(d); const S = C.chState(c, k, today()); render();
    if (!was.full && S.full) celebrate({ emoji: CHI[k], title: t('chDoneT'), sub: t('chNames')[k] + (S.saved ? ' · ' + rupee(S.saved) : '') }) };
  const tb = r.querySelector('#chTick'); if (tb) tb.onclick = () => tick(C.chState(chData().act[k], k, today()).cur);
  r.querySelectorAll('#chG .chd').forEach(b => b.onclick = () => tick(Number(b.dataset.i)));
  const st = r.querySelector('#chStop'); if (st) st.onclick = async () => { if (await ask(t('chStopAsk'), t('chStop'), true)) { const d = chData(), was = d.act[k]; delete d.act[k]; chPut(d); location.hash = '#chal'; /* run 98: Undo */ if (was) toastUndo(t('undone'), () => { const n = chData(); if (n.act[k]) return; n.act[k] = was; chPut(n); toast(t('saved') + ' ✔'); render() }) } };
  const fin = r.querySelector('#chFin'); if (fin) fin.onclick = () => { chArchive(k); toast(t('saved') + ' ✔'); location.hash = '#chal' };
  const gb = r.querySelector('#chGoal'); if (gb) gb.onclick = () => {
    sheet(`<h3>${esc(t('chPickGoal'))}</h3><div class="chgoals">${D.goals().map(g => `<button type="button" class="mi" data-g="${esc(g.id)}"><span class="ci c3">${esc(g.emoji || '🎯')}</span><span class="tx">${esc(g.name)}<small>${rupee(g.saved)} / ${rupee(g.target)}</small></span><span class="arr">›</span></button>`).join('')}</div>`, s => {
      s.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const S = chArchive(k); if (!S) return closeSheet(); const L = D.goals(), g = L.find(x => x.id === b.dataset.g); if (!g) return closeSheet(); const was = g.saved; g.saved = Math.round((g.saved + S.saved) * 100) / 100; store.set('goals', L); closeSheet(); toast(t('chAddedGoal')); location.hash = '#goals'; if (was < g.target && g.saved >= g.target) setTimeout(() => celebrate(g), 50) }) });
  };
};
function chNw(d) {
  const L = t('nwItems'), N = L.length;
  if (nwJ < N) {
    const j = nwJ, it = L[j], pick = nwA[j], done = pick !== undefined, right = done && pick === it[2];
    return `<div class="ptitle"><h1>🤔 ${esc(t('nwQ'))}</h1></div><div class="hcpro"><span id="nwN">${esc(t('nwN', j + 1, N))}</span></div><div class="pm hcbar"><i style="width:${Math.round((j + (done ? 1 : 0)) / N * 100)}%"></i></div>
    <div class="card nwc" id="nwC" data-j="${j}"><span class="nwe">${it[0]}</span><h2 class="hqt" id="nwT">${esc(it[1])}</h2>
    <div class="nwb" id="nwB"><button type="button" class="hco nwneed${done ? (it[2] === 1 ? ' ok' : pick === 1 ? ' bad' : ' dim') : ''}" data-v="1"${done ? ' disabled' : ''}>✅ ${esc(t('nwNeed'))}</button><button type="button" class="hco nwwant${done ? (it[2] === 0 ? ' ok' : pick === 0 ? ' bad' : ' dim') : ''}" data-v="0"${done ? ' disabled' : ''}>💭 ${esc(t('nwWant'))}</button></div>
    ${done ? `<div class="mtwhy ${right ? 'ok' : 'bad'}" id="nwWhy"><b>${right ? '✔ ' + esc(t('nwRight')) : '✘ ' + esc(t('nwWrong'))}</b><p>${esc((it[2] ? t('nwNeed') : t('nwWant')) + ' — ' + it[3])}</p></div>` : ''}</div>
    ${done ? `<button class="btn gold full" id="nwNext" type="button">${esc(j + 1 < N ? t('nwNext') : t('nwSee'))} ›</button>` : ''}`;
  }
  const R = nwA.filter((x, j) => x === L[j][2]).length, lv = R === N ? 2 : R >= Math.ceil(N * 0.6) ? 1 : 0, col = ['#D6453D', '#E8A000', '#1E9E62'][lv];
  return `<div class="ptitle"><h1>🤔 ${esc(t('nwQ'))}</h1></div><div class="card hcres" id="nwRes"><div class="hbig"><span class="hr">${ring(R / N, col)}<b id="nwScore">${R}</b></span><div><b class="lv" id="nwMsg" style="color:${['var(--over)', '#B36B00', 'var(--ok)'][lv]}">${esc(t('nwMsg')[lv])}</b><small>${esc(t('nwScore', R, N))}</small>${d.nw ? `<small id="nwBest">⭐ ${esc(t('chBest', d.nw.b, N))}</small>` : ''}</div></div></div>
  <div class="card hctip" id="nwTip"><h2>💡 ${esc(t('nwTipH'))}</h2><p>${esc(t('nwTip'))}</p></div>
  <div class="btns"><button class="btn line" id="nwAgain" type="button">↻ ${esc(t('nwAgain'))}</button><a class="btn gold" href="#chal" id="nwBack">🏆 ${esc(t('chTitle'))}</a></div>`;
}
/* run 83: after an answer, bring the answer box + Next button above the bottom bar (at 320 px Next sat under it) */
function nwShow() { const nx = document.querySelector('#nwNext'), tb = document.querySelector('#tabs'); if (!nx) return; const lim = (tb && tb.getClientRects().length ? tb.getBoundingClientRect().top : innerHeight) - 12, b = nx.getBoundingClientRect().bottom; if (b > lim) scrollBy(0, b - lim) }
function chNwMount(r) {
  const L = t('nwItems'), N = L.length;
  r.querySelectorAll('#nwB button').forEach(b => b.onclick = () => { if (nwA[nwJ] !== undefined) return; nwA[nwJ] = Number(b.dataset.v); render(); nwShow() });
  const nx = r.querySelector('#nwNext'); if (nx) nx.onclick = () => { nwJ++;
    if (nwJ >= N) { const R = nwA.filter((x, i) => x === L[i][2]).length, d = chData(); if (!d.nw || R > d.nw.b) { d.nw = { b: R, at: today() }; chPut(d) } }
    render(); scrollTo(0, 0) };
  const ag = r.querySelector('#nwAgain'); if (ag) ag.onclick = () => { nwA = []; nwJ = 0; render(); scrollTo(0, 0) };
}

/* Stage E3: kids' money books on one phone (fm_kids). Rules in calc.js (kidsClean/kidBal). Parent PIN kept only as a salted SHA-256 on this phone:
   it is a child lock for this app, not money security (said so on screen). In kid mode only #kid and the needs-or-wants game open. Nothing leaves the phone. */
const kR = v => rupee(v, 1);
const kData = () => C.kidsClean(store.get('kids', null)) || { pin: null, kids: [], on: '', lk: 0 };
const kPut = d => { const c = C.kidsClean(d); c ? store.set('kids', c) : store.del('kids') };
const kOn = () => { const d = kData(); return d.on ? d.kids.find(k => k.id === d.on) || null : null };
const KCE = { pocket: '💵', gift: '🎁', reward: '⭐', snack: '🍫', toy: '🧸', book: '📚', game: '🎮', fun: '🎡' };
const kIcon = x => KCE[x.c] || (x.t === 'in' ? '💰' : '🛍️');
const kCat = x => (x.t === 'in' ? t('kCatsIn') : t('kCatsOut'))[x.c] || t('kCatsOut').other;
const pinOk = v => /^\d{4}$/.test(v);
const hex = a => Array.from(new Uint8Array(a)).map(x => x.toString(16).padStart(2, '0')).join('');
async function kHash(salt, pin) { return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + pin))) }
const kSalt = () => { const a = new Uint8Array(8); crypto.getRandomValues(a); return hex(a.buffer) };
let kTries = 0;
const pinBox = (id, lbl) => `<input class="in kpin" id="${id}" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" aria-label="${esc(lbl)}">`;
const onEnter = (s, inp, btn) => { const i = s.querySelector(inp); if (i) i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); s.querySelector(btn).click() } }) };
function kPinSheet(after) {
  /* run 91: when a PIN is already set this sheet changes it - title says 'Change PIN' (was 'Set parent PIN', measured in probe_first15) */
  sheet(`<h3>🔒 ${esc(kData().pin ? t('kPinChange') : t('kPinSet'))}</h3><p class="note" style="margin-top:4px">${esc(t('kPinNote'))}</p>
  <label class="f" for="kP1">${esc(t('kPinNew'))}</label>${pinBox('kP1', t('kPinNew'))}<label class="f" for="kP2">${esc(t('kPinAgain'))}</label>${pinBox('kP2', t('kPinAgain'))}
  <div class="btns"><button class="btn line" id="kPX" type="button">${esc(t('cancel'))}</button><button class="btn gold" id="kPOk" type="button">✔ ${esc(t('save'))}</button></div>`, s => {
    s.querySelector('#kPX').onclick = closeSheet; onEnter(s, '#kP2', '#kPOk');
    s.querySelector('#kPOk').onclick = async () => { const a = s.querySelector('#kP1').value, b = s.querySelector('#kP2').value; if (!pinOk(a)) return toast(t('kPinBad')); if (a !== b) return toast(t('kPinDiff'));
      const salt = kSalt(), h = await kHash(salt, a); const d = kData(); d.pin = { s: salt, h }; kPut(d); keepSafe(); toast(t('kPinSaved') + ' ✔'); render(); if (after) after() };
    setTimeout(() => { const i = s.querySelector('#kP1'); i && i.focus() }, 50);
  });
}
const kLeave = () => { kTries = 0; location.hash = '#kids'; render() };
function kLocked() { const d = kData(), now = Date.now(); if (d.lk > now) { toast(t('kWait', Math.ceil((d.lk - now) / 1000))); return true } return false }
function kMiss() { kTries++; if (kTries >= 5) { const d = kData(); d.lk = Date.now() + 30000; kTries = 0; kPut(d); toast(t('kWait', 30)); return true } return false }
function kUnlock() {
  sheet(`<h3>🔒 ${esc(t('kEnterPin'))}</h3>${pinBox('kU', t('kEnterPin'))}
  <div class="btns"><button class="btn line" id="kUX" type="button">${esc(t('cancel'))}</button><button class="btn gold" id="kUOk" type="button">🔓 ${esc(t('kOpen'))}</button></div>
  <button class="klnk" id="kFg" type="button">${esc(t('kForgot'))}</button>`, s => {
    s.querySelector('#kUX').onclick = closeSheet; onEnter(s, '#kU', '#kUOk');
    s.querySelector('#kUOk').onclick = async () => { if (kLocked()) return; const d = kData(), v = s.querySelector('#kU').value;
      if (d.pin && pinOk(v) && await kHash(d.pin.s, v) === d.pin.h) { d.on = ''; d.lk = 0; kPut(d); closeSheet(); return kLeave() }
      if (!kMiss()) toast(t('kWrong')); s.querySelector('#kU').value = '' };
    s.querySelector('#kFg').onclick = kForgot;
    setTimeout(() => { const i = s.querySelector('#kU'); i && i.focus() }, 50);
  });
}
function kForgot() {
  const [a, b] = C.kidGate(Date.now() / 1000);
  sheet(`<h3>${esc(t('kForgotQ', a, b))}</h3><input class="in kpin" id="kFA" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" aria-label="${esc(t('kForgot'))}">
  <div class="btns"><button class="btn line" id="kFX" type="button">${esc(t('cancel'))}</button><button class="btn gold" id="kFOk" type="button">✔ ${esc(t('kOpen'))}</button></div>`, s => {
    s.querySelector('#kFX').onclick = closeSheet; onEnter(s, '#kFA', '#kFOk');
    s.querySelector('#kFOk').onclick = () => { if (kLocked()) return; if (Number(s.querySelector('#kFA').value) === a * b) { const d = kData(); d.on = ''; d.pin = null; d.lk = 0; kPut(d); closeSheet(); toast(t('kForgotOk')); return kLeave() }
      if (!kMiss()) toast(t('kWrongAns')); s.querySelector('#kFA').value = '' };
    setTimeout(() => { const i = s.querySelector('#kFA'); i && i.focus() }, 50);
  });
}
function kidsLine() { const L = kData().kids; return L.length ? L.map(k => `${k.emo} ${k.name} ${kR(C.kidBal(k))}`).join(' · ') : '' }
const kPct = (b, g) => Math.min(100, Math.round(Math.max(0, b) / g.amt * 100));
const kRow = k => { const b = C.kidBal(k), g = k.goal; return `<a class="card chc" href="#kids/${esc(k.id)}" id="kr-${esc(k.id)}"><span class="ci c2">${esc(k.emo)}</span><span class="tx"><b>${esc(k.name)}</b><small>${esc(t('kBal'))}: <span class="kamt">${kR(b)}</span></small>${g ? `<span class="chpro"><span class="pm"><i style="width:${kPct(b, g)}%"></i></span><em>🎯 ${esc(g.name)} · ${kR(g.amt)}</em></span>` : ''}</span><span class="arr">›</span></a>` };
V.kids = arg => {
  const d = kData(), k = arg ? d.kids.find(x => x.id === arg) : null;
  if (k) return kParent(k);
  return `<div class="ptitle"><h1>👧 ${esc(t('kTitle'))}</h1><p>${esc(t('kIntro'))}</p></div>
  <div class="card" id="kPin"><div class="row"><div class="ci ${d.pin ? 'c3' : 'c1'}">${d.pin ? '🔒' : '🔓'}</div><div class="tx"><b class="kwrap">${esc(d.pin ? t('kPinOn') : t('kPinOff'))}</b></div><button class="btn sm ${d.pin ? 'line' : 'gold'}" id="kPinB" type="button">${esc(d.pin ? t('kPinChange') : t('kPinSet'))}</button></div><p class="note" style="margin:6px 0 0">${esc(t('kPinNote'))}</p></div>
  <div id="kL">${d.kids.length ? d.kids.map(kRow).join('') : `<div class="card"><p class="muted" style="margin:0">🧒 ${esc(t('kNone'))}</p></div>`}</div>
  ${d.kids.length < C.KIDMAX ? `<button class="btn gold full" id="kAdd" type="button">＋ ${esc(t('kAdd'))}</button>` : `<p class="note">${esc(t('kMax'))}</p>`}
  <div class="card hctip" id="kTip"><p>💡 ${esc(t('kTip'))}</p></div>`;
};
function kGoalCard(k, b, kid) {
  const g = k.goal;
  if (!g) return `<button class="btn line full kgset" id="kGs" type="button">🎯 ${esc(kid ? t('kSetMine') : t('kGoalSet'))}</button>`;
  const hit = b >= g.amt;
  return `<div class="card" id="kGoalC"><div class="goal"><div class="ring">${ring(Math.max(0, b) / g.amt, hit ? '#1E9E62' : '#F4A51C')}<div class="e">🎯</div></div><div class="tx"><small class="klbl">${esc(kid ? t('kMyGoal') : t('kGoal'))}</small><b class="kwrap" id="kGN0">${esc(g.name)}</b><div class="amts"><b>${kR(Math.max(0, Math.min(b, g.amt)))}</b> / ${kR(g.amt)} · ${kPct(b, g)}%</div><div class="plan${hit ? ' khit' : ''}" id="kGL">${esc(hit ? (kid ? t('kGoalReachedKid') : t('kGoalHit')) : t('kGoalLeft', kR(g.amt - Math.max(0, b))))}</div></div></div>
  <button class="btn sm line kged" id="kGs" type="button">✏️ ${esc(t('kGoalEdit'))}</button></div>`;
}
let kHKeyR = ''; /* run 103: screen key of the last render (focus kept on same screen) */
let kHN = 30, kHKey = ''; /* run 97: 30 newest first, 'Show older (N)' brings 30 more (older ones were hidden without a word) */
function kHistory(k, canDel) {
  const L = k.items.slice(-kHN).reverse(), older = k.items.length - L.length; if (!L.length) return `<p class="muted" style="margin:6px 0 0" id="kEmpty">${esc(t('kEmpty'))}</p>`;
  return L.map(x => `<div class="row krow" data-kid="${esc(x.id)}"><div class="ci ${x.t === 'in' ? 'c3' : 'c1'}">${kIcon(x)}</div><div class="tx"><b>${esc(kCat(x))}</b><small>${esc(dayLabel(x.d))}</small></div><b class="am ${x.t === 'in' ? 'inamt' : 'kout'}">${x.t === 'in' ? '+' : '−'}${kR(x.amt).replace('−', '')}</b>${canDel ? `<button class="btn sm line" type="button" data-kdel="${esc(x.id)}" aria-label="${esc(t('del'))}">🗑</button>` : ''}</div>`).join('') + (older > 0 ? `<button class="btn line full kold" id="kOlder" type="button">${esc(t('kOlder', older))}</button>` : '');
}
const kOldBind = r => { const b = r.querySelector('#kOlder'); if (b) b.onclick = () => { kHN += 30; const y = scrollY; render(); scrollTo(0, y) } };
function kPocketLine(k, kid) {
  const c = chData().act.pocket4; if (!c || (c.who || '').toLowerCase() !== k.name.toLowerCase()) return '';
  const S = C.chState(c, 'pocket4', today()), inner = `<span class="ce">🧒</span><span class="tx"><b>${esc(t('chNames').pocket4)}</b><small>${esc(S.ended ? (S.full ? t('chDoneT') : t('chEndT')) : chStepLbl('pocket4', S.cur + 1, S.N))} · ${esc(t('chSaved', kR(S.saved)))}</small></span>`;
  return kid ? `<div class="chban" id="kPk">${inner}</div>` : `<a class="chban" href="#chal/pocket4" id="kPk">${inner}<span class="arr">›</span></a>`;
}
function kParent(k) {
  const b = C.kidBal(k);
  return `<div class="ptitle"><h1>${esc(k.emo)} ${esc(k.name)}</h1></div>
  <div class="card khero" id="kTop"><small>${esc(t('kBal'))}</small><b id="kBalV">${kR(b)}</b>
  <div class="btns"><button class="btn" id="kIn" type="button">＋ ${esc(t('kGive'))}</button><button class="btn line" id="kOut" type="button">− ${esc(t('kSpendP'))}</button></div></div>
  ${kGoalCard(k, b, false)}
  <button class="btn gold full khand" id="kHand" type="button">📱 ${esc(t('kHandOver', k.name))}</button>
  ${kPocketLine(k, false)}
  <div class="card" id="kHistC"><h2>📒 ${esc(t('kHist'))}</h2>${kHistory(k, true)}</div>
  <div class="card"><button class="mi" id="kEd" type="button"><span class="ci c4">✏️</span><span class="tx">${esc(t('kEditKid'))}</span><span class="arr">›</span></button><button class="mi" id="kDl" type="button"><span class="ci c6">🗑</span><span class="tx">${esc(t('kDel'))}</span><span class="arr">›</span></button></div>`;
}
function kMoney(id, typ, by) {
  const cats = typ === 'in' ? C.KIN : C.KOUT, names = typ === 'in' ? t('kCatsIn') : t('kCatsOut'); let cat = cats[0];
  sheet(`<h3>${esc(typ === 'in' ? (by === 'k' ? t('kGot') : t('kGive')) : (by === 'k' ? t('kSpent') : t('kSpendP')))}</h3>
  <label class="f" for="kA">${esc(t('kHowMuch'))}</label><div class="amt"><span>₹</span><input id="kA" data-money inputmode="decimal" placeholder="0"></div>
  <label class="f">${esc(t('kWhat'))}</label><div class="chips kcats" id="kC">${cats.map((c, i) => `<button type="button" class="chip${i ? '' : ' on'}" data-c="${c}" aria-pressed="${!i}">${kIcon({ t: typ, c })} ${esc(names[c])}</button>`).join('')}</div>
  <div class="btns"><button class="btn line" id="kX" type="button">${esc(t('cancel'))}</button><button class="btn gold" id="kOk" type="button">✔ ${esc(t('save'))}</button></div>`, s => {
    s.querySelectorAll('#kC .chip').forEach(b => b.onclick = () => { cat = b.dataset.c; s.querySelectorAll('#kC .chip').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b) }) });
    s.querySelector('#kX').onclick = closeSheet;
    s.querySelector('#kOk').onclick = () => {
      const a = Math.round(parseFloat(s.querySelector('#kA').value.replace(/[,₹\s]/g, '')) * 100) / 100; if (!(a > 0 && a <= 100000)) return toast(t('needAmount'));
      const d = kData(), k = d.kids.find(x => x.id === id); if (!k) return closeSheet(); const was = C.kidBal(k);
      if (typ === 'out' && a > was) return toast(t('kOnly', kR(Math.max(0, was))));
      k.items.push({ id: uid(), t: typ, amt: a, c: cat, d: today(), by }); kPut(d); keepSafe(); toast(t('saved') + ' ✔'); render();
      const now = C.kidBal(k); if (k.goal && was < k.goal.amt && now >= k.goal.amt) setTimeout(() => celebrate({ emoji: '🎯', title: t('kGoalHit'), sub: k.goal.name + ' · ' + kR(k.goal.amt) }), 50);
    };
    setTimeout(() => { const i = s.querySelector('#kA'); i && i.focus() }, 50);
  });
}
function kGoalSheet(id, kid) {
  const k0 = kData().kids.find(x => x.id === id); if (!k0) return; const g = k0.goal;
  sheet(`<h3>🎯 ${esc(kid ? t('kSetMine') : g ? t('kGoalEdit') : t('kGoalSet'))}</h3><label class="f" for="kGN">${esc(t('kGoalName'))}</label><input class="in" id="kGN" maxlength="30" placeholder="${esc(t('kGoalNamePh'))}" value="${esc(g ? g.name : '')}">
  <label class="f" for="kGA">${esc(t('kGoalAmt'))}</label><div class="amt"><span>₹</span><input id="kGA" data-money inputmode="decimal" placeholder="0" value="${g ? esc(fmtMoneyStr(g.amt)) : ''}"></div>
  <div class="btns">${g ? `<button class="btn line" id="kGD" type="button">🗑 ${esc(t('kGoalDel'))}</button>` : `<button class="btn line" id="kGX" type="button">${esc(t('cancel'))}</button>`}<button class="btn gold" id="kGOk" type="button">✔ ${esc(t('save'))}</button></div>`, s => {
    const x = s.querySelector('#kGX'); if (x) x.onclick = closeSheet;
    const del = s.querySelector('#kGD'); if (del) del.onclick = () => { const d = kData(), k = d.kids.find(y => y.id === id); if (k) { k.goal = null; kPut(d) } render() };
    s.querySelector('#kGOk').onclick = () => { const nm = s.querySelector('#kGN').value.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 30); if (!nm) return toast(t('needName'));
      const a = Math.round(parseFloat(s.querySelector('#kGA').value.replace(/[,₹\s]/g, '')) * 100) / 100; if (!(a > 0 && a <= 1000000)) return toast(t('needAmount'));
      const d = kData(), k = d.kids.find(y => y.id === id); if (!k) return closeSheet(); const hadHit = k.goal && C.kidBal(k) >= k.goal.amt; k.goal = { name: nm, amt: a }; kPut(d); keepSafe(); toast(t('saved') + ' ✔'); render();
      if (!hadHit && C.kidBal(k) >= a) setTimeout(() => celebrate({ emoji: '🎯', title: t('kGoalHit'), sub: nm + ' · ' + kR(a) }), 50) };
  });
}
function kKidSheet(id) {
  const k0 = id ? kData().kids.find(x => x.id === id) : null; let emo = k0 ? k0.emo : C.KIDEMO[0];
  sheet(`<h3>${esc(k0 ? t('kEditKid') : t('kAdd'))}</h3><label class="f" for="kN">${esc(t('kName'))}</label><input class="in" id="kN" maxlength="20" placeholder="${esc(t('kNamePh'))}" value="${esc(k0 ? k0.name : '')}">
  <label class="f">${esc(t('kPick'))}</label><div class="kemos" id="kE">${C.KIDEMO.map(e => `<button type="button" class="${e === emo ? 'on' : ''}" data-e="${e}" aria-pressed="${e === emo}">${e}</button>`).join('')}</div>
  <div class="btns"><button class="btn line" id="kX" type="button">${esc(t('cancel'))}</button><button class="btn gold" id="kOk" type="button">✔ ${esc(t('save'))}</button></div>`, s => {
    s.querySelectorAll('#kE button').forEach(b => b.onclick = () => { emo = b.dataset.e; s.querySelectorAll('#kE button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b) }) });
    s.querySelector('#kX').onclick = closeSheet;
    s.querySelector('#kOk').onclick = () => { const nm = s.querySelector('#kN').value.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20); if (!nm) return toast(t('needName'));
      const d = kData(); if (d.kids.some(x => x.id !== id && x.name.toLowerCase() === nm.toLowerCase())) return toast(t('kSame'));
      if (id) { const x = d.kids.find(y => y.id === id); if (!x) return closeSheet(); x.name = nm; x.emo = emo } else { if (d.kids.length >= C.KIDMAX) return toast(t('kMax')); d.kids.push({ id: 'k_' + uid(), name: nm, emo, goal: null, items: [] }) }
      kPut(d); keepSafe(); toast(t('saved') + ' ✔'); render() };
    setTimeout(() => { const i = s.querySelector('#kN'); i && !id && i.focus() }, 50);
  });
}
V.kids.mount = (r, arg) => {
  const k = arg ? kData().kids.find(x => x.id === arg) : null;
  if (!k) { r.querySelector('#kPinB').onclick = () => kPinSheet(); const a = r.querySelector('#kAdd'); if (a) a.onclick = () => kKidSheet(); return }
  r.querySelector('#kIn').onclick = () => kMoney(k.id, 'in', 'p'); r.querySelector('#kOut').onclick = () => kMoney(k.id, 'out', 'p');
  r.querySelector('#kGs').onclick = () => kGoalSheet(k.id, false);
  r.querySelector('#kHand').onclick = () => { const go = async () => { if (!(await ask(t('kHandAsk', k.name), t('kHandOk')))) return; const d = kData(); if (!d.pin || !d.kids.some(x => x.id === k.id)) return; d.on = k.id; kPut(d); location.hash = '#kid'; render() };
    if (!kData().pin) { toast(t('kNeedPin')); return kPinSheet(go) } go() };
  r.querySelectorAll('[data-kdel]').forEach(b => b.onclick = async () => { if (!(await ask(t('kItemDelAsk'), t('del'), true))) return; const d = kData(), x = d.kids.find(y => y.id === k.id); if (!x) return render(); const iid = b.dataset.kdel, at = x.items.findIndex(i => i.id === iid), old = x.items[at]; x.items = x.items.filter(i => i.id !== iid); kPut(d); render();
    /* run 97: Undo, like Entries */ if (old) toastUndo(t('undone'), () => { const d2 = kData(), y = d2.kids.find(z => z.id === k.id); if (y && !y.items.some(i => i.id === iid)) { y.items.splice(at, 0, old); kPut(d2) } toast(t('saved') + ' ✔'); render() }) });
  kOldBind(r);
  r.querySelector('#kEd').onclick = () => kKidSheet(k.id);
  r.querySelector('#kDl').onclick = async () => { if (!(await ask(t('kDelAsk', k.name), t('del'), true))) return; const d = kData(); d.kids = d.kids.filter(x => x.id !== k.id); if (d.on === k.id) d.on = ''; kPut(d); location.hash = '#kids'; render() };
};
V.kid = () => {
  const k = kOn(); if (!k) return ''; const b = C.kidBal(k);
  return `<div class="khi"><span class="kemo">${esc(k.emo)}</span><h1>${esc(t('kHi', k.name))}</h1></div>
  <div class="card kidh" id="kTop"><small>${esc(t('kMine'))}</small><b id="kBalV">${kR(b)}</b><span class="kpig" aria-hidden="true">🐷</span></div>
  <div class="kbtns"><button class="kbig kgot" id="kIn" type="button"><span aria-hidden="true">💵</span>${esc(t('kGot'))}</button><button class="kbig kspent" id="kOut" type="button"><span aria-hidden="true">🛍️</span>${esc(t('kSpent'))}</button></div>
  ${kGoalCard(k, b, true)}
  ${kPocketLine(k, true)}
  <a class="card chc" href="#chal/nw" id="kNw"><span class="ci c5">🤔</span><span class="tx"><b>${esc(t('kGame'))}</b></span><span class="arr">›</span></a>
  <div class="card" id="kHistC"><h2>📒 ${esc(t('kHist'))}</h2>${kHistory(k, false)}</div>
  <p class="note">${esc(t('kTipKid'))}</p>
  <button class="btn line full" id="kExit" type="button">🔒 ${esc(t('kExit'))}</button>`;
};
V.kid.mount = r => {
  const k = kOn(); if (!k) return;
  r.querySelector('#kIn').onclick = () => kMoney(k.id, 'in', 'k'); r.querySelector('#kOut').onclick = () => kMoney(k.id, 'out', 'k');
  r.querySelector('#kGs').onclick = () => kGoalSheet(k.id, true); r.querySelector('#kExit').onclick = kUnlock; kOldBind(r);
};

/* Stage E1: free offline money coach - tips from her own entries (C.coachTips) + 36 ready answers (js/coach.js, en/kn/hi). Nothing leaves the phone. */
const CO = window.FMCO, COICON = { tStart: '✍️', tLate: '⏰', tOver: '🚨', tMinus: '📉', tDue: '🔔', tNear: '⚠️', tNoBud: '📊', tUp: '📈', tDown: '👏', tLowSave: '🐷', tGoodSave: '🌟', tBigCat: '🔍', tNoGoal: '🎯', tHc: '🩺', tOk: '✅' };
const COGO = { add: 'goAdd', budget: 'goBud', bills: 'goBills', report: 'goRep', goals: 'goGoal', hcheck: 'goHc' };
let coTopic = 'all', coQ = '';
function coachInput() {
  const td = today(), m = ym(td), T = D.totals(m), B = D.budgetFor(m), pm = shiftMonth(m, -1), d = Number(td.slice(8));
  const [y, mo] = m.split('-').map(Number), days = new Date(y, mo, 0).getDate();
  let late = 0, due = 0; D.bills().map(billDue).filter(Boolean).forEach(x => { const k = C.daysBetween(td, x); if (k < 0) late++; else if (k <= 3) due++ });
  let lmSp = 0; D.monthEntries(pm).forEach(e => { if (e.type !== 'in' && Number(e.date.slice(8)) <= d) lmSp += e.amt });
  return { nAll: D.entries().length, n: T.n, sp: T.sp, spD: spTo(m, td).sp, inc: T.inc, by: T.by, bud: B, day: d, days, late, due, lmSp, goals: D.goals().length, hcDone: !!hcSaved() };
}
function coTipText(tp) { const a = tp.a.slice(); if (['tOver', 'tNear', 'tBigCat'].includes(tp.k)) a[0] = catName(a[0]); if (['tOver', 'tMinus', 'tUp', 'tDown'].includes(tp.k)) { const i = tp.k === 'tOver' ? 1 : 0; a[i] = rupee(a[i]) } return t(tp.k, ...a) }
function coItems() {
  const L = CO[lang] || CO.en, q = coQ.trim().toLowerCase(), out = [];
  /* run 83: in kn/hi an English word ('gold', 'pension') also finds the same answer (many type English words); the answer stays in her language */
  const has = (id, i, qa) => (qa[0] + ' ' + qa[1]).toLowerCase().includes(q) || (L !== CO.en && CO.en.items[id] && CO.en.items[id][i] && (CO.en.items[id][i][0] + ' ' + CO.en.items[id][i][1]).toLowerCase().includes(q));
  CO.T.forEach(([id, emo]) => { if (coTopic !== 'all' && coTopic !== id) return; L.items[id].forEach((qa, i) => { if (!q || has(id, i, qa)) out.push({ id: id + '-' + i, emo, q: qa[0], a: qa[1] }) }) });
  return out;
}
function coList() { const L = coItems(); return L.length ? L.map(x => `<details class="coq" id="coq-${x.id}"><summary><span class="ce">${x.emo}</span><span class="qt">${esc(x.q)}</span></summary><p>${esc(x.a)}</p></details>`).join('') : `<p class="empty" id="coNone">${esc(t('coNone'))}</p>` }
V.coach = () => {
  const tips = C.coachTips(coachInput()), L = CO[lang] || CO.en;
  return `<div class="ptitle"><h1>💬 ${esc(t('coTitle'))}</h1><p>${esc(t('coIntro'))}</p></div>
  <section class="card cotips" id="coTips"><h2>✨ ${esc(t('coTipsH'))}</h2>${tips.map(tp => `<div class="cotip" data-k="${tp.k}"><span class="ci">${COICON[tp.k] || '💡'}</span><div class="tx"><p>${esc(coTipText(tp))}</p>${tp.go ? `<a class="btn sm line" href="#${tp.go}">${esc(t(COGO[tp.go]))} ›</a>` : ''}</div></div>`).join('')}<p class="conote">🔒 ${esc(t('coPrivate'))}</p></section>
  <section class="card" id="coAsk"><h2>🙋 ${esc(t('coAskH'))}</h2><input class="in" id="coS" type="search" enterkeyhint="search" autocomplete="off" placeholder="${esc(t('coSearch'))}" aria-label="${esc(t('coSearch'))}" value="${esc(coQ)}">
  <div class="chips cochips" id="coT"><button class="chip${coTopic === 'all' ? ' on' : ''}" data-k="all" type="button">${esc(t('coAll'))}</button>${CO.T.map(([id, emo]) => `<button class="chip${coTopic === id ? ' on' : ''}" data-k="${id}" type="button">${emo} ${esc(L.topics[id])}</button>`).join('')}</div>
  <div id="coL">${coList()}</div><p class="conote">${esc(t('coNote'))}</p></section>`;
};
V.coach.mount = r => {
  const box = r.querySelector('#coL');
  r.querySelectorAll('#coT .chip').forEach(b => b.onclick = () => { coTopic = b.dataset.k; r.querySelectorAll('#coT .chip').forEach(x => x.classList.toggle('on', x === b)); box.innerHTML = coList(); b.scrollIntoView({ block: 'nearest', inline: 'nearest' }) });
  r.querySelector('#coS').oninput = e => { coQ = e.target.value; box.innerHTML = coList() };
};

/* Stage D1: money health check questionnaire (10 questions, score /100, 5 areas, how to improve). Last result kept in fm_hc */
const hcSaved = () => { const v = store.get('hc', null); return v && C.hcScore(v.a) && /^\d{4}-\d{2}-\d{2}$/.test(v.at || '') ? v : null };
function hcSub() { const v = hcSaved(); if (!v) return t('hcList'); const r = C.hcScore(v.a); return t('hcLast', r.score, t('healthLv')[r.level], dayLabel(v.at)) }
const HCICON = { spend: '🛒', save: '🐷', borrow: '🏦', protect: '🛡️', plan: '🎯' };
const HCGO = { spend: ['#budget', 'budgetTitle'], save: ['#calc', 'cEmg'], borrow: ['#bills', 'qBills'], plan: ['#goals', 'tGoals'] };
let hcI = -1, hcA = [], hcKeep = 0, hcMoves = 0, hcBackY = 0; /* run 101: Back from a tip link (Budget, Calc, Bills, Goals) shows the same result again, same place */
V.hcheck = () => {
  const Q = t('hcQ'), N = Q.length;
  if (hcI >= 0 && hcI < N) {
    const q = Q[hcI], area = C.HCQ[hcI].a;
    return `<div class="hcq" id="hcQ" data-i="${hcI}"><div class="hcpro"><span id="hcN">${esc(t('hcQn', hcI + 1, N))}</span><span class="chipa">${HCICON[area]} ${esc(t('hcArea')[area])}</span></div>
    <div class="pm hcbar"><i style="width:${Math.round(hcI / N * 100)}%"></i></div>
    <div class="card hcard"><h2 class="hqt" id="hcText">${esc(q[0])}</h2><div class="hcopts" id="hcOpts">${q[1].map((o, k) => `<button type="button" class="hco${hcA[hcI] === k ? ' on' : ''}" data-k="${k}"><span class="dot">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div></div>
    ${hcI > 0 ? `<button class="btn line sm" id="hcPrev" type="button">‹ ${esc(t('hcPrev'))}</button>` : ''}</div>`;
  }
  if (hcI >= N) {
    const R = C.hcScore(hcA), A = t('hcArea'), TP = t('hcTip');
    return `<div class="ptitle"><h1>🩺 ${esc(t('hcTitle'))}</h1></div>
    <div class="card hcres" id="hcRes"><div class="hbig"><span class="hr">${ring(R.score / 100, HRING[R.level])}<b id="hcScore">${R.score}</b></span><div><b class="lv" id="hcLvl" style="color:${HCOL[R.level]}">${esc(t('healthLv')[R.level])}</b><small>${R.score} ${esc(t('hcOutOf'))}</small></div></div>
    <div class="hparts"><div class="hh">${esc(t('hcAreas'))}</div>${C.HCAREAS.map(k => { const v = R.areas[k]; return `<div class="hp" data-hk="${k}"><div class="t"><b>${HCICON[k]} ${esc(A[k])}</b><span>${v} / 20</span></div><div class="pm"><i style="width:${v * 5}%;background:${v >= 14 ? 'var(--ok)' : v >= 8 ? 'var(--warn)' : 'var(--over)'}"></i></div></div>` }).join('')}</div></div>
    <div class="card" id="hcTips"><h2>💡 ${esc(t('hcImprove'))}</h2>${R.weak.length ? R.weak.map(k => `<div class="hctip" data-tk="${k}"><b>${HCICON[k]} ${esc(A[k])}</b><p>${esc(TP[k])}</p>${HCGO[k] ? `<a class="btn line sm" href="${HCGO[k][0]}" data-go="${k}">${esc(t(HCGO[k][1]))} ›</a>` : ''}</div>`).join('') : `<p class="hcok">✔ ${esc(t('hcAllGood'))}</p>`}</div>
    <p class="note" id="hcNote">ℹ️ ${esc(t('hcNote'))}</p>
    <button class="btn full shr" id="hcShare" type="button">📤 ${esc(t('shareRes'))}</button>
    <div class="btns"><button class="btn line" id="hcAgain" type="button">↻ ${esc(t('hcAgain'))}</button><a class="btn gold" id="hcDone" href="#learn">${esc(t('hcDone'))}</a></div>`;
  }
  const last = hcSaved();
  return `<div class="ptitle"><h1>🩺 ${esc(t('hcTitle'))}</h1></div>
  <div class="card hcin" id="hcIntro"><div class="hcart" aria-hidden="true"><span>🩺</span><span>💰</span><span>❤️</span></div><p class="lead">${esc(t('hcIntro'))}</p>
  <button class="btn gold full" id="hcStart" type="button">${esc(last ? t('hcAgain') : t('hcStart'))} ›</button>
  ${last ? `<button class="btn line full" id="hcLast" type="button" style="margin-top:10px">${esc(t('hcSeeLast'))}</button><p class="hclast" id="hcLastTx">${esc(hcSub())}</p>` : ''}
  <ul class="hcpts aft">${t('hcPts').map((x, i) => `<li><span>${['⏱️', '🔒', 'ℹ️'][i]}</span>${esc(x)}</li>`).join('')}</ul></div>`;
};
/* run 85: a long question on a small phone (320 px kn/hi) put option D under the bottom bar; scroll just enough (never the question top under the header) */
function hcShow() { const o = document.querySelectorAll('#hcOpts .hco'), cd = document.querySelector('#hcQ .hcard'); if (!o.length || !cd) return; const tb = document.querySelector('#tabs'), hd = document.querySelector('header.top'), lim = (tb && tb.getClientRects().length ? tb.getBoundingClientRect().top : innerHeight) - 12, tp = hd && hd.getClientRects().length ? hd.getBoundingClientRect().bottom + 8 : 8, b = o[o.length - 1].getBoundingClientRect().bottom; if (b > lim) scrollBy(0, Math.max(0, Math.min(b - lim, cd.getBoundingClientRect().top - tp))) }
V.hcheck.mount = r => {
  const N = t('hcQ').length, top = () => { scrollTo(0, 0); if (hcI >= 0 && hcI < N) hcShow() };
  const st = r.querySelector('#hcStart'); if (st) st.onclick = () => { hcA = []; hcI = 0; render(); top() };
  const ls = r.querySelector('#hcLast'); if (ls) ls.onclick = () => { hcA = hcSaved().a.slice(); hcI = N; render(); top() };
  r.querySelectorAll('#hcOpts .hco').forEach(b => b.onclick = () => {
    hcA[hcI] = Number(b.dataset.k); r.querySelectorAll('#hcOpts .hco').forEach(x => x.classList.toggle('on', x === b));
    setTimeout(() => { hcI++; if (hcI >= N) store.set('hc', { at: today(), a: hcA.slice(0, N) }); render(); top() }, 180);
  });
  const pv = r.querySelector('#hcPrev'); if (pv) pv.onclick = () => { hcI = Math.max(0, hcI - 1); render(); top() };
  const ag = r.querySelector('#hcAgain'); if (ag) ag.onclick = () => { hcA = []; hcI = 0; render(); top() };
  const eg = r.querySelector('[data-go=save]'); if (eg) eg.onclick = () => { calcTab = 'emg'; calcJump = true };
  const sh = r.querySelector('#hcShare'); if (sh) sh.onclick = () => shareHc(C.hcScore(hcA));
  r.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', () => { hcKeep = Math.max(1, Math.round(scrollY)); hcMoves = 0 }));
};

/* Stage D2 (+run 28: 10 per topic, 2 sets that take turns): money test — 12 topics x 5 questions per try (easy/medium/hard), instant answer + why, topic best + quick test kept in fm_quiz */
const Q = window.FMQ, QIDS = Q.T.map(x => x[0]);
const qz = () => C.qzClean(store.get('quiz', null), QIDS) || { t: {}, q: null };
const qT = id => (Q[lang] || Q.en)[id] || Q.en[id];
function mtSub() { const S = C.qzSum(store.get('quiz', null), QIDS); return S.done ? t('mtSumTx', S.done, S.pct) : t('mtList') }
// mtMode: '' (start) | 'quick' | topic id; mtL = list of [topicIndex, questionIndex]; mtA = picked original answer index (0 = right)
let mtMode = '', mtL = [], mtI = 0, mtA = [];
const QSETS = Math.max(1, Math.floor(Q.en[QIDS[0]].q.length / 5)); // 10 questions per topic = 2 sets of 5
const mtStart = mode => { mtMode = mode; mtI = 0; mtA = []; const R = qz().r || {}, ti = QIDS.indexOf(mode); mtL = mode === 'quick' ? C.qzQuick(QIDS.length, R.quick, QSETS) : C.qzPick(ti, R[mode], QSETS) };
const mtRight = () => mtA.filter(x => x === 0).length;
V.mtest = () => {
  const N = mtL.length;
  if (mtMode && mtI < N) {
    const [ti, qi] = mtL[mtI], id = QIDS[ti], T = qT(id), q = T.q[qi], pick = mtA[mtI], done = pick !== undefined, P = C.qzPerm(ti, qi);
    return `<div class="hcq mtq" id="mtQ" data-i="${mtI}"><div class="hcpro"><span id="mtN">${esc(t('mtQn', mtI + 1, N))}</span><span class="chipa lv${Q.L[qi]}" id="mtLv">${esc(t('mtLv')[Q.L[qi]])}</span></div>
    <div class="pm hcbar"><i style="width:${Math.round((mtI + (done ? 1 : 0)) / N * 100)}%"></i></div>
    <div class="card hcard"><div class="mttop"><span class="ci" style="background:${Q.T[ti][2]}">${Q.T[ti][1]}</span><b>${esc(T.n)}</b></div><h2 class="hqt" id="mtText">${esc(q[0])}</h2>
    <div class="hcopts" id="mtOpts">${P.map((k, j) => `<button type="button" class="hco${done ? (k === 0 ? ' ok' : k === pick ? ' bad' : ' dim') : ''}" data-k="${k}"${done ? ' disabled' : ''}><span class="dot">${done && k === 0 ? '✔' : done && k === pick ? '✘' : 'ABC'[j]}</span><span>${esc(q[1][k])}</span></button>`).join('')}</div>
    ${done ? `<div class="mtwhy ${pick === 0 ? 'ok' : 'bad'}" id="mtWhy"><b>${pick === 0 ? '✔ ' + esc(t('mtRight')) : '✘ ' + esc(t('mtWrong'))}</b>${pick === 0 ? '' : `<p class="ans">${esc(t('mtAnsIs'))} <b>${esc(q[1][0])}</b></p>`}<p>${esc(q[2])}</p></div>` : ''}</div>
    ${done ? `<button class="btn gold full" id="mtNext" type="button">${esc(mtI + 1 < N ? t('mtNext') : t('mtSee'))} ›</button>` : ''}</div>`;
  }
  if (mtMode && mtI >= N) {
    const R = mtRight(), quick = mtMode === 'quick', lv = R === N ? 2 : R >= Math.ceil(N * 0.6) ? 1 : 0, col = ['#D6453D', '#E8A000', '#1E9E62'][lv];
    const head = `<div class="ptitle"><h1>📝 ${esc(quick ? t('mtQuick') : qT(mtMode).n)}</h1></div>
    <div class="card hcres" id="mtRes"><div class="hbig"><span class="hr">${ring(R / N, col)}<b id="mtScore">${R}</b></span><div><b class="lv" id="mtMsg" style="color:${['var(--over)', '#B36B00', 'var(--ok)'][lv]}">${esc(quick && R === N ? t('mtAllRight') : t('mtMsg')[lv])}</b><small id="mtOf">${esc(t('mtScore', R, N))}</small></div></div>`;
    let body;
    if (quick) {
      const wrong = mtL.filter((_, i) => mtA[i] !== 0).map(x => x[0]);
      body = `<div class="mtlist" id="mtRows">${mtL.map(([ti], i) => `<div class="mtrow ${mtA[i] === 0 ? 'ok' : 'bad'}" data-row="${QIDS[ti]}"><span class="ci" style="background:${Q.T[ti][2]}">${Q.T[ti][1]}</span><span class="nm">${esc(qT(QIDS[ti]).n)}</span><b>${mtA[i] === 0 ? '✔' : '✘'}</b></div>`).join('')}</div></div>
      ${wrong.length ? `<div class="card" id="mtTips"><h2>💡 ${esc(t('mtWrongT'))}</h2>${wrong.map(ti => `<div class="hctip" data-tk="${QIDS[ti]}"><b>${Q.T[ti][1]} ${esc(qT(QIDS[ti]).n)}</b><p>${esc(qT(QIDS[ti]).tip)}</p><button class="btn line sm" type="button" data-prac="${QIDS[ti]}">${esc(t('mtPractise'))} ›</button></div>`).join('')}</div>` : ''}`;
    } else body = `</div><div class="card" id="mtTips"><h2>💡 ${esc(t('mtLearnH'))}</h2><div class="hctip" data-tk="${mtMode}"><p>${esc(qT(mtMode).tip)}</p></div></div>`;
    return head + body + `<p class="note" id="mtNote">ℹ️ ${esc(t('mtNote'))}</p>
    <button class="btn full shr" id="mtShare" type="button">📤 ${esc(t('shareRes'))}</button>
    <div class="btns"><button class="btn line" id="mtAgain" type="button">↻ ${esc(t('mtAgain'))}</button><button class="btn gold" id="mtAll" type="button">${esc(t('mtAll'))}</button></div>`;
  }
  const S = qz(), sum = C.qzSum(S, QIDS);
  return `<div class="ptitle"><h1>📝 ${esc(t('mtTitle'))}</h1></div>
  <div class="card hcin" id="mtIntro"><div class="hcart" aria-hidden="true"><span>📝</span><span>💡</span><span>🏆</span></div><p class="lead">${esc(t('mtIntro'))}</p>
  <ul class="hcpts">${t('mtPts').map((x, i) => `<li><span>${['📚', '📶', '🔒'][i]}</span>${esc(x)}</li>`).join('')}</ul>
  ${sum.done ? `<div class="mtsum" id="mtSum"><b>${esc(t('mtSum'))}</b><span>${esc(t('mtSumTx', sum.done, sum.pct))}</span></div>` : ''}
  <button class="btn gold full" id="mtQuick" type="button">⚡ ${esc(t('mtQuick'))} ›</button><p class="hclast">${esc(S.q ? t('mtQuickLast', S.q.s, dayLabel(S.q.at)) : t('mtQuickSub'))}</p></div>
  <h2 class="sech">${esc(t('mtTopics'))}</h2>
  <div class="hub mtgrid" id="mtTopics">${Q.T.map(([id, ic, bg]) => { const r = S.t[id]; return `<button type="button" class="htile mtt" data-topic="${id}"><span class="ic" style="background:${bg}">${ic}</span><b>${esc(qT(id).n)}</b><small class="${r ? (r.b >= 4 ? 'good' : '') : ''}">${esc(r ? t('mtBest', r.b) : t('mtNotDone'))}</small>${r ? `<i class="stars" aria-hidden="true">${'★'.repeat(r.b)}${'☆'.repeat(5 - r.b)}</i>` : ''}</button>` }).join('')}</div>`;
};
V.mtest.mount = r => {
  const top = () => scrollTo(0, 0), go = m => { mtStart(m); render(); top() };
  const qk = r.querySelector('#mtQuick'); if (qk) qk.onclick = () => go('quick');
  r.querySelectorAll('[data-topic]').forEach(b => b.onclick = () => go(b.dataset.topic));
  r.querySelectorAll('#mtOpts .hco').forEach(b => b.onclick = () => {
    if (mtA[mtI] !== undefined) return; mtA[mtI] = Number(b.dataset.k); render();
    // bring the answer + why box into view (header ~70 px, bottom bar ~90 px); if it all fits, show Next too
    const y = $('#mtWhy'), nx = $('#mtNext'); if (!y) return; const sm = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    const r = y.getBoundingClientRect(), nb = nx ? nx.getBoundingClientRect().bottom : r.bottom, room = innerHeight - 90;
    if (nb > room) scrollTo({ top: scrollY + Math.min(nb - room + 10, r.top - 80), behavior: sm });
  });
  const nx = r.querySelector('#mtNext'); if (nx) nx.onclick = () => {
    mtI++;
    if (mtI >= mtL.length) {
      const S = qz(), R = mtRight();
      if (mtMode === 'quick') S.q = { s: R, at: today() }; else S.t[mtMode] = { b: Math.max(R, S.t[mtMode] ? S.t[mtMode].b : 0), at: today() };
      S.r = S.r || {}; S.r[mtMode] = Math.min(99999, (S.r[mtMode] || 0) + 1); // next try shows the other set
      store.set('quiz', S);
    }
    render(); top();
  };
  const ag = r.querySelector('#mtAgain'); if (ag) ag.onclick = () => go(mtMode);
  const al = r.querySelector('#mtAll'); if (al) al.onclick = () => { mtMode = ''; render(); top() };
  r.querySelectorAll('[data-prac]').forEach(b => b.onclick = () => go(b.dataset.prac));
  const sh = r.querySelector('#mtShare'); if (sh) sh.onclick = shareMt;
};

/* Stage D3b: result picture 1080x1350 for health check + money test. Only scores and topic names: no money amounts, no names, no dates */
const loadImg = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src });
function picWrap(x, s, w) { const out = []; let cur = ''; for (const wd of String(s).split(' ')) { const tr = cur ? cur + ' ' + wd : wd; if (!cur || x.measureText(tr).width <= w) cur = tr; else { out.push(cur); cur = wd } } if (cur) out.push(cur); return out }
// largest font size (down to min) that fits width; if still too wide, cut with … so nothing ever leaves the picture
function picFit(x, s, w, size, weight, F, min) { let z = size; for (; z > min; z -= 2) { x.font = `${weight} ${z}px ${F}`; if (x.measureText(s).width <= w) return s } x.font = `${weight} ${min}px ${F}`; let c = String(s); while (c.length > 1 && x.measureText(c + '…').width > w) c = c.slice(0, -1); return c === s ? s : c + '…' }
// lines of wrapped text, shrinking the font until it fits in maxLines
function picLines(x, s, w, size, weight, F, min, maxLines) { let z = size, L; for (; ; z -= 2) { x.font = `${weight} ${z}px ${F}`; L = picWrap(x, s, w); if (L.length <= maxLines || z <= min) break } if (L.length > maxLines) { L = L.slice(0, maxLines); L[maxLines - 1] = picFit(x, L[maxLines - 1] + '…', w, z, weight, F, z) } return { L, z } }
async function resultPic(o) {
  const W1 = 1080, H1 = 1350, cv = document.createElement('canvas'); cv.width = W1; cv.height = H1; const x = cv.getContext('2d');
  try { await document.fonts.ready } catch (e) {}
  const F = getComputedStyle(document.body).fontFamily, icon = await loadImg('icon-192.png'), DK = '#1F2A2E', MU = '#5D6B6F';
  const g = x.createLinearGradient(0, 0, W1, H1); g.addColorStop(0, '#0E7C7B'); g.addColorStop(1, '#08484A'); x.fillStyle = g; x.fillRect(0, 0, W1, H1);
  // soft circles for a richer background
  [[960, 90, 170, 'rgba(255,201,74,.22)'], [1040, 300, 90, 'rgba(255,255,255,.08)'], [40, 1240, 150, 'rgba(255,255,255,.07)'], [980, 1300, 120, 'rgba(255,201,74,.14)']].forEach(([a, b, r, c]) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = c; x.fill() });
  if (icon) { x.save(); roundRect(x, 64, 52, 118, 118, 28); x.clip(); x.drawImage(icon, 64, 52, 118, 118); x.restore() }
  x.textAlign = 'left'; x.fillStyle = '#FFC94A'; x.fillText(picFit(x, t('appName'), 780, 64, 800, F, 40), 206, 118);
  x.fillStyle = '#fff'; x.fillText(picFit(x, t('appTag'), 780, 34, 600, F, 24), 206, 164);
  x.fillStyle = '#FFF9F0'; roundRect(x, 50, 214, W1 - 100, 930, 48); x.fill();
  x.textAlign = 'center'; x.fillStyle = DK; x.fillText(picFit(x, o.title, 900, 54, 800, F, 34), 540, 300);
  // score ring (left) + level words (right)
  const cx = 250, cy = 490, R = 140; x.lineCap = 'round'; x.lineWidth = 32;
  x.beginPath(); x.arc(cx, cy, R, 0, 7); x.strokeStyle = '#F1EADF'; x.stroke();
  if (o.score > 0) { x.beginPath(); x.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, o.score / o.max)); x.strokeStyle = o.col; x.stroke() }
  x.fillStyle = DK; x.font = `800 104px ${F}`; x.fillText(String(o.score), cx, cy + 30); x.fillStyle = MU; x.font = `700 34px ${F}`; x.fillText('/ ' + o.max, cx, cy + 82);
  x.textAlign = 'left'; const lv = picLines(x, o.level, 560, 58, 800, F, 36, o.stars !== undefined ? 1 : 2); x.fillStyle = o.col; x.font = `800 ${lv.z}px ${F}`;
  const ly = (lv.L.length > 1 ? 440 : 470) + (o.sub ? 0 : 30); lv.L.forEach((s, i) => x.fillText(s, 450, ly + i * lv.z * 1.25));
  if (o.sub) { x.fillStyle = MU; x.fillText(picFit(x, o.sub, 560, 36, 600, F, 24), 450, ly + lv.L.length * lv.z * 1.25 + 30) }
  if (o.stars !== undefined) { x.fillStyle = '#E8A000'; x.font = `700 52px ${F}`; x.fillText('★'.repeat(o.stars) + '☆'.repeat(o.max - o.stars), 450, ly + lv.L.length * lv.z * 1.25 + 100) }
  // middle part
  x.fillStyle = '#EDE3D3'; x.fillRect(100, 678, 880, 3);
  if (o.rows) { // health: 5 area bars
    x.fillStyle = DK; x.fillText(picFit(x, o.rowsHead, 880, 36, 800, F, 26), 100, 724);
    o.rows.forEach(([ic, nm, v, mx], i) => { const y = 778 + i * 58;
      x.textAlign = 'left'; x.fillStyle = DK; x.fillText(picFit(x, ic + ' ' + nm, 560, 32, 700, F, 22), 100, y);
      x.textAlign = 'right'; x.font = `800 32px ${F}`; x.fillText(v + ' / ' + mx, 980, y); x.textAlign = 'left';
      x.fillStyle = '#F1EADF'; roundRect(x, 100, y + 14, 880, 14, 7); x.fill();
      if (v > 0) { x.fillStyle = v >= 14 ? '#1A7F4E' : v >= 8 ? '#E8A000' : '#C23B33'; roundRect(x, 100, y + 14, Math.max(14, 880 * v / mx), 14, 7); x.fill() } });
  } else if (o.ticks) { // quick test: 12 topics in 2 columns
    o.ticks.forEach(([ic, nm, good], i) => { const X = i % 2 ? 560 : 100, y = 740 + Math.floor(i / 2) * 60;
      x.beginPath(); x.arc(X + 20, y - 11, 20, 0, 7); x.fillStyle = good ? '#1A7F4E' : '#C23B33'; x.fill();
      x.fillStyle = '#fff'; x.font = `800 26px ${F}`; x.textAlign = 'center'; x.fillText(good ? '✓' : '✗', X + 20, y - 2); x.textAlign = 'left';
      x.fillStyle = DK; x.fillText(picFit(x, ic + ' ' + nm, 370, 29, 700, F, 20), X + 52, y) });
  } else if (o.tip) { // one topic: the tip to remember
    x.fillStyle = DK; x.fillText(picFit(x, '💡 ' + o.tipHead, 880, 36, 800, F, 26), 100, 740);
    const tp = picLines(x, o.tip, 880, 42, 600, F, 28, 5); x.fillStyle = DK; x.font = `600 ${tp.z}px ${F}`; tp.L.forEach((s, i) => x.fillText(s, 100, 808 + i * tp.z * 1.45));
  }
  const nt = picLines(x, 'ℹ️ ' + o.note, 880, 25, 600, F, 20, 2); x.fillStyle = MU; x.font = `600 ${nt.z}px ${F}`; nt.L.forEach((s, i) => x.fillText(s, 100, 1114 - (nt.L.length - 1 - i) * nt.z * 1.35));
  // invite band
  x.textAlign = 'center'; x.fillStyle = '#FFC94A'; x.fillText(picFit(x, o.invite, 960, 44, 800, F, 28), 540, 1212);
  x.fillStyle = '#fff'; x.fillText(picFit(x, t('picFree'), 960, 32, 600, F, 22), 540, 1262);
  x.fillStyle = '#FFC94A'; x.font = `700 32px ${F}`; x.fillText('worldofwondersstudio.com', 540, 1314); x.textAlign = 'left';
  const blob = await new Promise(res => cv.toBlob(res, 'image/png'));
  const r = await saveBlob(blob, o.file, true, o.msg); if (r === 'dl') toast(t('picDone')); return r; /* run 101: say the picture was saved */
}
function shareHc(R) {
  const A = t('hcArea');
  return resultPic({ title: '🩺 ' + t('hcTitle'), score: R.score, max: 100, level: t('healthLv')[R.level], col: HRING[R.level], sub: '',
    rowsHead: t('hcAreas'), rows: C.HCAREAS.map(k => [HCICON[k], A[k], R.areas[k], 20]), note: t('hcNote'), invite: t('hcPicInv'), file: 'family-budget-health-check.png', msg: t('hcShareMsg', R.score) });
}
function shareMt() {
  const N = mtL.length, Rt = mtRight(), quick = mtMode === 'quick', lv = Rt === N ? 2 : Rt >= Math.ceil(N * 0.6) ? 1 : 0, col = ['#C23B33', '#B36B00', '#1A7F4E'][lv];
  const o = { title: '📝 ' + (quick ? t('mtQuick') : t('mtTitle')), score: Rt, max: N, level: quick && Rt === N ? t('mtAllRight') : t('mtMsg')[lv].split(':')[0], col, sub: t('mtScore', Rt, N),
    note: t('mtNote'), invite: t('mtPicInv'), file: 'family-budget-money-test.png', msg: t('mtShareMsg', Rt, N) };
  if (quick) o.ticks = mtL.map(([ti], i) => [Q.T[ti][1], qT(QIDS[ti]).n, mtA[i] === 0]);
  else { const ti = QIDS.indexOf(mtMode); o.title = '📝 ' + qT(mtMode).n; o.sub = t('mtScore', Rt, N); o.stars = Rt; o.tipHead = t('mtLearnH'); o.tip = qT(mtMode).tip }
  return resultPic(o);
}

/* run 34: 'Often added' quick fill - spends/income she repeated (same category + amount, 2+ times in 60 days), top 4 */
function quickPicks(type) {
  const valid = new Set((type === 'in' ? ICATS : spCats()).map(c => c[0])), from = addDays(today(), -60), G = {};
  D.entries().forEach(e => {
    if (!e || e.type !== type || !valid.has(e.cat) || !(e.amt > 0) || !(e.date >= from)) return;
    const k = e.cat + '|' + e.amt, g = G[k] || (G[k] = { cat: e.cat, amt: e.amt, n: 0, d: '', at: 0, pay: 'cash' }); g.n++;
    if (e.date > g.d || (e.date === g.d && (e.at || 0) > g.at)) { g.d = e.date; g.at = e.at || 0; g.pay = ['cash', 'upi', 'card'].includes(e.pay) ? e.pay : 'cash' }
  });
  return Object.values(G).filter(g => g.n >= 2).sort((a, b) => b.n - a.n || (b.d > a.d ? 1 : b.d < a.d ? -1 : b.at - a.at)).slice(0, 4);
}
/* add / edit entry */
function entryForm(e, presetType, presetEv) {
  const isNew = !e; e = e || { type: presetType || 'sp', amt: '', cat: '', note: '', date: today(), pay: 'cash', ev: presetEv || '' };
  let type = e.type, cat = e.cat, pay = e.pay || 'cash', ev = festById(e.ev) ? e.ev : '', evTouched = !!presetEv || !isNew, evAuto = false;
  const html = `
    <div class="seg ${type === 'in' ? 'inc' : 'sp'}" id="fType"><button type="button" data-v="sp" class="${type === 'sp' ? 'on' : ''}">➖ ${esc(t('addSpend'))}</button><button type="button" data-v="in" class="${type === 'in' ? 'on' : ''}">➕ ${esc(t('addIncome'))}</button></div>${isNew ? '<div class="qpick" id="fQuick" hidden></div>' : ''}
    <label class="f" for="fAmt">${esc(t('amount'))}</label>
    <div class="amt"><span>₹</span><input id="fAmt" data-money inputmode="decimal" autocomplete="off" placeholder="0" value="${e.amt === '' ? '' : esc(fmtMoneyStr(e.amt))}"></div>
    <label class="f">${esc(t('category'))}</label><div class="cats" id="fCats"></div><div class="newbox" id="fNewBox" hidden></div>
    <label class="f">${esc(t('payBy'))}</label><div class="chips" id="fPay">${['cash', 'upi', 'card'].map(p => `<button type="button" class="chip ${pay === p ? 'on' : ''}" data-v="${p}">${esc(t(p))}</button>`).join('')}</div>
    <div class="two"><div><label class="f" for="fDate">${esc(t('date'))}</label><input class="in" type="date" id="fDate" value="${esc(e.date)}"></div><div><label class="f" for="fNote">${esc(t('note'))}</label><input class="in" id="fNote" maxlength="60" placeholder="${esc(t('notePh'))}" value="${esc(e.note || '')}"></div></div>
    <div id="fEvBox" hidden></div>
    <div class="btns stick">${isNew ? '' : `<button class="btn red" id="fDel" type="button">${esc(t('del'))}</button>`}<button class="btn gold" id="fSave" type="button">✔ ${esc(t('save'))}</button></div>`;
  return { html, mount(root, done) {
    let newEmo = MYEMO[0];
    const drawCats = () => {
      root.querySelector('#fCats').innerHTML = (type === 'in' ? ICATS : spCats()).map(c => `<button type="button" class="cat ${cat === c[0] ? 'on' : ''}" data-v="${esc(c[0])}"><span class="ci" style="background:${c[2]}">${esc(c[1])}</span>${esc(catName(c[0], type === 'in'))}</button>`).join('') + (type === 'in' ? '' : `<button type="button" class="cat newc" id="fNewC"><span class="ci">➕</span>${esc(t('myCat'))}</button>`);
      root.querySelectorAll('#fCats .cat[data-v]').forEach(b => b.onclick = () => { cat = b.dataset.v; root.querySelectorAll('#fCats .cat').forEach(x => x.classList.toggle('on', x === b)) });
      const nb = root.querySelector('#fNewC'), box = root.querySelector('#fNewBox'); box.hidden = true; box.innerHTML = '';
      if (nb) nb.onclick = () => {
        box.innerHTML = `<label class="f" for="fNewN">${esc(t('myCatName'))}</label><input class="in" id="fNewN" maxlength="20" placeholder="${esc(t('myCatPh'))}"><div class="emos" id="fEmo">${MYEMO.map(m => `<button type="button" class="${m === newEmo ? 'on' : ''}" data-m="${m}">${m}</button>`).join('')}</div><div class="btns"><button class="btn line" type="button" id="fNewX">${esc(t('cancel'))}</button><button class="btn" type="button" id="fNewOk">➕ ${esc(t('catAdd'))}</button></div>`;
        box.hidden = false; box.querySelector('#fNewN').focus();
        box.querySelectorAll('#fEmo button').forEach(b => b.onclick = () => { newEmo = b.dataset.m; box.querySelectorAll('#fEmo button').forEach(x => x.classList.toggle('on', x === b)) });
        box.querySelector('#fNewX').onclick = () => { box.hidden = true; box.innerHTML = '' };
        box.querySelector('#fNewOk').onclick = () => { const c = addMyCat(box.querySelector('#fNewN').value, newEmo); if (c) { cat = c.id; drawCats(); toast(t('saved') + ' ✔') } };
      };
    };
    const drawQuick = () => {
      const q = root.querySelector('#fQuick'); if (!q) return; const inc = type === 'in', P = quickPicks(type);
      q.hidden = !P.length;
      q.innerHTML = P.length ? `<label class="f">⚡ ${esc(t('oftenH'))}</label><div class="qchips">${P.map((p, i) => `<button type="button" class="qchip" data-i="${i}" aria-label="${esc(t('oftenFill', catName(p.cat, inc), rupee(p.amt, true)))}"><span class="qe" aria-hidden="true">${esc(catInfo(p.cat, inc)[1])}</span><span class="qn">${esc(catName(p.cat, inc))}</span><b>${rupee(p.amt, true)}</b></button>`).join('')}</div>` : '';
      q.querySelectorAll('.qchip').forEach(b => b.onclick = () => {
        const p = P[+b.dataset.i]; root.querySelector('#fAmt').value = fmtMoneyStr(p.amt); cat = p.cat; pay = p.pay;
        root.querySelectorAll('#fCats .cat[data-v]').forEach(x => x.classList.toggle('on', x.dataset.v === cat));
        root.querySelectorAll('#fPay .chip').forEach(x => x.classList.toggle('on', x.dataset.v === pay));
        q.querySelectorAll('.qchip').forEach(x => x.classList.toggle('on', x === b)); drawEv();
      });
    };
    const drawEv = () => { /* run 50: festival chips - festivals whose dates cover the spend date, plus the one already picked */
      const box = root.querySelector('#fEvBox'), dt = root.querySelector('#fDate').value || today(), F = C.festOn(D.fests(), dt).slice(0, 4), sel = festById(ev);
      if (sel && !F.some(f => f.id === sel.id)) F.unshift(sel);
      if (evAuto && cat !== 'festival') { ev = ''; evAuto = false } /* review fix: auto-pick undone when the category changes away */
      if (!evTouched && !ev && cat === 'festival' && F.length === 1) { ev = F[0].id; evAuto = true }
      if (type !== 'sp' || !F.length) { box.hidden = true; box.innerHTML = ''; return }
      box.hidden = false;
      box.innerHTML = `<label class="f">${esc(t('fbChip'))}</label><div class="chips evchips" id="fEv"><button type="button" class="chip ${ev ? '' : 'on'}" data-ev="">${esc(t('fbNo'))}</button>${F.map(f => `<button type="button" class="chip evc ${ev === f.id ? 'on' : ''}" data-ev="${esc(f.id)}"><span aria-hidden="true">${esc(f.emo)}</span> ${esc(f.name)}</button>`).join('')}</div>`;
      box.querySelectorAll('#fEv .chip').forEach(b => b.onclick = () => { ev = b.dataset.ev; evTouched = true; evAuto = false; box.querySelectorAll('#fEv .chip').forEach(x => x.classList.toggle('on', x === b)) });
    };
    drawCats(); drawQuick(); drawEv();
    root.querySelector('#fDate').addEventListener('change', drawEv);
    root.querySelector('#fCats').addEventListener('click', () => setTimeout(drawEv, 0));
    root.querySelectorAll('#fType button').forEach(b => b.onclick = () => { if (type === b.dataset.v) return; type = b.dataset.v; cat = ''; root.querySelector('#fType').className = 'seg ' + (type === 'in' ? 'inc' : 'sp'); root.querySelectorAll('#fType button').forEach(x => x.classList.toggle('on', x === b)); drawCats(); drawQuick(); drawEv() });
    root.querySelectorAll('#fPay .chip').forEach(b => b.onclick = () => { pay = b.dataset.v; root.querySelectorAll('#fPay .chip').forEach(x => x.classList.toggle('on', x === b)) });
    root.querySelector('#fSave').onclick = () => {
      const amt = Math.round(parseFloat(String(root.querySelector('#fAmt').value).replace(/[,₹\s]/g, '')) * 100) / 100;
      if (!(amt > 0)) { toast(t('needAmount')); root.querySelector('#fAmt').focus(); return }
      if (amt > MAXAMT) { toast(t('amtMax')); root.querySelector('#fAmt').focus(); return }
      if (!cat) { toast(t('needCat')); return }
      const L = D.entries(), rec = { id: e.id || uid(), at: e.at || Date.now(), type, amt, cat, pay, date: root.querySelector('#fDate').value || today(), note: root.querySelector('#fNote').value.trim() };
      if (type === 'sp' && ev && festById(ev)) rec.ev = ev;
      if (type === 'sp' && e.bill) rec.bill = e.bill; /* run 51: editing a bill payment keeps its bill link (Bills month card 'Paid') */
      const i = L.findIndex(x => x.id === rec.id); if (i >= 0) L[i] = rec; else L.push(rec);
      if (!store.set('entries', L)) return; keepSafe(); if (i >= 0) toast(t('saved') + ' ✔'); else toastUndo(t('saved') + ' ✔', () => { store.set('entries', D.entries().filter(x => x.id !== rec.id)); toast(t('undone')); render() }); done && done(rec);
    };
    const del = root.querySelector('#fDel'); if (del) del.onclick = async () => { if (await ask(t('delAsk'), t('del'), true)) { const old = D.entries().find(x => x.id === e.id); store.set('entries', D.entries().filter(x => x.id !== e.id)); render(); /* run 92: a deleted entry can be brought back for 5 s (before: no message at all) */ if (old) toastUndo(t('undone'), () => { const L = D.entries(); if (!L.some(x => x.id === old.id)) { L.push(old); store.set('entries', L) } toast(t('saved') + ' ✔'); render() }) } };
  } };
}
V.add = (arg) => { const f = entryForm(null, arg === 'in' ? 'in' : 'sp'); V.add._f = f; return `<div class="ptitle"><h1>${esc(arg === 'in' ? t('qIncome') : t('qSpend'))}</h1></div><div class="card addc">${f.html}</div>` };
V.add.mount = r => { V.add._f.mount(r, () => { location.hash = '#home' }); setTimeout(() => { const a = r.querySelector('#fAmt'); a && a.focus() }, 50) };
function openEntry(id) { const e = D.entries().find(x => x.id === id); if (!e) return; const f = entryForm(e); sheet(`<h3>${esc(t('edit'))}</h3>${f.html}`, s => f.mount(s, () => { closeSheet(); render() })) }

/* entries list */
let entQ = '', entC = 'all', entP = 'all'; /* run 44: filter chips - category (or income) and paid-by; reset when leaving Entries */
const entKey = e => e.type === 'in' ? '__in' : catInfo(e.cat, false)[0]; /* unknown/deleted category ids group as Other, so 'Other' shows once */
function entOpts(M) {
  const by = {}; let inc = false; M.forEach(e => { if (e.type === 'in') inc = true; else { const k = entKey(e); by[k] = (by[k] || 0) + (Number(e.amt) || 0) } });
  const cats = Object.keys(by).sort((a, b) => by[b] - by[a] || (a < b ? -1 : 1)); if (inc) cats.push('__in');
  const pays = ['cash', 'upi', 'card'].filter(p => M.some(e => e.pay === p)), payRow = pays.length >= 2 || (pays.length === 1 && M.some(e => e.pay !== pays[0]));
  return { cats: cats.length >= 2 ? cats : [], pays: payRow ? pays : [] };
}
/* run 92: in kn/hi an English word ('milk', 'rent') also finds entries of that category (many type English words; same idea as the coach search, run 83) */
const entHas = (e, q) => { const inc = e.type === 'in'; if ((e.note + ' ' + catName(e.cat, inc)).toLowerCase().includes(q)) return true; if (lang === 'en' || /^u_/.test(e.cat || '')) return false; const en = (inc ? W.en.icats : W.en.cats) || {}; return String(en[e.cat] || '').toLowerCase().includes(q) };
V.entries = () => {
  const M = D.monthEntries(monthSel), O = entOpts(M);
  /* run 87: searching an amount (500, 1,250, ₹250, or Hindi/Kannada digits) now finds entries of that amount, not only notes and category names */
  const qd = String(entQ || '').replace(/[,₹\s]/g, '').replace(NATD, natD), qNum = /^\d+(\.\d+)?$/.test(qd) ? qd : '';
  if (!O.cats.includes(entC)) entC = 'all'; if (!O.pays.includes(entP)) entP = 'all';
  const L = M.filter(e => (entC === 'all' || entKey(e) === entC) && (entP === 'all' || e.pay === entP) && (!entQ || entHas(e, entQ.toLowerCase()) || (qNum && String(e.amt).includes(qNum)))).sort((a, b) => (b.date + b.at) > (a.date + a.at) ? 1 : -1);
  const T = D.totals(monthSel); const days = {}; L.forEach(e => (days[e.date] = days[e.date] || []).push(e));
  const on = entC !== 'all' || entP !== 'all' || !!entQ, fSp = L.filter(e => e.type !== 'in').reduce((a, e) => a + e.amt, 0), fIn = L.filter(e => e.type === 'in').reduce((a, e) => a + e.amt, 0);
  const cLbl = k => k === '__in' ? '💰 ' + t('income') : catInfo(k, false)[1] + ' ' + catName(k, false);
  const chip = (row, k, lbl, sel) => `<button type="button" class="chip${sel ? ' on' : ''}" data-${row}="${esc(k)}" aria-pressed="${sel}">${esc(lbl)}</button>`;
  return `<div class="ptitle"><h1>${esc(t('entries'))}</h1></div>
  <div class="mnav"><button type="button" id="mPrev" aria-label="${esc(t('prevM'))}">‹</button><b>${esc(monName(monthSel))}</b><button type="button" id="mNext" aria-label="${esc(t('nextM'))}">›</button></div>
  <div class="ivs"><div style="background:#FFE9E6"><small>${esc(t('spent'))}</small><b>${rupee(T.sp)}</b></div><div style="background:#DDF5E7"><small>${esc(t('income'))}</small><b>${rupee(T.inc)}</b></div></div>
  <input class="in" id="eQ" placeholder="🔍 ${esc(t('search'))}" value="${esc(entQ)}" style="margin-top:10px">
  ${O.cats.length ? `<div class="chips cochips efc" id="efC" role="group" aria-label="${esc(t('category'))}">${chip('c', 'all', t('coAll'), entC === 'all')}${O.cats.map(k => chip('c', k, cLbl(k), entC === k)).join('')}</div>` : ''}
  ${O.pays.length ? `<div class="efp" id="efP" role="group" aria-label="${esc(t('payBy'))}"><span class="efl">${esc(t('payBy'))}</span>${chip('p', 'all', t('coAll'), entP === 'all')}${O.pays.map(p => chip('p', p, t(p), entP === p)).join('')}</div>` : ''}
  ${on && L.length ? `<div class="efsum" id="efSum"><span>${esc([t('efN', L.length), fSp ? t('efSp', rupee(fSp)) : '', fIn ? t('efIn', rupee(fIn)) : ''].filter(Boolean).join(' · '))}</span><button type="button" class="efx" id="efX">${esc(t('efClear'))}</button></div>` : ''}
  <div class="card">${L.length ? Object.keys(days).map(d => `<div class="dayh"><span>${esc(dayLabel(d))}</span><span>${rupee(days[d].filter(e => e.type !== 'in').reduce((a, e) => a + e.amt, 0))}</span></div>${days[d].map(rowEntry).join('')}`).join('') : on && M.length ? `<div class="empty" id="efNone"><span class="e">🔍</span>${esc(t('efNone'))}<div style="margin-top:10px"><button class="btn line sm" id="efX2" type="button">${esc(t('efClear'))}</button></div></div>` : `<div class="empty"><span class="e">📭</span>${esc(t('noMonth'))}</div>`}</div>`;
};
V.entries.mount = r => {
  entBind(r); const q = r.querySelector('#eQ');
  /* run 92: typing in search no longer rebuilds the search box itself - phone keyboards (Gboard, Kannada/Hindi keyboards) build each word letter by letter, and a rebuilt box turned 'milk' into 'mmimilmilkmilk'. Only the list around the box is refreshed. */
  q.oninput = () => { entQ = q.value; entSwap(r, q) };
};
function entSwap(r, q) {
  const tmp = document.createElement('div'); tmp.innerHTML = V.entries(); const nq = tmp.querySelector('#eQ'), pre = [], post = []; let seen = false;
  [...tmp.childNodes].forEach(n => { if (n === nq) { seen = true; return } (seen ? post : pre).push(n) });
  [...r.childNodes].forEach(n => { if (n !== q) n.remove() }); q.before(...pre); q.after(...post); entBind(r); fitAmts(r);
}
function entBind(r) {
  bindEntryRows(r); monthNav(r);
  const keep = (sel, b) => { const x = $(sel); if (x && b) { const c = x.querySelector('[data-c="' + b + '"]'); if (c) x.scrollLeft = Math.max(0, c.offsetLeft - 14 - (x.clientWidth - c.offsetWidth) / 2) } };
  r.querySelectorAll('#efC .chip').forEach(b => b.onclick = () => { const sx = scrollY; entC = b.dataset.c; render(); scrollTo(0, sx); keep('#efC', entC) });
  r.querySelectorAll('#efP .chip').forEach(b => b.onclick = () => { const sx = scrollY; entP = b.dataset.p; render(); scrollTo(0, sx) });
  r.querySelectorAll('#efX, #efX2').forEach(b => b.onclick = () => { entC = 'all'; entP = 'all'; entQ = ''; render() });
  keep('#efC', entC !== 'all' && entC);
};
function monthNav(r) { r.querySelector('#mPrev').onclick = () => { monthSel = shiftMonth(monthSel, -1); render() }; r.querySelector('#mNext').onclick = () => { monthSel = shiftMonth(monthSel, 1); render() } }

/* budget */
/* run 43: 'about ₹X a day' for the rest of this month (only the current month, only with a total budget) */
function bdLine(left) {
  const A = C.dayAllow(left, today());
  const tx = A.over ? t('bdOver', A.days) : A.days === 1 ? t('bdLast', rupee(left)) : t('bdDay', A.days, rupee(A.perDay));
  return `<div class="bday${A.over ? ' over' : ''}" id="bdDay"><span aria-hidden="true">${A.over ? '⚠️' : '📅'}</span><span>${esc(tx)}</span></div>`;
}
/* run 50: festival budgets card (Budget screen) */
/* run 98: every festival is listed; older finished ones sit behind 'Show older (N)' on the Budget screen (they were hidden, so at 8 of 8 she could not delete one) */
let fbAll = false;
function festList() { const td = today(); const L = D.fests().map(f => ({ f, S: C.festStat(f, D.entries(), td) })); const rank = x => x.S.state === 'on' ? 0 : x.S.state === 'soon' ? 1 : 2; return L.sort((a, b) => rank(a) - rank(b) || (rank(a) === 2 ? (a.f.to < b.f.to ? 1 : -1) : (a.f.from < b.f.from ? -1 : a.f.from > b.f.from ? 1 : 0))) }
const festWhen = (f, S) => `${fullDate(f.from)} – ${fullDate(f.to)} · ${S.state === 'on' ? t('fbOn', S.days) : S.state === 'soon' ? t('fbSoon', S.days) : t('fbDone')}`;
function festMeter(S) { return `<div class="meter"><i class="${S.level}" style="width:${(S.p * 100).toFixed(1)}%"></i></div><div class="sub"><span>${esc(t('spent'))} ${rupee(S.sp)}</span>${S.over > 0 ? `<span class="over">${esc(t('over'))} ${rupee(S.over)}</span>` : `<span>${esc(t('remain'))} ${rupee(S.left)}</span>`}</div>` }
/* run 51: Home strip while a festival budget is on (up to 2): name, days left, left/over + bar; tap opens its details */
function festHome() {
  const A = festList().filter(x => x.S.state === 'on'), L = A.slice(0, 2); if (!L.length) return '';
  return `<div class="fhome" id="fhCard">${L.map(({ f, S }) => `<button type="button" class="fhrow" data-fhome="${esc(f.id)}" aria-label="${esc(f.name + ' · ' + t('fbOn', S.days) + ' · ' + (S.over > 0 ? t('over') + ' ' + rupee(S.over) : t('remain') + ' ' + rupee(S.left)))}"><span class="ci" aria-hidden="true">${esc(f.emo)}</span><span class="fhn"><b>${esc(f.name)}</b><small>${esc(t('fbOn', S.days))}</small></span><span class="fha${S.over > 0 ? ' over' : ''}"><small>${esc(S.over > 0 ? t('over') : t('remain'))}</small><b>${rupee(S.over > 0 ? S.over : S.left)}</b></span><span class="fhm"><i class="${S.level}" style="width:${(S.p * 100).toFixed(1)}%"></i></span></button>`).join('')}${A.length > 2 ? `<a class="lhmore bhmore" id="fhMore" href="#budget">${esc(t('frMore', A.length - 2))} ›</a>` : ''}</div>`;
}
function festCard() {
  const L = festList(), old = addDays(today(), -60), fin = L.filter(x => x.S.state === 'done'), done = fbAll ? fin : fin.filter(x => x.f.to >= old).slice(0, 2), older = fin.length - done.length, show = L.filter(x => x.S.state !== 'done').concat(done);
  return `<div class="fest" id="fbCard"><div class="fh"><span aria-hidden="true">🪔</span><div><b>${esc(t('fbT'))}</b><small>${esc(t('fbTx'))}</small></div></div>
  ${show.map(({ f, S }) => `<div class="fw${S.state === 'done' ? ' fdone' : ''}" data-fid="${esc(f.id)}"><button type="button" class="frow" data-fopen="${esc(f.id)}"><span class="ci" aria-hidden="true">${esc(f.emo)}</span><span class="fn"><b>${esc(f.name)}</b><small>${esc(festWhen(f, S))}</small></span><b class="fa">${rupee(S.amt)}</b></button>
  <div class="bud fm">${festMeter(S)}</div>${S.state !== 'done' ? `<button type="button" class="fadd" data-fadd="${esc(f.id)}" aria-label="${esc(t('fbAddL', f.name))}"><span aria-hidden="true">➕</span><span>${esc(t('fbAdd'))}</span></button>` : ''}</div>`).join('')}
  ${older ? `<button class="btn line full fnew" id="fbOlder" type="button">${esc(t('kOlder', older))}</button>` : ''}<button class="btn line full fnew" id="fbNew" type="button">➕ ${esc(t('fbNew'))}</button></div>`;
}
function festAdd(id) { const f = festById(id); if (!f) return; const ef = entryForm(null, 'sp', id); sheet(`<h3>${esc(f.emo)} ${esc(f.name)}</h3>${ef.html}`, s => { ef.mount(s, () => { closeSheet(); render() }); setTimeout(() => { const a = s.querySelector('#fAmt'); a && a.focus() }, 50) }) }
function festOpen(id) {
  const f = festById(id); if (!f) return; const S = C.festStat(f, D.entries(), today()), E = D.entries().filter(e => e.type === 'sp' && e.ev === id).sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : (b.at || 0) - (a.at || 0));
  sheet(`<div class="fsh"><span class="ci" aria-hidden="true">${esc(f.emo)}</span><div><h3>${esc(f.name)}</h3><small>${esc(festWhen(f, S))}</small></div></div>
  <div class="fsum"><div><small>${esc(t('fbAmt'))}</small><b>${rupee(S.amt)}</b></div><div><small>${esc(t('spent'))}</small><b id="fsSp">${rupee(S.sp)}</b></div><div class="${S.over > 0 ? 'over' : 'ok'}"><small>${esc(S.over > 0 ? t('over') : t('remain'))}</small><b id="fsLeft">${rupee(S.over > 0 ? S.over : S.left)}</b></div></div>
  <div class="bud fm">${festMeter(S)}</div>
  <h4 class="fsl">${esc(t('fbSpends', S.n))}</h4><div id="fsList">${E.length ? E.map(rowEntry).join('') : `<p class="empty" id="fsNone">${esc(t('fbNone'))}</p>`}</div>
  <div class="btns stick"><button class="btn line" id="fsEdit" type="button">✏️ ${esc(t('edit'))}</button><button class="btn gold" id="fsAdd" type="button">➕ ${esc(t('fbAdd'))}</button></div>`, s => {
    s.querySelectorAll('[data-eid]').forEach(r => r.onclick = () => openEntry(r.dataset.eid));
    s.querySelector('#fsEdit').onclick = () => festForm(id);
    s.querySelector('#fsAdd').onclick = () => festAdd(id);
  });
}
function festForm(id) {
  const old = id ? festById(id) : null; if (!id && D.fests().length >= FMAX) { if (!fbAll) { const y = scrollY; fbAll = true; render(); scrollTo(0, y) } return toast(t('fbMax')) }
  const f = old || { name: '', emo: '🪔', amt: '', from: today(), to: addDays(today(), 14) }; let em = f.emo;
  sheet(`<h3>${esc(id ? t('fbEdit') : t('fbNew'))}</h3>${id ? '' : `<label class="f">${esc(t('fbPick'))}</label><div class="qchips" id="fbPre">${FPRE.map(p => `<button type="button" class="qchip" data-p="${p[0]}"><span class="qe" aria-hidden="true">${p[1]}</span><span class="qn">${esc(t('fbPre')[p[0]])}</span></button>`).join('')}</div>`}
  <label class="f" for="fbN">${esc(t('fbName'))}</label><div class="fnm"><span class="ci" id="fbE" aria-hidden="true">${esc(em)}</span><input class="in" id="fbN" maxlength="30" placeholder="${esc(t('fbNamePh'))}" value="${esc(f.name)}"></div>
  <label class="f" for="fbA">${esc(t('fbAmt'))}</label><div class="amt"><span>₹</span><input id="fbA" data-money inputmode="numeric" autocomplete="off" placeholder="0" value="${f.amt === '' ? '' : esc(fmtMoneyStr(f.amt))}"></div>
  <div class="two"><div><label class="f" for="fbF">${esc(t('fbFrom'))}</label><input class="in" type="date" id="fbF" value="${esc(f.from)}"></div><div><label class="f" for="fbT">${esc(t('fbTo'))}</label><input class="in" type="date" id="fbT" value="${esc(f.to)}"></div></div>
  <div class="btns stick">${id ? `<button class="btn red" id="fbDel" type="button">${esc(t('del'))}</button>` : ''}<button class="btn gold" id="fbS" type="button">✔ ${esc(t('save'))}</button></div>`, s => {
    s.querySelectorAll('#fbPre .qchip').forEach(b => b.onclick = () => { const p = FPRE.find(x => x[0] === b.dataset.p); em = p[1]; s.querySelector('#fbE').textContent = em; const n = s.querySelector('#fbN'); n.value = p[0] === 'other' ? '' : t('fbPre')[p[0]] + ' ' + today().slice(0, 4); s.querySelectorAll('#fbPre .qchip').forEach(x => x.classList.toggle('on', x === b)); n.focus() });
    s.querySelector('#fbS').onclick = () => {
      const name = s.querySelector('#fbN').value.replace(/\s+/g, ' ').trim(), amt = Math.round(parseFloat(String(s.querySelector('#fbA').value).replace(/[,₹\s]/g, ''))), from = s.querySelector('#fbF').value, to = s.querySelector('#fbT').value;
      if (!name) { toast(t('needName')); s.querySelector('#fbN').focus(); return }
      if (!(amt > 0)) { toast(t('needAmount')); s.querySelector('#fbA').focus(); return }
      if (amt > MAXAMT) { toast(t('amtMax')); return }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to) || to < from) { toast(t('fbBadDate')); return }
      if (C.daysBetween(from, to) > FDAYS) { toast(t('fbLong')); return }
      const L = D.fests(), rec = { id: id || uid(), name, emo: FEMO.includes(em) ? em : '🎉', amt, from, to }, i = L.findIndex(x => x.id === rec.id);
      if (i >= 0) L[i] = rec; else L.push(rec); if (!store.set('fest', L)) return; keepSafe(); closeSheet(); toast(t('saved') + ' ✔'); render();
    };
    const d = s.querySelector('#fbDel'); if (d) d.onclick = async () => { if (await ask(t('fbDelAsk'), t('del'), true)) { const F0 = D.fests(), at = F0.findIndex(x => x.id === id), was = F0[at], ids = new Set(D.entries().filter(e => e.ev === id).map(e => e.id));
      if (!store.set('fest', F0.filter(x => x.id !== id))) return; store.set('entries', D.entries().map(e => { if (e.ev === id) { const c = Object.assign({}, e); delete c.ev; return c } return e })); render();
      /* run 98: Undo brings the budget back in its place, with its spends (not ones she has since moved to another festival) */
      if (was) toastUndo(t('undone'), () => { const L = D.fests(); if (L.length >= FMAX) return toast(t('fbMax')); if (!L.some(x => x.id === id)) { L.splice(at, 0, was); if (!store.set('fest', L)) return; store.set('entries', D.entries().map(e => ids.has(e.id) && !e.ev && e.type === 'sp' ? Object.assign({}, e, { ev: id }) : e)) } toast(t('saved') + ' ✔'); render() }) } };
  });
}
const budBar = (sp, lim) => { const lv = C.budgetLevel(sp, lim), p = lim > 0 ? Math.min(100, sp / lim * 100) : 0; return `<div class="meter"><i class="${lv}" style="width:${lim > 0 ? p : 0}%"></i></div><div class="sub"><span>${esc(t('spent'))} ${rupee(sp)}</span>${lim > 0 ? (sp > lim ? `<span class="over">${esc(t('over'))} ${rupee(sp - lim)}</span>` : `<span>${esc(t('remain'))} ${rupee(lim - sp)}</span>`) : '<span></span>'}</div>` };
const budTot = (m, sp, btot) => `<div class="top2"><div class="ci" style="background:var(--gold-soft)">💰</div><b>${esc(t('totalBudget'))}</b><b id="bTot" style="flex:0 0 auto;font-size:20px">${rupee(btot)}</b></div>${budBar(sp, btot)}${btot > 0 && m === ym(today()) ? bdLine(btot - sp) : ''}`;
V.budget = () => {
  const m = monthSel, T = D.totals(m), B = D.budgetFor(m) || {}, prev = D.budgetFor(shiftMonth(m, -1));
  const btot = Object.values(B).reduce((a, b) => a + (Number(b) || 0), 0);
  const AC = spCats(), cats = AC.filter(c => B[c[0]] > 0 || T.by[c[0]] > 0).concat(AC.filter(c => !(B[c[0]] > 0 || T.by[c[0]] > 0)));
  const bar = budBar;
  return `<div class="ptitle"><h1>${esc(t('budgetTitle'))}</h1><p>${esc(t('budgetSub'))}</p></div>
  <div class="mnav"><button type="button" id="mPrev" aria-label="${esc(t('prevM'))}">‹</button><b>${esc(monName(m))}</b><button type="button" id="mNext" aria-label="${esc(t('nextM'))}">›</button></div>
  <div class="card"><div class="bud" id="bTotBox">${budTot(m, T.sp, btot)}</div>
  ${prev && !Object.keys(B).length ? `<button class="btn line full" id="copyB" type="button" style="margin-top:8px">📋 ${esc(t('copyLast'))}</button>` : ''}</div>
  ${festCard()}
  <div class="card">${cats.map(c => `<div class="bud" data-c="${esc(c[0])}"><div class="top2"><div class="ci" style="background:${c[2]}">${esc(c[1])}</div><b>${esc(catName(c[0]))}</b><input data-money inputmode="numeric" aria-label="${esc(t('limit'))}" placeholder="${esc(t('limit'))}" value="${B[c[0]] > 0 ? fmtMoneyStr(B[c[0]]) : ''}" data-c="${esc(c[0])}"></div>${(B[c[0]] > 0 || T.by[c[0]] > 0) ? bar(T.by[c[0]] || 0, B[c[0]] || 0) : ''}</div>`).join('')}</div>`;
};
V.budget.mount = r => {
  monthNav(r);
  /* run 79: typing box to box - saving one box no longer redraws the page while she taps the next box (the tap and the typed number were lost); redraw once she leaves the boxes */
  let bPend = false; const inBud = () => { const a = document.activeElement; return !!(a && a.matches && a.matches('#view .bud input[data-c]')) };
  /* run 95: with many categories the redraw (set rows move to the top) threw her ~900 px away from the row she just typed - keep that row where it was on screen */
  let bLast = '';
  const bLater = () => setTimeout(() => { if (!bPend || inBud() || !r.isConnected) return; bPend = false; const q = c => document.querySelector(`#view .bud[data-c="${c}"]`), o = bLast && q(bLast), y0 = o ? o.getBoundingClientRect().top : null; render(); const n = y0 != null && q(bLast); if (n) scrollBy(0, n.getBoundingClientRect().top - y0) }, 0);
  r.querySelectorAll('.bud input').forEach(inp => { inp.onchange = () => { const all = D.budgets(); const B = all[monthSel] || {}; const v = Math.round(parseFloat(inp.value.replace(/[,₹\s]/g, ''))); if (v > MAXAMT) { toast(t('amtMax')); inp.value = B[inp.dataset.c] ? fmtMoneyStr(B[inp.dataset.c]) : ''; return } if (v > 0) B[inp.dataset.c] = v; else delete B[inp.dataset.c]; all[monthSel] = B; if (!store.set('budgets', all)) return; bPend = true; bLast = inp.dataset.c; const TT = D.totals(monthSel), tb = r.querySelector('#bTotBox'), row = inp.closest('.bud'), c = inp.dataset.c; if (tb) tb.innerHTML = budTot(monthSel, TT.sp, Object.values(B).reduce((a, b) => a + (Number(b) || 0), 0)); if (row) { row.querySelectorAll(':scope > .meter, :scope > .sub').forEach(x => x.remove()); if (B[c] > 0 || TT.by[c] > 0) { const d = document.createElement('div'); d.innerHTML = budBar(TT.by[c] || 0, B[c] || 0); row.append(...d.childNodes) } } bLater() }; inp.addEventListener('blur', bLater) });
  r.querySelectorAll('[data-fopen]').forEach(b => b.onclick = () => festOpen(b.dataset.fopen));
  r.querySelectorAll('[data-fadd]').forEach(b => b.onclick = () => festAdd(b.dataset.fadd));
  r.querySelector('#fbNew').onclick = () => festForm(null); const fo = r.querySelector('#fbOlder'); if (fo) fo.onclick = () => { const y = scrollY; fbAll = true; render(); scrollTo(0, y) };
  const cp = r.querySelector('#copyB'); if (cp) cp.onclick = () => { const all = D.budgets(); all[monthSel] = Object.assign({}, all[shiftMonth(monthSel, -1)]); store.set('budgets', all); toast(t('saved') + ' ✔'); render() };
};

/* goals */
const GEM = ['🪔', '💍', '🎓', '✈️', '🏠', '🏍️', '📱', '🩺', '🎁', '🐷'];
function ring(p, col) { const R = 31, Cc = 2 * Math.PI * R; return `<svg viewBox="0 0 74 74"><circle cx="37" cy="37" r="${R}" fill="none" stroke="#F1EADF" stroke-width="8"/><circle cx="37" cy="37" r="${R}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(Cc * Math.min(1, p)).toFixed(1)} ${Cc.toFixed(1)}"/></svg>` }
/* run 40: time left + one-tap monthly saving reminder (a monthly bill linked to the goal: gl = goal id) */
const goalBill = id => D.bills().find(b => b && b.gl === id && b.repeat === 'monthly');
const byDate = iso => { const [Y, M, Dd] = iso.split('-').map(Number); return `${Dd} ${t('months_')[M - 1]}${Y !== Number(today().slice(0, 4)) ? ' ' + Y : ''}` };
function goalLines(g, p, plan) {
  if (p >= 1) return `<div class="plan">${esc(t('reached'))}</div>`;
  if (plan.late) return `<div class="plan" style="color:var(--over)">${esc(t('goalLate'))}</div>`;
  let h = '';
  if (g.due) { const d = C.daysBetween(today(), g.due); h += `<div class="gtime" data-gtime="${esc(g.id)}">📅 ${esc(d <= 31 ? t('gDays', d, byDate(g.due)) : t('gMonths', plan.months, byDate(g.due)))}</div>` }
  h += plan.perMonth ? `<div class="plan">${esc(t('perMonth', rupee(plan.perMonth)))}</div>` : `<div class="plan">${esc(t('gToGo', rupee(plan.left)))}</div>`;
  const lb = goalBill(g.id);
  if (lb) h += `<button class="grem on" type="button" data-grem-edit="${esc(lb.id)}">🔔 ${esc(t('gRemOn', rupee(lb.amt, true), lb.day))}</button>`;
  else if (plan.perMonth) h += `<button class="grem" type="button" data-grem-new="${esc(g.id)}">🔔 ${esc(t('gRemBtn'))}</button>`;
  return h;
}
function goalSync(old, g) { /* run 40: after a goal edit, its reminder follows the new plan and name */
  const BL = D.bills(); let ch = false; const plan = C.goalPlan(g.target, g.saved, g.due, today());
  BL.forEach(b => { if (!b || b.gl !== g.id) return; if (plan.perMonth && b.amt !== plan.perMonth) { b.amt = plan.perMonth; ch = true } if (old.name !== g.name && b.name === t('gRemName', old.name).slice(0, 40)) { b.name = t('gRemName', g.name).slice(0, 40); ch = true } });
  if (ch) store.set('bills', BL);
}
function goalRemind(id) {
  const g = D.goals().find(x => x.id === id); if (!g) return; const plan = C.goalPlan(g.target, g.saved, g.due, today()); if (!plan.perMonth) return;
  const td = today(), [Y, M] = td.split('-').map(Number), next1 = M === 12 ? `${Y + 1}-01-01` : `${Y}-${String(M + 1).padStart(2, '0')}-01`, day = g.due && g.due < next1 ? Math.max(Number(td.slice(8, 10)), Math.min(28, Number(g.due.slice(8, 10)))) : 1;
  billForm(null, { name: t('gRemName', g.name).slice(0, 40), amt: plan.perMonth, repeat: 'monthly', day, date: today(), cat: 'savings', emi: null, gl: g.id });
}
V.goals = () => {
  const G = D.goals();
  return `<div class="ptitle"><h1>${esc(t('goalsTitle'))}</h1><p>${esc(t('goalsSub'))}</p></div>
  <button class="btn gold full" id="gNew" type="button">＋ ${esc(t('newGoal'))}</button>
  <a class="chban" href="#chal" id="gCh"><span class="ce">🏆</span><span class="tx"><b>${esc(t('chTitle'))}</b><small>${esc(chActiveLine() || t('chList'))}</small></span><span class="arr">›</span></a>
  <a class="chban kban" href="#kids" id="gKids"><span class="ce">👧</span><span class="tx"><b>${esc(t('kTitle'))}</b><small>${esc(kidsLine() || t('kList'))}</small></span><span class="arr">›</span></a>
  ${G.length ? G.map(g => { const p = g.target > 0 ? g.saved / g.target : 0, plan = C.goalPlan(g.target, g.saved, g.due, today()); return `<div class="card" id="g-${esc(g.id)}"><div class="goal"><div class="ring">${ring(p, p >= 1 ? '#1E9E62' : '#F4A51C')}<div class="e">${esc(g.emoji || '🎯')}</div></div><div class="tx"><b>${esc(g.name)}</b><div class="amts"><b>${rupee(g.saved)}</b> / ${rupee(g.target)} · ${Math.round(p * 100)}%</div>${goalLines(g, p, plan)}</div></div><div class="btns"><button class="btn line sm" data-gedit="${esc(g.id)}" type="button">${esc(t('edit'))}</button><button class="btn sm" data-gadd="${esc(g.id)}" type="button">＋ ${esc(t('addMoney'))}</button></div></div>` }).join('') : `<div class="card"><div class="empty"><span class="e">🐷</span>${esc(t('noGoals'))}</div></div>`}`;
};
V.goals.mount = r => { r.querySelector('#gNew').onclick = () => goalForm(); r.querySelectorAll('[data-grem-new]').forEach(b => b.onclick = () => goalRemind(b.dataset.gremNew)); r.querySelectorAll('[data-grem-edit]').forEach(b => b.onclick = () => billForm(b.dataset.gremEdit)); r.querySelectorAll('[data-gedit]').forEach(b => b.onclick = () => goalForm(b.dataset.gedit)); r.querySelectorAll('[data-gadd]').forEach(b => b.onclick = () => goalMoney(b.dataset.gadd)) };
function goalForm(id, pre) {
  const G = D.goals(), g = G.find(x => x.id === id) || pre || { name: '', target: '', saved: 0, due: '', emoji: '🪔' }; let em = g.emoji;
  sheet(`<h3>${esc(id ? t('edit') : t('newGoal'))}</h3><div class="emojis" id="gEm">${GEM.map(e => `<button type="button" class="${e === em ? 'on' : ''}">${e}</button>`).join('')}</div>
  <label class="f" for="gN">${esc(t('goalName'))}</label><input class="in" id="gN" maxlength="40" placeholder="${esc(t('goalNamePh'))}" value="${esc(g.name)}">
  <div class="two"><div><label class="f" for="gT">${esc(t('target'))}</label><input class="in" id="gT" data-money inputmode="numeric" value="${esc(fmtMoneyStr(g.target))}"></div><div><label class="f" for="gD">${esc(t('byDate'))}</label><input class="in" id="gD" type="date" value="${esc(g.due || '')}"></div></div>
  <div class="btns stick">${id ? `<button class="btn red" id="gDel" type="button">${esc(t('del'))}</button>` : ''}<button class="btn gold" id="gS" type="button">✔ ${esc(t('save'))}</button></div>`, s => {
    s.querySelectorAll('#gEm button').forEach(b => b.onclick = () => { em = b.textContent; s.querySelectorAll('#gEm button').forEach(x => x.classList.toggle('on', x === b)) });
    s.querySelector('#gS').onclick = () => { const name = s.querySelector('#gN').value.trim(), target = Math.round(parseFloat(s.querySelector('#gT').value.replace(/[,₹\s]/g, ''))); if (!name) return toast(t('needName')); if (!(target > 0)) return toast(t('needAmount')); if (target > MAXAMT) return toast(t('amtMax')); const L = D.goals(); const rec = Object.assign({}, g, { id: g.id || uid(), name, target, due: s.querySelector('#gD').value, emoji: em }); const i = L.findIndex(x => x.id === rec.id); if (i >= 0) L[i] = rec; else L.push(rec); store.set('goals', L); if (g.id) goalSync(g, rec); closeSheet(); if (pre && !g.id && rec.bl) toast(t('baGoalOk', name)); render() };
    const d = s.querySelector('#gDel'); if (d) d.onclick = async () => { if (await ask(goalBill(id) ? t('gDelAsk') : t('delAsk'), t('del'), true)) { const G0 = D.goals(), at = G0.findIndex(x => x.id === id), was = G0[at], B0 = D.bills(), rem = B0.map((x, i) => [x, i]).filter(([x]) => x && x.gl === id);
      if (!store.set('goals', G0.filter(x => x.id !== id))) return; store.set('bills', B0.filter(x => !(x && x.gl === id))); render();
      /* run 99: Undo brings back the goal and its monthly reminder */
      if (was) toastUndo(t('undone'), () => { if (putBack('goals', was, at)) { rem.forEach(([x, i]) => putBack('bills', x, i)); toast(t('saved') + ' ✔') } render() }) } };
  });
}
function celebrate(g) {
  const old = $('#party'); if (old) old.remove();
  const box = document.createElement('div'); box.id = 'party'; box.className = 'party'; box.setAttribute('role', 'status');
  const cols = ['#FFC94A', '#F4A51C', '#18A39C', '#E25A7A', '#6A3FA0', '#1E9E62'];
  let bits = ''; for (let i = 0; i < 36; i++) bits += `<i style="left:${(i * 37 % 100)}%;background:${cols[i % cols.length]};animation-delay:${(i % 9) * 0.07}s;--dx:${(i % 7) * 12 - 36}px;--r:${(i * 53) % 360}deg"></i>`;
  box.innerHTML = bits + `<div class="pcard"><span>${esc(g.emoji)}</span><b>${esc(g.title || t('reached'))}</b><small>${esc(g.sub != null ? g.sub : g.name + ' · ' + rupee(g.target))}</small></div>`;
  document.body.appendChild(box); box.onclick = () => box.remove(); setTimeout(() => box.remove(), 3200);
}
function goalMoney(id, pre, onDone) {
  const g = D.goals().find(x => x.id === id); if (!g) return; let sign = 1;
  sheet(`<h3>${esc(g.emoji)} ${esc(g.name)}</h3><div class="seg" id="gm" style="margin-top:8px"><button type="button" class="on" data-v="1">＋ ${esc(t('addMoney'))}</button><button type="button" data-v="-1">− ${esc(t('takeOut'))}</button></div><div class="amt"><span>₹</span><input id="gA" data-money inputmode="decimal" placeholder="0" value="${pre > 0 ? esc(fmtMoneyStr(pre)) : ''}"></div><div class="btns"><button class="btn gold" id="gOk" type="button">✔ ${esc(t('save'))}</button></div>`, s => {
    s.querySelectorAll('#gm button').forEach(b => b.onclick = () => { sign = Number(b.dataset.v); s.querySelectorAll('#gm button').forEach(x => x.classList.toggle('on', x === b)) });
    s.querySelector('#gOk').onclick = () => { const a = parseFloat(s.querySelector('#gA').value.replace(/[,₹\s]/g, '')); if (!(a > 0)) return toast(t('needAmount')); if (a > MAXAMT) return toast(t('amtMax')); const L = D.goals(); const x = L.find(y => y.id === id); if ((Number(x.saved) || 0) + sign * a > MAXAMT) return toast(t('amtMax')); const was = x.saved; x.saved = Math.min(MAXAMT, Math.max(0, Math.round(((Number(x.saved) || 0) + sign * a) * 100) / 100)); if (!store.set('goals', L)) return; closeSheet(); toast(x.saved >= x.target ? t('reached') : t('saved') + ' ✔'); if (onDone && sign > 0) onDone(x, a); render(); if (was < x.target && x.saved >= x.target) celebrate(x) };
    setTimeout(() => { const a = s.querySelector('#gA'); a && a.focus() }, 50);
  });
}

/* bills & EMIs */
/* run 39: this month's bills summary (paid vs still to pay) + WhatsApp reminder text for a due bill */
const amtNum = v => Math.round((Number(v) || 0) * 100) / 100;
function billMonth() {
  const td = today(), mo = ym(td), [Y, M] = mo.split('-').map(Number), end = mo + '-' + String(new Date(Y, M, 0).getDate()).padStart(2, '0');
  let paid = 0, np = 0, left = 0, nl = 0, late = 0; const E = D.entries();
  D.bills().forEach(b => {
    if (!b || !(Number(b.amt) > 0)) return;
    const a = amtNum(b.amt), due = billDue(b);
    const pe = E.filter(e => e && e.bill === b.id && e.type === 'sp' && typeof e.date === 'string' && ym(e.date) === mo); /* real payments this month (amount actually paid) */
    if (pe.length) { paid += pe.reduce((s, e) => s + amtNum(e.amt), 0); np++ }
    else if ((typeof b.paidOn === 'string' && ym(b.paidOn) === mo) || (typeof b.paidFor === 'string' && ym(b.paidFor) === mo)) { paid += a; np++ } /* paid before run 39 (no tagged entry) */
    if (due && due <= end) { left += a; nl++; if (due < td) late++ }
  });
  return { paid: amtNum(paid), np, left: amtNum(left), nl, late, mName: t('months_')[M - 1] };
}
function billSum() {
  const S = billMonth(); if (!S.np && !S.nl) return '';
  const pct = Math.round(S.paid / ((S.paid + S.left) || 1) * 100);
  return `<div class="bsum" id="bSum"><div class="bsh"><span aria-hidden="true">🗓️</span><b>${esc(t('bsT', S.mName))}</b></div>
  <div class="bsr"><div class="bp"><small>✔ ${esc(t('bsPaid'))}</small><b id="bsPaid">${rupee(S.paid, true)}</b><i>${esc(t('bsN', S.np))}</i></div><div class="bl${S.late ? ' late' : ''}"><small>⏳ ${esc(t('bsLeft'))}</small><b id="bsLeft">${rupee(S.left, true)}</b><i>${esc(t('bsN', S.nl))}${S.late ? ' · ' + esc(t('bsLate', S.late)) : ''}</i></div></div>
  <div class="bsm" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${esc(t('bsPaid') + ' ' + pct + '%')}"><i style="width:${pct}%"></i></div>
  ${!S.nl && S.np ? `<p class="bsok" id="bsAll">${esc(t('bsAll', S.mName))}</p>` : ''}</div>`;
}
/* run 49: 'Save for it' on a big bill -> savings goal linked by bl (bill id); open goal first, else the latest reached one */
function baGoal(bid) { const L = D.goals().filter(g => g && g.bl === bid); return L.find(g => finA(g.saved) < finA(g.target)) || L[L.length - 1] || null }
function baSave(bid) { const b = D.bills().find(x => x && x.id === bid); if (!b) return; const due = C.nextDue(b, today()); goalForm(null, { name: String(b.name || '').slice(0, 40), target: Math.ceil(amtNum(b.amt)), saved: 0, due: due || '', emoji: { school: '🎓', medical: '🩺', emi: '🏠', rent: '🏠', phone: '📱' }[b.cat] || '🐷', bl: b.id }) }
/* run 48: big yearly / one-time bills in the next 12 months + how much to put aside each month */
function bigAheadCard() {
  const td = today(), R = C.bigAhead(D.bills(), td); if (!R.rows.length) return '';
  const ty = td.slice(0, 4), mon = iso => { const [Y, M] = iso.split('-').map(Number); return t('months_')[M - 1] + (String(Y) !== ty ? ' ' + Y : '') };
  const show = R.rows.slice(0, 4), more = R.rows.length - show.length;
  return `<div class="bahead" id="baCard"><div class="bah"><span aria-hidden="true">🐷</span><div><b>${esc(t('baT'))}</b><small>${esc(t('baTx'))}</small></div></div>
  ${show.map(r => { const g = baGoal(r.id); return `<div class="barw"><button type="button" class="barow tap" data-baedit="${esc(r.id)}"><span class="ci" style="background:${catInfo(r.cat)[2]}" aria-hidden="true">${catInfo(r.cat)[1]}</span><span class="ban"><b>${esc(r.name)}</b><small>${esc(t('baIn', mon(r.due), r.ml))}</small></span><b class="baa">${rupee(r.amt, true)}</b></button>
  ${g ? `<button type="button" class="bagl have${finA(g.saved) >= finA(g.target) ? ' done' : ''}" data-bagoal="${esc(g.id)}"><span aria-hidden="true">${finA(g.saved) >= finA(g.target) ? '✅' : '🎯'}</span><span>${esc(t('baGoal', rupee(finA(g.saved), true), rupee(finA(g.target), true)))}</span></button>` : `<button type="button" class="bagl" data-basave="${esc(r.id)}" aria-label="${esc(t('baSaveL', r.name))}"><span aria-hidden="true">🐷</span><span>${esc(t('baSave'))}</span></button>`}</div>` }).join('')}
  ${more > 0 ? `<p class="bamore">${esc(t('baMore', more))}</p>` : ''}
  <div class="batot"><span>${esc(t('baTot'))}</span><b id="baTot">${rupee(R.total, true)}</b></div>
  <p class="baset" id="baSet">💡 ${esc(t('baSet', rupee(R.perMonth, true)))}</p></div>`;
}
const fullDate = iso => { const [, M, Dd] = iso.split('-').map(Number); return `${Dd} ${t('months_')[M - 1]}` };
function waText(b, due) { const k = C.daysBetween(today(), due), nm = String(b.name || '').replace(/\s+/g, ' ').trim(); return t(k < 0 ? 'waLate' : k === 0 ? 'waToday' : 'waDue', nm, rupee(b.amt, true), fullDate(due)) }
const waLink = (b, due) => 'https://wa.me/?text=' + encodeURIComponent(waText(b, due));
V.bills = () => {
  const L = D.bills().map(b => ({ b, due: billDue(b) })).sort((a, b) => (a.due || '9999') < (b.due || '9999') ? -1 : 1);
  return `<div class="ptitle"><h1>${esc(t('billsTitle'))}</h1><p>${esc(t('billsSub'))}</p></div>
  ${billSum()}
  <button class="btn gold full" id="bNew" type="button">＋ ${esc(t('newBill'))}</button>
  <div class="card bills">${L.length ? L.map(({ b, due }) => `<div class="row"><div class="ci" style="background:${catInfo(b.cat)[2]}">${catInfo(b.cat)[1]}</div><div class="tx tap" data-bedit="${esc(b.id)}"><b>${esc(b.name)}</b><small>${rupee(b.amt)}${due ? ' · ' + esc(dayLabel(due)) : b.gl && D.goals().some(g => g.id === b.gl) ? ' · ' + esc(t('gRemEnd')) : ' · ✔'}${esc(emiInfo(b))}</small></div>${due ? `<div class="bact">${dueChip(due)}<div class="bbt">${C.daysBetween(today(), due) <= 7 ? `<a class="btn sm wa" data-bwa="${esc(b.id)}" href="${esc(waLink(b, due))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t('waBtnL', b.name))}" title="${esc(t('waBtnL', b.name))}"><span aria-hidden="true">💬</span></a>` : ''}<button class="btn sm" data-bpay="${esc(b.id)}" type="button">✔ ${esc(t('markPaid'))}</button></div></div>` : ''}</div>`).join('') : `<div class="empty"><span class="e">🧾</span>${esc(t('noBills'))}</div>`}</div>
  ${bigAheadCard()}`;
};
V.bills.mount = r => { r.querySelector('#bNew').onclick = () => billForm(); r.querySelectorAll('[data-bedit]').forEach(b => b.onclick = () => billForm(b.dataset.bedit)); r.querySelectorAll('[data-baedit]').forEach(b => b.onclick = () => billForm(b.dataset.baedit)); r.querySelectorAll('[data-basave]').forEach(b => b.onclick = () => baSave(b.dataset.basave)); r.querySelectorAll('[data-bagoal]').forEach(b => b.onclick = () => { location.hash = '#goals' }); r.querySelectorAll('[data-bpay]').forEach(b => b.onclick = () => payBill(b.dataset.bpay)) };
function billForm(id, pre) {
  const b = D.bills().find(x => x.id === id) || pre || { name: '', amt: '', repeat: 'monthly', day: new Date().getDate(), date: today(), cat: 'power', emi: null }; let rep = b.repeat, cat = b.cat;
  const BC = ['power', 'phone', 'rent', 'gas', 'school', 'emi', 'savings', 'invest', 'medical', 'help', 'milk', 'other']; if (cat && !BC.includes(cat) && spCats().some(c => c[0] === cat)) BC.unshift(cat); /* her own or other category stays pickable */
  sheet(`<h3>${esc(id ? t('edit') : t('newBill'))}</h3>
  <label class="f" for="bN">${esc(t('billName'))}</label><input class="in" id="bN" maxlength="40" placeholder="${esc(t('billNamePh'))}" value="${esc(b.name)}">
  <label class="f" for="bA">${esc(t('amount'))}</label><input class="in" id="bA" data-money inputmode="decimal" value="${esc(fmtMoneyStr(b.amt))}">
  <label class="f">${esc(t('repeat'))}</label><div class="chips" id="bR">${['monthly', 'yearly', 'once'].map(x => `<button type="button" class="chip ${rep === x ? 'on' : ''}" data-v="${x}">${esc(t(x))}</button>`).join('')}</div>
  <div id="bWhen"></div>
  <label class="f">${esc(t('category'))}</label><div class="cats" id="bC">${BC.map(id => spCats().find(c => c[0] === id)).filter(Boolean).map(c => `<button type="button" class="cat ${cat === c[0] ? 'on' : ''}" data-v="${c[0]}"><span class="ci" style="background:${c[2]}">${c[1]}</span>${esc(catName(c[0]))}</button>`).join('')}</div>
  <div id="bEmi"></div>
  <div class="btns stick">${id ? `<button class="btn red" id="bDel" type="button">${esc(t('del'))}</button>` : ''}<button class="btn gold" id="bS" type="button">✔ ${esc(t('save'))}</button></div>
  ${id ? `<button class="btn line full" id="bCal" type="button" style="margin-top:10px">📅 ${esc(t('calAdd'))}</button>` : ''}
  ${id ? billHist(b) : ''}`, s => {
    const when = () => { s.querySelector('#bWhen').innerHTML = rep === 'monthly' ? `<label class="f" for="bD">${esc(t('dueDay'))}</label><input class="in" id="bD" type="number" min="1" max="31" inputmode="numeric" value="${esc(b.day || 1)}">` : `<label class="f" for="bDt">${esc(t('dueDate'))}</label><input class="in" id="bDt" type="date" value="${esc(b.date || today())}">` };
    const emiBox = () => { s.querySelector('#bEmi').innerHTML = cat === 'emi' ? `<div class="two"><div><label class="f" for="bET">${esc(t('emiMonths'))}</label><input class="in" id="bET" inputmode="numeric" value="${esc(b.emi && b.emi.total || '')}"></div><div><label class="f" for="bEP">${esc(t('emiPaid'))}</label><input class="in" id="bEP" inputmode="numeric" value="${esc(b.emi && b.emi.paid || 0)}"></div></div>` : '' };
    when(); emiBox();
    s.querySelectorAll('#bR .chip').forEach(x => x.onclick = () => { rep = x.dataset.v; s.querySelectorAll('#bR .chip').forEach(y => y.classList.toggle('on', y === x)); when() });
    s.querySelectorAll('#bC .cat').forEach(x => x.onclick = () => { cat = x.dataset.v; s.querySelectorAll('#bC .cat').forEach(y => y.classList.toggle('on', y === x)); emiBox(); if (cat === 'emi') { const eb = s.querySelector('#bET'); if (eb) eb.scrollIntoView({ block: 'center' }) } /* run 86: the EMI months boxes appeared below the visible sheet (320-360 px) while Save stayed in view */ });
    s.querySelector('#bS').onclick = () => {
      const name = s.querySelector('#bN').value.trim(), amt = parseFloat(s.querySelector('#bA').value.replace(/[,₹\s]/g, ''));
      if (!name) return toast(t('needName')); if (!(amt > 0)) return toast(t('needAmount')); if (amt > MAXAMT) return toast(t('amtMax'));
      const rec = Object.assign({}, b, { id: b.id || uid(), name, amt: Math.round(amt * 100) / 100, repeat: rep, cat });
      if (rep === 'monthly') rec.day = Math.min(31, Math.max(1, parseInt(s.querySelector('#bD').value, 10) || 1)); else rec.date = s.querySelector('#bDt').value || today();
      if (!b.id || rec.repeat !== b.repeat || rec.day !== b.day || rec.date !== b.date) { delete rec.paidFor; delete rec.paidOn; rec.start = !b.id && b.rg && rep === 'monthly' ? ym(today()) + '-01' : today() }
      if (!(rec.rg && rep === 'monthly')) delete rec.rg;
      if (!(rec.gl && rep === 'monthly')) delete rec.gl;
      rec.emi = cat === 'emi' ? { total: parseInt(s.querySelector('#bET').value, 10) || 0, paid: parseInt(s.querySelector('#bEP').value, 10) || 0 } : null;
      if (rec.emi && rec.emi.total > 0 && rec.emi.paid > rec.emi.total) { toast(t('emiMore')); const ep = s.querySelector('#bEP'); ep.focus(); ep.select && ep.select(); return } /* run 81: a typo (paid 30 of 24) silently ended the EMI reminder */
      const L = D.bills(); const i = L.findIndex(x => x.id === rec.id); if (i >= 0) L[i] = rec; else L.push(rec); if (!store.set('bills', L)) return; closeSheet(); toast(!b.id && rec.rg ? t('rgBillOk', name) : !b.id && rec.gl ? t('gRemOk', rec.day) : t('saved') + ' ✔'); render();
    };
    const d = s.querySelector('#bDel'); if (d) d.onclick = async () => { if (await ask(t('delAsk'), t('del'), true)) { const B0 = D.bills(), at = B0.findIndex(x => x.id === id), was = B0[at]; if (!store.set('bills', B0.filter(x => x.id !== id))) return; render(); if (was) toastUndo(t('undone'), () => { if (putBack('bills', was, at)) toast(t('saved') + ' ✔'); render() }) } }; /* run 99: Undo */
    const cal = s.querySelector('#bCal'); if (cal) cal.onclick = () => calendarFile(b);
  });
}
async function payBill(id) {
  let L = D.bills(), b = L.find(x => x.id === id); if (!b) return; const due = billDue(b); if (!due) return;
  if (!(await ask(t('payAsk', b.name, rupee(b.amt), dayLabel(due)), t('markPaid')))) return;
  L = D.bills(); b = L.find(x => x.id === id); if (!b || billDue(b) !== due) return;
  const b0 = { paidFor: b.paidFor, paidOn: b.paidOn, ep: b.emi && b.emi.paid }, eid = uid();
  b.paidFor = due; b.paidOn = today(); if (b.emi && b.emi.total) b.emi.paid = Math.min(b.emi.total, (b.emi.paid || 0) + 1);
  store.set('bills', L);
  const E = D.entries(); E.push({ id: eid, at: Date.now(), type: 'sp', amt: b.amt, cat: b.cat, pay: '', date: today(), note: b.name, bill: b.id }); store.set('entries', E);
  let gx = null, was = 0; if (b.gl) { const G = D.goals(); gx = G.find(x => x && x.id === b.gl); if (gx) { was = Number(gx.saved) || 0; gx.saved = Math.min(MAXAMT, Math.round((was + amtNum(b.amt)) * 100) / 100); store.set('goals', G) } }
  const added = gx ? Math.round((gx.saved - was) * 100) / 100 : 0;
  render();
  /* run 99: wrong bill tapped - Undo makes it due again, takes out the spend (and the money put in the goal) */
  toastUndo(gx ? t('gRemPaid', rupee(b.amt, true), gx.name) : t('paidOk'), () => {
    const L2 = D.bills(), x = L2.find(y => y.id === id); if (!x || x.paidFor !== due || !D.entries().some(e => e.id === eid)) return render();
    ['paidFor', 'paidOn'].forEach(k => { if (b0[k] === undefined) delete x[k]; else x[k] = b0[k] }); if (x.emi && x.emi.total) x.emi.paid = b0.ep || 0;
    if (!store.set('bills', L2)) return; store.set('entries', D.entries().filter(e => e.id !== eid));
    if (gx) { const G = D.goals(), g = G.find(y => y && y.id === gx.id); if (g) { g.saved = Math.max(0, Math.round(((Number(g.saved) || 0) - added) * 100) / 100); store.set('goals', G) } }
    const pt = $('#party'); if (pt) pt.remove(); toast(t('undone')); render();
  }); if (gx && was < gx.target && gx.saved >= gx.target) setTimeout(() => celebrate(gx), 50);
}
/* run 66: one month's bills for the PDF report. Paid = spends tagged with the bill in that month (+ old paidOn/paidFor mark), same as billMonth(); this month also: date passed / due later this month (still to pay). Past months: every-month bills with no payment = 'No payment noted'. */
function billPeriod(mo) {
  const td = today(), cur = ym(td); if (typeof mo !== 'string' || !/^\d{4}-\d{2}$/.test(mo) || mo > cur) return null;
  const [Y, M] = mo.split('-').map(Number), end = mo + '-' + pad(new Date(Y, M, 0).getDate()), E = D.entries(), iso = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
  const R = []; let paid = 0, np = 0, left = 0, nl = 0, late = 0;
  D.bills().forEach(b => {
    if (!b || !(Number(b.amt) > 0)) return;
    const a = amtNum(b.amt), pe = E.filter(e => e && e.bill === b.id && e.type === 'sp' && iso(e.date) && ym(e.date) === mo).sort((x, y) => x.date < y.date ? 1 : x.date > y.date ? -1 : 0);
    let pd = null;
    if (pe.length) pd = { amt: amtNum(pe.reduce((s, e) => s + amtNum(e.amt), 0)), date: pe[0].date, n: pe.length };
    else if (iso(b.paidOn) && ym(b.paidOn) === mo) pd = { amt: a, date: b.paidOn, n: 1 };
    else if (iso(b.paidFor) && ym(b.paidFor) === mo) pd = { amt: a, date: iso(b.paidOn) ? b.paidOn : b.paidFor, n: 1 };
    const due = mo === cur ? billDue(b) : null, dueIn = !!due && due <= end;
    if (dueIn) { left += a; nl++; if (due < td) late++ }
    if (pd) { paid += pd.amt; np++ }
    let st, tx;
    if (pd) { st = 'ok'; tx = '✔ ' + t('bhPaid', rupee(pd.amt, true), fullDate(pd.date)) + (pd.n > 1 ? ' · ' + t('bhTimes', pd.n) : '') }
    else if (dueIn) { st = due < td ? 'late' : 'due'; tx = st === 'late' ? '! ' + t('bhLate') : '⏳ ' + t('bhDue', fullDate(due)) }
    else if (b.repeat === 'monthly' && !b.gl && !(iso(b.start) && ym(b.start) > mo) && !(b.emi && b.emi.total > 0 && (b.emi.paid || 0) >= b.emi.total)) { st = 'no'; tx = '– ' + t('bhNone') }
    else return;
    R.push({ b, st, tx, k: (pd && pd.date) || due || end, pd });
  });
  const O = { late: 0, due: 1, ok: 2, no: 3 }; R.sort((x, y) => O[x.st] - O[y.st] || (x.k < y.k ? -1 : x.k > y.k ? 1 : 0));
  return { R, paid: amtNum(paid), np, left: amtNum(left), nl, late, cur: mo === cur };
}
/* run 68: year PDF bills table - each month of the year up to this month through billPeriod (same paid rule as the month PDF).
   Every-month bills: 'Paid N of M months' + months with no payment / date passed; yearly/once: each payment. This month's not-yet-due bills are not counted. */
function billYear(yr) {
  const cur = ym(today()); if (typeof yr !== 'string' || !/^\d{4}$/.test(yr) || yr > cur.slice(0, 4)) return null;
  const by = {}, ord = []; let paid = 0;
  for (let i = 1; i <= 12; i++) { const mo = yr + '-' + pad(i); if (mo > cur) break; const P = billPeriod(mo); if (!P) continue;
    P.R.forEach(r => { if (r.st === 'due') return; const id = r.b.id; if (!by[id]) { by[id] = { b: r.b, ok: 0, miss: [], pays: [], amt: 0 }; ord.push(id) } const X = by[id];
      if (r.st === 'ok') { X.ok++; X.amt += r.pd.amt; X.pays.push(r.pd); paid += r.pd.amt } else X.miss.push(i) }) }
  const R = ord.map(id => by[id]).filter(X => X.ok || X.b.repeat === 'monthly').map(X => ({ ...X, mon: X.b.repeat === 'monthly', amt: amtNum(X.amt) }));
  R.sort((x, y) => (y.mon && y.miss.length) - (x.mon && x.miss.length) || y.miss.length - x.miss.length || y.amt - x.amt);
  return { R, paid: amtNum(paid), np: R.filter(X => X.ok).length };
}
/* run 62: bill payment history (edit form) - monthly: last 6 months from the bill's start; yearly/once: last 6 payments. Payments = spends tagged with the bill (Mark paid) + old paidOn mark */
function billHistData(b, td) {
  td = td || today(); const mo = ym(td), E = D.entries().filter(e => e && e.bill === b.id && e.type === 'sp' && typeof e.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(e.date) && e.date <= td && Number(e.amt) > 0);
  const pays = E.map(e => ({ date: e.date, amt: amtNum(e.amt) }));
  if (typeof b.paidOn === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(b.paidOn) && b.paidOn <= td && !E.some(e => ym(e.date) === ym(b.paidOn))) pays.push({ date: b.paidOn, amt: amtNum(b.amt), old: true }); /* marked paid before run 39 */
  pays.sort((x, y) => x.date < y.date ? 1 : x.date > y.date ? -1 : 0);
  if (b.repeat !== 'monthly') return { monthly: false, rows: pays.slice(0, 6).map(p => ({ mo: ym(p.date), paid: p.amt, date: p.date, n: 1 })), avg: 0 };
  const first = [typeof b.start === 'string' && /^\d{4}-\d{2}/.test(b.start) ? ym(b.start) : null, pays.length ? ym(pays[pays.length - 1].date) : null].filter(Boolean).sort()[0] || mo;
  const rows = []; let [Y, M] = mo.split('-').map(Number);
  for (let i = 0; i < 6; i++) {
    const k = `${Y}-${String(M).padStart(2, '0')}`; if (k < first) break;
    const P = pays.filter(p => ym(p.date) === k), r = { mo: k, paid: amtNum(P.reduce((s, p) => s + p.amt, 0)), date: P.length ? P[0].date : '', n: P.length };
    if (!P.length && k === mo) { const due = billDue(b); if (due && ym(due) === mo) r.due = due }
    rows.push(r); M--; if (!M) { M = 12; Y-- }
  }
  const pm = rows.filter(r => r.n).map(r => r.paid);
  return { monthly: true, rows, avg: pm.length >= 2 ? Math.round(pm.reduce((s, a) => s + a, 0) / pm.length) : 0 };
}
function billHist(b) {
  if (!b || !b.id) return ''; const td = today(), H = billHistData(b, td), ty = td.slice(0, 4);
  const mn = k => { const [Y, M] = k.split('-').map(Number); return t('months_')[M - 1] + (String(Y) !== ty ? ' ' + Y : '') };
  if (!H.rows.length) return `<div class="bhist" id="bHist"><div class="bhh"><span aria-hidden="true">🧾</span><b>${esc(t('bhT'))}</b></div><p class="bhe" id="bhEmpty">${esc(t('bhEmpty'))}</p></div>`;
  return `<div class="bhist" id="bHist"><div class="bhh"><span aria-hidden="true">🧾</span><b>${esc(t('bhT'))}</b></div>
  ${H.rows.map(r => { const st = r.n ? 'ok' : r.due ? (r.due < td ? 'late' : 'due') : 'no'; const tx = r.n ? t('bhPaid', rupee(r.paid, true), fullDate(r.date))  : r.due ? (r.due < td ? t('bhLate') : t('bhDue', fullDate(r.due))) : t('bhNone');
    return `<div class="bhr ${st}" data-bhmo="${esc(r.mo)}"><b>${esc(mn(r.mo))}</b><span><i aria-hidden="true">${st === 'ok' ? '✔' : st === 'late' ? '!' : st === 'due' ? '⏳' : '–'}</i>${esc(tx)}${r.n > 1 ? ` <em class="bht">· ${esc(t('bhTimes', r.n))}</em>` : ''}</span></div>` }).join('')}
  ${H.avg ? `<p class="bhavg" id="bhAvg">💡 ${esc(t('bhAvg', rupee(H.avg, true)))}</p>` : ''}</div>`;
}
/* .ics calendar reminder: repeats with an alarm 1 day before at 9 am */
function icsFor(b, nowISO) {
  const due = C.nextDue(b, nowISO) || nowISO, d = due.replace(/-/g, ''), stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const md = b.day >= 31 ? '-1' : b.day > 28 ? `28,29${b.day >= 30 ? ',30' : ''};BYSETPOS=-1` : b.day;
  const rr = b.repeat === 'monthly' ? `RRULE:FREQ=MONTHLY;BYMONTHDAY=${md}${b.emi && b.emi.total ? `;COUNT=${Math.max(1, b.emi.total - (b.emi.paid || 0))}` : (() => { const g = b.gl && D.goals().find(x => x.id === b.gl); return g && g.due ? `;UNTIL=${g.due.replace(/-/g, '')}` : '' })()}\r\n` : b.repeat === 'yearly' ? 'RRULE:FREQ=YEARLY\r\n' : '';
  const txt = s => String(s).replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/[\\;,]/g, m => '\\' + m);
  const fold = line => { const enc = new TextEncoder(); let out = '', cur = ''; for (const ch of line) { if (enc.encode(cur + ch).length > 74) { out += cur + '\r\n '; cur = '' } cur += ch } return out + cur };
  return `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Family Budget//EN\r\nBEGIN:VEVENT\r\nUID:${String(b.id).replace(/[^A-Za-z0-9_-]/g, '') || 'bill'}@familymoney\r\nDTSTAMP:${stamp}\r\nDTSTART;VALUE=DATE:${d}\r\n${fold('SUMMARY:' + txt('₹' + b.amt + ' — ' + b.name))}\r\n${rr}BEGIN:VALARM\r\nACTION:DISPLAY\r\n${fold('DESCRIPTION:' + txt(b.name))}\r\nTRIGGER:-PT15H\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n`;
}
/* run 59: .ics for a lent/borrowed return-by date (one day, alarm 9 am the day before; same UID on re-add so the phone updates it) */
function lnIcs(x) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''), gave = x.dir === 'gave', left = Math.max(0, Math.round(((Number(x.amt) || 0) - (Number(x.back) || 0)) * 100) / 100);
  const txt = s => String(s).replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/[\\;,]/g, m => '\\' + m);
  const fold = line => { const enc = new TextEncoder(); let out = '', cur = ''; for (const ch of line) { if (enc.encode(cur + ch).length > 74) { out += cur + '\r\n '; cur = '' } cur += ch } return out + cur };
  const sum = t(gave ? 'lnCalGet' : 'lnCalGive', rupee(left, true), String(x.name || '').replace(/\s+/g, ' ').trim()), d = String(x.by).replace(/-/g, '');
  return `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Family Budget//EN\r\nBEGIN:VEVENT\r\nUID:ln-${String(x.id).replace(/[^A-Za-z0-9_-]/g, '') || 'lend'}@familymoney\r\nDTSTAMP:${stamp}\r\nDTSTART;VALUE=DATE:${d}\r\n${fold('SUMMARY:' + txt('🤝 ' + sum))}\r\nBEGIN:VALARM\r\nACTION:DISPLAY\r\n${fold('DESCRIPTION:' + txt(sum))}\r\nTRIGGER:-PT15H\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n`;
}
/* run 59: phone browsers turn a Kannada/Hindi file name into 'download' (no .ics, calendar will not open it) -> ASCII name only, event text stays in her language */
const icsName = (s, fb) => String(s || '').normalize('NFKD').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || fb;
/* run 103: the .ics file saved with no message - now 'Calendar file saved ✔ Open it and the phone will remind you.' */
const calSaid = r => { if (r) toast(t('calDone')) };
function lnCalFile(x) { const blob = new Blob([lnIcs(x)], { type: 'text/calendar' }); saveBlob(blob, icsName(x.name, 'lend-reminder') + '-' + x.by + '.ics', false).then(calSaid) }
function calendarFile(b) { const blob = new Blob([icsFor(b, today())], { type: 'text/calendar' }); saveBlob(blob, icsName(b.name, 'bill-reminder') + '.ics', false).then(calSaid) }

/* calculators */
let calcTab = 'emi'; const calcVals = {};
const CALCS = {
  emi: { f: [['loanAmt', 1000000, 'm'], ['ratePa', 9], ['years', 20]], run: v => { const r = C.emi(v[0], v[1], v[2] * 12); return r && { main: [t('resEmi'), rupee(r.emi, 1)], grid: [[t('resTotal'), rupee(r.total)], [t('resInt'), rupee(r.interest)]], split: [r.principal, r.interest], say: t('emiSay', rupee(r.emi, 1), r.months, rupee(r.interest)) } } },
  sip: { f: [['monthlyAmt', 2000, 'm'], ['retPa', 10], ['years', 10]], run: v => { const r = C.sip(v[0], v[1], v[2]); return r && { main: [t('resValue'), rupee(r.value)], grid: [[t('resInvested'), rupee(r.invested)], [t('resGain'), rupee(r.gain)]], split: [r.invested, r.gain], say: t('sipSay', rupee(r.value), r.months) } } },
  goal: { f: [['goalAmt', 500000, 'm'], ['years', 5], ['retPa', 8]], run: v => { const r = C.goalSip(v[0], v[2], v[1]); return r && { main: [t('resSaveMo'), rupee(r.monthly, 1)], grid: [[t('resInvested'), rupee(r.invested)], [t('resGainA'), rupee(r.gain)]], split: [r.invested, Math.max(0, r.gain)], say: t('goalSay', rupee(r.monthly, 1), r.months, rupee(r.target)) } } },
  fd: { f: [['deposit', 100000, 'm'], ['ratePa', 7], ['years', 5]], run: v => { const r = C.fd(v[0], v[1], v[2]); return r && { main: [t('resValue'), rupee(r.value)], grid: [[t('resInvested'), rupee(r.principal)], [t('resIntEarn'), rupee(r.interest)]], split: [r.principal, r.interest], say: t('fdSay', rupee(r.value)) } } },
  rd: { f: [['monthlyAmt', 5000, 'm'], ['ratePa', 7], ['months', 24]], run: v => { const r = C.rd(v[0], v[1], v[2]); return r && { main: [t('resValue'), rupee(r.value)], grid: [[t('resInvested'), rupee(r.deposited)], [t('resIntEarn'), rupee(r.interest)]], split: [r.deposited, r.interest], say: t('rdSay', rupee(r.value)) } } },
  emg: { f: [['moExp', 20000, 'm'], ['coverMo', 6], ['haveSaved', 0, 'm'], ['canSave', 5000, 'm']], run: v => { const r = C.emergency(v[0], v[1], v[2], v[3]); return r && { main: [t('resEmg'), rupee(r.target)], grid: [[t('resStill'), rupee(r.need)], [t('resTime'), r.months === null ? '—' : t('moN', r.months)]], split: [r.have, r.need], say: r.need === 0 ? t('emgDone') : r.months ? t('emgSay', rupee(r.target), v[1], rupee(v[3]), r.months) : t('emgSayNo', rupee(r.target), v[1]) } } },
  ret: { f: [['moExpToday', 30000, 'm'], ['yrsToRet', 25], ['yrsInRet', 25], ['inflPa', 6], ['retBefore', 10], ['retAfter', 7]], run: v => { const r = C.retirement(v[0], v[1], v[2], v[3], v[4], v[5]); return r && { main: [t('resCorpus'), rupee(r.corpus)], grid: [[t('resExpThen'), rupee(r.monthlyThen)], [t('resSaveMo'), rupee(r.monthly)]], split: [r.invested, Math.max(0, r.gain)], say: t('retSay', rupee(v[0]), rupee(r.monthlyThen), v[1], Math.round(v[2]), rupee(r.corpus), rupee(r.monthly)) } } },
  inf: { f: [['costToday', 100000, 'm'], ['inflPa', 6], ['years', 10]], run: v => { const r = C.inflation(v[0], v[1], v[2]); return r && { main: [t('resFuture'), rupee(r.future)], grid: [[t('costToday'), rupee(r.today)], [t('resRise'), rupee(r.rise)]], split: [r.today, r.rise], say: t('inflSay', v[2], rupee(r.today), rupee(r.future), rupee(r.worth)) } } },
  si: { f: [['principal', 50000, 'm'], ['ratePa', 8], ['years', 3]], run: v => { const r = C.simple(v[0], v[1], v[2]); return r && { main: [t('resIntEarn'), rupee(r.interest, 1)], grid: [[t('principal'), rupee(r.principal)], [t('total'), rupee(r.total, 1)]], split: [r.principal, r.interest], say: t('siSay', rupee(r.total, 1)) } } },
  ci: { f: [['principal', 50000, 'm'], ['ratePa', 8], ['years', 3]], run: v => { const r = C.compound(v[0], v[1], v[2]); return r && { main: [t('resIntEarn'), rupee(r.interest, 1)], grid: [[t('principal'), rupee(r.principal)], [t('total'), rupee(r.total, 1)]], split: [r.principal, r.interest], say: t('ciSay', rupee(r.total, 1)) } } }
};
/* run 77: rate/years boxes - a phone keyboard comma decimal ('6,5') means 6.5, not 65 */
const numF = (v, m) => { let x = String(v == null ? '' : v).replace(/[₹%\s]/g, ''); if (!m && /^\d*,\d{1,2}$/.test(x)) x = x.replace(',', '.'); return parseFloat(x.replace(/,/g, '')) };
let calcJump = false;
/* run 84: after Calculate, bring the answer box above the bottom bar (it sat under the bar at 320/360 px); never scroll its top under the header */
function resShow(sel) { const o = document.querySelector(sel); if (!o) return; const tb = document.querySelector('#tabs'), hd = document.querySelector('header.top'), lim = (tb && tb.getClientRects().length ? tb.getBoundingClientRect().top : innerHeight) - 12, top = hd && hd.getClientRects().length ? hd.getBoundingClientRect().bottom + 8 : 8, r = o.getBoundingClientRect(); if (r.bottom > lim) scrollBy(0, Math.max(0, Math.min(r.bottom - lim, r.top - top))) }
const CICON = { emi: '🏠', sip: '📈', goal: '🎯', fd: '🏦', rd: '🗓️', emg: '🛟', ret: '🧓', inf: '🛒', si: '➗', ci: '🔁' };
const CNAME = { emi: 'cEmi', sip: 'cSip', goal: 'cGoal', fd: 'cFd', rd: 'cRd', emg: 'cEmg', ret: 'cRet', inf: 'cInf', si: 'cSi', ci: 'cCi' };
V.calc = () => {
  const c = CALCS[calcTab], vals = calcVals[calcTab] || c.f.map(x => x[1]);
  return `<div class="ptitle"><h1>${esc(t('calcTitle'))}</h1><p>${esc(t('calcSub'))}</p></div>
  <div class="ctabs" id="cT">${Object.keys(CALCS).map(k => `<button type="button" data-k="${k}" class="${k === calcTab ? 'on' : ''}"><span class="ce" aria-hidden="true">${CICON[k]}</span>${esc(t(CNAME[k]))}</button>`).join('')}</div>
  <div class="card" id="cCard"><h2>${CICON[calcTab]} ${esc(t(CNAME[calcTab]))}</h2>${c.f.map((f, i) => `<label class="f" for="cv${i}">${esc(t(f[0]))}</label><input class="in" id="cv${i}"${f[2] === 'm' ? ' data-money' : ''} inputmode="decimal" value="${esc(f[2] === 'm' ? fmtMoneyStr(vals[i]) : vals[i])}">`).join('')}
  <button class="btn gold full" id="cGo" type="button" style="margin-top:14px">${esc(t('calc'))}</button><div id="cRes"></div><div class="disc">ℹ️ ${esc(t('disclaimer'))}</div></div>`;
};
V.calc.mount = r => {
  r.querySelectorAll('#cT button').forEach(b => b.onclick = () => { calcTab = b.dataset.k; calcJump = true; render() });
  if (calcJump) { calcJump = false; const cd = r.querySelector('#cCard'), hd = document.querySelector('header.top'); scrollTo(0, Math.max(0, cd.getBoundingClientRect().top + scrollY - (hd ? hd.getBoundingClientRect().height : 0) - 10)) }
  const go = () => { const c = CALCS[calcTab], v = c.f.map((f, i) => numF(r.querySelector('#cv' + i).value, f[2] === 'm')); calcVals[calcTab] = v; const res = c.run(v); const box = r.querySelector('#cRes'); if (!res) { box.innerHTML = `<div class="res"><div class="say">${esc(t('needAmount'))}</div></div>`; return } const tot = res.split[0] + res.split[1]; box.innerHTML = `<div class="res" id="cOut"><div class="main">${esc(res.main[0])}<b>${esc(res.main[1])}</b></div><div class="grid">${res.grid.map(g => `<div>${esc(g[0])}<b>${esc(g[1])}</b></div>`).join('')}</div><div class="split"><i style="width:${(res.split[0] / tot * 100).toFixed(1)}%"></i><i style="width:${(res.split[1] / tot * 100).toFixed(1)}%"></i></div><div class="say">${esc(res.say)}</div></div><button class="btn line full shr" id="cShare" type="button" style="margin-top:12px">📤 ${esc(t('calcShare'))}</button>`; const shb = box.querySelector('#cShare'); if (shb) shb.onclick = () => { /* run 87: send the result as text (WhatsApp / any app); no picture, no link */ const tx = [CICON[calcTab] + ' ' + t(CNAME[calcTab])].concat(c.f.map((f, i) => t(f[0]) + ': ' + r.querySelector('#cv' + i).value), [res.main[0] + res.main[1]], res.grid.map(g => g[0] + ': ' + g[1]), [res.say, t('calcTail')]).join('\n'); if (navigator.share) navigator.share({ text: tx }).catch(() => {}); else window.open('https://wa.me/?text=' + encodeURIComponent(tx), '_blank', 'noopener') } };
  const goS = () => { go(); resShow('#cRes') }; r.querySelector('#cGo').onclick = goS; r.querySelectorAll('.in').forEach(i => i.onkeydown = e => { if (e.key === 'Enter') goS() }); go();
};

/* what-if planner (Stage C2) — 5 scenarios, line chart over the years; returns are assumptions */
const shortRs = v => { const a = Math.abs(v); const f = x => (Math.round(x * 10) / 10).toLocaleString('en-IN'); return a >= 1e7 ? '₹' + f(v / 1e7) + ' Cr' : a >= 1e5 ? '₹' + f(v / 1e5) + ' L' : rupee(v) };
function lineChart(a, b, la, lb, ea, eb) {
  const W0 = 300, H0 = 156, L = 60, R = 8, T = 10, B = 24, n = Math.max(a.length, b.length) - 1, mx = Math.max(1, ...a, ...b);
  const X = i => L + (W0 - L - R) * (n ? i / n : 0), Y = v => T + (H0 - T - B) * (1 - v / mx);
  const path = s => s.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(' ');
  const area = s => `${path(s)} L${X(s.length - 1).toFixed(1)} ${Y(0)} L${X(0)} ${Y(0)}Z`;
  const ticks = [0, Math.round(n / 2), n].filter((v, i, A) => A.indexOf(v) === i);
  return `<div class="wchart" id="wChart" role="img" aria-label="${esc(t('chartLblW'))}"><svg viewBox="0 0 ${W0} ${H0}" preserveAspectRatio="xMidYMid meet">
    ${[0, .5, 1].map(f => `<line x1="${L}" x2="${W0 - R}" y1="${Y(mx * f).toFixed(1)}" y2="${Y(mx * f).toFixed(1)}" class="gl"/><text x="${L - 4}" y="${(Y(mx * f) + 4).toFixed(1)}" text-anchor="end" class="yl">${esc(shortRs(mx * f))}</text>`).join('')}
    <path d="${area(b)}" class="ab"/><path d="${path(a)}" class="la"/><path d="${path(b)}" class="lb"/>
    ${ticks.map(i => `<text x="${X(i).toFixed(1)}" y="${H0 - 6}" text-anchor="${i === 0 ? 'start' : i === n ? 'end' : 'middle'}" class="xl">${i}</text>`).join('')}
  </svg><div class="xcap">${esc(t('xYears'))} →</div>
  <div class="wlg"><div><i class="la"></i><span>${esc(la)}</span><b>${esc(ea || rupee(a[a.length - 1]))}</b></div><div><i class="lb"></i><span>${esc(lb)}</span><b>${esc(eb || rupee(b[b.length - 1]))}</b></div></div></div>`;
}
function barCompare(va, vb, la, lb) {
  const mx = Math.max(1, va, vb), w = v => Math.max(2, Math.round(v / mx * 100));
  return `<div class="wchart" id="wChart" role="img" aria-label="${esc(t('chartLblW'))}"><div class="wbars"><div><span>${esc(la)}</span><div class="tr"><i class="la" style="width:${w(va)}%"></i></div><b>${rupee(va)}</b></div><div><span>${esc(lb)}</span><div class="tr"><i class="lb" style="width:${w(vb)}%"></i></div><b>${rupee(vb)}</b></div></div></div>`;
}
const ym2 = m => t('yrMo', Math.floor(m / 12), m % 12);
const WHATIF = {
  cut: { f: [['cutAmt', 2000, 'm'], ['retPa', 7], ['years', 10]], run: v => { const r = C.whatCut(v[0], v[1], v[2]); return r && { main: [t('resAfterY', v[2]), rupee(r.value)], grid: [[t('keptHome'), rupee(r.kept)], [t('resGainA'), rupee(r.gain)]], chart: lineChart(r.a, r.b, t('lgKept'), t('lgGrow')), say: t('cutSay', rupee(v[0]), v[2], rupee(r.value), rupee(r.kept)) } } },
  more: { f: [['curSave', 3000, 'm'], ['extraSave', 1000, 'm'], ['retPa', 10], ['years', 15]], run: v => { const r = C.whatMore(v[0], v[1], v[2], v[3]); return r && { main: [t('resExtraEnd'), rupee(r.diff)], grid: [[t('withNow'), rupee(r.now)], [t('withMore'), rupee(r.more)]], chart: lineChart(r.a, r.b, t('lgNow'), t('lgMore')), say: t('moreSay', rupee(v[1]), rupee(r.extraIn), rupee(r.diff), v[3]) } } },
  prepay: { f: [['loanLeft', 2000000, 'm'], ['ratePa', 9], ['yrsLeft', 20], ['extraPay', 5000, 'm']], run: v => { const r = C.whatPrepay(v[0], v[1], v[2], v[3]); return r && { main: [t('resIntSaved'), rupee(r.intSaved)], grid: [[t('endsEarly'), ym2(r.saved)], [t('resEmi'), rupee(r.emi, 1)]], chart: lineChart(r.a, r.b, t('lgEmi'), t('lgEmiX'), t('paidIn', ym2(r.monthsNow)), t('paidIn', ym2(r.monthsNew))), say: t('prepaySay', rupee(v[3]), rupee(r.emi, 1), ym2(r.saved), rupee(r.intSaved)) } } },
  delay: { f: [['monthlyAmt', 5000, 'm'], ['retPa', 10], ['years', 20], ['waitYrs', 5]], run: v => { const r = C.whatDelay(v[0], v[1], v[2], v[3]); return r && { main: [t('resWaitCost'), rupee(r.cost)], grid: [[t('startNow'), rupee(r.now)], [t('startLater', v[3]), rupee(r.later)]], chart: lineChart(r.b, r.a, t('startLater', v[3]), t('startNow')), say: t('delaySay', rupee(v[0]), rupee(r.now), v[3], rupee(r.later), rupee(r.cost), rupee(r.inNow - r.inLater)) } } },
  wait: { f: [['price', 100000, 'm'], ['loanRatePa', 14], ['yearsLoan', 2], ['retPa', 7], ['inflPa', 5]], run: v => { const r = C.whatWait(v[0], v[1], v[2], v[3], v[4]); return r && { main: [r.diff >= 0 ? t('resSaveFirst') : t('resLoanCheaper'), rupee(Math.abs(r.diff))], grid: [[t('loanEmi'), rupee(r.emi, 1)], [t('saveMo'), rupee(r.save, 1)], [t('loanTot'), rupee(r.loanTotal)], [t('saveTot'), rupee(r.saveTotal)]], chart: barCompare(r.loanTotal, r.saveTotal, t('lgLoan'), t('lgSave')), say: t('waitSay', rupee(r.emi, 1), r.months, rupee(r.loanTotal), rupee(r.save, 1), rupee(r.saveTotal), rupee(r.priceLater)) } } }
};
const WICON = { cut: '✂️', more: '🐷', prepay: '🏦', delay: '⏰', wait: '🛍️' }, WNAME = { cut: 'wiCut', more: 'wiMore', prepay: 'wiPrepay', delay: 'wiDelay', wait: 'wiWait' };
let wiTab = 'cut', wiJump = false; const wiVals = {};
function bigSpend() { const T = D.totals(ym(today())); const L = Object.entries(T.by).filter(([k]) => !['rent', 'emi', 'savings', 'invest'].includes(k)).sort((a, b) => b[1] - a[1]); return L.length ? L[0] : null }
V.whatif = () => {
  const c = WHATIF[wiTab], vals = wiVals[wiTab] || c.f.map(x => x[1]), bs = wiTab === 'cut' ? bigSpend() : null;
  return `<div class="ptitle"><h1>🔮 ${esc(t('wiTitle'))}</h1><p>${esc(t('wiSub'))}</p></div>
  <div class="ctabs wtabs" id="wT">${Object.keys(WHATIF).map(k => `<button type="button" data-k="${k}" class="${k === wiTab ? 'on' : ''}"><span class="ce" aria-hidden="true">${WICON[k]}</span>${esc(t(WNAME[k]))}</button>`).join('')}</div>
  <div class="card" id="wCard"><h2>${WICON[wiTab]} ${esc(t(WNAME[wiTab]))}</h2>${bs ? `<div class="whint" id="wHint">💡 ${esc(t('wiHint', catInfo(bs[0])[1] + ' ' + catName(bs[0]), rupee(bs[1])))}</div>` : ''}${c.f.map((f, i) => `<label class="f" for="wv${i}">${esc(t(f[0]))}</label><input class="in" id="wv${i}"${f[2] === 'm' ? ' data-money' : ''} inputmode="decimal" value="${esc(f[2] === 'm' ? fmtMoneyStr(vals[i]) : vals[i])}">`).join('')}
  <button class="btn gold full" id="wGo" type="button" style="margin-top:14px">${esc(t('calc'))}</button><div id="wRes"></div><div class="disc">ℹ️ ${esc(t('wiDisc'))}</div></div>`;
};
V.whatif.mount = r => {
  r.querySelectorAll('#wT button').forEach(b => b.onclick = () => { wiTab = b.dataset.k; wiJump = true; render() });
  if (wiJump) { wiJump = false; const cd = r.querySelector('#wCard'), hd = document.querySelector('header.top'); scrollTo(0, Math.max(0, cd.getBoundingClientRect().top + scrollY - (hd ? hd.getBoundingClientRect().height : 0) - 10)) }
  const go = () => { const c = WHATIF[wiTab], v = c.f.map((f, i) => numF(r.querySelector('#wv' + i).value, f[2] === 'm')); wiVals[wiTab] = v; const res = c.run(v); const box = r.querySelector('#wRes'); if (!res) { box.innerHTML = `<div class="res"><div class="say">${esc(t('needAmount'))}</div></div>`; return } box.innerHTML = `<div class="res" id="wOut"><div class="main">${esc(res.main[0])}<b>${esc(res.main[1])}</b></div><div class="grid">${res.grid.map(g => `<div>${esc(g[0])}<b>${esc(g[1])}</b></div>`).join('')}</div>${res.chart}<div class="say">${esc(res.say)}</div></div>` };
  const goS = () => { go(); resShow('#wRes') }; r.querySelector('#wGo').onclick = goS; r.querySelectorAll('.in').forEach(i => i.onkeydown = e => { if (e.key === 'Enter') goS() }); go();
};

/* report */
function donut(parts) { const tot = parts.reduce((a, p) => a + p[1], 0) || 1; let a0 = -Math.PI / 2; const R = 60, r0 = 36; return `<svg viewBox="0 0 140 140">${parts.length ? parts.map((p, i) => { const a1 = a0 + p[1] / tot * Math.PI * 2; const big = a1 - a0 > Math.PI ? 1 : 0; const P = (a, rr) => `${(70 + rr * Math.cos(a)).toFixed(2)} ${(70 + rr * Math.sin(a)).toFixed(2)}`; const d = parts.length === 1 ? `M70 10 A60 60 0 1 1 69.99 10 L69.99 34 A36 36 0 1 0 70 34Z` : `M${P(a0, R)} A${R} ${R} 0 ${big} 1 ${P(a1, R)} L${P(a1, r0)} A${r0} ${r0} 0 ${big} 0 ${P(a0, r0)}Z`; a0 = a1; return `<path d="${d}" fill="${COLORS[i % COLORS.length]}"/>` }).join('') : `<circle cx="70" cy="70" r="48" fill="none" stroke="#F1EADF" stroke-width="24"/>`}</svg>` }
function reportParts(m) { const T = D.totals(m); let parts = Object.entries(T.by).sort((a, b) => b[1] - a[1]); if (parts.length > 8) { const keep = parts.filter(p => p[0] !== 'other').slice(0, 7); const rest = T.sp - keep.reduce((a, p) => a + p[1], 0); parts = keep.concat([['other*', rest]]) } return { T, parts } }
/* run 65: spends of month m dated up to td (same rule as the Home 'same days last month' line) */
function spTo(m, td) { let sp = 0; const by = {}; D.monthEntries(m).forEach(e => { if (e.type === 'in' || e.date > td) return; sp += e.amt; by[e.cat] = (by[e.cat] || 0) + e.amt }); return { sp, by } }
function cmpData(m) {
  const pm = shiftMonth(m, -1), mo = t('months_')[Number(pm.slice(5)) - 1], cur = m === ym(today()), d = Number(today().slice(8)), pd = Math.min(d, Number(monEnd(pm).slice(8))); /* run 65: 31 Mar -> 'February 1–28' */
  const by = {}; let ps = 0; D.monthEntries(pm).forEach(e => { if (e.type === 'in' || (cur && Number(e.date.slice(8)) > d)) return; ps += e.amt; by[e.cat] = (by[e.cat] || 0) + e.amt });
  if (!(ps > 0) || m > ym(today())) return null; /* run 82: no compare card for a month that has not started (Jan showed 'Spent ₹450 less 👏') */
  const T = cur ? spTo(m, today()) : D.totals(m), diff = Math.round(T.sp - ps); /* run 65: this month counts spends up to today only (future-dated planned entries left out), same as the Home line and the coach */
  const ch = [...new Set(Object.keys(by).concat(Object.keys(T.by)))].map(k => [k, Math.round((T.by[k] || 0) - (by[k] || 0))]).filter(x => x[1] !== 0).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 3);
  return { diff, ch, sub: cur ? `${t('months_')[Number(m.slice(5)) - 1]} 1–${d}: ${rupee(T.sp)} · ${mo} 1–${pd}: ${rupee(ps)}` : '', cls: diff === 0 ? 'same' : diff < 0 ? 'down' : 'up', head: diff === 0 ? t('cmpSame') : diff < 0 ? t('cmpLess', rupee(-diff)) : t('cmpMore', rupee(diff)), title: cur ? t('cmpTitleD', mo, pd) : t('cmpTitle', mo) };
}
function compareCard(m) {
  const c = cmpData(m); if (!c) return '';
  return `<div class="card" id="cmpCard"><h2>📊 <span id="cmpTitle">${esc(c.title)}</span></h2><div class="cmph ${c.cls}" id="cmpHead">${esc(c.head)}</div>${c.sub ? `<p class="cmps" id="cmpSub">${c.sub.split(' · ').map(x => `<span>${esc(x)}</span>`).join(' · ')}</p>` : ''}${c.ch.length ? `<div class="cmpl"><small>${esc(t('cmpBig'))}</small>${c.ch.map(([k, v]) => `<div><span>${esc(catInfo(k)[1] + ' ' + catName(k))}</span><b class="${v > 0 ? 'up' : 'down'}">${v > 0 ? '▲' : '▼'} ${rupee(Math.abs(v))}</b></div>`).join('')}</div>` : ''}</div>`;
}
/* run 41: savings goals card on the report (goals keep only a running total, so it shows today's position) */
const finA = v => { v = Number(v); return Number.isFinite(v) && v > 0 ? Math.min(v, MAXAMT) : 0 };
function goalsSum() { const G = D.goals().filter(g => finA(g.target) > 0); if (!G.length) return null; const sv = G.reduce((a, g) => a + finA(g.saved), 0), tg = G.reduce((a, g) => a + finA(g.target), 0), pc = G.reduce((a, g) => a + Math.min(finA(g.saved), finA(g.target)), 0); return { G, sv: Math.round(sv * 100) / 100, tg, p: tg > 0 ? Math.min(1, pc / tg) : 0 } } /* % counts each goal only up to its own target */
function goalsRepCard() {
  const S = goalsSum(); if (!S) return '';
  const L = S.G.map(g => ({ g, p: Math.min(1, finA(g.saved) / finA(g.target)) })).sort((a, b) => (a.p >= 1) - (b.p >= 1)), top = L.slice(0, 4), more = L.length - top.length;
  return `<div class="card" id="rgCard"><div class="rgh"><h2>🐷 ${esc(t('goalsTitle'))}</h2><span class="rgd" id="rgNow">${esc(t('rgNow', byDate(today())))}</span></div>
  <div class="rgt" id="rgTot"><b>${esc(t('rgTot', rupee(S.sv), rupee(S.tg)))}</b><span>${Math.floor(S.p * 100)}%</span></div><div class="rgbar big" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.floor(S.p * 100)}" aria-label="${esc(t('goalsTitle'))}"><i style="width:${(S.p * 100).toFixed(1)}%"></i></div>
  <div class="rgl">${top.map(({ g, p }) => `<div class="rgr${p >= 1 ? ' done' : ''}" data-rg="${esc(g.id)}"><span class="rge">${esc(g.emoji || '🎯')}</span><div class="rgx"><div class="rgn"><span>${esc(g.name)}</span><b>${p >= 1 ? '✔ ' : ''}${Math.floor(p * 100)}%</b></div><div class="rgbar"><i style="width:${(p * 100).toFixed(1)}%"></i></div><small>${esc(t('rGoalOf', rupee(finA(g.saved)), rupee(finA(g.target))))}</small></div></div>`).join('')}</div>
  <div class="rgf">${more > 0 ? `<span class="muted" id="rgMore">${esc(t('rgMore', more))}</span>` : '<span></span>'}<a class="btn line sm" href="#goals" id="rgSee">${esc(t('rgSee'))} ›</a></div></div>`;
}
/* run 58: Report 'Lent & borrowed' card - today's position (they owe you / you owe), up to 3 open records nearest return date first; tap -> Lent & borrowed. Not on the share picture (names/udhaar stay private) */
function lnOpenSorted() { return D.lend().filter(x => lnLeft(x) > 0).sort((a, b) => { const A = /^\d{4}-\d{2}-\d{2}$/.test(a.by || '') ? a.by : '9999', B = /^\d{4}-\d{2}-\d{2}$/.test(b.by || '') ? b.by : '9999'; return A < B ? -1 : A > B ? 1 : a.date < b.date ? 1 : a.date > b.date ? -1 : 0 }) }
function lnSubLine(x) { const gave = x.dir === 'gave', ok = /^\d{4}-\d{2}-\d{2}$/.test(x.by || ''), d = ok ? C.daysBetween(today(), x.by) : null; return { late: d != null && d < 0, s: d == null ? t(gave ? 'lnRowGave' : 'lnRowTook', rupee(x.amt), dayLabel(x.date)) : d < 0 ? t('lnLate', dayLabel(x.by)) : d === 0 ? t('lnDueT') : d <= 3 ? t('lnDueIn', d) : t('lnBy2', dayLabel(x.by)) } }
function lnRepCard() {
  const O = lnOpenSorted(); if (!O.length) return ''; const S = lnSum(), top = O.slice(0, 3), more = O.length - top.length;
  return `<div class="card" id="lrCard"><div class="rgh"><h2>🤝 ${esc(t('lnT'))}</h2><span class="rgd" id="lrNow">${esc(t('rgNow', byDate(today())))}</span></div>
  <section class="lsum lrsum" id="lrSum"><div class="get"><small>${esc(t('lnOweMe'))}</small><b>${rupee(S.get)}</b></div><div class="give"><small>${esc(t('lnIOwe'))}</small><b>${rupee(S.give)}</b></div></section>
  <div class="fhome lhome lrl">${top.map(x => { const gave = x.dir === 'gave', L = lnSubLine(x); return `<a class="fhrow lhrow" href="#lend" data-lnr="${esc(x.id)}" aria-label="${esc(x.name + ' · ' + L.s + ' · ' + rupee(lnLeft(x)) + ' ' + t(gave ? 'lnToGet' : 'lnToGive'))}"><span class="ci" aria-hidden="true">${gave ? '📤' : '📥'}</span><span class="fhn"><b>${esc(x.name)}</b><small class="${L.late ? 'late' : ''}">${esc(L.s)}</small></span><span class="fha ${gave ? 'get' : 'give'}"><small>${esc(t(gave ? 'lnToGet' : 'lnToGive'))}</small><b>${rupee(lnLeft(x))}</b></span></a>` }).join('')}${more > 0 ? `<a class="lhmore" href="#lend" id="lrMore">${esc(t('lnHMore', more))} ›</a>` : ''}</div>
  <p class="muted lrn" id="lrNote">${esc(t('lnRepN', O.length))}</p></div>`;
}
/* run 45: 'How you paid' card - this month's spending split by cash / UPI / card (+ not noted); tap a line -> Entries filtered */
const PB = [['cash', '💵', '#1E9E62'], ['upi', '📱', '#6A3FA0'], ['card', '💳', '#2F80ED'], ['', '📝', '#B8B0A3']];
function payData(m, L) { /* run 46: L = entry list (PDF year report); default = month m */
  const by = { cash: 0, upi: 0, card: 0, '': 0 }; (L || D.monthEntries(m)).forEach(e => { if (e.type === 'in') return; const v = finA(e.amt); by[['cash', 'upi', 'card'].includes(e.pay) ? e.pay : ''] += v });
  const tot = by.cash + by.upi + by.card + by['']; if (!(tot > 0) || !(by.cash + by.upi + by.card > 0)) return null;
  const R = PB.filter(p => by[p[0]] > 0).map(p => ({ k: p[0], e: p[1], c: p[2], v: Math.round(by[p[0]] * 100) / 100, x: by[p[0]] / tot * 100 }));
  R.forEach(r => r.p = Math.floor(r.x)); let left = 100 - R.reduce((s, r) => s + r.p, 0); [...R].sort((a, b) => (b.x - b.p) - (a.x - a.p)).forEach(r => { if (left > 0) { r.p++; left-- } }); /* % add up to 100 */
  R.forEach(r => r.ps = r.p === 0 ? '<1' : String(r.p)); /* run 46: a real amount never shows as 0% */
  return { R, tot };
}
function payCard(m) {
  const P = payData(m); if (!P) return '';
  const pays = P.R.filter(r => r.k).length >= 2 || P.R.length >= 2; /* Entries shows the paid-by row only when it can split the month */
  return `<div class="card" id="pbCard"><h2>💳 ${esc(t('pbH'))}</h2><div class="pbbar" role="img" aria-label="${esc(t('pbH'))}">${P.R.map(r => `<i style="width:${r.x.toFixed(2)}%;background:${r.c}"></i>`).join('')}</div>
  <div class="pbl">${P.R.map(r => { const tap = r.k && pays; return `<${tap ? 'button type="button"' : 'div'} class="pbr${tap ? ' tap' : ''}" data-pb="${r.k || 'none'}"><span class="pbe" style="background:${r.c}22">${r.e}</span><span class="pbn">${esc(r.k ? t(r.k) : t('pbNo'))}</span><b>${esc(t('pbOf', rupee(r.v), r.ps))}</b>${tap ? '<span class="pbg" aria-hidden="true">›</span>' : ''}</${tap ? 'button' : 'div'}>` }).join('')}</div>
  ${pays && P.R.some(r => r.k) ? `<p class="muted pbtip">${esc(t('pbTap'))}</p>` : ''}</div>`;
}
/* run 52: festival budgets on the Report (festivals touching this month; tap -> its details sheet) */
const festPct = (v, all) => !(all > 0) ? '0' : v / all * 100 < 1 ? '<1' : String(Math.min(100, Math.round(v / all * 100)));
function festRepCard(m, sp) {
  const FP = C.festPeriod(D.fests(), D.entries(), m, today()); if (!FP.L.length) return '';
  return `<div class="fest" id="frCard"><div class="fh"><span aria-hidden="true">🪔</span><div><b>${esc(t('fbT'))}</b>${FP.tot > 0 ? `<small id="frSum">${esc(t('frMon', rupee(FP.tot), festPct(FP.tot, sp)))}</small>` : ''}</div></div>
  ${FP.L.slice(0, 4).map(({ f, S, inP }) => `<div class="fw${S.state === 'done' ? ' fdone' : ''}" data-frid="${esc(f.id)}"><button type="button" class="frow" data-fropen="${esc(f.id)}"><span class="ci" aria-hidden="true">${esc(f.emo)}</span><span class="fn"><b>${esc(f.name)}</b><small>${esc(festWhen(f, S))}</small></span><b class="fa">${rupee(S.amt)}</b></button>
  <div class="bud fm">${festMeter(S)}${inP !== S.sp ? `<div class="frin">${esc(t('frInP', rupee(inP)))}</div>` : ''}</div></div>`).join('')}
  ${FP.L.length > 4 ? `<p class="muted frmore">${esc(t('frMore', FP.L.length - 4))}</p>` : ''}</div>`;
}
V.report = () => {
  const { T, parts } = reportParts(monthSel), sav = T.inc - T.sp;
  return `<div class="ptitle"><h1>${esc(t('reportTitle'))}</h1></div>
  <div class="mnav"><button type="button" id="mPrev" aria-label="${esc(t('prevM'))}">‹</button><b>${esc(monName(monthSel))}</b><button type="button" id="mNext" aria-label="${esc(t('nextM'))}">›</button></div>
  <div class="card"><h2>⚖️ ${esc(t('incVsSp'))}</h2><div class="ivs" style="margin-top:8px"><div style="background:#DDF5E7"><small>${esc(t('income'))}</small><b>${rupee(T.inc)}</b></div><div style="background:#FFE9E6"><small>${esc(t('spent'))}</small><b>${rupee(T.sp)}</b></div></div>
  <div class="banner" style="cursor:default;margin-bottom:0;background:${sav >= 0 ? '#E3F4F1' : '#FFE9E6'};border-color:${sav >= 0 ? '#BFE3DC' : '#F5C6C0'}"><span class="e">${sav >= 0 ? '🌱' : '⚠️'}</span><span>${esc(sav >= 0 ? t('saving') : t('overspent'))}: <b>${rupee(Math.abs(sav))}</b></span></div></div>
  ${compareCard(monthSel)}
  ${goalsRepCard()}
  ${lnRepCard()}
  ${festRepCard(monthSel, T.sp)}
  <div class="card"><h2>🍩 ${esc(t('byCat'))}</h2><div class="donut" style="margin-top:8px">${donut(parts)}<div class="legend">${parts.length ? parts.map((p, i) => `<div><i style="background:${COLORS[i % COLORS.length]}"></i><span>${esc(p[0] === 'other*' ? catName('other') : catInfo(p[0])[1] + ' ' + catName(p[0]))}</span><b>${rupee(p[1])}</b></div>`).join('') : `<div class="muted">${esc(t('noMonth'))}</div>`}</div></div></div>
  ${payCard(monthSel)}
  <button class="btn gold full" id="rShare" type="button">📤 ${esc(t('shareReport'))}</button>
  <div class="card" id="expCard" style="margin-top:14px"><h2>🖨️ ${esc(t('pdfH'))}</h2>
  <div class="seg" id="pSeg" style="margin-top:8px">${[['m', monName(monthSel)], ['y', t('rpYear', monthSel.slice(0, 4))]].map(([k, w]) => `<button type="button" data-pp="${k}" class="${repP === k ? 'on' : ''}" aria-pressed="${repP === k}">${esc(w)}</button>`).join('')}</div>
  <div class="expb"><button class="btn" id="pPdf" type="button">📄 ${esc(t('pdfBtn'))}</button><button class="btn line" id="pCsv" type="button">📊 ${esc(t('csvBtn'))}</button></div>
  <p class="muted exptip">${esc(t('pdfTip'))}</p></div>`;
};
let repP = 'm';
const repPeriod = () => repP === 'y' ? monthSel.slice(0, 4) : monthSel;
V.report.mount = r => { monthNav(r); r.querySelector('#rShare').onclick = shareReport;
  r.querySelectorAll('[data-fropen]').forEach(b => b.onclick = () => festOpen(b.dataset.fropen));
  r.querySelectorAll('#pbCard .pbr.tap').forEach(b => b.onclick = () => { entC = 'all'; entQ = ''; entP = b.dataset.pb; location.hash = '#entries' });
  r.querySelectorAll('#pSeg button').forEach(b => b.onclick = () => { repP = b.dataset.pp; render() });
  r.querySelector('#pPdf').onclick = () => printReport(repPeriod()); r.querySelector('#pCsv').onclick = () => exportCsv(repPeriod()) };
/* Stage F1: PDF report (phone's own print -> 'Save as PDF', free) + Excel (CSV) file */
const pEntries = period => D.entries().filter(e => C.inPeriod(e.date, period)).sort((a, b) => (a.date + a.at) > (b.date + b.at) ? 1 : -1);
const dayShort = iso => { const [Y, M, Dd] = iso.split('-').map(Number); return `${Dd} ${t('months_')[M - 1]}` };
const catLbl = (k, inc) => k === 'other*' ? catName('other') : catInfo(k, inc)[1] + ' ' + catName(k, inc);
function reportDoc(period) {
  const yr = period.length === 4, S = C.periodSum(D.entries(), period), L = pEntries(period), sav = S.save;
  const title = yr ? `${t('rYearT')} · ${period}` : `${t('reportTitle')} · ${monName(period)}`;
  const tbl = (head, rows, foot, txt) => `<table><thead><tr>${head.map((h, i) => `<th${i && !(txt || []).includes(i) ? ' class="n"' : ''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody>${foot ? `<tfoot>${foot}</tfoot>` : ''}</table>`;
  const td = (v, cls) => `<td${cls ? ` class="${cls}"` : ''}>${v}</td>`;
  let h = `<div class="pdh"><img src="icon-192.png" alt="" width="44" height="44"><div class="pdn"><b>${esc(t('appName'))}</b><small>${esc(t('appTag'))}</small></div><div class="pdr"><b>${esc(title)}</b><small>${esc(t('rMade', dayShort(today()) + ' ' + today().slice(0, 4)))}</small></div></div>
  <div class="pds"><div class="pi"><small>${esc(t('income'))}</small><b>${rupee(S.inc)}</b></div><div class="ps"><small>${esc(t('spent'))}</small><b>${rupee(S.sp)}</b></div><div class="${sav >= 0 ? 'pi' : 'ps'}"><small>${esc(sav >= 0 ? t('rSaved') : t('overspent'))}</small><b>${rupee(Math.abs(sav))}</b></div>${S.pct != null && S.pct >= 0 ? `<div class="pg"><small>${esc(t('rSavePct'))}</small><b>${S.pct}%</b></div>` : ''}</div>`;
  if (yr) {
    const rows = []; for (let i = 1; i <= 12; i++) { const m = `${period}-${pad(i)}`, M = S.months[m]; if (!M) continue; const sv = M.inc - M.sp; rows.push(`<tr>${td(esc(t('months_')[i - 1]))}${td(rupee(M.inc), 'n')}${td(rupee(M.sp), 'n')}${td((sv < 0 ? '−' : '') + rupee(Math.abs(sv)), 'n ' + (sv < 0 ? 'neg' : 'pos'))}</tr>`) }
    h += `<h3>📅 ${esc(t('rMonthly'))}</h3>` + tbl([t('rMonth'), t('income'), t('spent'), t('rSaved')], rows, `<tr>${td(esc(t('rTotal')))}${td(rupee(S.inc), 'n')}${td(rupee(S.sp), 'n')}${td((sav < 0 ? '−' : '') + rupee(Math.abs(sav)), 'n ' + (sav < 0 ? 'neg' : 'pos'))}</tr>`);
  } else {
    const B = D.budgetFor(period);
    if (B && Object.keys(B).length) { let tb = 0, ts = 0; const rows = Object.keys(B).concat(Object.keys(S.by).filter(k => !(k in B))).map(k => { const b = Number(B[k]) || 0, sp = S.by[k] || 0; tb += b; ts += sp; const lf = b - sp; return `<tr>${td(esc(catLbl(k)))}${td(b ? rupee(b) : '—', 'n')}${td(rupee(sp), 'n')}${td(b ? esc(lf >= 0 ? t('rLeft') : t('rOver')) + ' ' + rupee(Math.abs(lf)) : '—', 'n ' + (b ? lf >= 0 ? 'pos' : 'neg' : ''))}</tr>` });
      h += `<h3>🎯 ${esc(t('rBudCheck'))}</h3>` + tbl([t('category'), t('budget'), t('spent'), t('left')], rows, `<tr>${td(esc(t('rTotal')))}${td(rupee(tb), 'n')}${td(rupee(ts), 'n')}${td(esc(tb - ts >= 0 ? t('rLeft') : t('rOver')) + ' ' + rupee(Math.abs(tb - ts)), 'n ' + (tb - ts >= 0 ? 'pos' : 'neg'))}</tr>`) }
  }
  const cats = Object.entries(S.by).sort((a, b) => b[1] - a[1]);
  if (cats.length) h += `<h3>🍩 ${esc(t('byCat'))}</h3>` + tbl([t('category'), t('rAmt'), t('rShare')], cats.map(([k, v]) => `<tr>${td(esc(catLbl(k)))}${td(rupee(v, 1), 'n')}${td(Math.round(v / S.sp * 100) + '%', 'n')}</tr>`), `<tr>${td(esc(t('rTotal')))}${td(rupee(S.sp, 1), 'n')}${td('100%', 'n')}</tr>`);
  const PD = payData(null, L); if (PD) /* run 46: 'How you paid' table = same numbers + % as the Report card */
    h += `<h3>💳 ${esc(t('pbH'))}</h3>` + tbl([t('payBy'), t('rAmt'), t('rShare')], PD.R.map(r => `<tr>${td(esc(r.e + ' ' + (r.k ? t(r.k) : t('pbNo'))))}${td(rupee(r.v, 1), 'n')}${td(esc(r.ps + '%'), 'n')}</tr>`), `<tr>${td(esc(t('rTotal')))}${td(rupee(Math.round(PD.tot * 100) / 100, 1), 'n')}${td('100%', 'n')}</tr>`);
  const FP = C.festPeriod(D.fests(), D.entries(), period, today()); if (FP.L.length) /* run 52: festival budgets (whole-festival numbers) + share of this period's spending */
    h += `<h3>🪔 ${esc(t('fbT'))}</h3>` + tbl([t('fbName'), t('budget'), t('spent'), t('left')], FP.L.map(({ f, S, inP }) => `<tr>${td(esc(f.emo + ' ' + f.name) + `<br><small>${esc(festWhen(f, S))}</small>` + (inP !== S.sp ? `<br><small class="pfin">${esc(t(yr ? 'frInY' : 'frInP', rupee(inP)))}</small>` : ''))}${td(rupee(S.amt), 'n')}${td(rupee(S.sp), 'n')}${td(esc(S.over > 0 ? t('rOver') : t('rLeft')) + ' ' + rupee(S.over > 0 ? S.over : S.left), 'n ' + (S.over > 0 ? 'neg' : 'pos'))}</tr>`)) + (FP.tot > 0 ? `<p class="pnote">🪔 ${esc(t(yr ? 'frYr' : 'frMon', rupee(FP.tot), festPct(FP.tot, S.sp)))}</p>` : '');
  const BY = yr ? billYear(period) : null; if (BY && BY.R.length) /* run 68: bills over the year (months paid per bill) */
    h += `<h3>🗓️ ${esc(t('ybT', period))}</h3>` + tbl([t('billName'), t('bsPaid'), t('bhT')], BY.R.map(X => { const mo = t('months_'); let tx, cl = 'pos';
      if (X.mon) { tx = esc((X.miss.length ? '' : '✔ ') + t('ybN', X.ok, X.ok + X.miss.length)) + (X.miss.length ? `<br><small>– ${esc(t('bhNone') + ': ' + X.miss.map(i => mo[i - 1]).join(', '))}</small>` : ''); cl = X.miss.length ? (X.ok ? '' : 'neg') : 'pos' }
      else tx = X.pays.map(p => esc('✔ ' + t('bhPaid', rupee(p.amt, true), fullDate(p.date)))).join('<br>');
      return `<tr data-yb="${X.mon ? X.miss.length ? 'miss' : 'all' : 'one'}">${td(esc(X.b.name || '') + `<br><small>${rupee(amtNum(X.b.amt), 1)}</small>`)}${td(rupee(X.amt, 1), 'n')}${td(tx, cl)}</tr>` }), `<tr>${td(esc(t('rTotal') + ' · ' + t('bsN', BY.np)))}${td(rupee(BY.paid, 1), 'n pos')}${td('')}</tr>`, [2]);
  const BP = yr ? null : billPeriod(period); if (BP && BP.R.length) /* run 66: the month's bills (paid / date passed / due / no payment noted); this month's totals = Bills month card */
    h += `<h3>🗓️ ${esc(t('bsT', t('months_')[Number(period.slice(5, 7)) - 1]))}</h3>` + tbl([t('billName'), t('amount'), t('bhT')], BP.R.map(r => `<tr data-pb="${esc(r.st)}">${td(esc(r.b.name || ''))}${td(rupee(amtNum(r.b.amt), 1), 'n')}${td(esc(r.tx), r.st === 'ok' ? 'pos' : r.st === 'late' ? 'neg' : r.st === 'no' ? 'nt' : '')}</tr>`), `<tr>${td(esc(t('bsPaid') + ' · ' + t('bsN', BP.np)))}${td(rupee(BP.paid, 1), 'n pos')}${td('')}</tr>` + (BP.cur ? `<tr>${td(esc(t('bsLeft') + ' · ' + t('bsN', BP.nl)))}${td(rupee(BP.left, 1), 'n' + (BP.late ? ' neg' : ''))}${td(BP.late ? esc(t('bsLate', BP.late)) : '', BP.late ? 'neg' : '')}</tr>` : ''), [2]);
  if (!yr && L.length) h += `<h3>📒 ${esc(t('qEntries'))}</h3>` + tbl([t('date'), t('category'), t('rNote'), t('payBy'), t('rAmt')], L.map(e => { const inc = e.type === 'in'; return `<tr>${td(esc(dayShort(e.date)), 'nw')}${td(esc(catLbl(e.cat, inc)))}${td(esc(e.note || ''), 'nt')}${td(e.pay ? esc(t(e.pay)) : '')}${td((inc ? '+' : '') + rupee(e.amt, 1), 'n ' + (inc ? 'pos' : ''))}</tr>` }), '', [1, 2, 3]);
  if (yr) h += `<p class="pnote">📊 ${esc(t('rYearNote'))}</p>`;
  const GS = goalsSum(); if (GS) { /* run 42: same safe numbers + order as the Report goals card (finA guard, each goal capped at its target, open goals first, total row, 'as of today') */
    const GL = GS.G.map(g => ({ g, p: Math.min(1, finA(g.saved) / finA(g.target)) })).sort((a, b) => (a.p >= 1) - (b.p >= 1));
    h += `<h3>🌱 ${esc(t('goalsTitle'))} <small class="pgd">${esc(t('rgNow', byDate(today())))}</small></h3>` + tbl([t('goalsTitle'), t('rSaved'), '%'], GL.map(({ g, p }) => `<tr>${td(esc((g.emoji || '🎯') + ' ' + g.name))}${td(esc(t('rGoalOf', rupee(finA(g.saved)), rupee(finA(g.target)))), 'n')}${td((p >= 1 ? '✔ ' : '') + Math.floor(p * 100) + '%', 'n' + (p >= 1 ? ' pos' : ''))}</tr>`), `<tr>${td(esc(t('rTotal')))}${td(esc(t('rGoalOf', rupee(GS.sv), rupee(GS.tg))), 'n')}${td(Math.floor(GS.p * 100) + '%', 'n')}</tr>`) }
  const LO = lnOpenSorted(); if (LO.length) { /* run 58: lent & borrowed (today's position, same order as the Report card) */
    const LS = lnSum();
    h += `<h3>🤝 ${esc(t('lnT'))} <small class="pgd">${esc(t('rgNow', byDate(today())))}</small></h3>` + tbl([t('lnWho'), t('lnByH'), t('lnLeftH')], LO.map(x => { const gave = x.dir === 'gave', ok = /^\d{4}-\d{2}-\d{2}$/.test(x.by || ''), late = ok && x.by < today(); return `<tr>${td(esc((gave ? '📤 ' : '📥 ') + x.name) + `<br><small>${esc(t(gave ? 'lnRowGave' : 'lnRowTook', rupee(x.amt, 1), dayShort(x.date) + ' ' + x.date.slice(0, 4)))}</small>`)}${td(ok ? esc(dayShort(x.by) + ' ' + x.by.slice(0, 4)) : '—', late ? 'neg' : '')}${td(rupee(lnLeft(x), 1) + `<br><small>${esc(t(gave ? 'lnToGet' : 'lnToGive'))}</small>`, 'n ' + (gave ? 'pos' : ''))}</tr>` }), `<tr>${td(esc(t('lnOweMe')))}${td('')}${td(rupee(LS.get, 1), 'n pos')}</tr><tr>${td(esc(t('lnIOwe')))}${td('')}${td(rupee(LS.give, 1), 'n')}</tr>`, [1]) + `<p class="pnote">🤝 ${esc(t('lnSub'))}</p>` }
  return h + `<div class="pdf">🔒 ${esc(t('rFoot'))}<br>worldofwondersstudio.com/money/</div>`;
}
function printReport(period) {
  if (!pEntries(period).length) return toast(t('pNone'));
  const old = $('#printDoc'); if (old) old.remove();
  const el = document.createElement('div'); el.id = 'printDoc'; el.lang = lang; el.innerHTML = reportDoc(period); document.body.appendChild(el); document.body.classList.add('printing');
  const t0 = document.title; document.title = 'family-budget-' + period;
  const done = () => { removeEventListener('afterprint', done); document.title = t0; document.body.classList.remove('printing'); el.remove() };
  addEventListener('afterprint', done);
  setTimeout(() => { try { window.print() } catch (x) { done() } }, 60);
}
function exportCsv(period) {
  const L = pEntries(period); if (!L.length) return toast(t('pNone'));
  const S = C.periodSum(L, period);
  const rows = [[t('date'), t('rType'), t('category'), t('rAmt'), t('payBy'), t('rNote')]].concat(L.map(e => { const inc = e.type === 'in'; return [e.date, inc ? t('income') : t('spent'), catName(e.cat, inc), Math.round(e.amt * 100) / 100, e.pay ? t(e.pay) : '', e.note || ''] }),
    [[]], [[t('income'), '', '', S.inc]], [[t('spent'), '', '', S.sp]], [[S.save >= 0 ? t('rSaved') : t('overspent'), '', '', Math.abs(S.save)]]);
  saveBlob(new Blob([C.csvText(rows)], { type: 'text/csv' }), 'family-budget-' + period + '.csv', true, t('appName')).then(d => { if (d) toast(t('csvOk') + ' ✔') });
}
async function shareReport() {
  const { T, parts } = reportParts(monthSel); const W1 = 1080, H1 = 1350; const cv = document.createElement('canvas'); cv.width = W1; cv.height = H1; const x = cv.getContext('2d');
  try { await document.fonts.ready } catch (e) {}
  const F = getComputedStyle(document.body).fontFamily;
  const fit = (s, wt, px, maxW) => { while (px > 24) { x.font = `${wt} ${px}px ${F}`; if (x.measureText(s).width <= maxW) break; px -= 2 } x.font = `${wt} ${px}px ${F}` };
  const g = x.createLinearGradient(0, 0, W1, H1); g.addColorStop(0, '#0E7C7B'); g.addColorStop(1, '#08484A'); x.fillStyle = g; x.fillRect(0, 0, W1, H1);
  x.fillStyle = '#FFF9F0'; roundRect(x, 50, 300, W1 - 100, H1 - 420, 48); x.fill();
  x.fillStyle = '#FFC94A'; x.font = `800 64px ${F}`; x.fillText(t('reportTitle'), 70, 120); x.fillStyle = '#fff'; x.font = `600 46px ${F}`; x.fillText(monName(monthSel), 70, 190);
  const ivl = `${t('income')}: ${rupee(T.inc)}    ${t('spent')}: ${rupee(T.sp)}`; fit(ivl, 600, 40, W1 - 140); x.fillText(ivl, 70, 262);
  const tot = parts.reduce((a, p) => a + p[1], 0) || 1; let a0 = -Math.PI / 2; const cx = 300, cy = 620;
  if (parts.length) parts.forEach((p, i) => { const a1 = a0 + p[1] / tot * Math.PI * 2; x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, 200, a0, a1); x.closePath(); x.fillStyle = COLORS[i % COLORS.length]; x.fill(); a0 = a1 });
  else { x.beginPath(); x.arc(cx, cy, 200, 0, 7); x.fillStyle = '#F1EADF'; x.fill() }
  x.beginPath(); x.arc(cx, cy, 115, 0, 7); x.fillStyle = '#FFF9F0'; x.fill(); x.fillStyle = '#1F2A2E'; fit(rupee(T.sp), 800, 46, 210); x.textAlign = 'center'; x.fillText(rupee(T.sp), cx, cy + 16); x.textAlign = 'left';
  parts.slice(0, 8).forEach((p, i) => { const y = 450 + i * 62; x.fillStyle = COLORS[i % COLORS.length]; roundRect(x, 560, y - 30, 34, 34, 8); x.fill(); x.fillStyle = '#1F2A2E'; const am = rupee(p[1]); fit(am, 800, 34, 260); const aw = x.measureText(am).width; x.textAlign = 'right'; x.fillText(am, 1010, y); x.textAlign = 'left'; x.font = `600 31px ${F}`; let nm = p[0] === 'other*' ? catName('other') : catName(p[0]); if (nm.length > 20) nm = nm.slice(0, 19) + '…'; const room = 1010 - aw - 20 - 610; while (nm.length > 2 && x.measureText(nm).width > room) nm = nm.replace(/…$/, '').slice(0, -1) + '…'; x.fillText(nm, 610, y) });
  const cm = cmpData(monthSel), gs = monthSel === ym(today()) ? goalsSum() : null; /* run 41: goals line only on this month's picture (goal totals are today's) */
  /* run 53: festival line (this month's festival spends, same words + % as the Report card) when > ₹0; lower lines laid out as a list so 4 lines + footer still fit under the legend */
  const FP = C.festPeriod(D.fests(), D.entries(), monthSel, today()), fe = FP.tot > 0 ? '🪔 ' + t('frMon', rupee(FP.tot), festPct(FP.tot, T.sp)) : null;
  const sav = T.inc - T.sp, svl = `${sav >= 0 ? '🌱 ' + t('saving') : '⚠️ ' + t('overspent')}: ${rupee(Math.abs(sav))}`;
  const LN = [{ s: svl, w: 800, px: 48, c: sav >= 0 ? '#1E9E62' : '#D6453D', g: 0 }];
  if (cm) LN.push({ s: '📊 ' + cm.title, w: 600, px: 32, c: '#5D6B6F', g: 68 }, { s: cm.head, w: 800, px: 42, c: cm.cls === 'up' ? '#C23B33' : cm.cls === 'down' ? '#1A7F4E' : '#1F2A2E', g: 54 });
  if (gs) LN.push({ s: '🐷 ' + t('rgPic', rupee(gs.sv), rupee(gs.tg)) + ` · ${Math.floor(gs.p * 100)}%`, w: 800, px: 40, c: '#0B6E6D', g: 66 });
  if (fe) LN.push({ s: fe, w: 800, px: 38, c: '#9A4A12', g: 66 });
  LN.push({ s: '🔒 ' + t('appName') + ' — ' + t('appTag'), w: 600, px: 32, c: '#5D6B6F', g: LN.length > 1 ? 70 : 150 });
  const G = LN.reduce((a, l) => a + l.g, 0), nLeg = Math.min(8, parts.length), floor = Math.max(870, nLeg ? 450 + (nLeg - 1) * 62 + 52 : 0);
  let y = Math.min(1000, 1208 - G); if (y < floor) { const k = (1208 - floor) / G; LN.forEach(l => l.g = Math.round(l.g * k)); y = floor }
  LN.forEach((l, i) => { y += l.g; x.fillStyle = l.c; fit(l.s, l.w, l.px, W1 - 180); x.fillText(l.s, 90, Math.min(y, 1208)) });
  /* run 54: wordmark footer = app icon + app name (gold) + site (white), one line at baseline 1300 in the teal band under the card */
  const icon = await loadImg('icon-192.png'); let fx = 70;
  if (icon) { x.save(); roundRect(x, 70, 1254, 62, 62, 15); x.clip(); x.drawImage(icon, 70, 1254, 62, 62); x.restore(); fx = 150 }
  x.fillStyle = '#FFC94A'; fit(t('appName'), 800, 38, 400); x.fillText(t('appName'), fx, 1300); fx += x.measureText(t('appName')).width;
  x.fillStyle = '#fff'; fit(' · worldofwondersstudio.com', 600, 30, W1 - 70 - fx); x.fillText(' · worldofwondersstudio.com', fx, 1300);
  cv.toBlob(b => saveBlob(b, 'family-budget-' + monthSel + '.png', true, t('shareMsg')).then(r => { if (r === 'dl') toast(t('picDone')) }), 'image/png');
}
function roundRect(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath() }
async function saveBlob(blob, name, share, text) {
  try { const f = new File([blob], name, { type: blob.type }); if (share && navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], text }); return true } } catch (e) { if (e && e.name === 'AbortError') return false }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove() }, 1500); return 'dl'; /* run 101: 'dl' = saved as a file (no share sheet), still truthy */
}

/* Stage F2: Privacy policy + Terms of use (text in js/legal.js, en/kn/hi) */
const LG = () => (window.FMLEGAL && (window.FMLEGAL[lang] || window.FMLEGAL.en)) || null;
const lgTx = s => esc(s).replace(/info@ourschoolhouse\.in/g, '<a href="mailto:info@ourschoolhouse.in">info@ourschoolhouse.in</a>');
const lgBody = L => { let h = '', ul = []; const fl = () => { if (ul.length) { h += '<ul>' + ul.map(x => `<li>${lgTx(x)}</li>`).join('') + '</ul>'; ul = [] } }; L.forEach(x => { if (x.startsWith('• ')) ul.push(x.slice(2)); else { fl(); h += `<p>${lgTx(x)}</p>` } }); fl(); return h };
const lgFoot = () => { const G = LG(); return G ? `<nav class="lfoot" aria-label="${esc(G.lPriv + ' · ' + G.lTerms)}"><a href="#privacy">🔒 ${esc(G.lPriv)}</a><span aria-hidden="true">·</span><a href="#terms">📜 ${esc(G.lTerms)}</a></nav>` : '' };
function legalView(k) {
  const G = LG(); if (!G) return ''; const P = G[k];
  return `<div class="ptitle"><h1>${k === 'privacy' ? '🔒' : '📜'} ${esc(k === 'privacy' ? G.lPriv : G.lTerms)}</h1><p id="lgUpd">${esc(G.lUpd)}</p></div>
  <section class="lsum" id="lgSum"><h2>${esc(G.lShort)}</h2>${P.sum.map(x => `<p>${esc(x)}</p>`).join('')}</section>
  <div class="card legal" id="lgDoc"><p class="lint">${lgTx(P.intro)}</p>${P.s.map((x, i) => `<h2>${i + 1}. ${esc(x[0])}</h2>${lgBody(x[1])}`).join('')}</div>
  <div class="card"><a class="mi" href="${k === 'privacy' ? '#terms' : '#privacy'}" id="lgOther"><span class="ci c2">${k === 'privacy' ? '📜' : '🔒'}</span><span class="tx">${esc(k === 'privacy' ? G.lTerms : G.lPriv)}<small>${esc(k === 'privacy' ? G.lTermsSub : G.lPrivSub)}</small></span><span class="arr">›</span></a></div>`;
}
V.privacy = () => legalView('privacy');
V.terms = () => legalView('terms');

/* run 56: lent & borrowed (udhaar / kaisala) - money given to or taken from family and friends; kept apart from spending and income */
const LMAX = 200; let lnOpenD = false; /* run 97: Settled list stays open after an edit/delete on it (was thrown shut, row gone off screen) */
D.lend = () => arrO(store.get('lend', [])).filter(x => okN(x.amt) && (x.dir === 'gave' || x.dir === 'took') && typeof x.id === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x.date || ''));
const lnLeft = x => Math.max(0, Math.round((x.amt - (Number(x.back) || 0)) * 100) / 100);
function lnSum() { const L = D.lend(); let get = 0, give = 0; L.forEach(x => { const l = lnLeft(x); if (x.dir === 'gave') get += l; else give += l }); return { L, get: Math.round(get * 100) / 100, give: Math.round(give * 100) / 100 } }
const lnWa = x => 'https://wa.me/?text=' + encodeURIComponent(t('lnWa', String(x.name || '').replace(/\s+/g, ' ').trim(), rupee(lnLeft(x), true), fullDate(x.date) + (x.date.slice(0, 4) !== today().slice(0, 4) ? ' ' + x.date.slice(0, 4) : '')));
function lnRow(x) {
  const l = lnLeft(x), back = Number(x.back) || 0, open = l > 0, gave = x.dir === 'gave';
  const sub = t(gave ? 'lnRowGave' : 'lnRowTook', rupee(x.amt), dayLabel(x.date)) + (back > 0 && open ? ' · ' + t(gave ? 'lnGot' : 'lnPaid', rupee(back)) : '') + (x.note ? ' · ' + x.note : '');
  const dd = open && x.by ? C.daysBetween(today(), x.by) : null;
  return `<div class="row lnr${open ? '' : ' done'}" id="ln-${esc(x.id)}"><div class="ci" style="background:${gave ? '#DDF5E1' : '#FFE9D6'}">${gave ? '📤' : '📥'}</div><div class="tx tap" data-lnedit="${esc(x.id)}"><b>${esc(x.name)}</b><small>${esc(sub)}</small>${dd != null ? `<span class="due ${dd < 0 ? 'late' : dd <= 7 ? 'soon' : 'later'}">${esc(t(dd < 0 ? 'lnLate' : 'lnBy2', dayLabel(x.by)))}</span>` : ''}</div>
  <div class="lact">${open ? `<div class="lam ${gave ? 'get' : 'give'}"><b>${rupee(l)}</b><small>${esc(t(gave ? 'lnToGet' : 'lnToGive'))}</small></div><div class="bbt">${gave ? `<a class="btn sm wa" data-lnwa="${esc(x.id)}" href="${esc(lnWa(x))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t('lnWaL', x.name))}" title="${esc(t('lnWaL', x.name))}"><span aria-hidden="true">💬</span></a>` : ''}<button class="btn sm" type="button" data-lnback="${esc(x.id)}">✔ ${esc(t(gave ? 'lnGotBtn' : 'lnPaidBtn'))}</button></div>` : `<div class="lam ok"><b>✔ ${rupee(x.amt)}</b><small>${esc(t('lnDoneS'))}</small></div>`}</div></div>`;
}
/* run 57: Home strip - lent/borrowed money with a return date passed or within 3 days (up to 2 rows, nearest first); tap opens Lent & borrowed */
function lnHome() {
  const L = D.lend().filter(x => lnLeft(x) > 0 && x.by && /^\d{4}-\d{2}-\d{2}$/.test(x.by)).map(x => ({ x, d: C.daysBetween(today(), x.by) })).filter(o => o.d <= 3).sort((a, b) => a.d - b.d || (a.x.date < b.x.date ? -1 : 1));
  if (!L.length) return ''; const top = L.slice(0, 2), more = L.length - top.length;
  return `<div class="fhome lhome" id="lnHome">${top.map(({ x, d }) => { const gave = x.dir === 'gave', s1 = d < 0 ? t('lnLate', dayLabel(x.by)) : d === 0 ? t('lnDueT') : t('lnDueIn', d); return `<a class="fhrow lhrow" href="#lend" data-lnh="${esc(x.id)}" aria-label="${esc(x.name + ' · ' + s1 + ' · ' + rupee(lnLeft(x)) + ' ' + t(gave ? 'lnToGet' : 'lnToGive'))}"><span class="ci" aria-hidden="true">${gave ? '📤' : '📥'}</span><span class="fhn"><b>${esc(x.name)}</b><small class="${d < 0 ? 'late' : ''}">${esc(s1)}</small></span><span class="fha ${gave ? 'get' : 'give'}"><small>${esc(t(gave ? 'lnToGet' : 'lnToGive'))}</small><b>${rupee(lnLeft(x))}</b></span></a>` }).join('')}${more > 0 ? `<a class="lhmore" href="#lend">${esc(t('lnHMore', more))} ›</a>` : ''}</div>`;
}
V.lend = () => {
  const S = lnSum(), open = S.L.filter(x => lnLeft(x) > 0).sort((a, b) => (a.by || '9999') < (b.by || '9999') ? -1 : (a.by || '9999') > (b.by || '9999') ? 1 : a.date < b.date ? 1 : -1), done = S.L.filter(x => lnLeft(x) <= 0).sort((a, b) => (b.bd || b.date) < (a.bd || a.date) ? -1 : 1);
  return `<div class="ptitle"><h1>🤝 ${esc(t('lnT'))}</h1><p>${esc(t('lnSub'))}</p></div>
  <section class="lsum" id="lnSum"><div class="get"><small>${esc(t('lnOweMe'))}</small><b>${rupee(S.get)}</b></div><div class="give"><small>${esc(t('lnIOwe'))}</small><b>${rupee(S.give)}</b></div></section>
  <div class="lbtns"><button class="btn gold" id="lnGave" type="button">📤 ${esc(t('lnGave'))}</button><button class="btn" id="lnTook" type="button">📥 ${esc(t('lnTook'))}</button></div>
  <div class="card bills lnl" id="lnOpen">${open.length ? open.map(lnRow).join('') : `<div class="empty"><span class="e">🤝</span>${esc(S.L.length ? t('lnAllDone') : t('lnEmpty'))}</div>`}</div>
  ${done.length ? `<details class="card lndone" id="lnDone"${lnOpenD ? ' open' : ''}><summary><h2>✅ ${esc(t('lnSettled', done.length))}</h2></summary><div class="bills lnl">${done.map(lnRow).join('')}</div></details>` : ''}`;
};
V.lend.mount = r => {
  const dn = r.querySelector('#lnDone'); if (dn) dn.ontoggle = () => { if (dn.isConnected) lnOpenD = dn.open };
  r.querySelector('#lnGave').onclick = () => lnForm(null, 'gave'); r.querySelector('#lnTook').onclick = () => lnForm(null, 'took');
  r.querySelectorAll('[data-lnedit]').forEach(b => b.onclick = () => lnForm(b.dataset.lnedit));
  r.querySelectorAll('[data-lnback]').forEach(b => b.onclick = () => lnBack(b.dataset.lnback));
};
function lnForm(id, dir) {
  const x = D.lend().find(y => y.id === id) || { name: '', amt: '', dir: dir || 'gave', date: today(), by: '', note: '', back: 0 }; let dv = x.dir; const xid = x.id || uid();
  sheet(`<h3>${esc(id ? t('edit') : t('lnNew'))}</h3><div class="seg" id="lnDir" style="margin-top:8px"><button type="button" data-v="gave" class="${dv === 'gave' ? 'on' : ''}">📤 ${esc(t('lnGave'))}</button><button type="button" data-v="took" class="${dv === 'took' ? 'on' : ''}">📥 ${esc(t('lnTook'))}</button></div>
  <label class="f" for="lnN">${esc(t('lnWho'))}</label><input class="in" id="lnN" maxlength="30" placeholder="${esc(t('lnWhoPh'))}" value="${esc(x.name)}">
  <label class="f" for="lnA">${esc(t('amount'))}</label><div class="amt" style="margin-top:0"><span>₹</span><input id="lnA" data-money inputmode="decimal" placeholder="0" value="${esc(fmtMoneyStr(x.amt))}"></div>
  <div class="two"><div><label class="f" for="lnD">${esc(t('date'))}</label><input class="in" id="lnD" type="date" value="${esc(x.date)}"></div><div><label class="f" for="lnB">${esc(t('lnBy'))}</label><input class="in" id="lnB" type="date" value="${esc(x.by || '')}"></div></div>
  <label class="f" for="lnO">${esc(t('note'))}</label><input class="in" id="lnO" maxlength="40" value="${esc(x.note || '')}">
  ${id && (Number(x.back) || 0) > 0 ? `<p class="muted" style="margin:8px 0 0">${esc(t(x.dir === 'gave' ? 'lnGot' : 'lnPaid', rupee(x.back)))}</p>` : ''}
  <div id="lnCalW" hidden><button class="btn line full" id="lnCal" type="button" style="margin-top:10px">📅 ${esc(t('calAdd'))}</button><p class="muted lncn">${esc(t('lnCalNote'))}</p></div>
  <div class="btns stick">${id ? `<button class="btn red" id="lnDel" type="button">${esc(t('del'))}</button>` : ''}<button class="btn gold" id="lnS" type="button">✔ ${esc(t('save'))}</button></div>`, s => {
    s.querySelectorAll('#lnDir button').forEach(b => b.onclick = () => { dv = b.dataset.v; s.querySelectorAll('#lnDir button').forEach(y => y.classList.toggle('on', y === b)) });
    const calW = s.querySelector('#lnCalW'), bIn = s.querySelector('#lnB'), calShow = () => { const v = bIn.value; calW.hidden = !(/^\d{4}-\d{2}-\d{2}$/.test(v) && v >= today() && !(id && lnLeft(x) <= 0)) }; bIn.addEventListener('input', calShow); bIn.addEventListener('change', calShow); calShow();
    s.querySelector('#lnCal').onclick = () => {
      const name = s.querySelector('#lnN').value.trim().replace(/\s+/g, ' ').slice(0, 30), amt = Math.round(parseFloat(s.querySelector('#lnA').value.replace(/[,₹\s]/g, '')) * 100) / 100, date = s.querySelector('#lnD').value || today(), by = bIn.value || '';
      if (!name) return toast(t('needName')); if (!(amt > 0)) return toast(t('needAmount')); if (amt > MAXAMT) return toast(t('amtMax')); if (by && by < date) return toast(t('lnBadBy')); if (!by || by < today()) return;
      lnCalFile({ id: xid, name, amt, back: Math.min(amt, Number(x.back) || 0), dir: dv, by });
    };
    s.querySelector('#lnS').onclick = () => {
      const name = s.querySelector('#lnN').value.trim().replace(/\s+/g, ' ').slice(0, 30), amt = Math.round(parseFloat(s.querySelector('#lnA').value.replace(/[,₹\s]/g, '')) * 100) / 100, date = s.querySelector('#lnD').value || today(), by = s.querySelector('#lnB').value || '';
      if (!name) return toast(t('needName')); if (!(amt > 0)) return toast(t('needAmount')); if (amt > MAXAMT) return toast(t('amtMax')); if (by && by < date) return toast(t('lnBadBy'));
      const L = D.lend(); if (!id && L.length >= LMAX) return toast(t('lnMax'));
      const rec = Object.assign({}, x, { id: xid, name, amt, dir: dv, date, note: s.querySelector('#lnO').value.trim().replace(/\s+/g, ' ').slice(0, 40), back: Math.min(amt, Number(x.back) || 0) }); if (by) rec.by = by; else delete rec.by; if (!(rec.back > 0)) { delete rec.back; delete rec.bd }
      const i = L.findIndex(y => y.id === rec.id); if (i >= 0) L[i] = rec; else L.push(rec); if (!store.set('lend', L)) return; closeSheet(); toast(t('saved') + ' ✔'); render();
    };
    const d = s.querySelector('#lnDel'); if (d) d.onclick = async () => { if (await ask(t('lnDelAsk'), t('del'), true)) { const L0 = D.lend(), at = L0.findIndex(y => y.id === id), old = L0[at]; if (!store.set('lend', L0.filter(y => y.id !== id))) return; render(); /* run 97: Undo, like Entries */ if (old) toastUndo(t('undone'), () => { const L = D.lend(); if (!L.some(y => y.id === id)) { L.splice(at, 0, old); if (!store.set('lend', L)) return } toast(t('saved') + ' ✔'); render() }) } };
    if (!id) setTimeout(() => { const n = s.querySelector('#lnN'); n && n.focus() }, 50);
  });
}
function lnBack(id) {
  const x = D.lend().find(y => y.id === id); if (!x) return; const l = lnLeft(x), gave = x.dir === 'gave';
  sheet(`<h3>${esc(t(gave ? 'lnHowGot' : 'lnHowPaid'))}</h3><p class="muted" style="margin:4px 0 0">${esc(x.name)} · ${esc(t(gave ? 'lnToGet' : 'lnToGive'))} ${rupee(l)}</p><div class="amt"><span>₹</span><input id="lnR" data-money inputmode="decimal" value="${esc(fmtMoneyStr(l))}"></div><div class="btns"><button class="btn line" id="lnRX" type="button">${esc(t('cancel'))}</button><button class="btn gold" id="lnROk" type="button">✔ ${esc(t('save'))}</button></div>`, s => {
    s.querySelector('#lnRX').onclick = closeSheet;
    s.querySelector('#lnROk').onclick = () => { const a = Math.round(parseFloat(s.querySelector('#lnR').value.replace(/[,₹\s]/g, '')) * 100) / 100; if (!(a > 0)) return toast(t('needAmount')); if (a > l + 0.001) return toast(t('lnTooMuch', rupee(l, true))); const L = D.lend(), y = L.find(z => z.id === id); if (!y) return closeSheet(); y.back = Math.min(y.amt, Math.round(((Number(y.back) || 0) + a) * 100) / 100); y.bd = today(); if (!store.set('lend', L)) return; closeSheet(); toast(lnLeft(y) <= 0 ? t('lnSetOk') : t('saved') + ' ✔'); render() };
    setTimeout(() => { const a = s.querySelector('#lnR'); if (a) { a.focus(); a.select && a.select() } }, 50);
  });
}

/* more / settings */
V.more = () => {
  const meta = D.meta();
  return `<div class="ptitle"><h1>${esc(t('moreTitle'))}</h1></div>
  <div class="card"><h2>🌐 ${esc(t('language'))}</h2><div class="langs" style="margin-top:8px">${[['kn', 'ಕನ್ನಡ'], ['hi', 'हिंदी'], ['en', 'English']].map(l => `<button type="button" data-l="${l[0]}" class="${lang === l[0] ? 'on' : ''}">${l[1]}</button>`).join('')}</div></div>
  <div class="card">
    <a class="mi" href="#bills"><span class="ci c3">🧾</span><span class="tx">${esc(t('qBills'))}</span><span class="arr">›</span></a>
    <a class="mi" href="#calc"><span class="ci c4">🧮</span><span class="tx">${esc(t('qCalc'))}</span><span class="arr">›</span></a>
    <a class="mi" href="#report"><span class="ci c5">📈</span><span class="tx">${esc(t('qReport'))}</span><span class="arr">›</span></a>
    <a class="mi" href="#entries"><span class="ci c6">📒</span><span class="tx">${esc(t('qEntries'))}</span><span class="arr">›</span></a>
    <a class="mi" href="#kids" id="mKids"><span class="ci c2">👧</span><span class="tx">${esc(t('kTitle'))}</span><span class="arr">›</span></a>
  </div>
  <div class="card">
    <button class="mi" id="mBk" type="button"><span class="ci c2">💾</span><span class="tx">${esc(t('backup'))}<small>${esc(t('backupSub'))}<br>${esc(t('lastBackup'))}: ${meta.lastBackup ? esc(dayLabel(isoOf(new Date(meta.lastBackup)))) : esc(t('never'))}</small></span></button>
    <button class="mi" id="mRs" type="button"><span class="ci c6">📂</span><span class="tx">${esc(t('restore'))}</span></button>
    <button class="mi" id="mIn" type="button"><span class="ci c1">📲</span><span class="tx">${esc(t('install'))}</span></button>
  </div>
  <div class="card" id="myCatsCard"><h2>🏷️ ${esc(t('myCats'))}</h2>${myCats().length ? myCats().map(c => `<div class="row"><div class="ci" style="background:#EFE8FF">${esc(c.emoji)}</div><div class="tx"><b>${esc(c.name)}</b></div><button class="btn sm line" type="button" data-cren="${esc(c.id)}" aria-label="${esc(t('edit') + ': ' + c.name)}">✏️<span class="ct"> ${esc(t('edit'))}</span></button><button class="btn sm line" type="button" data-cdel="${esc(c.id)}" aria-label="${esc(t('del') + ': ' + c.name)}">🗑</button></div>`).join('') : `<p class="muted" style="margin:6px 0 0">${esc(t('noMyCats'))}</p>`}</div>
  <div class="card"><h2>⭐ ${esc(t('plusTitle'))}</h2><p style="margin:6px 0 0">${esc(t('plusTx'))}</p>${meta.plusYes ? `<p class="muted">✔ ${esc(t('plusThanks'))}</p>` : `<button class="btn gold full" id="mPlus" type="button" style="margin-top:10px">${esc(t('plusYes'))}</button>`}</div>
  <div class="card" id="privCard"><h2>🔒 ${esc(t('privacy'))}</h2><p style="margin:6px 0 4px">${esc(t('privacyTx'))}</p>${LG() ? `<a class="mi" href="#privacy" id="mPriv"><span class="ci c2">🔒</span><span class="tx">${esc(LG().lPriv)}<small>${esc(LG().lPrivSub)}</small></span><span class="arr">›</span></a><a class="mi" href="#terms" id="mTerms"><span class="ci c5">📜</span><span class="tx">${esc(LG().lTerms)}<small>${esc(LG().lTermsSub)}</small></span><span class="arr">›</span></a>` : ''}</div>
  <div class="card"><h2>ℹ️ ${esc(t('about'))}</h2><p style="margin:6px 0 10px">${esc(t('aboutTx'))}</p><button class="btn red full" id="mReset" type="button">🗑 ${esc(t('reset'))}</button></div>${lgFoot()}`;
};
V.more.mount = r => {
  r.querySelectorAll('.langs button').forEach(b => b.onclick = () => setLang(b.dataset.l));
  r.querySelector('#mBk').onclick = backup; r.querySelector('#mRs').onclick = () => $('#restoreFile').click(); r.querySelector('#mIn').onclick = install;
  const p = r.querySelector('#mPlus'); if (p) p.onclick = () => { const m = D.meta(); m.plusYes = Date.now(); store.set('meta', m); toast(t('plusThanks')); render() };
  r.querySelectorAll('[data-cren]').forEach(b => b.onclick = () => { const id = b.dataset.cren, c = myCats().find(x => x.id === id); if (!c) return;
    sheet(`<h3>${esc(t('edit'))}</h3><label class="f" for="cN">${esc(t('myCatName'))}</label><input class="in" id="cN" maxlength="20" value="${esc(c.name)}"><div class="btns"><button class="btn line" id="cX" type="button">${esc(t('cancel'))}</button><button class="btn" id="cOk" type="button">✔ ${esc(t('save'))}</button></div>`, s => {
      s.querySelector('#cX').onclick = closeSheet;
      s.querySelector('#cOk').onclick = () => { const nm = s.querySelector('#cN').value.trim().replace(/\s+/g, ' ').slice(0, 20); if (!nm) return toast(t('needName')); if (spCats().some(x => x[0] !== id && catName(x[0]).toLowerCase() === nm.toLowerCase())) return toast(t('catSame')); const L = myCats(); L.find(x => x.id === id).name = nm; store.set('mycats', L); closeSheet(); toast(t('saved') + ' ✔'); render() };
    }) });
  r.querySelectorAll('[data-cdel]').forEach(b => b.onclick = async () => { const id = b.dataset.cdel; if (catUsed(id)) return toast(t('catInUse')); if (!(await ask(t('catDelAsk'), t('del'), true))) return; const C0 = myCats(), at = C0.findIndex(x => x.id === id), was = C0[at], lim = []; if (!store.set('mycats', C0.filter(x => x.id !== id))) return; const all = D.budgets(); Object.entries(all).forEach(([m, B]) => { if (id in B) { lim.push([m, B[id]]); delete B[id] } }); store.set('budgets', all); render();
    /* run 99: Undo brings back the category with its monthly limits */
    if (was) toastUndo(t('undone'), () => { if (myCats().length >= MYMAX) return toast(t('catMax')); if (spCats().some(c => catName(c[0]).toLowerCase() === was.name.toLowerCase())) return toast(t('catSame')); if (putBack('mycats', was, at)) { const A = D.budgets(); lim.forEach(([m, v]) => { (A[m] = A[m] || {})[id] = v }); store.set('budgets', A); toast(t('saved') + ' ✔') } render() }) });
  r.querySelector('#mReset').onclick = async () => { if (await ask(t('resetAsk'), t('del'), true)) { KEYS.forEach(k => store.del(k)); toast(t('resetOk')); location.hash = '#home'; render() } };
};
async function backup() {
  const data = { app: 'family-money', v: 1, at: new Date().toISOString() }; KEYS.forEach(k => data[k] = store.get(k, k === 'hc' || k === 'quiz' || k === 'chal' || k === 'kids' ? null : k === 'budgets' || k === 'meta' ? {} : []));
  const done = await saveBlob(new Blob([JSON.stringify(data)], { type: 'application/json' }), `family-budget-backup-${today()}.json`, true, 'Family Budget backup');
  if (done) { const m = D.meta(); m.lastBackup = Date.now(); store.set('meta', m); setTimeout(() => { render(); toast(t('bkDone')) }, 300) } /* run 100: say the file was saved */
}
/* restore: accept only well-formed data */
const MAXENT = 20000;
function cleanBackup(d, heal) { /* heal = startup repair of this phone's own data: never drop big old amounts */
  const arr = x => Array.isArray(x) ? x : [], obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, num = x => { const n = Number(x); return isFinite(n) ? n : 0 }, okAmt = x => num(x) > 0 && (heal || num(x) <= MAXAMT), str = (x, n) => String(x == null ? '' : x).replace(/[\u202a-\u202e\u2066-\u2069\u200e\u200f]/g, '').replace(/[\u0000-\u001f\u007f]+/g, ' ').slice(0, n || 80), sid = x => String(x == null ? '' : x).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 30),
    isoOk = x => { const v = String(x || ''); if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return ''; const [Y, Mo, Da] = v.split('-').map(Number), dt = new Date(Y, Mo - 1, Da); return dt.getFullYear() === Y && dt.getMonth() === Mo - 1 && dt.getDate() === Da && (heal || (Y >= 1990 && Y <= 2200)) ? v : '' }; /* heal never drops the phone's own odd-year entries */
  let entries = arr(d.entries).filter(e => e && (e.type === 'sp' || e.type === 'in') && okAmt(e.amt) && isoOk(e.date)).map(e => ({ id: sid(e.id) || uid(), at: num(e.at), type: e.type, amt: num(e.amt), cat: str(e.cat, 20), pay: ['cash', 'upi', 'card'].includes(e.pay) ? e.pay : '', date: e.date, note: str(e.note, 60), sample: e.sample ? 1 : undefined, bill: e.type === 'sp' && sid(e.bill) || undefined, ev: e.type === 'sp' && sid(e.ev) || undefined }));
  if (!heal && entries.length > MAXENT) entries = entries.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0).slice(-MAXENT); /* a backup keeps the newest 20,000 */
  const budgets = {}; Object.entries(obj(d.budgets)).forEach(([m, B]) => { if (/^\d{4}-\d{2}$/.test(m)) { budgets[m] = {}; Object.entries(obj(B)).forEach(([c, v]) => { if (okAmt(v)) budgets[m][str(c, 20)] = heal ? num(v) : Math.round(num(v)) }) } });
  const goals = arr(d.goals).filter(g => g && okAmt(g.target)).map(g => ({ id: sid(g.id) || uid(), name: str(g.name, 40), target: num(g.target), saved: heal ? Math.max(0, num(g.saved)) : Math.min(MAXAMT, Math.max(0, num(g.saved))), due: isoOk(g.due), emoji: str(g.emoji, 8), bl: typeof g.bl === 'string' && sid(g.bl) === g.bl ? g.bl : undefined }));
  const bills = arr(d.bills).filter(b => b && okAmt(b.amt) && ['monthly', 'yearly', 'once'].includes(b.repeat)).map(b => ({ id: sid(b.id) || uid(), name: str(b.name, 40), amt: num(b.amt), repeat: b.repeat, day: Math.min(31, Math.max(1, Math.round(num(b.day)) || 1)), date: isoOk(b.date), start: isoOk(b.start), paidFor: isoOk(b.paidFor) || undefined, paidOn: isoOk(b.paidFor) && isoOk(b.paidOn) || undefined, cat: str(b.cat, 20), gl: b.repeat === 'monthly' && typeof b.gl === 'string' && sid(b.gl) === b.gl && goals.some(g => g.id === b.gl) ? b.gl : undefined, rg: b.repeat === 'monthly' && typeof b.rg === 'string' && /^sp\|[\w-]{1,24}\|[\d.]{1,14}$/.test(b.rg) ? b.rg : undefined, emi: b.emi ? { total: Math.round(num(b.emi.total)), paid: Math.round(num(b.emi.paid)) } : null }));
  goals.forEach(g => { if (g.bl && !bills.some(b => b.id === g.bl && b.repeat !== 'monthly')) delete g.bl; if (g.bl === undefined) delete g.bl }); /* run 49: goal stays linked only to a big bill that came with it */
  const fseen = new Set(), fest = arr(d.fest).filter(f => f && okAmt(f.amt) && sid(f.id) && sid(f.id) === f.id && isoOk(f.from) && isoOk(f.to) && f.to >= f.from && str(f.name, 30).trim() && !fseen.has(f.id) && fseen.add(f.id)).slice(-FMAX).map(f => ({ id: f.id, name: str(f.name, 30).trim(), emo: FEMO.includes(f.emo) ? f.emo : '🎉', amt: heal ? num(f.amt) : Math.round(num(f.amt)), from: f.from, to: f.to }));
  const fids = new Set(fest.map(f => f.id)); entries.forEach(e => { if (!e.ev || !fids.has(e.ev)) delete e.ev }); /* run 50: spend stays tagged only to a festival that came with it */
  const lseen = new Set(), lend = arr(d.lend).filter(x => x && (x.dir === 'gave' || x.dir === 'took') && okAmt(x.amt) && sid(x.id) && sid(x.id) === x.id && isoOk(x.date) && str(x.name, 30).trim() && !lseen.has(x.id) && lseen.add(x.id)).slice(-LMAX).map(x => { const amt = heal ? num(x.amt) : Math.round(num(x.amt) * 100) / 100, back = Math.min(amt, Math.max(0, num(x.back))), by = isoOk(x.by), r = { id: x.id, name: str(x.name, 30).trim(), dir: x.dir, amt, date: x.date, note: str(x.note, 40).trim() }; if (back > 0) { r.back = back; if (isoOk(x.bd)) r.bd = x.bd } if (by && by >= x.date) r.by = by; return r }); /* run 56 */
  const meta = obj(d.meta), seen = new Set();
  const mycats = arr(d.mycats).filter(c => c && /^u_[a-z0-9]{4,24}$/.test(c.id) && str(c.name, 20).trim() && !seen.has(c.id) && seen.add(c.id)).slice(0, MYMAX).map(c => ({ id: c.id, name: str(c.name, 20).trim(), emoji: MYEMO.includes(c.emoji) ? c.emoji : '📦' }));
  const hc = d.hc && typeof d.hc === 'object' && C.hcScore(d.hc.a) && isoOk(d.hc.at) ? { at: d.hc.at, a: d.hc.a.slice() } : null;
  const quiz = C.qzClean(d.quiz, QIDS), chal = C.chClean(d.chal), kids = C.kidsClean(d.kids); if (kids) { kids.on = ''; kids.lk = 0 }
  return { entries, budgets, goals, bills, mycats, hc, quiz, chal, kids, fest, lend, meta: { lastBackup: num(meta.lastBackup) || undefined, plusYes: num(meta.plusYes) || undefined, nsd: Array.isArray(meta.nsd) ? Array.from(new Set(meta.nsd.filter(x => typeof x === 'string' && isoOk(x)))).sort().slice(-60) : undefined, meh: typeof meta.meh === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(meta.meh) ? meta.meh : undefined, rgh: typeof meta.rgh === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(meta.rgh) ? meta.rgh : undefined } };
}
$('#restoreFile').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  if (f.size > 16 * 1024 * 1024) return toast(t('restoreBad')); /* run 100: a full phone (20,000 entries with Kannada/Hindi notes) makes a 5-7 MB backup; 5 MB refused her own file */
  let data; try { data = JSON.parse(await f.text()) } catch (x) { data = null }
  if (!data || data.app !== 'family-money') return toast(t('restoreBad'));
  if (!(await ask(t('restoreAsk'), t('yes')))) return;
  const clean = cleanBackup(data), old = {}; KEYS.forEach(k => { old[k] = localStorage.getItem(PFX + k) });
  try { KEYS.forEach(k => clean[k] == null ? localStorage.removeItem(PFX + k) : localStorage.setItem(PFX + k, JSON.stringify(clean[k]))) }
  catch (x) { KEYS.forEach(k => { try { localStorage.removeItem(PFX + k) } catch (y) {} }); KEYS.forEach(k => { try { if (old[k] != null) localStorage.setItem(PFX + k, old[k]) } catch (y) {} }); render(); fullMsg(); return }
  toast(t('restoreOk')); location.hash = '#home'; render();
};
function addSample() {
  const m = ym(today()), d = n => `${m}-${pad(Math.min(n, new Date().getDate()))}`;
  const S = [['in', 45000, 'salary', 1, ''], ['sp', 1850, 'kirana', 2, ''], ['sp', 640, 'veg', 3, ''], ['sp', 1020, 'milk', 1, ''], ['sp', 1105, 'gas', 4, ''], ['sp', 1400, 'power', 5, ''], ['sp', 3500, 'help', 1, ''], ['sp', 450, 'eatout', 6, ''], ['sp', 2200, 'school', 2, ''], ['sp', 380, 'medical', 6, '']];
  const E = D.entries(); S.forEach(s => E.push({ id: uid(), at: Date.now(), type: s[0], amt: s[1], cat: s[2], pay: 'upi', date: d(s[3]), note: s[4], sample: 1 })); store.set('entries', E);
  const all = D.budgets(); if (!all[m]) { all[m] = { kirana: 6000, veg: 2500, milk: 1500, gas: 1200, power: 1500, help: 3500, school: 2500, eatout: 1500, medical: 1000, other: 2000 }; store.set('budgets', all) }
  if (!D.goals().length) store.set('goals', [{ id: uid(), name: t('cats').festival, target: 20000, saved: 6500, due: `${new Date().getFullYear() + 1}-10-15`, emoji: '🪔' }]);
  if (!D.bills().length) store.set('bills', [{ id: uid(), start: today(), name: t('cats').power, amt: 1400, repeat: 'monthly', day: new Date().getDate() + 3 > 28 ? 2 : new Date().getDate() + 3, cat: 'power' }, { id: uid(), start: today(), name: t('cats').emi, amt: 18500, repeat: 'monthly', day: 5, cat: 'emi', emi: { total: 240, paid: 61 } }]);
  toast(t('sampleOk')); render();
}

/* install guide (same as Kitty Party) */
const GSV = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const GPIC = { dots: GSV('<circle cx="6" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="18" cy="12" r="1.6" fill="currentColor"/>'), vdots: GSV('<circle cx="12" cy="6" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="18" r="1.6" fill="currentColor"/>'), share: GSV('<path d="M8 9H6v11h12V9h-2"/><path d="M12 15V3M8 7l4-4 4 4"/>'), plus: GSV('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>'), open: GSV('<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5H5V6h5"/>'), add: '<b>Add</b>' };
const UA = navigator.userAgent || '', isIOS = /iPhone|iPad|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), iosOther = isIOS && /CriOS|FxiOS|EdgiOS/.test(UA);
let deferredInstall = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e });
const isStandalone = () => { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true } catch (e) { return false } };
async function install() {
  if (deferredInstall) { deferredInstall.prompt(); try { await deferredInstall.userChoice } catch (e) {} deferredInstall = null; return }
  const inApp = /Instagram|FBAN|FBAV|FB_IAB|FBIOS/i.test(UA), ios26 = isIOS && !iosOther && /OS (2[6-9]|[3-9]\d)_|Version\/(2[6-9]|[3-9]\d)/.test(UA);
  const k = inApp ? 'gInApp' : isIOS ? (iosOther ? 'gIosChrome' : ios26 ? 'gIos26' : 'gIos') : 'gAndroid';
  const G = { gIos26: ['dots', 'share', 'plus', 'add'], gIos: ['share', 'plus', 'add'], gIosChrome: ['share', 'plus', 'add'], gAndroid: ['vdots', 'plus', 'add'], gInApp: ['dots', 'open', 'plus'] }[k];
  $('#gApp').textContent = t('appName'); $('#gTag').textContent = t('appTag'); $('#gTitle').textContent = t('gTitle'); $('#gSteps').innerHTML = t(k).map((x, i) => `<li>${G[i] ? `<span class="gpic">${GPIC[G[i]]}</span>` : ''}<span class="gtx">${esc(x)}</span></li>`).join('');
  $('#guide').classList.toggle('br', ios26 && !inApp); $('#gNote').textContent = t('gNote'); $('#gClose').textContent = t('gOk');
  const a = $('#gArrow'), down = isIOS && !iosOther && !inApp; a.classList.toggle('down', down); a.classList.toggle('up', !down); $('#guide').hidden = false;
}
$('#gClose').onclick = () => { $('#guide').hidden = true };
window.FMinstallGuide = install; window.FMics = icsFor; window.FMlnIcs = lnIcs;

/* router */
/* run 86: switching language half-way through a form (Add spend: amount, category, note) wiped what she typed - keep typed boxes, picked chips and scroll */
function keepForm() { const v = $('#view'), I = {}, O = []; if (!v) return null; v.querySelectorAll('input[id]:not([type=file]),textarea[id],select[id]').forEach(e => { I[e.id] = e.type === 'checkbox' || e.type === 'radio' ? e.checked : e.value }); v.querySelectorAll('[id]').forEach(c => { const o = c.querySelector(':scope > .on[data-v]'); if (o) O.push([c.id, o.dataset.v]) }); return { I, O, y: scrollY } }
function keepBack(k) { if (!k) return; try {
  k.O.forEach(([id, val]) => { const c = document.getElementById(id); if (!c || !$('#view').contains(c)) return; const o = [...c.children].find(x => x.dataset && x.dataset.v === val); if (o && !o.classList.contains('on')) o.click() });
  Object.entries(k.I).forEach(([id, val]) => { const e = document.getElementById(id); if (!e || !$('#view').contains(e)) return; const ck = e.type === 'checkbox' || e.type === 'radio'; if ((ck ? e.checked : e.value) === val) return; if (ck) e.checked = val; else e.value = val; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })) });
  scrollTo(0, k.y) } catch (x) {} }
function setLang(l) { const k = keepForm(); lang = l; store.set('lang', l); applyLang(); render(); keepBack(k) }
function applyLang() {
  document.documentElement.lang = lang; $('#appName').textContent = t('appName'); $('#appTag').textContent = t('appTag'); document.title = t('appName');
  $$('[data-w]').forEach(el => el.textContent = t(el.dataset.w)); $('#gearBtn').setAttribute('aria-label', t('settings')); $('#back').setAttribute('aria-label', t('back')); $('#tabs').setAttribute('aria-label', t('navLbl')); $('#langBtn').setAttribute('aria-label', t('language')); /* run 82: screen-reader labels in her language */
  $('#langBtn').textContent = { kn: 'ಕನ್ನಡ', hi: 'हिंदी', en: 'English' }[lang];
}
$('#langBtn').onclick = () => setLang({ kn: 'hi', hi: 'en', en: 'kn' }[lang]);
$('#skipLink').onclick = e => { e.preventDefault(); const v = $('#view'); v.focus({ preventScroll: false }) };
$('#back').onclick = () => history.length > 1 ? history.back() : (location.hash = '#home');
const TOP = ['home', 'money', 'add', 'goals', 'learn'];
const PARENT = { entries: 'money', budget: 'money', bills: 'money', report: 'money', more: 'money', lend: 'money', calc: 'learn', whatif: 'learn', hcheck: 'learn', mtest: 'learn', coach: 'learn', chal: 'goals', kids: 'goals', privacy: 'money', terms: 'money' };
function render() { warnOff();
  closeSheet(); festMap = null;
  let [name, arg] = (location.hash.slice(1) || 'home').split('/');
  const kid = kOn(); document.body.classList.toggle('kidm', !!kid);
  if (kid) { if (!(name === 'kid' || (name === 'chal' && arg === 'nw'))) { name = 'kid'; arg = undefined; if (location.hash !== '#kid') history.replaceState(null, '', '#kid') } } else if (name === 'kid') name = 'home';
  cur = V[name] ? name : 'home';
  if (cur !== 'entries') { entQ = ''; entC = 'all'; entP = 'all' }
  if (cur !== 'lend') lnOpenD = false;
  const kk = cur + '/' + (arg || ''); if (kk !== kHKey) { kHKey = kk; kHN = 30 }
  /* run 103: laptop keyboard - month arrows, filter chips and Month/Year buttons redraw the page and focus fell to the page top (a 2nd Enter did nothing; Tab started again from the top) -> same button gets focus back after a redraw of the same screen (not for typing boxes: no phone keyboard pop-up) */
  let fKey = ''; try { const a = document.activeElement, vw = $('#view'); if (a && a !== vw && vw.contains(a) && kk === kHKeyR && !/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) { if (a.id) fKey = '#' + CSS.escape(a.id); else { const d = Object.keys(a.dataset)[0]; if (d) { const at = 'data-' + d.replace(/[A-Z]/g, m => '-' + m.toLowerCase()); fKey = a.tagName.toLowerCase() + '[' + at + '="' + CSS.escape(a.dataset[d]) + '"]' } } } } catch (x) { fKey = '' }
  kHKeyR = kk;
  const v = $('#view'); v.innerHTML = V[cur](arg); V[cur].mount && V[cur].mount(v, arg);
  fitAmts(v);
  if (fKey) try { const n = v.querySelector(fKey), a = document.activeElement; if (n && (!a || a === document.body || !document.contains(a))) n.focus({ preventScroll: true }) } catch (x) {}
  $$('#tabs a').forEach(a => { const on = a.dataset.t === (PARENT[cur] || cur); a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current') }); /* run 88: screen readers hear which tab is open */
  $('#back').hidden = kid ? cur === 'kid' : TOP.includes(cur);
}
/* run 71: big amounts (lakhs) in small summary boxes shrink to fit, never cut with '...' */
const FIT = '.hero .pill b, .msum .ms3 b, .lsum b';
/* run 87: an 8-digit amount (crore) was still cut with '...' in the two home tiles at 11 px - then it turns to a short form (₹10 Cr / ₹99.9 L), full amount kept in the tile's title */
/* run 100: a very long one-word name (her own category, up to 20 letters, no space) split mid-word in the legend column beside the donut at 360-412 px -> then this card only puts the legend under the donut, full width */
function fitLegend(root) { try { (root || document).querySelectorAll('.donut').forEach(d => { const L = d.querySelector('.legend'); if (!L) return; d.classList.remove('stk'); L.classList.add('mw'); const bad = [...L.querySelectorAll('span')].some(s => s.scrollWidth > s.clientWidth + 1); L.classList.remove('mw'); if (bad) d.classList.add('stk') }) } catch (e) {} }
function fitAmts(root) { fitLegend(root); try { const rg = document.createRange(), run = b => { for (let i = 0; i < 5; i++) { const cs = getComputedStyle(b), w = b.getBoundingClientRect().width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); rg.selectNodeContents(b); const tw = rg.getBoundingClientRect().width; if (!w || tw <= w - 0.5) return true; const f = parseFloat(cs.fontSize); if (f <= 11) return false; b.style.fontSize = Math.max(11, Math.floor(f * (w - 1) / tw * 10) / 10) + 'px' } return true }; (root || document).querySelectorAll(FIT).forEach(b => { if (b.dataset.full) { b.textContent = b.dataset.full; delete b.dataset.full; b.removeAttribute('title') } b.style.fontSize = ''; if (!run(b) && b.matches('.hero .pill b')) { const full = b.textContent, n = Number(full.replace(/[^\d.]/g, '')) * (/−/.test(full) ? -1 : 1); if (Number.isFinite(n)) { b.dataset.full = full; b.title = full; b.textContent = shortRs(n); b.style.fontSize = ''; run(b) } } }) } catch (e) {} }
addEventListener('resize', () => fitAmts()); try { document.fonts.ready.then(() => fitAmts()); document.fonts.addEventListener('loadingdone', () => fitAmts()) } catch (e) {}
let lastRoute = '';
/* Back after a sheet was closed: skip the leftover step(s) (no timers, nothing runs unless she presses Back) */
addEventListener('popstate', () => { try { const sh = $('#sheet'); if (sh && !sh.hidden) { shPush = false; skipA = ''; closeSheet() } else if (history.state && history.state.fmSheet) { history.back() } else if (skipA && skipA === (location.hash || '#')) { skipA = ''; history.back() } else skipA = '' } catch (x) {} });
addEventListener('hashchange', () => { skipA = ''; const r = location.hash.startsWith('#chal') ? location.hash : location.hash.split('/')[0]; if (r !== lastRoute) { scrollTo(0, 0); fbAll = false; if (r === '#chal/nw') { nwA = []; nwJ = 0 } if (r === '#hcheck') { if (hcKeep && hcI >= t('hcQ').length) hcBackY = hcKeep; else { hcI = -1; hcA = [] } hcKeep = 0 } else if (hcKeep && ++hcMoves > 1) hcKeep = 0; if (r === '#mtest') { mtMode = ''; mtA = [] } if (r === '#coach') { coTopic = 'all'; coQ = '' } if (!['#entries', '#budget', '#report'].includes(r)) monthSel = ym(today()) } lastRoute = r; render(); if (hcBackY) { const y = hcBackY; hcBackY = 0; requestAnimationFrame(() => scrollTo(0, y)) } });
function healStore() {
  try {
    if (!['en', 'kn', 'hi'].includes(lang)) { lang = 'en'; store.del('lang') }
    const raw = {}; KEYS.forEach(k => { raw[k] = store.get(k, null) });
    const c = cleanBackup(raw, true); c.kids = C.kidsClean(raw.kids); c.meta = objO(raw.meta);
    KEYS.forEach(k => { const s = localStorage.getItem(PFX + k); if (s == null) return; if (c[k] == null) { store.del(k); return } const j = JSON.stringify(c[k]); if (j !== s) { try { localStorage.setItem(PFX + k, j) } catch (x) {} } });
  } catch (e) {}
}
healStore(); applyLang(); render();
})();

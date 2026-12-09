/* Family Money Manager — money maths (pure functions, also used by node tests) */
(function (root) {
  const r2 = x => Math.round(x * 100) / 100;
  const n = v => { const x = Number(v); return isFinite(x) ? x : NaN };

  // EMI: reducing balance, monthly
  function emi(principal, ratePa, months) {
    const P = n(principal), R = n(ratePa), N = Math.round(n(months));
    if (!(P > 0) || !(N > 0) || !(R >= 0)) return null;
    const r = R / 1200;
    const e = r === 0 ? P / N : P * r * Math.pow(1 + r, N) / (Math.pow(1 + r, N) - 1);
    const total = e * N;
    return { emi: r2(e), total: r2(total), interest: r2(total - P), principal: P, months: N };
  }

  // SIP: monthly investment at start of month, monthly compounding of expected yearly return
  function sip(monthly, ratePa, years) {
    const M = n(monthly), R = n(ratePa), Y = n(years);
    if (!(M > 0) || !(Y > 0) || !(R >= 0)) return null;
    const N = Math.round(Y * 12), i = R / 1200;
    const fv = i === 0 ? M * N : M * ((Math.pow(1 + i, N) - 1) / i) * (1 + i);
    const invested = M * N;
    return { value: r2(fv), invested: r2(invested), gain: r2(fv - invested), months: N };
  }

  // FD: quarterly compounding (usual Indian bank method)
  function fd(principal, ratePa, years, perYear = 4) {
    const P = n(principal), R = n(ratePa), Y = n(years);
    if (!(P > 0) || !(Y > 0) || !(R >= 0)) return null;
    const v = P * Math.pow(1 + R / (100 * perYear), perYear * Y);
    return { value: r2(v), principal: P, interest: r2(v - P) };
  }

  // RD: monthly deposit, each instalment compounded quarterly till maturity (bank method)
  function rd(monthly, ratePa, months) {
    const M = n(monthly), R = n(ratePa), N = Math.round(n(months));
    if (!(M > 0) || !(N > 0) || !(R >= 0)) return null;
    let v = 0;
    for (let k = 0; k < N; k++) v += M * Math.pow(1 + R / 400, (N - k) / 3);
    return { value: r2(v), deposited: M * N, interest: r2(v - M * N), months: N };
  }

  function simple(principal, ratePa, years) {
    const P = n(principal), R = n(ratePa), Y = n(years);
    if (!(P > 0) || !(Y > 0) || !(R >= 0)) return null;
    const I = P * R * Y / 100;
    return { interest: r2(I), total: r2(P + I), principal: P };
  }

  function compound(principal, ratePa, years, perYear = 1) {
    const P = n(principal), R = n(ratePa), Y = n(years), k = n(perYear) || 1;
    if (!(P > 0) || !(Y > 0) || !(R >= 0)) return null;
    const v = P * Math.pow(1 + R / (100 * k), k * Y);
    return { total: r2(v), interest: r2(v - P), principal: P };
  }

  // Inflation: what something costing `amount` today may cost after `years` at `inflPa` % a year,
  // and what today's money will be worth then (buying power)
  function inflation(amount, inflPa, years) {
    const A = n(amount), I = n(inflPa), Y = n(years);
    if (!(A > 0) || !(Y > 0) || !(I >= 0)) return null;
    const f = Math.pow(1 + I / 100, Y);
    return { future: r2(A * f), rise: r2(A * f - A), worth: r2(A / f), today: A };
  }

  // Savings goal: monthly amount to save (start of each month, same method as sip) to reach `target` in `years`
  function goalSip(target, ratePa, years) {
    const T = n(target), R = n(ratePa), Y = n(years);
    if (!(T > 0) || !(Y > 0) || !(R >= 0)) return null;
    const N = Math.round(Y * 12), i = R / 1200;
    if (!(N > 0)) return null;
    const factor = i === 0 ? N : ((Math.pow(1 + i, N) - 1) / i) * (1 + i);
    const m = r2(T / factor);
    return { monthly: m, invested: r2(m * N), gain: r2(T - m * N), months: N, target: T };
  }

  // Emergency fund: `cover` months of must-pay costs; minus what is saved; months to build at `perMonth`
  function emergency(monthlyCost, cover, saved, perMonth) {
    const z = v => { const x = n(v); return x > 0 ? x : 0 };
    const E = n(monthlyCost), C = n(cover);
    if (!(E > 0) || !(C > 0)) return null;
    const target = r2(E * C), have = z(saved), need = r2(Math.max(0, target - have)), s = z(perMonth);
    return { target, have: Math.min(have, target), need, months: need === 0 ? 0 : s > 0 ? Math.ceil(need / s) : null };
  }

  // Retirement: today's monthly costs grow with inflation till retirement; money needed at retirement
  // = present value (at retirement) of yearly costs that keep rising with inflation for `yrsAfter` years,
  // taken out at the START of each year while the rest earns `retAfter`. Then the monthly saving (sip method)
  // till retirement at `retBefore`. All returns are assumptions.
  function retirement(monthlyCost, yrsTo, yrsAfter, inflPa, retBefore, retAfter) {
    const E = n(monthlyCost), Y = n(yrsTo), M = Math.round(n(yrsAfter)), g = n(inflPa) / 100, rb = n(retBefore), r = n(retAfter) / 100;
    if (!(E > 0) || !(Y > 0) || !(M > 0) || !(g >= 0) || !(rb >= 0) || !(r >= 0)) return null;
    const monthlyThen = E * Math.pow(1 + g, Y), yearly = monthlyThen * 12;
    const q = (1 + g) / (1 + r);
    const corpus = Math.abs(r - g) < 1e-12 ? yearly * M : yearly * (1 - Math.pow(q, M)) / (r - g) * (1 + r);
    const plan = goalSip(corpus, rb, Y);
    return { monthlyThen: r2(monthlyThen), corpus: r2(corpus), monthly: plan.monthly, invested: plan.invested, gain: plan.gain, months: plan.months };
  }


  /* ---------- What-if planner (Stage C2). All returns are assumptions; yearly series for charts ---------- */
  // money pot after each month when `monthly` is put in at the start of each month (same method as sip)
  function potSeries(monthly, ratePa, months, startAfter) {
    const i = ratePa / 1200, out = [0]; let v = 0;
    for (let k = 1; k <= months; k++) { if (k > (startAfter || 0)) v += monthly; v *= 1 + i; if (k % 12 === 0) out.push(r2(v)) }
    if (months % 12) out.push(r2(v));
    return out;
  }
  // 1) Spend a little less every month and save it
  function whatCut(perMonth, ratePa, years) {
    const s = sip(perMonth, ratePa, years); if (!s) return null;
    const N = s.months, kept = []; for (let y = 0; y * 12 < N; y++) kept.push(perMonth * y * 12); kept.push(perMonth * N);
    return { value: s.value, kept: s.invested, gain: s.gain, a: kept.map(r2), b: potSeries(perMonth, n(ratePa), N) };
  }
  // 2) Save a little more every month (now vs more)
  function whatMore(cur, extra, ratePa, years) {
    const C0 = n(cur) > 0 ? n(cur) : 0, X = n(extra);
    if (!(X > 0)) return null;
    const B = sip(C0 + X, ratePa, years); if (!B) return null;
    const A = C0 > 0 ? sip(C0, ratePa, years) : { value: 0, invested: 0 };
    return { now: A.value, more: B.value, diff: r2(B.value - A.value), extraIn: r2(X * B.months), a: C0 > 0 ? potSeries(C0, n(ratePa), B.months) : potSeries(0, 0, B.months), b: potSeries(C0 + X, n(ratePa), B.months) };
  }
  // 3) Pay a little extra on a loan every month (with the EMI)
  function loanRun(P, i, pay, cap) { let b = P, m = 0, int = 0; const yr = [r2(P)];
    while (b > 0.005 && m < cap) { const it = b * i; int += it; b = b + it - pay; m++; if (b < 0) b = 0; if (m % 12 === 0) yr.push(r2(b)) }
    if (m % 12) yr.push(0); return { months: m, interest: r2(int), yr } }
  function whatPrepay(balance, ratePa, yearsLeft, extra) {
    const P = n(balance), X = n(extra), e = emi(P, ratePa, Math.round(n(yearsLeft) * 12));
    if (!e || !(X > 0)) return null;
    const i = n(ratePa) / 1200, A = loanRun(P, i, e.emi, e.months + 1), B = loanRun(P, i, e.emi + X, e.months + 1);
    const a = A.yr.slice(), b = B.yr.slice(); while (b.length < a.length) b.push(0);
    return { emi: e.emi, monthsNow: A.months, monthsNew: B.months, saved: A.months - B.months, intNow: A.interest, intNew: B.interest, intSaved: r2(A.interest - B.interest), a, b };
  }
  // 4) Start saving now or after some years (same monthly amount, same end year)
  function whatDelay(monthly, ratePa, years, wait) {
    const M = n(monthly), Y = n(years), Wt = n(wait);
    if (!(M > 0) || !(Y > 0) || !(Wt > 0) || !(Wt < Y) || !(n(ratePa) >= 0)) return null;
    const N = Math.round(Y * 12), Wm = Math.round(Wt * 12), now = sip(M, ratePa, Y), later = sip(M, ratePa, (N - Wm) / 12);
    return { now: now.value, later: later.value, cost: r2(now.value - later.value), inNow: r2(M * N), inLater: r2(M * (N - Wm)), a: potSeries(M, n(ratePa), N), b: potSeries(M, n(ratePa), N, Wm) };
  }
  // 5) Buy now on a loan, or save first and buy later (price rises meanwhile)
  function whatWait(price, loanRate, years, saveRate, inflPa) {
    const P = n(price), Y = n(years), g = n(inflPa);
    if (!(g >= 0)) return null;
    const L = emi(P, loanRate, Math.round(Y * 12)); if (!L) return null;
    const later = r2(P * Math.pow(1 + g / 100, Y)), S = goalSip(later, saveRate, Y); if (!S) return null;
    return { emi: L.emi, loanTotal: L.total, loanInt: L.interest, priceLater: later, save: S.monthly, saveTotal: S.invested, diff: r2(L.total - S.invested), months: L.months };
  }

  // budget colour: ok < 80%, warn 80-100%, over > 100%
  function budgetLevel(spent, limit) {
    if (!(limit > 0)) return 'none';
    const p = spent / limit;
    return p > 1 ? 'over' : p >= 0.8 ? 'warn' : 'ok';
  }

  // run 43: budget left per day for the rest of the month (today counted). Rounded DOWN (to ₹10 from ₹100) so it never promises more than is left.
  function dayAllow(left, todayISO) {
    const [Y, M, D] = String(todayISO).split('-').map(Number);
    const dim = new Date(Y, M, 0).getDate(), days = Math.max(1, dim - D + 1);
    const L = Number(left);
    if (!isFinite(L) || L <= 0) return { days, perDay: 0, over: true };
    let per = Math.floor(L / days); if (per >= 100) per = Math.floor(per / 10) * 10;
    return { days, perDay: per, over: false };
  }

  // goal: how much per month to reach target by date (from today)
  function goalPlan(target, saved, dueISO, todayISO) {
    const left = Math.max(0, n(target) - n(saved));
    if (!dueISO) return { left, months: null, perMonth: null };
    const a = new Date(todayISO + 'T00:00:00'), b = new Date(dueISO + 'T00:00:00');
    let months = (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
    if (b.getDate() < a.getDate()) months -= 1;
    if (b < a) return { left, months: 0, perMonth: null, late: true };
    months = Math.max(1, months);
    return { left, months, perMonth: Math.ceil(left / months) };
  }

  // next due date for a bill. bill: {repeat: monthly|yearly|once, day (monthly), date (yearly/once ISO),
  // start (ISO, when it was added), paidFor (ISO of the last due date she marked paid), emi {total, paid}}
  // Returns the first due date after the last paid one (or on/after start) - it can be in the past (= overdue).
  // null when nothing is due any more (once-bill paid, loan fully paid).
  /* run 48: yearly + one-time bills due in the next 12 calendar months (not this month); put-aside per month = sum(amt / months left), rounded up to 10 */
  function bigAhead(bills, todayISO) {
    const [ty, tm] = todayISO.split('-').map(Number), endM = `${ty}-${String(tm).padStart(2, '0')}-31`;
    const rows = [];
    (Array.isArray(bills) ? bills : []).forEach(b => {
      if (!b || (b.repeat !== 'yearly' && b.repeat !== 'once')) return;
      const a = Number(b.amt); if (!(Number.isFinite(a) && a > 0)) return;
      const due = nextDue(b, todayISO); if (!due || due <= endM) return;
      const [y, m] = due.split('-').map(Number), ml = (y - ty) * 12 + (m - tm); if (ml < 1 || ml > 12) return;
      rows.push({ id: b.id, name: b.name, cat: b.cat, amt: Math.round(a * 100) / 100, due, ml });
    });
    rows.sort((p, q) => p.due < q.due ? -1 : p.due > q.due ? 1 : q.amt - p.amt);
    const total = Math.round(rows.reduce((s, r) => s + r.amt, 0) * 100) / 100;
    const raw = rows.reduce((s, r) => s + r.amt / Math.max(1, r.ml), 0);
    return { rows, total, perMonth: rows.length ? Math.ceil(Math.round(raw * 100) / 100 / 10) * 10 : 0 };
  }

  // run 50: festival / event budget. Spends are entries tagged ev === f.id (type 'sp'); they still count in their month too.
  // state: 'soon' before from, 'on' from..to (both days counted), 'done' after to. days = days left incl. today (on) or days until start (soon).
  function festStat(f, entries, todayISO) {
    const amt = Number(f && f.amt), ok = Number.isFinite(amt) && amt > 0 ? amt : 0;
    let sp = 0, cnt = 0;
    (Array.isArray(entries) ? entries : []).forEach(e => { if (!e || e.type !== 'sp' || e.ev !== f.id) return; const a = Number(e.amt); if (Number.isFinite(a) && a > 0) { sp += a; cnt++ } });
    sp = r2(sp);
    const state = todayISO < f.from ? 'soon' : todayISO > f.to ? 'done' : 'on';
    const days = state === 'on' ? daysBetween(todayISO, f.to) + 1 : state === 'soon' ? daysBetween(todayISO, f.from) : 0;
    return { amt: ok, sp, n: cnt, left: r2(Math.max(0, ok - sp)), over: r2(Math.max(0, sp - ok)), level: budgetLevel(sp, ok), p: ok > 0 ? Math.min(1, sp / ok) : 0, state, days };
  }
  // run 52: festivals touching a period ('YYYY-MM' or 'YYYY') for the Report/PDF: dates overlap the period OR a tagged spend falls in it.
  // inP = its spends dated inside the period; tot = all festival-tagged spends in the period (only festivals that still exist).
  function festPeriod(fests, entries, period, todayISO) {
    const P = String(period || ''), a = P.length === 4 ? P + '-01-01' : P + '-01', b = P.length === 4 ? P + '-12-31' : P + '-31', E = Array.isArray(entries) ? entries : [];
    const L = []; let tot = 0;
    (Array.isArray(fests) ? fests : []).forEach(f => { if (!f || typeof f.id !== 'string' || typeof f.from !== 'string' || typeof f.to !== 'string') return;
      let inP = 0; E.forEach(e => { if (e && e.type === 'sp' && e.ev === f.id && inPeriod(e.date, P)) { const v = Number(e.amt); if (Number.isFinite(v) && v > 0) inP += v } });
      inP = r2(inP); if (!(f.from <= b && f.to >= a) && !(inP > 0)) return; tot += inP; L.push({ f, S: festStat(f, E, todayISO), inP }) });
    L.sort((x, y) => ((y.inP > 0) - (x.inP > 0)) || (x.f.from < y.f.from ? -1 : x.f.from > y.f.from ? 1 : 0)); /* festivals with spends in the period first */
    return { L, tot: r2(tot) };
  }
  // festivals whose dates cover iso (newest start first) - used to offer the festival chip on a spend
  function festOn(fests, iso) { return (Array.isArray(fests) ? fests : []).filter(f => f && typeof f.from === 'string' && typeof f.to === 'string' && iso >= f.from && iso <= f.to).sort((a, b) => a.from < b.from ? 1 : a.from > b.from ? -1 : 0) }

  function nextDue(bill, todayISO) {
    const clamp = (y, m, d) => new Date(y, m, Math.min(d, new Date(y, m + 1, 0).getDate()));
    const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (bill.emi && bill.emi.total > 0 && (bill.emi.paid || 0) >= bill.emi.total) return null;
    if (bill.repeat === 'once') return bill.paidFor ? null : (bill.date || null);
    const from = bill.paidFor ? null : (bill.start || todayISO); // first due on/after `from`, or strictly after paidFor
    const ref = new Date((bill.paidFor || from) + 'T00:00:00');
    const strict = !!bill.paidFor;
    let y = ref.getFullYear(), m = ref.getMonth(), d;
    if (bill.repeat === 'yearly') {
      const [, mm, dd] = (bill.date || '').split('-').map(Number);
      if (!mm) return null;
      d = clamp(y, mm - 1, dd);
      if (d < ref || (strict && iso(d) <= iso(ref))) d = clamp(y + 1, mm - 1, dd);
      return iso(d);
    }
    const day = Number(bill.day) || 1;
    d = clamp(y, m, day);
    if (d < ref || (strict && iso(d) <= iso(ref))) d = clamp(y, m + 1, day);
    return iso(d);
  }

  function daysBetween(aISO, bISO) {
    return Math.round((new Date(bISO + 'T00:00:00') - new Date(aISO + 'T00:00:00')) / 864e5);
  }


  // Money health from her own month data (guide only, not a credit score). 4 parts x 25.
  // o = { inc, sp, budget, late (bills overdue), goals (count), goalSaved (sum saved) }
  function healthScore(o) {
    const z = v => { const x = n(v); return x > 0 ? x : 0 }; o = o || {};
    const inc = z(o.inc), sp = z(o.sp), bud = z(o.budget), late = Math.floor(z(o.late)), goals = Math.floor(z(o.goals)), gs = z(o.goalSaved);
    const parts = [];
    // saving: 20% of income or more = full
    if (inc > 0) { const r = (inc - sp) / inc; parts.push({ k: 'save', p: Math.round(Math.max(0, Math.min(1, r / 0.2)) * 25), tip: r >= 0.2 ? '' : 'save' }) }
    else parts.push({ k: 'save', p: 0, tip: 'saveNoInc' });
    // budget: within = full; up to 10% over = 12; more = 0; none set = 0
    if (bud > 0) { const r = sp / bud; parts.push({ k: 'budget', p: r <= 1 ? 25 : r <= 1.1 ? 12 : 0, tip: r <= 1 ? '' : 'budgetOver' }) }
    else parts.push({ k: 'budget', p: 0, tip: 'budgetNone' });
    // bills: none late = full, 1 late = 12, 2+ = 0
    parts.push({ k: 'bills', p: late === 0 ? 25 : late === 1 ? 12 : 0, tip: late ? 'billsLate' : '' });
    // goals: a goal with money in it = full, goal with nothing yet = 12, no goal = 0
    parts.push({ k: 'goals', p: goals && gs > 0 ? 25 : goals ? 12 : 0, tip: goals && gs > 0 ? '' : goals ? 'goalsZero' : 'goalsNone' });
    const score = parts.reduce((a, x) => a + x.p, 0);
    const level = score >= 80 ? 3 : score >= 60 ? 2 : score >= 40 ? 1 : 0;
    return { score, level, parts };
  }

  // savings % of income (whole number) or null when no income
  function savePct(inc, sp) { inc = n(inc); sp = n(sp) || 0; if (!(inc > 0)) return null; return Math.round((inc - sp) / inc * 100) }

  // Monday of the week of an ISO date
  function weekStart(isoDate) { const d = new Date(isoDate + 'T00:00:00'); const k = (d.getDay() + 6) % 7; d.setDate(d.getDate() - k); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }


  // Stage D1: money health check questionnaire — 10 questions, 4 answers each (0 = best), 2 questions per area, 20 points per area
  const HCQ = [
    { a: 'spend', p: [10, 7, 3, 0] }, { a: 'spend', p: [10, 5, 3, 0] },
    { a: 'save', p: [10, 7, 3, 0] }, { a: 'save', p: [10, 7, 3, 0] },
    { a: 'borrow', p: [10, 8, 3, 0] }, { a: 'borrow', p: [10, 6, 2, 0] },
    { a: 'protect', p: [10, 5, 0, 2] }, { a: 'protect', p: [10, 5, 0, 2] },
    { a: 'plan', p: [10, 5, 2, 0] }, { a: 'plan', p: [10, 5, 2, 0] }
  ];
  const HCAREAS = ['spend', 'save', 'borrow', 'protect', 'plan'];
  function hcScore(ans) {
    if (!Array.isArray(ans) || ans.length !== HCQ.length || !ans.every(x => Number.isInteger(x) && x >= 0 && x <= 3)) return null;
    const areas = {}; HCAREAS.forEach(k => areas[k] = 0);
    ans.forEach((x, i) => { areas[HCQ[i].a] += HCQ[i].p[x] });
    const score = HCAREAS.reduce((a, k) => a + areas[k], 0);
    const level = score >= 80 ? 3 : score >= 60 ? 2 : score >= 40 ? 1 : 0;
    // areas to improve: below 14 of 20, weakest first (ties keep area order)
    const weak = HCAREAS.filter(k => areas[k] < 14).sort((a, b) => areas[a] - areas[b]);
    return { score, level, areas, weak };
  }


  // Stage D2: money test — answer order per question (same in every language), topic summary, stored-result cleaning
  const QZP = [[0, 1, 2], [1, 0, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0]];
  const qzPerm = (ti, qi) => QZP[(ti * 7 + qi * 3) % 6].slice();
  const qzIso = d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d);
  function qzClean(v, ids) {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
    const t = {}; const tv = v.t && typeof v.t === 'object' && !Array.isArray(v.t) ? v.t : {};
    ids.forEach(id => { const x = tv[id]; if (x && Number.isInteger(x.b) && x.b >= 0 && x.b <= 5 && qzIso(x.at)) t[id] = { b: x.b, at: x.at } });
    const q = v.q && Number.isInteger(v.q.s) && v.q.s >= 0 && v.q.s <= ids.length && qzIso(v.q.at) ? { s: v.q.s, at: v.q.at } : null;
    // r = how many times each topic (and 'quick') was finished: picks which set of 5 questions comes next
    const r = {}, rv = v.r && typeof v.r === 'object' && !Array.isArray(v.r) ? v.r : {};
    ids.concat('quick').forEach(id => { const x = rv[id]; if (Number.isInteger(x) && x > 0 && x <= 99999) r[id] = x });
    const hasR = Object.keys(r).length;
    return Object.keys(t).length || q || hasR ? Object.assign({ t, q }, hasR ? { r } : {}) : null;
  }
  // which questions a try shows: topic = one set of 5 (sets take turns); quick = 1 per topic from the same turn
  const qzSet = (n, sets) => (Number.isInteger(n) && n > 0 ? n : 0) % sets;
  const qzPick = (ti, n, sets) => [0, 1, 2, 3, 4].map(k => [ti, qzSet(n, sets) * 5 + k]);
  const qzQuick = (count, n, sets) => Array.from({ length: count }, (_, i) => [i, qzSet(n, sets) * 5 + i % 5]);
  function qzSum(v, ids) {
    const c = qzClean(v, ids); const done = c ? ids.filter(id => c.t[id]) : [];
    const right = done.reduce((a, id) => a + c.t[id].b, 0), max = done.length * 5;
    const pct = max ? Math.round(right / max * 100) : 0;
    return { done: done.length, right, max, pct, level: !max ? -1 : pct >= 80 ? 3 : pct >= 60 ? 2 : pct >= 40 ? 1 : 0 };
  }

  /* Stage E1: coach tips from her own numbers. Returns up to 4 {k, a, go}; k = words key, a = args (cat ids / rupee amounts / %), go = screen */
  const FIXEDCATS = ['rent', 'emi', 'savings', 'invest'];
  function coachTips(x) {
    x = x || {}; const N = v => (Number.isFinite(Number(v)) ? Number(v) : 0);
    const sp = Math.max(0, N(x.sp)), inc = Math.max(0, N(x.inc)), by = x.by || {}, bud = x.bud || null, out = [];
    const add = (k, a, go) => out.push({ k, a: a || [], go: go || '' });
    if (!(N(x.nAll) > 0)) { add('tStart', [], 'add'); if (!x.hcDone) add('tHc', [], 'hcheck'); return out }
    if (N(x.late) > 0) add('tLate', [N(x.late)], 'bills');
    const lim = bud ? Object.keys(bud).filter(c => N(bud[c]) > 0) : [];
    const over = lim.map(c => [c, N(by[c]) - N(bud[c])]).filter(o => o[1] > 0).sort((a, b) => b[1] - a[1]);
    if (over.length) add('tOver', [over[0][0], Math.round(over[0][1])], 'budget');
    if (inc > 0 && sp > inc) add('tMinus', [Math.round(sp - inc)], 'report');
    if (N(x.due) > 0) add('tDue', [N(x.due)], 'bills');
    if (N(x.day) < N(x.days)) { const near = lim.map(c => [c, N(by[c]) / N(bud[c])]).filter(o => o[1] >= 0.8 && o[1] <= 1).sort((a, b) => b[1] - a[1]); if (near.length) add('tNear', [near[0][0], Math.round(near[0][1] * 100)], 'budget') }
    if (!lim.length && N(x.n) > 0) add('tNoBud', [], 'budget');
    const lm = N(x.lmSp);
    if (lm > 0 && N(x.n) > 0) { const d = (x.spD != null ? Math.max(0, N(x.spD)) : sp) - lm; /* run 65: spends up to today vs same days last month */ if (d > Math.max(500, lm * 0.2)) add('tUp', [Math.round(d)], 'report'); else if (-d > Math.max(500, lm * 0.1)) add('tDown', [Math.round(-d)], 'report') }
    if (inc > 0 && sp <= inc) { const p = Math.round((inc - sp) / inc * 100); if (p < 10) add('tLowSave', [p], 'goals'); else if (p >= 20) add('tGoodSave', [p], 'goals') }
    if (sp > 0 && N(x.n) >= 5) { const top = Object.keys(by).filter(c => !FIXEDCATS.includes(c)).map(c => [c, N(by[c]) / sp]).sort((a, b) => b[1] - a[1])[0]; if (top && top[1] >= 0.4) add('tBigCat', [top[0], Math.round(top[1] * 100)], 'report') }
    if (!(N(x.goals) > 0)) add('tNoGoal', [], 'goals');
    if (!x.hcDone) add('tHc', [], 'hcheck');
    if (!out.length) add('tOk', [], '');
    return out.slice(0, 4);
  }


  /* Stage E2: family challenges. fm_chal = { act: { save30|noshop7|pocket4: { start, amt, who, ticks:[step index] } }, past: [{ k, start, end, n, of, saved }], nw: { b, at } }
     save30 = 30 daily ticks of a fixed small amount; noshop7 = 7 days without extra shopping; pocket4 = 4 weekly ticks of a child's saved pocket money */
  const CHN = { save30: [30, 1], noshop7: [7, 1], pocket4: [4, 7] }, CHK = Object.keys(CHN), NWN = 12;
  function chState(c, k, td) {
    const [N, u] = CHN[k], d = daysBetween(c.start, td), now = d < 0 ? -1 : Math.floor(d / u);
    const ticks = Array.from(new Set((c.ticks || []).filter(i => Number.isInteger(i) && i >= 0 && i < N && i <= now))).sort((a, b) => a - b);
    const n = ticks.length, full = n === N, ended = full || now >= N, cur = Math.min(Math.max(now, 0), N - 1);
    let streak = 0, i = ticks.includes(cur) ? cur : cur - 1; while (i >= 0 && ticks.includes(i)) { streak++; i-- }
    const amt = k === 'noshop7' ? 0 : Math.max(0, Number(c.amt) || 0);
    // day/week number to show (1-based); steps that can still be ticked = ones not in the future
    return { N, u, now, cur, n, full, ended, streak, ticks, saved: Math.round(n * amt * 100) / 100, goal: Math.round(N * amt * 100) / 100, pct: Math.round(n / N * 100), missed: Math.max(0, Math.min(now, N) - ticks.filter(x => x < Math.min(now, N)).length), endIso: addDaysIso(c.start, N * u - 1) };
  }
  function addDaysIso(a, k) { const d = new Date(a + 'T00:00:00'); d.setDate(d.getDate() + k); const p = x => String(x).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}` }
  function chClean(v) {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
    const act = {}, A = v.act && typeof v.act === 'object' && !Array.isArray(v.act) ? v.act : {};
    CHK.forEach(k => { const c = A[k]; if (!c || typeof c !== 'object' || !qzIso(c.start)) return; const amt = Number(c.amt);
      if (k !== 'noshop7' && !(amt > 0 && amt <= 100000)) return;
      const N = CHN[k][0], tk = Array.isArray(c.ticks) ? Array.from(new Set(c.ticks.filter(i => Number.isInteger(i) && i >= 0 && i < N))).sort((a, b) => a - b) : [];
      act[k] = { start: c.start, amt: k === 'noshop7' ? 0 : Math.round(amt * 100) / 100, who: k === 'pocket4' ? String(c.who == null ? '' : c.who).replace(/\s+/g, ' ').trim().slice(0, 20) : '', ticks: tk } });
    const past = (Array.isArray(v.past) ? v.past : []).filter(x => x && CHN[x.k] && qzIso(x.start) && qzIso(x.end) && Number.isInteger(x.n) && x.n >= 0 && x.n <= CHN[x.k][0]).slice(-20)
      .map(x => ({ k: x.k, start: x.start, end: x.end, n: x.n, of: CHN[x.k][0], saved: Math.max(0, Math.round((Number(x.saved) || 0) * 100) / 100) }));
    const nw = v.nw && Number.isInteger(v.nw.b) && v.nw.b >= 0 && v.nw.b <= NWN && qzIso(v.nw.at) ? { b: v.nw.b, at: v.nw.at } : null;
    return Object.keys(act).length || past.length || nw ? { act, past, nw } : null;
  }

  /* Stage E3: kids' money books on one phone (fm_kids). Parent PIN stored only as salted SHA-256. */
  const KIDMAX = 4, KIDITEMS = 2000, KIDEMO = ['🧒', '👧', '👦', '👶', '🦁', '🐼', '🦋', '⭐'], KIN = ['pocket', 'gift', 'reward', 'other'], KOUT = ['snack', 'toy', 'book', 'game', 'fun', 'other'];
  function kidBal(k) { return r2((k && Array.isArray(k.items) ? k.items : []).reduce((a, x) => a + (x.t === 'in' ? x.amt : -x.amt), 0)) }
  const kStr = (x, n) => String(x == null ? '' : x).replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
  function kidsClean(v) {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
    const P = v.pin, pin = P && typeof P === 'object' && /^[0-9a-f]{16,32}$/.test(String(P.s)) && /^[0-9a-f]{64}$/.test(String(P.h)) ? { s: P.s, h: P.h } : null;
    const seen = new Set(), names = new Set();
    const kids = (Array.isArray(v.kids) ? v.kids : []).filter(k => k && typeof k === 'object' && /^k_[a-z0-9]{4,24}$/.test(String(k.id)) && kStr(k.name, 20) && !seen.has(k.id) && seen.add(k.id) && !names.has(kStr(k.name, 20).toLowerCase()) && names.add(kStr(k.name, 20).toLowerCase())).slice(0, KIDMAX).map(k => {
      const g = k.goal && typeof k.goal === 'object' && kStr(k.goal.name, 30) && Number(k.goal.amt) > 0 && Number(k.goal.amt) <= 1000000 ? { name: kStr(k.goal.name, 30), amt: r2(Number(k.goal.amt)) } : null;
      const iseen = new Set();
      const items = (Array.isArray(k.items) ? k.items : []).filter(x => x && (x.t === 'in' || x.t === 'out') && Number(x.amt) > 0 && Number(x.amt) <= 100000 && qzIso(x.d) && /^[a-z0-9]{4,30}$/.test(String(x.id)) && !iseen.has(x.id) && iseen.add(x.id)).slice(-KIDITEMS)
        .map(x => ({ id: x.id, t: x.t, amt: r2(Number(x.amt)), c: (x.t === 'in' ? KIN : KOUT).includes(x.c) ? x.c : 'other', d: x.d, by: x.by === 'k' ? 'k' : 'p' }));
      return { id: k.id, name: kStr(k.name, 20), emo: KIDEMO.includes(k.emo) ? k.emo : KIDEMO[0], goal: g, items };
    });
    const on = pin && typeof v.on === 'string' && kids.some(k => k.id === v.on) ? v.on : '';
    const lk = Number.isFinite(Number(v.lk)) && Number(v.lk) > 0 ? Math.round(Number(v.lk)) : 0;
    return kids.length || pin ? { pin, kids, on, lk } : null;
  }

  /* Stage F1: period sums + CSV (Excel) text. period = 'YYYY-MM' or 'YYYY' */
  function inPeriod(date, period) { return typeof date === 'string' && typeof period === 'string' && date.slice(0, period.length) === period }
  function periodSum(entries, period) {
    const out = { inc: 0, sp: 0, by: {}, months: {}, n: 0 };
    (Array.isArray(entries) ? entries : []).forEach(e => { if (!e || (e.type !== 'in' && e.type !== 'sp') || !inPeriod(e.date, period)) return; const a = Number(e.amt); if (!(a > 0)) return; const m = e.date.slice(0, 7); const M = out.months[m] || (out.months[m] = { inc: 0, sp: 0 }); out.n++;
      if (e.type === 'in') { out.inc = r2(out.inc + a); M.inc = r2(M.inc + a) } else { out.sp = r2(out.sp + a); M.sp = r2(M.sp + a); out.by[e.cat] = r2((out.by[e.cat] || 0) + a) } });
    out.save = r2(out.inc - out.sp); out.pct = out.inc > 0 ? Math.round(out.save / out.inc * 100) : null; return out;
  }
  /* one CSV cell: quote always; a cell that starts with = + - @ tab or CR gets a leading ' so Excel never runs it as a formula */
  function csvCell(v) { if (typeof v === 'number') return isFinite(v) ? String(v) : ''; let s = v == null ? '' : String(v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"' }
  function csvText(rows) { return '﻿' + rows.map(r => r.map(csvCell).join(',')).join('\r\n') + '\r\n' }
  function kidGate(seed) { const s = Math.abs(Math.floor(Number(seed) || 0)); return [12 + s % 18, 3 + Math.floor(s / 18) % 7] }

  const api = { emi, sip, fd, rd, simple, compound, inflation, goalSip, emergency, retirement, budgetLevel, dayAllow, goalPlan, nextDue, bigAhead, festStat, festOn, festPeriod, daysBetween, healthScore, savePct, weekStart, potSeries, whatCut, whatMore, whatPrepay, whatDelay, whatWait, hcScore, HCQ, HCAREAS, qzPerm, qzClean, qzSum, qzSet, qzPick, qzQuick, coachTips, CHN, CHK, NWN, chState, chClean, addDaysIso, KIDMAX, KIDITEMS, KIDEMO, KIN, KOUT, kidBal, kidsClean, inPeriod, periodSum, csvCell, csvText, kidGate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FMCalc = api;
})(typeof self !== 'undefined' ? self : this);

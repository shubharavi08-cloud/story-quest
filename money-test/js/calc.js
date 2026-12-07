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

  // budget colour: ok < 80%, warn 80-100%, over > 100%
  function budgetLevel(spent, limit) {
    if (!(limit > 0)) return 'none';
    const p = spent / limit;
    return p > 1 ? 'over' : p >= 0.8 ? 'warn' : 'ok';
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

  const api = { emi, sip, fd, rd, simple, compound, inflation, goalSip, emergency, retirement, budgetLevel, goalPlan, nextDue, daysBetween, healthScore, savePct, weekStart };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FMCalc = api;
})(typeof self !== 'undefined' ? self : this);

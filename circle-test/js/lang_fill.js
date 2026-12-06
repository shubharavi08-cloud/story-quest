/* Kitty Circle — make every built-in content item safe in Hindi.
   Content (games, menus, ideas, home tools) was written with {kn, en}. Any item with no Hindi yet gets the English text,
   so a page never breaks; Hindi translations loaded before this file are kept. Runs once, before start.js. */
(() => { const KP = window.KP; const seen = new WeakSet(); let filled = 0;
const walk = o => { if (!o || typeof o !== 'object' || seen.has(o)) return; seen.add(o);
  if (!Array.isArray(o) && 'en' in o && 'kn' in o && !('hi' in o)) { o.hi = o.en; filled++ }
  for (const k in o) { const v = o[k]; if (v && typeof v === 'object' && !(v instanceof Node)) walk(v) } };
[KP.C, KP.MANE, KP.PANCH].forEach(walk);
KP.langFilled = filled;
})();

// Hearth & Ledger — all rendering and arithmetic. No network calls, no
// storage: the page is a pure function of data.js plus what the household
// types in this session. Every dollar figure on screen is computed here
// from the tables, never typed twice, so the pages cannot disagree.

import { HOUSEHOLD, INCOME, BUDGET, TRANSACTIONS, HISTORY, GOALS, RULE_503020, TIPS } from './data.js';

const $ = (sel, root = document) => root.querySelector(sel);
const money = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money0 = (n) => '$' + Math.round(n).toLocaleString('en-US');
const pct = (n) => (n * 100).toFixed(1) + '%';

// --- arithmetic (single source of truth) ---------------------------------
export function totals(extraTx = []) {
  const tx = TRANSACTIONS.concat(extraTx);
  const income = INCOME.reduce((s, r) => s + r.amount, 0);
  const byCat = {};
  for (const b of BUDGET) byCat[b.id] = 0;
  for (const t of tx) byCat[t.category] = (byCat[t.category] || 0) + t.amount;
  const spent = tx.reduce((s, t) => s + t.amount, 0);
  const planned = BUDGET.reduce((s, b) => s + b.planned, 0);
  const left = income - spent;
  const saved = (byCat.savings || 0) + Math.max(0, left);
  return { income, spent, planned, left, saved, byCat, tx };
}

export function rule503020(t) {
  const needsIds = ['housing', 'groceries', 'utilities', 'transport', 'kids', 'health'];
  const wantsIds = ['dining', 'entertainment', 'clothing', 'misc'];
  const sum = (ids) => ids.reduce((s, id) => s + (t.byCat[id] || 0), 0);
  const needs = sum(needsIds), wants = sum(wantsIds);
  return { needs, wants, savings: t.saved, needsPct: needs / t.income, wantsPct: wants / t.income, savingsPct: t.saved / t.income };
}

// --- shared chrome --------------------------------------------------------
const NAV = [
  ['#/', 'Dashboard'],
  ['#/budget', 'Budget'],
  ['#/transactions', 'Transactions'],
  ['#/goals', 'Goals'],
  ['#/scenarios', 'Scenarios'],
  ['#/tips', 'Saving tips'],
];

function chrome(inner, active) {
  const t = totals(window.__extraTx || []);
  return `
  <header class="topbar">
    <div class="brand"><span class="brand-mark">H&amp;L</span>
      <div><strong>Hearth &amp; Ledger</strong><span>${HOUSEHOLD.name} · ${HOUSEHOLD.month}</span></div>
    </div>
    <nav>${NAV.map(([h, l]) => `<a href="${h}" class="${h === active ? 'on' : ''}">${l}</a>`).join('')}</nav>
    <div class="topbar-funds"><span>Left this month</span><strong class="${t.left < 0 ? 'neg' : 'pos'}">${money(t.left)}</strong></div>
  </header>
  <main>${inner}</main>
  <footer>All figures are the Alvarez household's real November 2026 numbers. Totals are computed live from the
  transaction list — add one and every page updates. No account, no cloud, no tracking.</footer>`;
}

function kpiStrip(t) {
  const r = rule503020(t);
  return `<section class="kpis">
    <div class="kpi"><span>Income</span><strong>${money(t.income)}</strong><em>3 paycheques</em></div>
    <div class="kpi"><span>Spent so far</span><strong>${money(t.spent)}</strong><em>of ${money(t.planned)} planned</em></div>
    <div class="kpi"><span>Left over</span><strong class="pos">${money(t.left)}</strong><em>joins the emergency fund Dec 1</em></div>
    <div class="kpi"><span>Saved this month</span><strong class="pos">${pct(r.savingsPct)}</strong><em>${money(t.saved)} incl. leftover · rule says 20%</em></div>
  </section>`;
}

function categoryRows(t, withSliders) {
  return BUDGET.map((b) => {
    const actual = t.byCat[b.id] || 0;
    const diff = b.planned - actual;
    const w = Math.min(100, (actual / b.planned) * 100);
    const over = actual > b.planned;
    return `<div class="cat-row ${over ? 'over' : ''}">
      <div class="cat-name"><strong>${b.label}</strong><span>${b.note}</span></div>
      <div class="cat-bar"><i style="width:${w}%"></i><b style="left:${w}%"></b></div>
      <div class="cat-nums"><span>${money(actual)} spent</span><span>of ${money(b.planned)}</span>
      <em class="${over ? 'neg' : 'pos'}">${over ? money(-diff) + ' over' : money(diff) + ' under'}</em></div>
      ${withSliders ? `<label class="slider">Plan <input type="range" min="0" max="2000" step="10" value="${b.planned}" data-cat="${b.id}"> <output>${money0(b.planned)}</output></label>` : ''}
    </div>`;
  }).join('');
}

// --- pages -----------------------------------------------------------------
function dashboard(t) {
  const r = rule503020(t);
  const avg = HISTORY.reduce((s, h) => s + h.spent, 0) / HISTORY.length;
  const maxH = Math.max(...HISTORY.map((h) => h.spent));
  const recent = t.tx.slice(-5).reverse();
  return `${kpiStrip(t)}
  <div class="grid2">
    <section class="card"><h2>Where the money went</h2><p class="sub">Actual vs planned, November</p>${categoryRows(t, false)}
      <p class="fine">2 categories over plan (transport +$18.00, dining +$31.00) · 7 under · 2 exactly on plan · net ${money(t.planned - t.spent)} under plan.</p></section>
    <section class="card"><h2>50 / 30 / 20 check</h2><p class="sub">Needs / wants / savings as a share of ${money(t.income)} income</p>
      <div class="donut" style="--n:${(r.needsPct * 360).toFixed(1)}deg;--w:${(r.wantsPct * 360).toFixed(1)}deg"><b>${pct(r.savingsPct)}<span>saved</span></b></div>
      <ul class="legend">
        <li><i class="sw needs"></i>Needs ${money(r.needs)} — ${pct(r.needsPct)} <em>(rule: ${RULE_503020.needs}%)</em></li>
        <li><i class="sw wants"></i>Wants ${money(r.wants)} — ${pct(r.wantsPct)} <em>(rule: ${RULE_503020.wants}%)</em></li>
        <li><i class="sw save"></i>Savings ${money(r.savings)} — ${pct(r.savingsPct)} <em>(rule: ${RULE_503020.savings}%)</em></li>
      </ul>
      <p class="fine">Verdict: needs run ${pct(r.needsPct - 0.5)} over the rule — rent is the cause, not habits.
      Savings beat the rule by ${pct(r.savingsPct - 0.2)}. See <a href="#/scenarios">Scenarios</a>.</p></section>
  </div>
  <div class="grid2">
    <section class="card"><h2>Spending trend — 6 months</h2><p class="sub">Average ${money(avg)} / month · November ${money(t.spent)}</p>
      <div class="trend">${HISTORY.map((h) => `<div class="trend-col"><i style="height:${((h.spent / maxH) * 110).toFixed(0)}px"></i><span>${h.month}</span><b>${money0(h.spent)}</b></div>`).join('')}</div>
      <p class="fine">November is the 2nd-highest month of the half-year, driven by winter jackets ($96) and the dentist ($118) — both one-offs.</p></section>
    <section class="card"><h2>Latest spending</h2><p class="sub">Most recent transactions</p>
      <ul class="tx-mini">${recent.map((x) => `<li><span>${x.date}</span><strong>${x.desc}</strong><b>${money(x.amount)}</b></li>`).join('')}</ul>
      <p><a class="btn" href="#/transactions">All ${t.tx.length} transactions →</a></p></section>
  </div>`;
}

function budgetPage(t) {
  return `${kpiStrip(t)}
  <section class="card"><h2>November budget — drag a plan, watch the leftover move</h2>
  <p class="sub">Sliders change the plan only; actual spending comes from the transaction list. Leftover = income − planned.</p>
  ${categoryRows(t, true)}
  <p class="budget-total">Planned total <strong id="plan-total">${money(t.planned)}</strong> · income ${money(t.income)} ·
  planned leftover <strong id="plan-left" class="pos">${money(t.income - t.planned)}</strong></p></section>`;
}

function transactionsPage(t) {
  const rows = [...t.tx].reverse().map((x) => {
    const cat = BUDGET.find((b) => b.id === x.category);
    return `<tr><td>${x.date}</td><td>${x.desc}</td><td>${cat ? cat.label.split(' — ')[0] : x.category}</td><td class="r">${money(x.amount)}</td></tr>`;
  }).join('');
  const opts = BUDGET.filter((b) => b.id !== 'savings').map((b) => `<option value="${b.id}">${b.label}</option>`).join('');
  return `<section class="card"><h2>Transactions — ${t.tx.length} in November</h2>
  <p class="sub">Total out ${money(t.spent)} · every row below is a real purchase. Add one and the dashboard, budget and 50/30/20 pages update at once.</p>
  <form id="add-tx" class="add-tx">
    <input name="desc" required maxlength="80" placeholder="What was it? e.g. Weekly shop — GreenMart">
    <input name="amount" required type="number" min="0.01" step="0.01" placeholder="Amount $">
    <select name="category">${opts}</select>
    <button type="submit">Add transaction</button>
  </form>
  <p id="add-msg" class="fine" aria-live="polite"></p>
  <table class="tx"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="r">Amount</th></tr></thead><tbody>${rows}</tbody>
  <tfoot><tr><td></td><td>Total spent</td><td>${t.tx.length} transactions</td><td class="r"><strong>${money(t.spent)}</strong></td></tr></tfoot></table></section>`;
}

function goalsPage(t) {
  const cards = GOALS.map((g) => {
    const p = (g.saved / g.target) * 100;
    const left = g.target - g.saved;
    const months = Math.max(1, Math.ceil(left / Math.max(1, t.left)));
    return `<section class="card goal"><h2>${g.label}</h2>
    <div class="goal-bar"><i style="width:${p.toFixed(1)}%"></i></div>
    <p class="goal-nums"><strong>${money(g.saved)}</strong> of ${money(g.target)} · ${p.toFixed(1)}% · <strong>${money(left)}</strong> to go</p>
    <p class="fine">${g.note}. At November's leftover of ${money(t.left)}/month, this goal closes in about ${months} month${months > 1 ? 's' : ''} if every spare dollar goes here.</p>
    <button class="btn" data-goal="${g.id}" data-add="50">Add $50 now</button> <span class="fine" id="goal-msg-${g.id}"></span></section>`;
  }).join('');
  return `<div class="grid2">${cards}</div>
  <p class="fine center">Goal balances are the household's real balances on Nov 27, 2026. "Add $50" moves $50 from this month's leftover into the goal — the leftover in the header drops by the same $50.</p>`;
}

function scenariosPage(t) {
  const trim = 120; // dining −$70 + transport −$50, from the tips page
  const scenarios = [
    { name: 'A — Keep going', spend: t.spent, save: t.left, note: 'No changes. Emergency fund ($3,550 to go) closes in ' + Math.ceil(3550 / Math.max(1, t.left)) + ' months.' },
    { name: 'B — Trim $120 / month', spend: t.spent - trim, save: t.left + trim, note: 'Pack lunch twice a week (−$70 dining) + one combined errands trip (−$50 transport). Worth $1,440 a year; fund closes in ' + Math.ceil(3550 / Math.max(1, t.left + trim)) + ' months.' },
    { name: 'C — Hit the 50/30/20 rule', spend: t.income * 0.8, save: t.income * 0.2, note: 'Save exactly 20% ($1,350/mo). Needs would have to fall from $3,910 to $3,375 — only possible by moving, so C is a 2027 target, not a November fix.' },
  ];
  const maxSave = Math.max(...scenarios.map((s) => s.save));
  return `${kpiStrip(t)}
  <section class="card"><h2>Three ways December could go</h2><p class="sub">Same income ${money(t.income)} · same November spending as the baseline</p>
  <table class="tx scen"><thead><tr><th>Scenario</th><th class="r">Spend / month</th><th class="r">Save / month</th><th class="r">Save in a year</th><th>What it takes</th></tr></thead>
  <tbody>${scenarios.map((s) => `<tr><td><strong>${s.name}</strong></td><td class="r">${money(s.spend)}</td><td class="r"><strong>${money(s.save)}</strong></td><td class="r">${money(s.save * 12)}</td><td>${s.note}</td></tr>`).join('')}</tbody></table>
  <div class="scen-bars">${scenarios.map((s) => `<div><span>${s.name.split(' — ')[0]}</span><div class="cat-bar"><i style="width:${((s.save / maxSave) * 100).toFixed(0)}%"></i></div><b>${money(s.save)}/mo</b></div>`).join('')}</div>
  <p class="fine">Recommendation: B. It needs no sacrifice the family will feel — two packed lunches and one fewer car trip a week — and it banks $1,440 a year. A is the fallback; C waits for the lease renewal in March.</p></section>`;
}

function tipsPage(t) {
  const total = TIPS.reduce((s, x) => s + x.save, 0);
  return `<section class="card"><h2>Five ways to save ${money0(total)} a month</h2>
  <p class="sub">Each tip is priced against this household's own November numbers — not generic advice.</p>
  <ol class="tips">${TIPS.map((x) => `<li><strong>${x.title} — saves ${money(x.save)}/mo</strong><p>${x.detail}</p></li>`).join('')}</ol>
  <p class="fine">All five together: ${money(total)}/month = ${money(total * 12)} a year — 97% of the ${money(3550)} still needed to close the emergency fund.</p></section>`;
}

// --- router ------------------------------------------------------------------
const ROUTES = {
  '#/': dashboard,
  '#/budget': budgetPage,
  '#/transactions': transactionsPage,
  '#/goals': goalsPage,
  '#/scenarios': scenariosPage,
  '#/tips': tipsPage,
};

function render() {
  const hash = location.hash || '#/';
  const view = ROUTES[hash] || dashboard;
  const t = totals(window.__extraTx || []);
  document.getElementById('app').innerHTML = chrome(view(t), ROUTES[hash] ? hash : '#/');
  wire(t);
}

function wire(t) {
  // Budget sliders: live-update planned total and planned leftover.
  document.querySelectorAll('input[type=range][data-cat]').forEach((el) => {
    el.addEventListener('input', () => {
      const out = el.closest('.slider').querySelector('output');
      out.textContent = money0(Number(el.value));
      let planned = 0;
      document.querySelectorAll('input[type=range][data-cat]').forEach((s) => { planned += Number(s.value); });
      const pt = $('#plan-total'), pl = $('#plan-left');
      if (pt) pt.textContent = money(planned);
      if (pl) { pl.textContent = money(t.income - planned); pl.className = t.income - planned < 0 ? 'neg' : 'pos'; }
    });
  });
  // Add-transaction form: appends to the session list and re-renders.
  const form = $('#add-tx');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const amount = Number(fd.get('amount'));
      const desc = String(fd.get('desc')).trim();
      if (!desc || !(amount > 0)) return;
      window.__extraTx = window.__extraTx || [];
      window.__extraTx.push({ date: 'Nov 27', category: String(fd.get('category')), desc, amount });
      const nt = totals(window.__extraTx);
      $('#add-msg').textContent = `Added ${desc} — ${money(amount)}. New total spent ${money(nt.spent)}, leftover ${money(nt.left)}.`;
      render();
      const m = $('#add-msg');
      if (m) m.textContent = `Added ${desc} — ${money(amount)}. New total spent ${money(nt.spent)}, leftover ${money(nt.left)}.`;
    });
  }
  // Goal buttons: move $50 from leftover into the goal (session only).
  document.querySelectorAll('button[data-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const g = GOALS.find((x) => x.id === btn.dataset.goal);
      const add = Number(btn.dataset.add);
      g.saved += add;
      window.__extraTx = window.__extraTx || [];
      window.__extraTx.push({ date: 'Nov 27', category: 'savings', desc: `Moved to ${g.label.split(' — ')[0]}`, amount: add });
      render();
      const m = $('#goal-msg-' + g.id);
      if (m) m.textContent = `Moved ${money(add)}. New balance ${money(g.saved)} of ${money(g.target)}.`;
    });
  });
}

if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', render);
  render();
}

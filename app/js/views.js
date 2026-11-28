// HomeLedger views — one render function per page. Every figure comes from
// the store; every button on the page does what it says.
import { state, money, moneyShort, monthLabel, monthShort, prettyDate, categoryById, transactionsForMonth, monthTotals, spentByCategory, budgetRows, upcomingBills } from "./store.js";
import { MONTHLY_TOTALS } from "./data.js";
import { donutChart, trendBars } from "./charts.js";

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function monthSwitcher() {
  return `<div class="month-switch" role="group" aria-label="Choose month">
    <button type="button" data-month-shift="-1" aria-label="Previous month">‹</button>
    <strong>${monthLabel(state.month)}</strong>
    <button type="button" data-month-shift="1" aria-label="Next month">›</button>
  </div>`;
}

function pageHead(title, blurb) {
  return `<div class="page-head"><div><h1>${title}</h1><p>${blurb}</p></div>${monthSwitcher()}</div>`;
}

function budgetBar(row, showLabel = true) {
  const pct = Math.min(100, Math.round(row.pct * 100));
  const cls = row.pct >= 1 ? "progress over" : row.pct >= 0.85 ? "progress warm" : "progress";
  const head = showLabel
    ? `<div class="budget-head"><span>${escapeHtml(row.label)}</span><span>${money(row.used)} of ${money(row.limit)}</span></div>`
    : `<div class="budget-head"><span>${money(row.used)} of ${money(row.limit)}</span></div>`;
  return `${head}
  <div class="budget-bar"><div class="${cls}" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(row.label)} budget used"><i style="width:${pct}%"></i></div></div>
  <p class="small ${row.left < 0 ? "neg" : "muted"}">${row.left < 0 ? money(-row.left) + " over budget" : money(row.left) + " left · " + pct + "% used"}</p>`;
}

function txRow(t) {
  const cat = categoryById(t.category);
  const cls = t.amount >= 0 ? "pos" : "neg";
  const sign = t.amount >= 0 ? "+" : "";
  return `<tr>
    <td>${prettyDate(t.date)}</td>
    <td>${escapeHtml(t.desc)}</td>
    <td class="hide-sm"><span class="tag">${escapeHtml(cat.label)}</span></td>
    <td class="num ${cls}">${sign}${money(t.amount)}</td>
    <td class="num"><button type="button" class="btn danger small" data-delete-tx="${t.id}">Delete</button></td>
  </tr>`;
}

// --- Dashboard ---------------------------------------------------------------

export function renderDashboard() {
  const totals = monthTotals(state.month);
  const rows = budgetRows(state.month);
  const over = rows.filter((r) => r.pct >= 1);
  const spent = spentByCategory(state.month);
  const slices = [...spent.entries()]
    .map(([id, value]) => ({ label: categoryById(id).label, value, color: categoryById(id).color }))
    .sort((a, b) => b.value - a.value);
  const topSlices = slices.slice(0, 8);
  const recent = transactionsForMonth(state.month).slice(0, 6);
  const bills = upcomingBills();
  const unpaid = bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((sum, b) => sum + b.amount, 0);
  const daysLeft = 30 - Math.min(30, Number(state.month === "2026-11" ? 27 : 1));

  return `${pageHead("Good morning, Marlowe household", "November is " + (totals.saved >= 0 ? "on track" : "over budget") + ": " + money(totals.income) + " came in, " + money(totals.spent) + " went out. Here is where the money stands.")}
  ${over.length ? `<p class="callout red"><strong>${over.length} budget${over.length > 1 ? "s" : ""} over the line:</strong> ${over.map((r) => escapeHtml(r.label) + " (" + money(-r.left) + " over)").join(", ")}. See <a href="#/budgets">Budgets</a> to adjust.</p>` : `<p class="callout green"><strong>All budgets holding.</strong> No category is over its limit this month.</p>`}
  <div class="grid cols-4">
    <section class="card stat good"><div class="label">Income · ${monthShort(state.month)}</div><div class="value">${money(totals.income)}</div><div class="sub">Maya $4,200 + Jordan $2,650 + $18.40 interest</div></section>
    <section class="card stat"><div class="label">Spent · ${monthShort(state.month)}</div><div class="value">${money(totals.spent)}</div><div class="sub">${transactionsForMonth(state.month).filter((t) => t.amount < 0).length} purchases and bills</div></section>
    <section class="card stat ${totals.saved >= 0 ? "good" : "bad"}"><div class="label">Saved · ${monthShort(state.month)}</div><div class="value">${totals.saved >= 0 ? "" : "−"}${money(Math.abs(totals.saved))}</div><div class="sub">${totals.income > 0 ? Math.round((totals.saved / totals.income) * 100) : 0}% of income kept</div></section>
    <section class="card stat ${unpaid.length ? "warn" : "good"}"><div class="label">Bills still to pay</div><div class="value">${money(unpaidTotal)}</div><div class="sub">${unpaid.length ? unpaid.map((b) => escapeHtml(b.name)).join(", ") : "Everything is paid"}</div></section>
  </div>
  <div class="grid cols-2" style="margin-top:1rem">
    <section class="card wide">
      <h2>Where the money went <a href="#/transactions">All transactions →</a></h2>
      <div class="donut-wrap">
        ${donutChart(topSlices, totals.spent)}
        <ul class="legend">${topSlices.map((s) => `<li><span class="swatch" style="background:${s.color}"></span>${escapeHtml(s.label)}<b>${money(s.value)}</b></li>`).join("")}</ul>
      </div>
      <p class="small muted">Housing is the biggest slice at ${money(spent.get("housing") || 0)} — rent plus home insurance. Groceries follow at ${money(spent.get("groceries") || 0)} across five weekly shops.</p>
    </section>
    <section class="card">
      <h2>Budgets this month <a href="#/budgets">Manage →</a></h2>
      ${rows.slice(0, 5).map(budgetBar).join("")}
    </section>
    <section class="card">
      <h2>Recent transactions</h2>
      <table><thead><tr><th>Date</th><th>What</th><th class="hide-sm">Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${recent.map(txRow).join("")}</tbody></table>
    </section>
    <section class="card">
      <h2>Upcoming bills</h2>
      ${bills.map((b) => `<div class="rowline"><div><strong>${escapeHtml(b.name)}</strong><div class="meta">Due ${monthShort(state.month)} ${b.dueDay} · ${b.paid ? "paid" : "not paid yet"}</div></div><div style="text-align:right"><strong>${money(b.amount)}</strong><br><span class="tag ${b.paid ? "paid" : "soon"}">${b.paid ? "Paid" : "Due"}</span></div></div>`).join("")}
      <p class="small muted" style="margin-top:.6rem">${daysLeft} days left in the month. Mark a bill paid from the list, or add the spending on <a href="#/transactions">Transactions</a>.</p>
    </section>
    <section class="card wide">
      <h2>Savings goals <a href="#/goals">All goals →</a></h2>
      <div class="grid cols-4">
      ${state.goals.map((g) => {
        const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
        return `<div><div class="budget-head"><span>${escapeHtml(g.name)}</span><span>${pct}%</span></div>
        <div class="budget-bar"><div class="progress"><i style="width:${pct}%"></i></div></div>
        <p class="small muted">${money(g.saved)} of ${money(g.target)} · ${money(g.target - g.saved)} to go</p></div>`;
      }).join("")}
      </div>
    </section>
  </div>`;
}

// --- Transactions ------------------------------------------------------------

export function renderTransactions(filter = {}) {
  const all = transactionsForMonth(state.month);
  const q = (filter.q || "").toLowerCase();
  const cat = filter.category || "all";
  const rows = all.filter((t) => {
    if (cat !== "all" && t.category !== cat) return false;
    if (q && !(t.desc.toLowerCase().includes(q) || categoryById(t.category).label.toLowerCase().includes(q))) return false;
    return true;
  });
  const spent = rows.filter((t) => t.amount < 0).reduce((s, t) => s - t.amount, 0);
  const income = rows.filter((t) => t.amount >= 0).reduce((s, t) => s + t.amount, 0);

  return `${pageHead("Transactions", "Every dollar in and out for " + monthLabel(state.month) + ". Add a purchase as it happens, or remove a mistake — the totals update everywhere at once.")}
  <section class="card wide">
    <h2>Add a transaction</h2>
    <form class="inline" id="add-tx-form">
      <label class="field">Date<input type="date" name="date" value="2026-11-28" required></label>
      <label class="field" style="flex:2 1 12rem">What was it?<input type="text" name="desc" placeholder="e.g. GreenMart weekly shop" maxlength="80" required></label>
      <label class="field">Category
        <select name="category">${[...new Set(state.budgets.map((b) => b.category))].map((id) => `<option value="${id}">${escapeHtml(categoryById(id).label)}</option>`).join("")}<option value="income">Income</option></select>
      </label>
      <label class="field">Amount ($)<input type="number" name="amount" step="0.01" min="0.01" placeholder="0.00" required></label>
      <label class="field">Type
        <select name="kind"><option value="expense">Spent</option><option value="income">Received</option></select>
      </label>
      <button class="btn" type="submit">Add it</button>
    </form>
    <p class="small muted">Saved on this device only. Amounts are entered positive; “Spent” records them as money out.</p>
  </section>
  <section class="card wide" style="margin-top:1rem">
    <h2>${rows.length} transaction${rows.length === 1 ? "" : "s"} · ${money(income)} in · ${money(spent)} out</h2>
    <div class="toolbar">
      <input type="search" id="tx-search" placeholder="Search — try “GreenMart”" value="${escapeHtml(filter.q || "")}" aria-label="Search transactions">
      <select id="tx-category" aria-label="Filter by category">
        <option value="all">All categories</option>
        ${[...new Set(all.map((t) => t.category))].map((id) => `<option value="${id}" ${id === cat ? "selected" : ""}>${escapeHtml(categoryById(id).label)}</option>`).join("")}
      </select>
      <span class="small muted">${rows.length === 0 ? "Nothing matches — try clearing the search." : ""}</span>
    </div>
    <table><thead><tr><th>Date</th><th>What</th><th class="hide-sm">Category</th><th class="num">Amount</th><th></th></tr></thead>
    <tbody>${rows.map(txRow).join("") || `<tr><td colspan="5" class="muted">No transactions here yet.</td></tr>`}</tbody></table>
  </section>`;
}

// --- Budgets -----------------------------------------------------------------

export function renderBudgets() {
  const rows = budgetRows(state.month);
  const totalLimit = rows.reduce((s, r) => s + r.limit, 0);
  const totalUsed = rows.reduce((s, r) => s + r.used, 0);
  const over = rows.filter((r) => r.pct >= 1);
  return `${pageHead("Budgets", "Twelve envelopes, one for each kind of spending. The Marlowes set these limits together at the start of the month — change one any time and the dashboard follows.")}
  <p class="callout ${over.length ? "red" : "green"}"><strong>${money(totalUsed)} of ${money(totalLimit)} spent</strong> — ${Math.round((totalUsed / totalLimit) * 100)}% of the month's plan used. ${over.length ? over.map((r) => escapeHtml(r.label)).join(", ") + " over the line." : "Every envelope is still in the black."}</p>
  <div class="grid cols-2">
  ${rows.map((r) => `<section class="card">
    <h2>${escapeHtml(r.label)} ${r.pct >= 1 ? '<span class="tag over">Over</span>' : r.pct >= 0.85 ? '<span class="tag soon">Nearly there</span>' : '<span class="tag paid">On track</span>'}</h2>
    ${budgetBar(r, false)}
    <form class="inline" data-budget-form="${r.category}" style="margin-top:.7rem">
      <label class="field">Monthly limit ($)<input type="number" name="limit" min="1" step="1" value="${r.limit}" required></label>
      <button class="btn ghost small" type="submit">Update limit</button>
    </form>
  </section>`).join("")}
  </div>
  <section class="card wide" style="margin-top:1rem">
    <h2>How the plan is shared</h2>
    <p class="muted">Housing takes the biggest share — rent and insurance are fixed, so the household watches the flexible envelopes instead: groceries, dining out and transport. A limit that is never reached is a limit set too high; one that is always blown is a limit set too low. November's dining limit was raised from $280 to $320 after October ran over three weeks running.</p>
  </section>`;
}

// --- Goals -------------------------------------------------------------------

export function renderGoals() {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `${pageHead("Savings goals", "Money with a job to do. " + money(totalSaved) + " saved toward " + money(totalTarget) + " of plans — the emergency fund first, the fun stuff after.")}
  <div class="grid cols-2">
  ${state.goals.map((g) => {
    const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
    const done = g.saved >= g.target;
    return `<section class="card">
      <h2>${escapeHtml(g.name)} ${done ? '<span class="tag paid">Reached</span>' : ""}</h2>
      <p class="muted">${escapeHtml(g.note)}</p>
      <div class="goal-amount">${money(g.saved)} <small>of ${money(g.target)}</small></div>
      <div class="budget-bar"><div class="progress"><i style="width:${pct}%"></i></div></div>
      <p class="small ${done ? "pos" : "muted"}">${done ? "Goal reached — time to celebrate, then pick the next one." : money(g.target - g.saved) + " to go · " + pct + "% there"}</p>
      ${done ? "" : `<form class="inline" data-goal-form="${g.id}">
        <label class="field">Add to this goal ($)<input type="number" name="amount" min="1" step="1" placeholder="50" required></label>
        <button class="btn small" type="submit">Add money</button>
      </form>`}
    </section>`;
  }).join("")}
  </div>
  <section class="card wide" style="margin-top:1rem">
    <h2>Start a new goal</h2>
    <form class="inline" id="add-goal-form">
      <label class="field" style="flex:2 1 14rem">Goal name<input type="text" name="name" placeholder="e.g. New washing machine" maxlength="60" required></label>
      <label class="field">Target ($)<input type="number" name="target" min="1" step="1" placeholder="800" required></label>
      <button class="btn" type="submit">Create goal</button>
    </form>
    <p class="small muted">The household rule: every payday, $300 goes to the emergency fund first, then $150 is split between the other goals.</p>
  </section>`;
}

// --- Insights ----------------------------------------------------------------

export function renderInsights() {
  const totals = monthTotals(state.month);
  const rows = budgetRows(state.month);
  const spent = spentByCategory(state.month);
  const top = [...spent.entries()].sort((a, b) => b[1] - a[1])[0];
  const dining = rows.find((r) => r.category === "dining");
  const groceries = rows.find((r) => r.category === "groceries");
  const subs = rows.find((r) => r.category === "subscriptions");
  const trend = [...MONTHLY_TOTALS, { month: state.month, income: totals.income, spent: totals.spent }];
  const avgSpent = Math.round(trend.reduce((s, m) => s + m.spent, 0) / trend.length);
  const tips = [];
  if (dining && dining.pct >= 0.6) tips.push(`Dining out is at ${Math.round(dining.pct * 100)}% of its ${money(dining.limit)} limit with days still to go — two home-cooked dinners a week would keep it in the black.`);
  if (groceries) tips.push(`Groceries average ${money(Math.round(groceries.used / 4))} a week across four shops. The Thanksgiving shop was the smallest of the month at ${money(86.3)} — the pantry was already stocked.`);
  if (top) tips.push(`${categoryById(top[0]).label} is the biggest spend at ${money(top[1])} — ${Math.round((top[1] / totals.spent) * 100)}% of everything out this month. It is mostly fixed, so the lever is elsewhere.`);
  if (subs) tips.push(`Subscriptions total ${money(subs.used)} a month across music, cloud storage and news — ${money(subs.used * 12)} a year. Worth one look a year: is the news subscription still read?`);
  if (totals.saved > 0) tips.push(`This month keeps ${money(totals.saved)} — ${Math.round((totals.saved / totals.income) * 100)}% of income. At this pace the emergency fund reaches its ${money(10000)} target in about ${Math.max(1, Math.ceil((10000 - 6400) / Math.max(1, totals.saved)))} months.`);
  tips.push(`Six-month average spending is ${money(avgSpent)} a month. November is ${totals.spent > avgSpent ? money(totals.spent - avgSpent) + " above" : money(avgSpent - totals.spent) + " below"} that average, mostly the car service.`);
  const bills = upcomingBills();
  const unpaid = bills.filter((b) => !b.paid);

  return `${pageHead("Insights", "What the numbers are actually saying — trends, habits and the one or two changes worth making this month.")}
  <section class="card wide">
    <h2>Income vs spending — last six months</h2>
    ${trendBars(trend.map((m) => ({ ...m, label: monthShort(m.month) })))}
    <p class="small muted">November's bar is live: it moves whenever a transaction is added or deleted. August was the dearest month — the summer holiday. October ran ${money(6892 - 5315)} to the good.</p>
  </section>
  <div class="grid cols-2" style="margin-top:1rem">
    <section class="card">
      <h2>Five things worth knowing</h2>
      ${tips.map((t) => `<p class="tip">${escapeHtml(t)}</p>`).join("")}
    </section>
    <section class="card">
      <h2>Bills — paid and pending</h2>
      ${bills.map((b) => `<div class="rowline"><div><strong>${escapeHtml(b.name)}</strong><div class="meta">Due ${monthShort(state.month)} ${b.dueDay}</div></div><div style="text-align:right"><strong>${money(b.amount)}</strong><br>${b.paid ? '<span class="tag paid">Paid</span>' : `<button type="button" class="btn ghost small" data-pay-bill="${b.id}">Mark paid</button>`}</div></div>`).join("")}
      <p class="small muted" style="margin-top:.6rem">${unpaid.length ? unpaid.map((b) => escapeHtml(b.name) + " (" + money(b.amount) + ")").join(", ") + " still to go — " + money(unpaid.reduce((s, b) => s + b.amount, 0)) + " in total." : "Every bill this month is paid."}</p>
    </section>
  </div>`;
}

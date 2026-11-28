// HomeLedger store — state, persistence and the month's arithmetic.
// Data lives in localStorage only; nothing is sent anywhere.
import {
  SEED_TRANSACTIONS,
  SEED_GOALS,
  SEED_BILLS,
  BUDGETS,
  CATEGORIES,
  CURRENT_MONTH,
} from "./data.js";

const STORAGE_KEY = "homeledger-v1";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function seedState() {
  return {
    month: CURRENT_MONTH,
    transactions: clone(SEED_TRANSACTIONS),
    goals: clone(SEED_GOALS),
    bills: clone(SEED_BILLS),
    budgets: clone(BUDGETS),
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || !Array.isArray(parsed.goals)) return seedState();
    return parsed;
  } catch {
    return seedState();
  }
}

export const state = loadState();

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable: the site still works for this visit.
  }
}

export function resetDemo() {
  const fresh = seedState();
  state.transactions = fresh.transactions;
  state.goals = fresh.goals;
  state.bills = fresh.bills;
  state.budgets = fresh.budgets;
  state.month = fresh.month;
  saveState();
}

// --- money and dates -------------------------------------------------------

export function money(amount) {
  const sign = amount < 0 ? "−" : "";
  return sign + "$" + Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function moneyShort(amount) {
  return (amount < 0 ? "−$" : "$") + Math.abs(amount).toLocaleString("en-US", { maximumFractionDigits: 0 });
}

export function monthLabel(monthKey) {
  const [year, month] = monthKey.split("-").map(Number);
  return new Date(year, month - 1, 1).toLocaleString("en-US", { month: "long", year: "numeric" });
}

export function monthShort(monthKey) {
  const [year, month] = monthKey.split("-").map(Number);
  return new Date(year, month - 1, 1).toLocaleString("en-US", { month: "short" });
}

export function shiftMonth(monthKey, delta) {
  const [year, month] = monthKey.split("-").map(Number);
  const d = new Date(year, month - 1 + delta, 1);
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
}

export function prettyDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

// --- lookups ---------------------------------------------------------------

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, label: id, color: "#6b7a70" };
}

export function transactionsForMonth(monthKey) {
  return state.transactions
    .filter((t) => t.date.startsWith(monthKey))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function monthTotals(monthKey) {
  let income = 0;
  let spent = 0;
  for (const t of state.transactions) {
    if (!t.date.startsWith(monthKey)) continue;
    if (t.amount >= 0) income += t.amount;
    else spent += -t.amount;
  }
  return { income, spent, saved: income - spent };
}

export function spentByCategory(monthKey) {
  const totals = new Map();
  for (const t of state.transactions) {
    if (!t.date.startsWith(monthKey) || t.amount >= 0) continue;
    totals.set(t.category, (totals.get(t.category) || 0) + -t.amount);
  }
  return totals;
}

export function budgetRows(monthKey) {
  const spent = spentByCategory(monthKey);
  return state.budgets.map((b) => {
    const used = spent.get(b.category) || 0;
    return {
      ...b,
      label: categoryById(b.category).label,
      color: categoryById(b.category).color,
      used,
      left: b.limit - used,
      pct: b.limit > 0 ? used / b.limit : 0,
    };
  });
}

export function upcomingBills() {
  return [...state.bills].sort((a, b) => a.dueDay - b.dueDay);
}

// --- mutations -------------------------------------------------------------

export function addTransaction({ date, desc, category, amount }) {
  const id = "u" + Date.now().toString(36);
  state.transactions.push({ id, date, desc, category, amount });
  saveState();
  return id;
}

export function deleteTransaction(id) {
  const i = state.transactions.findIndex((t) => t.id === id);
  if (i >= 0) {
    state.transactions.splice(i, 1);
    saveState();
    return true;
  }
  return false;
}

export function setBudgetLimit(category, limit) {
  const row = state.budgets.find((b) => b.category === category);
  if (row && Number.isFinite(limit) && limit > 0) {
    row.limit = Math.round(limit);
    saveState();
    return true;
  }
  return false;
}

export function contributeToGoal(goalId, amount) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (goal && Number.isFinite(amount) && amount > 0) {
    goal.saved = Math.min(goal.target, Math.round((goal.saved + amount) * 100) / 100);
    saveState();
    return true;
  }
  return false;
}

export function addGoal(name, target) {
  const id = "g" + Date.now().toString(36);
  state.goals.push({ id, name, note: "Added by the household.", target: Math.round(target), saved: 0 });
  saveState();
  return id;
}

export function markBillPaid(billId, paid) {
  const bill = state.bills.find((b) => b.id === billId);
  if (bill) {
    bill.paid = paid;
    saveState();
    return true;
  }
  return false;
}

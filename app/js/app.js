// HomeLedger app — hash router, event wiring and the toast.
// Views are rendered by views.js; the store in store.js owns every number.
import { state, saveState, shiftMonth, addTransaction, deleteTransaction, setBudgetLimit, contributeToGoal, addGoal, markBillPaid, resetDemo } from "./store.js";
import { renderDashboard, renderTransactions, renderGoals, renderBudgets, renderInsights } from "./views.js";

const viewEl = document.querySelector("#view");
const toastEl = document.querySelector("#toast");
let toastTimer = 0;
let txFilter = { q: "", category: "all" };

export function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove("show"), 2600);
}

function route() {
  const hash = window.location.hash || "#/";
  const page = hash.replace(/^#\/?/, "").split("/")[0] || "dashboard";
  document.querySelectorAll("[data-nav]").forEach((a) => {
    a.classList.toggle("active", a.dataset.nav === page);
  });
  if (page === "transactions") viewEl.innerHTML = renderTransactions(txFilter);
  else if (page === "budgets") viewEl.innerHTML = renderBudgets();
  else if (page === "goals") viewEl.innerHTML = renderGoals();
  else if (page === "insights") viewEl.innerHTML = renderInsights();
  else viewEl.innerHTML = renderDashboard();
  window.scrollTo(0, 0);
}

function rerender() {
  route();
}

window.addEventListener("hashchange", route);

viewEl.addEventListener("click", (event) => {
  const shift = event.target.closest("[data-month-shift]");
  if (shift) {
    state.month = shiftMonth(state.month, Number(shift.dataset.monthShift));
    saveState();
    rerender();
    return;
  }
  const del = event.target.closest("[data-delete-tx]");
  if (del) {
    if (deleteTransaction(del.dataset.deleteTx)) {
      showToast("Transaction deleted.");
      rerender();
    }
    return;
  }
  const pay = event.target.closest("[data-pay-bill]");
  if (pay) {
    if (markBillPaid(pay.dataset.payBill, true)) {
      showToast("Bill marked as paid.");
      rerender();
    }
  }
});

viewEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.id === "add-tx-form") {
    const data = new FormData(form);
    const amount = Math.abs(Number(data.get("amount")));
    if (!Number.isFinite(amount) || amount <= 0) return;
    const kind = data.get("kind") === "income" ? 1 : -1;
    addTransaction({
      date: String(data.get("date") || "2026-11-28"),
      desc: String(data.get("desc") || "").trim(),
      category: String(data.get("category") || "groceries"),
      amount: kind * amount,
    });
    showToast("Transaction added.");
    rerender();
    return;
  }
  if (form.id === "add-goal-form") {
    const data = new FormData(form);
    addGoal(String(data.get("name") || "").trim(), Number(data.get("target")));
    showToast("New goal created.");
    rerender();
    return;
  }
  if (form.dataset.budgetForm) {
    const data = new FormData(form);
    if (setBudgetLimit(form.dataset.budgetForm, Number(data.get("limit")))) {
      showToast("Budget limit updated.");
      rerender();
    }
    return;
  }
  if (form.dataset.goalForm) {
    const data = new FormData(form);
    if (contributeToGoal(form.dataset.goalForm, Number(data.get("amount")))) {
      showToast("Money added to the goal.");
      rerender();
    }
  }
});

viewEl.addEventListener("input", (event) => {
  if (event.target.id === "tx-search") {
    txFilter.q = event.target.value;
    const pos = event.target.selectionStart;
    viewEl.innerHTML = renderTransactions(txFilter);
    const again = document.querySelector("#tx-search");
    if (again) {
      again.focus();
      again.setSelectionRange(pos, pos);
    }
  }
});

viewEl.addEventListener("change", (event) => {
  if (event.target.id === "tx-category") {
    txFilter.category = event.target.value;
    viewEl.innerHTML = renderTransactions(txFilter);
  }
});

// A fresh visit starts on the current month; the demo resets from the footer link.
window.addEventListener("homeledger:reset", () => {
  resetDemo();
  txFilter = { q: "", category: "all" };
  rerender();
  showToast("Demo data reset.");
});

route();

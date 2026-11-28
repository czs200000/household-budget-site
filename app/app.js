// Hearth & Ledger — household budget app logic.
// State lives in localStorage (key below); first load seeds it from data.js.

import { HOUSEHOLD, INCOME, CATEGORIES, TRANSACTIONS, GOALS, BILLS } from "./data.js";
import { drawDonut, drawBars, money } from "./charts.js";

const STORE_KEY = "hearth-ledger-v1";

// The household's standing monthly deposit into each savings goal.
// The what-if calculator measures every saving against this base rate.
const MONTHLY_GOAL_DEPOSIT = 250;

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions)) return parsed;
    }
  } catch (e) { /* corrupted storage: fall through to seed */ }
  return seedState();
}

function seedState() {
  return {
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    goals: GOALS.map((g) => ({ ...g })),
    bills: BILLS.map((b) => ({ ...b })),
  };
}

function saveState() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

let state = loadState();

const $ = (id) => document.getElementById(id);
const catById = (id) => CATEGORIES.find((c) => c.id === id);
const totalIncome = INCOME.reduce((s, i) => s + i.amount, 0);
const totalBudget = CATEGORIES.reduce((s, c) => s + c.budget, 0);

function spentByCategory() {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of state.transactions) {
    if (out[t.category] !== undefined) out[t.category] += t.amount;
  }
  return out;
}

function spentTotal() {
  return state.transactions
    .filter((t) => t.category !== "savings")
    .reduce((s, t) => s + t.amount, 0);
}

function savedTotal() {
  return state.transactions
    .filter((t) => t.category === "savings")
    .reduce((s, t) => s + t.amount, 0);
}

// ---------- navigation ----------
const SECTIONS = ["dashboard", "transactions", "budgets", "goals", "bills", "whatif"];

function showSection(name) {
  for (const s of SECTIONS) {
    const el = $(`section-${s}`);
    if (el) el.hidden = s !== name;
    const link = document.querySelector(`nav a[href="#${s}"]`);
    if (link) link.classList.toggle("active", s === name);
  }
  if (name === "dashboard") drawDashboardCharts();
}

window.addEventListener("hashchange", () => {
  const name = location.hash.replace("#", "") || "dashboard";
  showSection(SECTIONS.includes(name) ? name : "dashboard");
});

// ---------- dashboard ----------
function renderDashboard() {
  const spent = spentTotal();
  const saved = savedTotal();
  const left = totalIncome - spent - saved;
  $("stat-income").textContent = money(totalIncome);
  $("stat-spent").textContent = money(spent);
  $("stat-saved").textContent = money(saved);
  $("stat-left").textContent = money(left);
  $("stat-left-note").textContent =
    left >= 0 ? "left to give a job this month" : "over plan — review a category";
  $("stat-left").classList.toggle("over", left < 0);

  const byCat = spentByCategory();
  const alerts = CATEGORIES.filter((c) => c.id !== "savings" && byCat[c.id] > c.budget);
  $("alerts").innerHTML = alerts.length
    ? alerts.map((c) => {
        const over = byCat[c.id] - c.budget;
        return `<li><strong>${c.name}</strong> is ${money(over)} over its ${money(c.budget)} budget.</li>`;
      }).join("")
    : `<li class="ok">All spending categories are inside their budgets. Nice work.</li>`;

  const upcoming = state.bills.filter((b) => !b.paid).length;
  const dueSoon = state.bills
    .filter((b) => !b.paid)
    .sort((a, b) => a.due.localeCompare(b.due))[0];
  $("bills-teaser").textContent = upcoming
    ? `${upcoming} bill${upcoming > 1 ? "s" : ""} still to pay — next: ${dueSoon.name} ${money(dueSoon.amount)} due ${dueSoon.due.slice(5)}`
    : "Every bill this month is paid.";
}

function drawDashboardCharts() {
  const byCat = spentByCategory();
  const slices = CATEGORIES.filter((c) => c.id !== "savings" && byCat[c.id] > 0)
    .map((c) => ({ label: c.name, value: byCat[c.id], color: c.color }))
    .sort((a, b) => b.value - a.value);
  drawDonut($("donut"), slices, "spent", money(spentTotal()));
  $("donut-legend").innerHTML = slices.map((s) =>
    `<li><span class="dot" style="background:${s.color}"></span>${s.label}<b>${money(s.value)}</b></li>`
  ).join("");

  const weeks = [
    { label: "Nov 1–7", from: "2026-11-01", to: "2026-11-07", color: "#2f7fb8" },
    { label: "Nov 8–14", from: "2026-11-08", to: "2026-11-14", color: "#3d9b6d" },
    { label: "Nov 15–21", from: "2026-11-15", to: "2026-11-21", color: "#e08a3c" },
    { label: "Nov 22–30", from: "2026-11-22", to: "2026-11-30", color: "#7c5cbf" },
  ].map((w) => ({
    label: w.label,
    color: w.color,
    value: state.transactions
      .filter((t) => t.category !== "savings" && t.date >= w.from && t.date <= w.to)
      .reduce((s, t) => s + t.amount, 0),
  }));
  drawBars($("weekbars"), weeks);
}

// ---------- budgets ----------
function renderBudgets() {
  const byCat = spentByCategory();
  $("budget-total").textContent = `Planned ${money(totalBudget)} of ${money(totalIncome)} income — ${money(totalIncome - totalBudget)} left to assign.`;
  $("budget-rows").innerHTML = CATEGORIES.map((c) => {
    const spent = byCat[c.id];
    const pct = Math.min(100, Math.round((spent / c.budget) * 100));
    const over = spent > c.budget;
    return `<div class="budget-row">
      <div class="budget-head"><span class="cat-name"><span class="dot" style="background:${c.color}"></span>${c.name}</span>
      <span>${money(spent)} of ${money(c.budget)} · ${pct}%</span></div>
      <div class="bar"><div class="fill ${over ? "over" : ""}" style="width:${pct}%;background:${c.color}"></div></div>
      ${over ? `<p class="warn">Over by ${money(spent - c.budget)}.</p>` : ""}
    </div>`;
  }).join("");
}

// ---------- transactions ----------
let editingId = null;

function txRow(t) {
  const c = catById(t.category);
  return `<li class="tx">
    <span class="tx-date">${t.date.slice(5)}</span>
    <span class="tx-desc">${escapeHtml(t.desc)}</span>
    <span class="tx-cat" style="--cat:${c ? c.color : "#888"}">${c ? c.name : t.category}</span>
    <span class="tx-amount">${money(t.amount)}</span>
    <span class="tx-actions">
      <button type="button" data-edit="${t.id}">Edit</button>
      <button type="button" data-del="${t.id}">Delete</button>
    </span>
  </li>`;
}

function renderTransactions() {
  const cat = $("tx-filter-cat").value;
  const q = $("tx-search").value.trim().toLowerCase();
  const list = state.transactions
    .filter((t) => (cat === "all" || t.category === cat) && (!q || t.desc.toLowerCase().includes(q)))
    .sort((a, b) => b.date.localeCompare(a.date));
  $("tx-list").innerHTML = list.length
    ? list.map(txRow).join("")
    : `<li class="empty">No transactions match. Try clearing the filters.</li>`;
  const shown = list.reduce((s, t) => s + t.amount, 0);
  $("tx-count").textContent = `${list.length} transaction${list.length === 1 ? "" : "s"} · ${money(shown)}`;
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function startEdit(id) {
  const t = state.transactions.find((x) => x.id === id);
  if (!t) return;
  editingId = id;
  $("tx-date").value = t.date;
  $("tx-desc").value = t.desc;
  $("tx-cat").value = t.category;
  $("tx-amount").value = t.amount.toFixed(2);
  $("tx-submit").textContent = "Save changes";
  $("tx-cancel-edit").hidden = false;
  $("tx-form").scrollIntoView({ behavior: "smooth", block: "center" });
}

function resetForm() {
  editingId = null;
  $("tx-form").reset();
  $("tx-date").value = "2026-11-27";
  $("tx-submit").textContent = "Add transaction";
  $("tx-cancel-edit").hidden = true;
}

// ---------- goals ----------
function renderGoals() {
  $("goal-list").innerHTML = state.goals.map((g) => {
    const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
    const remaining = Math.max(0, g.target - g.saved);
    return `<article class="goal">
      <h3>${escapeHtml(g.name)}</h3>
      <p class="goal-note">${escapeHtml(g.note)}</p>
      <div class="bar"><div class="fill" style="width:${pct}%"></div></div>
      <p><strong>${money(g.saved)}</strong> of ${money(g.target)} · ${pct}% · ${money(remaining)} to go</p>
      <div class="goal-add">
        <button type="button" data-goal="${g.id}" data-add="50">+ $50</button>
        <button type="button" data-goal="${g.id}" data-add="100">+ $100</button>
        <label>$ <input type="number" min="1" step="1" placeholder="amount" data-goal-input="${g.id}"></label>
        <button type="button" data-goal-add-custom="${g.id}">Add</button>
      </div>
    </article>`;
  }).join("");
}

// ---------- bills ----------
function renderBills() {
  const unpaid = state.bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  $("bill-summary").textContent = unpaid.length
    ? `${unpaid.length} unpaid · ${money(unpaidTotal)} still to pay this month`
    : "All bills paid for November. Well done.";
  $("bill-list").innerHTML = [...state.bills]
    .sort((a, b) => a.due.localeCompare(b.due))
    .map((b) => `<li class="bill ${b.paid ? "paid" : ""}">
      <span class="bill-date">${b.due.slice(5)}</span>
      <span class="bill-name">${escapeHtml(b.name)}</span>
      <span class="bill-amount">${money(b.amount)}</span>
      <button type="button" data-bill="${b.id}">${b.paid ? "Paid ✓" : "Mark paid"}</button>
    </li>`).join("");
}

// ---------- what-if ----------
function renderWhatIf() {
  const catId = $("wi-cat").value;
  const cut = Number($("wi-cut").value);
  $("wi-cut-label").textContent = `${cut}%`;
  const byCat = spentByCategory();
  const cat = catById(catId);
  const monthly = (byCat[catId] * cut) / 100;
  const yearly = monthly * 12;
  const goal = state.goals.find((g) => g.id === $("wi-goal").value);
  let goalLine = "";
  if (goal && monthly > 0) {
    const remaining = Math.max(0, goal.target - goal.saved);
    const monthsNow = Math.ceil(remaining / MONTHLY_GOAL_DEPOSIT);
    const monthsFaster = Math.ceil(remaining / (MONTHLY_GOAL_DEPOSIT + monthly));
    goalLine = `At $${MONTHLY_GOAL_DEPOSIT} a month it takes about ${monthsNow} more month${monthsNow === 1 ? "" : "s"} to reach “${goal.name}”. Adding the ${money(monthly)} you save gets there in about ${monthsFaster} month${monthsFaster === 1 ? "" : "s"} — ${monthsNow - monthsFaster} month${monthsNow - monthsFaster === 1 ? "" : "s"} sooner.`;
  } else if (goal) {
    goalLine = `“${goal.name}” still needs ${money(Math.max(0, goal.target - goal.saved))}. Pick a cut above 0% to see how much sooner you get there.`;
  }
  $("wi-result").innerHTML = `
    <p>Cutting <strong>${cat.name}</strong> by <strong>${cut}%</strong> saves
    <strong>${money(monthly)}</strong> a month — <strong>${money(yearly)}</strong> over a year.</p>
    <p>${goalLine}</p>`;
}

// ---------- render all ----------
function renderAll() {
  renderDashboard();
  renderBudgets();
  renderTransactions();
  renderGoals();
  renderBills();
  renderWhatIf();
}

// ---------- wiring ----------
function init() {
  document.querySelector(".brand-month").textContent = HOUSEHOLD.month;
  document.querySelector(".brand-house").textContent = HOUSEHOLD.name;
  document.querySelector(".household-line").textContent =
    `${HOUSEHOLD.name} · ${HOUSEHOLD.members.join(" · ")} · ${HOUSEHOLD.month}`;

  const fillCats = (select, includeAll) => {
    select.innerHTML = (includeAll ? `<option value="all">All categories</option>` : "") +
      CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join("");
  };
  fillCats($("tx-filter-cat"), true);
  fillCats($("tx-cat"), false);
  fillCats($("wi-cat"), false);
  $("wi-goal").innerHTML = state.goals.map((g) => `<option value="${g.id}">${g.name}</option>`).join("");

  $("tx-filter-cat").addEventListener("change", renderTransactions);
  $("tx-search").addEventListener("input", renderTransactions);
  $("tx-list").addEventListener("click", (e) => {
    const edit = e.target.closest("[data-edit]");
    const del = e.target.closest("[data-del]");
    if (edit) startEdit(edit.dataset.edit);
    if (del) {
      state.transactions = state.transactions.filter((t) => t.id !== del.dataset.del);
      saveState();
      renderAll();
    }
  });
  $("tx-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const amount = Number($("tx-amount").value);
    const desc = $("tx-desc").value.trim();
    if (!desc || !(amount > 0)) return;
    if (editingId) {
      const t = state.transactions.find((x) => x.id === editingId);
      Object.assign(t, {
        date: $("tx-date").value, desc,
        category: $("tx-cat").value, amount,
      });
    } else {
      state.transactions.push({
        id: "t" + Date.now().toString(36),
        date: $("tx-date").value, desc,
        category: $("tx-cat").value, amount,
      });
    }
    saveState();
    resetForm();
    renderAll();
  });
  $("tx-cancel-edit").addEventListener("click", resetForm);

  $("goal-list").addEventListener("click", (e) => {
    const quick = e.target.closest("[data-goal][data-add]");
    const custom = e.target.closest("[data-goal-add-custom]");
    if (quick) {
      const g = state.goals.find((x) => x.id === quick.dataset.goal);
      g.saved = Math.min(g.target, g.saved + Number(quick.dataset.add));
      saveState();
      renderGoals();
      renderWhatIf();
    }
    if (custom) {
      const input = document.querySelector(`[data-goal-input="${custom.dataset.goalAddCustom}"]`);
      const amount = Number(input && input.value);
      if (amount > 0) {
        const g = state.goals.find((x) => x.id === custom.dataset.goalAddCustom);
        g.saved = Math.min(g.target, g.saved + amount);
        saveState();
        renderGoals();
        renderWhatIf();
      }
    }
  });

  $("bill-list").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-bill]");
    if (!btn) return;
    const b = state.bills.find((x) => x.id === btn.dataset.bill);
    b.paid = !b.paid;
    saveState();
    renderAll();
  });

  $("wi-cat").addEventListener("change", renderWhatIf);
  $("wi-cut").addEventListener("input", renderWhatIf);
  $("wi-goal").addEventListener("change", renderWhatIf);

  $("reset-demo").addEventListener("click", () => {
    state = seedState();
    saveState();
    resetForm();
    renderAll();
  });

  window.addEventListener("resize", () => {
    if (!$("section-dashboard").hidden) drawDashboardCharts();
  });

  resetForm();
  renderAll();
  const start = location.hash.replace("#", "") || "dashboard";
  showSection(SECTIONS.includes(start) ? start : "dashboard");
}

document.addEventListener("DOMContentLoaded", init);

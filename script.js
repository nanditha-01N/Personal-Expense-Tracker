// Personal Expense Tracker
// Data is stored in browser localStorage

const STORAGE_KEY = "expense-tracker-data-v1";

const expenseForm = document.getElementById("expense-form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const dateInput = document.getElementById("date");
const categoryInput = document.getElementById("category");
const paymentInput = document.getElementById("payment");
const noteInput = document.getElementById("note");
const resetBtn = document.getElementById("reset-btn");

const tbody = document.getElementById("expense-tbody");
const emptyState = document.getElementById("empty-state");

const summaryTotal = document.getElementById("summary-total");
const summaryCount = document.getElementById("summary-count");
const summaryMax = document.getElementById("summary-max");

const filterCategory = document.getElementById("filter-category");
const filterMonth = document.getElementById("filter-month");
const formTitle = document.getElementById("form-title");
const saveBtn = document.getElementById("save-btn");

let expenses = [];
let editingId = null;

// Utils
function generateId() {
  return Date.now().toString(36) + Math.random().toString(16).slice(2);
}

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function loadFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) || [];
  } catch (e) {
    console.error("Failed to parse expenses from storage", e);
    return [];
  }
}

function formatCurrency(amount) {
  return "₹" + Number(amount).toFixed(2);
}

function getMonthKey(dateStr) {
  if (!dateStr) return "unknown";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "unknown";
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function getMonthLabel(monthKey) {
  if (monthKey === "all") return "All Months";
  if (monthKey === "unknown") return "Unknown";
  const [year, month] = monthKey.split("-");
  const d = new Date(parseInt(year), parseInt(month) - 1, 1);
  return d.toLocaleDateString(undefined, { month: "short", year: "numeric" });
}

function initMonthFilter() {
  const uniqueMonths = new Set();
  expenses.forEach((e) => {
    const key = getMonthKey(e.date);
    if (key !== "unknown") uniqueMonths.add(key);
  });

  // Clear except "all"
  filterMonth.innerHTML = "";
  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "All Months";
  filterMonth.appendChild(allOption);

  Array.from(uniqueMonths)
    .sort()
    .forEach((key) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = getMonthLabel(key);
      filterMonth.appendChild(opt);
    });
}

function updateSummary() {
  if (!expenses.length) {
    summaryTotal.textContent = "₹0";
    summaryCount.textContent = "0";
    summaryMax.textContent = "₹0";
    return;
  }

  // Only for current month
  const now = new Date();
  const currentMonthKey = `${now.getFullYear()}-${String(
    now.getMonth() + 1
  ).padStart(2, "0")}`;

  const monthly = expenses.filter(
    (e) => getMonthKey(e.date) === currentMonthKey
  );

  const total =
    monthly.reduce((sum, e) => sum + Number(e.amount || 0), 0) || 0;
  const max =
    monthly.reduce(
      (acc, e) => Math.max(acc, Number(e.amount || 0)),
      0
    ) || 0;

  summaryTotal.textContent = formatCurrency(total);
  summaryCount.textContent = String(expenses.length);
  summaryMax.textContent = formatCurrency(max);
}

function clearForm() {
  expenseForm.reset();
  editingId = null;
  formTitle.textContent = "Add New Expense";
  saveBtn.textContent = "Save Expense";
  // Set today as default date
  const now = new Date();
  dateInput.valueAsDate = now;
}

function handleEdit(expense) {
  editingId = expense.id;
  formTitle.textContent = "Edit Expense";
  saveBtn.textContent = "Update Expense";

  titleInput.value = expense.title;
  amountInput.value = expense.amount;
  dateInput.value = expense.date;
  categoryInput.value = expense.category;
  paymentInput.value = expense.paymentMode || "Cash";
  noteInput.value = expense.note || "";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleDelete(id) {
  if (!confirm("Delete this expense?")) return;
  expenses = expenses.filter((e) => e.id !== id);
  saveToStorage();
  initMonthFilter();
  renderTable();
  updateSummary();
}

function passesFilters(expense) {
  const catFilter = filterCategory.value;
  const monthFilter = filterMonth.value;

  const catOk =
    catFilter === "all" || expense.category === catFilter;

  const monthKey = getMonthKey(expense.date);
  const monthOk =
    monthFilter === "all" || monthFilter === monthKey;

  return catOk && monthOk;
}

function renderTable() {
  tbody.innerHTML = "";

  const filtered = expenses.filter(passesFilters);

  if (!filtered.length) {
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";

  filtered
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .forEach((expense) => {
      const tr = document.createElement("tr");

      const titleTd = document.createElement("td");
      titleTd.textContent = expense.title;

      const amountTd = document.createElement("td");
      amountTd.className = "amount-cell";
      const amtSpan = document.createElement("span");
      amtSpan.textContent = formatCurrency(expense.amount);
      amountTd.appendChild(amtSpan);

      const categoryTd = document.createElement("td");
      const catSpan = document.createElement("span");
      catSpan.className = "category-pill";
      catSpan.textContent = expense.category;
      categoryTd.appendChild(catSpan);

      const paymentTd = document.createElement("td");
      const paySpan = document.createElement("span");
      paySpan.className = "payment-pill";
      paySpan.textContent = expense.paymentMode || "Cash";
      paymentTd.appendChild(paySpan);

      const dateTd = document.createElement("td");
      const d = expense.date ? new Date(expense.date) : null;
      dateTd.textContent = d
        ? d.toLocaleDateString()
        : "-";

      const noteTd = document.createElement("td");
      noteTd.textContent = expense.note || "-";

      const actionsTd = document.createElement("td");
      const actionsDiv = document.createElement("div");
      actionsDiv.className = "actions";

      const editBtn = document.createElement("button");
      editBtn.className = "btn secondary icon-only";
      editBtn.title = "Edit";
      editBtn.innerHTML = "✏️";
      editBtn.addEventListener("click", () => handleEdit(expense));

      const delBtn = document.createElement("button");
      delBtn.className = "btn danger icon-only";
      delBtn.title = "Delete";
      delBtn.innerHTML = "🗑";
      delBtn.addEventListener("click", () => handleDelete(expense.id));

      actionsDiv.appendChild(editBtn);
      actionsDiv.appendChild(delBtn);
      actionsTd.appendChild(actionsDiv);

      tr.appendChild(titleTd);
      tr.appendChild(amountTd);
      tr.appendChild(categoryTd);
      tr.appendChild(paymentTd);
      tr.appendChild(dateTd);
      tr.appendChild(noteTd);
      tr.appendChild(actionsTd);

      tbody.appendChild(tr);
    });
}

// Form submit
expenseForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const date = dateInput.value;
  const category = categoryInput.value;
  const paymentMode = paymentInput.value || "Cash";
  const note = noteInput.value.trim();

  if (!title || !amount || !date || !category) {
    alert("Please fill all required fields.");
    return;
  }

  if (editingId) {
    expenses = expenses.map((exp) =>
      exp.id === editingId
        ? { ...exp, title, amount, date, category, paymentMode, note }
        : exp
    );
  } else {
    const newExp = {
      id: generateId(),
      title,
      amount,
      date,
      category,
      paymentMode,
      note,
    };
    expenses.push(newExp);
  }

  saveToStorage();
  initMonthFilter();
  renderTable();
  updateSummary();
  clearForm();
});

// Filters
filterCategory.addEventListener("change", () => {
  renderTable();
});

filterMonth.addEventListener("change", () => {
  renderTable();
});

// Reset button
resetBtn.addEventListener("click", () => {
  clearForm();
});

// Initialize
(function init() {
  expenses = loadFromStorage();
  // Default date to today
  if (!dateInput.value) {
    dateInput.valueAsDate = new Date();
  }
  initMonthFilter();
  renderTable();
  updateSummary();
})();

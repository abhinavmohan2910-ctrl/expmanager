import { AlertTriangle, Download, WifiOff } from "lucide-react";
import { useEffect, useState } from "react";
import { api, API_URL, getToken } from "../api/client.js";
import BudgetPanel from "../components/BudgetPanel.jsx";
import Charts from "../components/Charts.jsx";
import ExpenseForm from "../components/ExpenseForm.jsx";
import ExpenseList from "../components/ExpenseList.jsx";
import QuickAdd from "../components/QuickAdd.jsx";
import StatCard from "../components/StatCard.jsx";
import { formatMoney, todayInput } from "../utils/money.js";

export default function Dashboard() {
  const [dashboard, setDashboard] = useState(() => {
    const cached = localStorage.getItem("campus_dashboard");
    return cached ? JSON.parse(cached) : null;
  });
  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState(null);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [offline, setOffline] = useState(false);

  async function loadData() {
    try {
      const [dashboardData, expensesData, budgetData] = await Promise.all([
        api("/api/dashboard"),
        api("/api/expenses"),
        api("/api/budget")
      ]);
      setDashboard(dashboardData);
      setExpenses(expensesData);
      setBudget(budgetData);
      localStorage.setItem("campus_dashboard", JSON.stringify(dashboardData));
      setOffline(false);
    } catch (err) {
      // If the API is unavailable, keep the last cached dashboard visible for basic offline use.
      setError(err.message);
      setOffline(true);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function saveExpense(payload) {
    const path = editing ? `/api/expenses/${editing._id}` : "/api/expenses";
    await api(path, {
      method: editing ? "PUT" : "POST",
      body: JSON.stringify(payload)
    });
    setEditing(null);
    loadData();
  }

  async function deleteExpense(id) {
    await api(`/api/expenses/${id}`, { method: "DELETE" });
    loadData();
  }

  async function quickAdd(preset) {
    await saveExpense({ ...preset, date: todayInput() });
  }

  async function saveBudget(payload) {
    const saved = await api("/api/budget", { method: "POST", body: JSON.stringify(payload) });
    setBudget(saved);
    loadData();
  }

  async function exportCsv() {
    const response = await fetch(`${API_URL}/api/dashboard/export`, {
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "campus-expenses.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  const totals = dashboard?.totals || {};
  const alerts = dashboard?.alerts || {};

  return (
    <main className="dashboard">
      {offline && (
        <div className="notice">
          <WifiOff size={17} /> Showing cached data while offline.
        </div>
      )}
      {error && !dashboard && <p className="error">{error}</p>}
      <section className="stats-grid">
        <StatCard title="Total Balance" value={totals.totalBalance} tone="green" />
        <StatCard title="Total Expenses" value={totals.totalExpenses} tone="orange" />
        <StatCard title="Remaining Budget" value={totals.remainingBudget} tone="blue" />
      </section>
      <section className="summary-strip">
        <div>
          <span>Budget used</span>
          <strong>{totals.budgetUsedPercent || 0}%</strong>
        </div>
        <div>
          <span>Daily suggestion</span>
          <strong>{formatMoney(totals.dailySuggestion)}</strong>
        </div>
        <button className="ghost" onClick={exportCsv}>
          <Download size={16} /> Export CSV
        </button>
      </section>
      {(alerts.nearingBudget || alerts.lowBalance) && (
        <section className="alert-box">
          <AlertTriangle size={18} />
          <span>{alerts.lowBalance ? "Low balance alert: slow down spending this week." : "You are nearing your monthly budget limit."}</span>
        </section>
      )}
      <div className="main-grid">
        <div className="left-stack">
          <QuickAdd onAdd={quickAdd} />
          <ExpenseForm editing={editing} onCancel={() => setEditing(null)} onSubmit={saveExpense} />
          <ExpenseList expenses={expenses} onEdit={setEditing} onDelete={deleteExpense} />
        </div>
        <aside className="right-stack">
          <BudgetPanel budget={budget} onSave={saveBudget} />
          <section className="panel split-panel">
            <h2>Friend Splits</h2>
            {(dashboard?.unpaidSplits || []).length === 0 && <p>No pending splits yet.</p>}
            {(dashboard?.unpaidSplits || []).map((split) => (
              <div className="split-row" key={`${split.expenseId}-${split.friendName}`}>
                <span>{split.friendName}</span>
                <strong>{formatMoney(split.amount)}</strong>
              </div>
            ))}
          </section>
        </aside>
      </div>
      <Charts categoryTotals={dashboard?.categoryTotals || []} monthlyTrend={dashboard?.monthlyTrend || []} />
    </main>
  );
}

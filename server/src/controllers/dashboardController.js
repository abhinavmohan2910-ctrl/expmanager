import Budget from "../models/Budget.js";
import Expense from "../models/Expense.js";
import { currentMonthKey, daysLeftInMonth, monthRange } from "../utils/dates.js";

function sum(items, key) {
  return items.reduce((total, item) => total + Number(item[key] || 0), 0);
}

export async function getDashboard(req, res) {
  const month = req.query.month || currentMonthKey();
  const { start, end } = monthRange(month);

  const [expenses, budget] = await Promise.all([
    Expense.find({ user: req.user._id, date: { $gte: start, $lt: end } }).sort({ date: -1 }),
    Budget.findOne({ user: req.user._id, month })
  ]);

  const budgetAmount = budget?.amount || 0;
  const openingBalance = budget?.openingBalance || budgetAmount;
  const totalExpenses = sum(expenses, "amount");
  const remainingBudget = Math.max(0, budgetAmount - totalExpenses);
  const totalBalance = Math.max(0, openingBalance - totalExpenses);
  const budgetUsedPercent = budgetAmount ? Math.round((totalExpenses / budgetAmount) * 100) : 0;
  const dailySuggestion = Math.floor(remainingBudget / daysLeftInMonth());

  // Keep chart data simple for the frontend: one total for every supported category.
  const categoryTotals = ["Food", "Travel", "Shopping", "Rent", "Others"].map((category) => ({
    category,
    amount: sum(expenses.filter((expense) => expense.category === category), "amount")
  }));

  // Aggregate all-time expenses by month, then show the most recent 12 months in order.
  const monthlyTrend = await Expense.aggregate([
    { $match: { user: req.user._id } },
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m", date: "$date" } },
        total: { $sum: "$amount" }
      }
    },
    { $sort: { _id: -1 } },
    { $limit: 12 }
  ]);

  const unpaidSplits = expenses.flatMap((expense) =>
    expense.splitWith
      .filter((split) => !split.paid)
      .map((split) => ({
        expenseId: expense._id,
        description: expense.description || expense.category,
        friendName: split.friendName,
        amount: split.amount
      }))
  );

  res.json({
    month,
    totals: {
      totalBalance,
      totalExpenses,
      remainingBudget,
      budgetAmount,
      budgetUsedPercent,
      dailySuggestion
    },
    alerts: {
      nearingBudget: budgetAmount > 0 && budgetUsedPercent >= 80,
      lowBalance: openingBalance > 0 && totalBalance <= Math.max(500, budgetAmount * 0.1)
    },
    categoryTotals,
    monthlyTrend: monthlyTrend.reverse().map((item) => ({ month: item._id, total: item.total })),
    recentExpenses: expenses.slice(0, 8),
    unpaidSplits
  });
}

export async function exportCsv(req, res) {
  const expenses = await Expense.find({ user: req.user._id }).sort({ date: -1 });
  const rows = [
    ["Date", "Amount", "Category", "Description", "Split Friends"],
    ...expenses.map((expense) => [
      expense.date.toISOString().slice(0, 10),
      expense.amount,
      expense.category,
      `"${(expense.description || "").replaceAll('"', '""')}"`,
      `"${expense.splitWith.map((split) => `${split.friendName}: ${split.amount}`).join("; ")}"`
    ])
  ];

  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=expenses.csv");
  res.send(rows.map((row) => row.join(",")).join("\n"));
}

import Expense from "../models/Expense.js";

const allowedCategories = ["Food", "Travel", "Shopping", "Rent", "Others"];

function expensePayload(body) {
  const { amount, category, description, date, splitWith, isQuickAdd } = body;
  // Whitelist editable fields so a request cannot change ownership or internal metadata.
  return Object.fromEntries(
    Object.entries({ amount, category, description, date, splitWith, isQuickAdd }).filter(
      ([, value]) => value !== undefined
    )
  );
}

export async function listExpenses(req, res) {
  const expenses = await Expense.find({ user: req.user._id }).sort({ date: -1 });
  res.json(expenses);
}

export async function createExpense(req, res) {
  try {
    const { amount, category, description, date, splitWith, isQuickAdd } = req.body;

    if (!amount || !allowedCategories.includes(category)) {
      return res.status(400).json({ message: "Valid amount and category are required" });
    }

    const expense = await Expense.create({
      user: req.user._id,
      amount,
      category,
      description,
      date,
      splitWith,
      isQuickAdd
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: "Could not create expense" });
  }
}

export async function updateExpense(req, res) {
  try {
    const expense = await Expense.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      expensePayload(req.body),
      { new: true, runValidators: true }
    );

    if (!expense) return res.status(404).json({ message: "Expense not found" });
    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: "Could not update expense" });
  }
}

export async function deleteExpense(req, res) {
  const expense = await Expense.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!expense) return res.status(404).json({ message: "Expense not found" });
  res.json({ message: "Expense deleted" });
}

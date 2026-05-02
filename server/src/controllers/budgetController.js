import Budget from "../models/Budget.js";
import { currentMonthKey } from "../utils/dates.js";

export async function getBudget(req, res) {
  const month = req.query.month || currentMonthKey();
  const budget = await Budget.findOne({ user: req.user._id, month });
  res.json(budget || { month, amount: 0, openingBalance: 0 });
}

export async function setBudget(req, res) {
  try {
    const month = req.body.month || currentMonthKey();
    const amount = Number(req.body.amount);
    const openingBalance = Number(req.body.openingBalance || 0);

    if (Number.isNaN(amount) || amount < 0) {
      return res.status(400).json({ message: "Budget amount must be a positive number" });
    }

    const budget = await Budget.findOneAndUpdate(
      { user: req.user._id, month },
      { amount, openingBalance },
      { new: true, upsert: true, runValidators: true }
    );

    res.json(budget);
  } catch (error) {
    res.status(500).json({ message: "Could not save budget" });
  }
}

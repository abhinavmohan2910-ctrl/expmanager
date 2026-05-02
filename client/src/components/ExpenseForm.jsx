import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { todayInput } from "../utils/money.js";

const emptyForm = {
  amount: "",
  category: "Food",
  description: "",
  date: todayInput(),
  friendNames: "",
  splitAmount: ""
};

export default function ExpenseForm({ editing, onCancel, onSubmit }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editing) {
      const firstSplit = editing.splitWith?.[0] || {};
      setForm({
        amount: editing.amount,
        category: editing.category,
        description: editing.description,
        date: editing.date?.slice(0, 10),
        friendNames: editing.splitWith?.map((split) => split.friendName).join(", ") || "",
        splitAmount: firstSplit.amount || ""
      });
    }
  }, [editing]);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function submit(event) {
    event.preventDefault();
    const splitWith = form.friendNames
      ? form.friendNames
          .split(",")
          .map((name) => name.trim())
          .filter(Boolean)
          .map((friendName) => ({ friendName, amount: Number(form.splitAmount || 0) }))
      : [];

    onSubmit({
      amount: Number(form.amount),
      category: form.category,
      description: form.description,
      date: form.date,
      splitWith
    });

    if (!editing) setForm(emptyForm);
  }

  return (
    <form className="panel expense-form" onSubmit={submit}>
      <div className="section-title">
        <h2>{editing ? "Edit Expense" : "Add Expense"}</h2>
        {editing && <button type="button" className="ghost" onClick={onCancel}>Cancel</button>}
      </div>
      <div className="form-grid">
        <label>
          Amount
          <input type="number" min="1" value={form.amount} onChange={(event) => update("amount", event.target.value)} required />
        </label>
        <label>
          Category
          <select value={form.category} onChange={(event) => update("category", event.target.value)}>
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Rent</option>
            <option>Others</option>
          </select>
        </label>
        <label>
          Date
          <input type="date" value={form.date} onChange={(event) => update("date", event.target.value)} required />
        </label>
        <label>
          Friends
          <input value={form.friendNames} onChange={(event) => update("friendNames", event.target.value)} placeholder="Asha, Rohan" />
        </label>
        <label>
          Each owes
          <input type="number" min="0" value={form.splitAmount} onChange={(event) => update("splitAmount", event.target.value)} placeholder="0" />
        </label>
        <label className="wide">
          Description
          <input value={form.description} onChange={(event) => update("description", event.target.value)} placeholder="Mess lunch, metro card, books..." />
        </label>
      </div>
      <button className="primary">
        <Plus size={17} /> {editing ? "Update expense" : "Add expense"}
      </button>
    </form>
  );
}

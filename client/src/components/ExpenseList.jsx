import { Edit2, Trash2 } from "lucide-react";
import { formatMoney } from "../utils/money.js";

export default function ExpenseList({ expenses, onEdit, onDelete }) {
  return (
    <section className="panel expense-list">
      <div className="section-title">
        <h2>Recent Expenses</h2>
        <span>{expenses.length} items</span>
      </div>
      <div className="table">
        {expenses.map((expense) => (
          <article className="expense-row" key={expense._id}>
            <div>
              <strong>{expense.description || expense.category}</strong>
              <span>{expense.category} - {new Date(expense.date).toLocaleDateString()}</span>
              {expense.splitWith?.length > 0 && <small>Split with {expense.splitWith.map((split) => split.friendName).join(", ")}</small>}
            </div>
            <b>{formatMoney(expense.amount)}</b>
            <button className="icon-button" onClick={() => onEdit(expense)} title="Edit expense">
              <Edit2 size={16} />
            </button>
            <button className="icon-button danger" onClick={() => onDelete(expense._id)} title="Delete expense">
              <Trash2 size={16} />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

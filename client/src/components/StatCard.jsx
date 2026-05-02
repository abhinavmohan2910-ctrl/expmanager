import { formatMoney } from "../utils/money.js";

export default function StatCard({ title, value, tone }) {
  return (
    <article className={`stat-card ${tone || ""}`}>
      <span>{title}</span>
      <strong>{formatMoney(value)}</strong>
    </article>
  );
}

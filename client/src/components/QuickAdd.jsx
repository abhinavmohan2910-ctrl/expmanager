import { Coffee, Bus, ShoppingBag } from "lucide-react";
import { formatMoney } from "../utils/money.js";

const presets = [
  { label: "Snack", amount: 80, category: "Food", icon: Coffee },
  { label: "Ride", amount: 120, category: "Travel", icon: Bus },
  { label: "Supplies", amount: 250, category: "Shopping", icon: ShoppingBag }
];

export default function QuickAdd({ onAdd }) {
  return (
    <section className="panel quick-add">
      <div>
        <h2>Quick Entry</h2>
        <p>One tap for common campus spending.</p>
      </div>
      <div className="quick-actions">
        {presets.map((preset) => {
          const Icon = preset.icon;
          return (
            <button key={preset.label} onClick={() => onAdd({ ...preset, description: preset.label, isQuickAdd: true })}>
              <Icon size={18} />
              <span>{preset.label}</span>
              <strong>{formatMoney(preset.amount)}</strong>
            </button>
          );
        })}
      </div>
    </section>
  );
}

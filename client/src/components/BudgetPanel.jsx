import { Save } from "lucide-react";
import { useEffect, useState } from "react";

export default function BudgetPanel({ budget, onSave }) {
  const [amount, setAmount] = useState("");
  const [openingBalance, setOpeningBalance] = useState("");

  useEffect(() => {
    setAmount(budget?.amount || "");
    setOpeningBalance(budget?.openingBalance || "");
  }, [budget]);

  function submit(event) {
    event.preventDefault();
    onSave({ amount: Number(amount), openingBalance: Number(openingBalance || amount || 0) });
  }

  return (
    <form className="panel budget-panel" onSubmit={submit}>
      <div>
        <h2>Monthly Budget</h2>
        <p>Set the amount you want this month to respect.</p>
      </div>
      <label>
        Budget
        <input type="number" min="0" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="15000" required />
      </label>
      <label>
        Opening balance
        <input type="number" min="0" value={openingBalance} onChange={(event) => setOpeningBalance(event.target.value)} placeholder="18000" />
      </label>
      <button className="primary">
        <Save size={17} /> Save
      </button>
    </form>
  );
}

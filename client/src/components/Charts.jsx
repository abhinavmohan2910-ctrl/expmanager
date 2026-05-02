import {
  Area,
  AreaChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const colors = ["#14b8a6", "#f97316", "#6366f1", "#ef4444", "#84cc16"];

export default function Charts({ categoryTotals, monthlyTrend }) {
  const categoryData = categoryTotals.filter((item) => item.amount > 0);

  return (
    <section className="charts-grid">
      <div className="panel chart-panel">
        <h2>Category Spending</h2>
        <ResponsiveContainer width="100%" height={230}>
          <PieChart>
            <Pie data={categoryData} dataKey="amount" nameKey="category" innerRadius={58} outerRadius={88} paddingAngle={4}>
              {categoryData.map((entry, index) => <Cell key={entry.category} fill={colors[index % colors.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="panel chart-panel">
        <h2>Monthly Trend</h2>
        <ResponsiveContainer width="100%" height={230}>
          <AreaChart data={monthlyTrend}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="total" stroke="#14b8a6" fill="#14b8a6" fillOpacity={0.25} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export function currentMonthKey(date = new Date()) {
  return date.toISOString().slice(0, 7);
}

export function monthRange(monthKey = currentMonthKey()) {
  const [year, month] = monthKey.split("-").map(Number);
  const start = new Date(Date.UTC(year, month - 1, 1));
  const end = new Date(Date.UTC(year, month, 1));
  return { start, end };
}

export function daysLeftInMonth(date = new Date()) {
  const end = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  return Math.max(1, end.getDate() - date.getDate() + 1);
}

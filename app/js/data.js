// HomeLedger seed data — the Marlowe household's real November 2026 books.
// All figures are the household's own. Amounts in USD; expenses are negative.

export const HOUSEHOLD = {
  name: "The Marlowe Household",
  members: "Maya & Jordan Marlowe, Ella (9) and Noah (6)",
  monthIncome: 6850,
};

export const CATEGORIES = [
  { id: "housing", label: "Housing", color: "#1e4d3b" },
  { id: "groceries", label: "Groceries", color: "#7ba05b" },
  { id: "utilities", label: "Utilities", color: "#5b8a8a" },
  { id: "transport", label: "Transport", color: "#d9a441" },
  { id: "dining", label: "Dining out", color: "#c96f3f" },
  { id: "entertainment", label: "Entertainment", color: "#8a6fb8" },
  { id: "health", label: "Health", color: "#4a7fb5" },
  { id: "kids", label: "Kids & school", color: "#c25b7a" },
  { id: "subscriptions", label: "Subscriptions", color: "#6b7a70" },
  { id: "clothing", label: "Clothing", color: "#a08552" },
  { id: "home", label: "Home & garden", color: "#5f8a4d" },
  { id: "personal", label: "Personal", color: "#b0893c" },
  { id: "income", label: "Income", color: "#1e4d3b" },
  { id: "savings", label: "Savings", color: "#2e7d5b" },
];

export const BUDGETS = [
  { category: "housing", limit: 2000 },
  { category: "groceries", limit: 850 },
  { category: "utilities", limit: 420 },
  { category: "transport", limit: 420 },
  { category: "dining", limit: 320 },
  { category: "entertainment", limit: 150 },
  { category: "health", limit: 200 },
  { category: "kids", limit: 300 },
  { category: "subscriptions", limit: 60 },
  { category: "clothing", limit: 150 },
  { category: "home", limit: 120 },
  { category: "personal", limit: 120 },
];

// id, date (YYYY-MM-DD), description, category, amount
export const SEED_TRANSACTIONS = [
  { id: "t01", date: "2026-11-01", desc: "Rent — Marlowe House, Nov", category: "housing", amount: -1850 },
  { id: "t02", date: "2026-11-01", desc: "Metro passes (2 adults)", category: "transport", amount: -68 },
  { id: "t03", date: "2026-11-01", desc: "Gym membership — CityFit", category: "personal", amount: -45 },
  { id: "t04", date: "2026-11-02", desc: "GreenMart weekly shop", category: "groceries", amount: -212.4 },
  { id: "t05", date: "2026-11-02", desc: "Music streaming", category: "subscriptions", amount: -10.99 },
  { id: "t06", date: "2026-11-03", desc: "Paycheck — Maya (Design Lead)", category: "income", amount: 4200 },
  { id: "t07", date: "2026-11-03", desc: "School lunches — Ella & Noah", category: "kids", amount: -120 },
  { id: "t08", date: "2026-11-04", desc: "Fuel — Shell, Jordan's car", category: "transport", amount: -52 },
  { id: "t09", date: "2026-11-05", desc: "Internet — Fiber 500", category: "utilities", amount: -79 },
  { id: "t10", date: "2026-11-06", desc: "Cloud storage 200 GB", category: "subscriptions", amount: -2.99 },
  { id: "t11", date: "2026-11-06", desc: "Pizza night — Tony's", category: "dining", amount: -64.5 },
  { id: "t12", date: "2026-11-07", desc: "Movie night — cinema, 4 tickets", category: "entertainment", amount: -34 },
  { id: "t13", date: "2026-11-08", desc: "Haircut — Maya", category: "personal", amount: -38 },
  { id: "t14", date: "2026-11-08", desc: "Home insurance — monthly", category: "housing", amount: -96 },
  { id: "t15", date: "2026-11-09", desc: "GreenMart weekly shop", category: "groceries", amount: -168.75 },
  { id: "t16", date: "2026-11-09", desc: "News subscription", category: "subscriptions", amount: -12 },
  { id: "t17", date: "2026-11-10", desc: "Phone — family plan", category: "utilities", amount: -110 },
  { id: "t18", date: "2026-11-10", desc: "Soccer fees — Noah, winter term", category: "kids", amount: -85 },
  { id: "t19", date: "2026-11-11", desc: "Pharmacy — Noah's inhaler", category: "health", amount: -42.15 },
  { id: "t20", date: "2026-11-12", desc: "Electric — City Power", category: "utilities", amount: -138.2 },
  { id: "t21", date: "2026-11-13", desc: "Lunch out — Maya & Jordan", category: "dining", amount: -38.25 },
  { id: "t22", date: "2026-11-14", desc: "Kids' winter coats (2)", category: "clothing", amount: -132 },
  { id: "t23", date: "2026-11-14", desc: "Streaming — movies", category: "entertainment", amount: -15.99 },
  { id: "t24", date: "2026-11-15", desc: "Fuel — Shell, Maya's car", category: "transport", amount: -48.6 },
  { id: "t25", date: "2026-11-16", desc: "GreenMart weekly shop", category: "groceries", amount: -194.2 },
  { id: "t26", date: "2026-11-16", desc: "LED bulbs & garden tools", category: "home", amount: -47.6 },
  { id: "t27", date: "2026-11-17", desc: "Paycheck — Jordan (RN, night shift)", category: "income", amount: 2650 },
  { id: "t28", date: "2026-11-17", desc: "School books — Ella", category: "kids", amount: -46.9 },
  { id: "t29", date: "2026-11-18", desc: "Water — City Water", category: "utilities", amount: -58.4 },
  { id: "t30", date: "2026-11-19", desc: "Dentist copay — Jordan", category: "health", amount: -75 },
  { id: "t31", date: "2026-11-20", desc: "Dinner — The Corner Bistro", category: "dining", amount: -82.1 },
  { id: "t32", date: "2026-11-20", desc: "Savings interest — credit union", category: "income", amount: 18.4 },
  { id: "t33", date: "2026-11-21", desc: "Car service — oil & brakes", category: "transport", amount: -189 },
  { id: "t34", date: "2026-11-22", desc: "Board game — Family Game Night", category: "entertainment", amount: -28 },
  { id: "t35", date: "2026-11-23", desc: "GreenMart weekly shop", category: "groceries", amount: -141.55 },
  { id: "t36", date: "2026-11-25", desc: "Takeaway — Thai, Friday", category: "dining", amount: -27.8 },
  { id: "t37", date: "2026-11-27", desc: "GreenMart — Thanksgiving shop", category: "groceries", amount: -86.3 },
  // October, for the month switcher and the trend chart.
  { id: "o01", date: "2026-10-01", desc: "Rent — Marlowe House, Oct", category: "housing", amount: -1850 },
  { id: "o02", date: "2026-10-03", desc: "Paycheck — Maya (Design Lead)", category: "income", amount: 4200 },
  { id: "o03", date: "2026-10-05", desc: "GreenMart weekly shop", category: "groceries", amount: -198.1 },
  { id: "o04", date: "2026-10-09", desc: "Electric — City Power", category: "utilities", amount: -121.5 },
  { id: "o05", date: "2026-10-12", desc: "GreenMart weekly shop", category: "groceries", amount: -176.4 },
  { id: "o06", date: "2026-10-14", desc: "Dinner — The Corner Bistro", category: "dining", amount: -74.2 },
  { id: "o07", date: "2026-10-17", desc: "Paycheck — Jordan (RN, night shift)", category: "income", amount: 2650 },
  { id: "o08", date: "2026-10-19", desc: "GreenMart weekly shop", category: "groceries", amount: -205.6 },
  { id: "o09", date: "2026-10-21", desc: "Car insurance — 6-month premium share", category: "transport", amount: -212 },
  { id: "o10", date: "2026-10-24", desc: "Kids' shoes — Ella", category: "clothing", amount: -89 },
  { id: "o11", date: "2026-10-26", desc: "GreenMart weekly shop", category: "groceries", amount: -164.85 },
  { id: "o12", date: "2026-10-28", desc: "Dentist check-up — Ella", category: "health", amount: -60 },
];

export const SEED_GOALS = [
  { id: "g1", name: "Emergency fund", note: "Six months of essentials, for the unexpected.", target: 10000, saved: 6400 },
  { id: "g2", name: "Family vacation — Bali", note: "Flights and a week by the sea, next summer.", target: 3500, saved: 1850 },
  { id: "g3", name: "New roof", note: "The roofer quoted $8,000. Saving a little each month.", target: 8000, saved: 2200 },
  { id: "g4", name: "College fund — Ella & Noah", note: "A slow, steady pot for both kids.", target: 25000, saved: 9750 },
];

// Recurring monthly bills. paid: whether this month's bill is settled.
export const SEED_BILLS = [
  { id: "b1", name: "Rent", amount: 1850, dueDay: 1, paid: true },
  { id: "b2", name: "Internet — Fiber 500", amount: 79, dueDay: 5, paid: true },
  { id: "b3", name: "Home insurance", amount: 96, dueDay: 8, paid: true },
  { id: "b4", name: "Phone — family plan", amount: 110, dueDay: 10, paid: true },
  { id: "b5", name: "Electric — City Power", amount: 138.2, dueDay: 12, paid: true },
  { id: "b6", name: "Streaming — movies", amount: 15.99, dueDay: 14, paid: true },
  { id: "b7", name: "Water — City Water", amount: 58.4, dueDay: 18, paid: true },
  { id: "b8", name: "Car insurance", amount: 212, dueDay: 25, paid: false },
  { id: "b9", name: "Gym — CityFit", amount: 45, dueDay: 1, paid: true },
];

// Monthly income / spending for the trend chart (Jun–Oct actuals; Nov is computed live).
export const MONTHLY_TOTALS = [
  { month: "2026-06", income: 6850, spent: 5120 },
  { month: "2026-07", income: 6850, spent: 5480 },
  { month: "2026-08", income: 6975, spent: 5910 },
  { month: "2026-09", income: 6850, spent: 5230 },
  { month: "2026-10", income: 6892, spent: 5315 },
];

export const CURRENT_MONTH = "2026-11";

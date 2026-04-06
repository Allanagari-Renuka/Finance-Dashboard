export const mockTransactions = [
  { id: 1, date: "2026-04-01", amount: 5000, category: "Salary", type: "income", description: "Monthly paycheck" },
  { id: 2, date: "2026-04-02", amount: 120, category: "Food", type: "expense", description: "Grocery shopping" },
  { id: 3, date: "2026-04-03", amount: 45, category: "Travel", type: "expense", description: "Uber ride" },
  { id: 4, date: "2026-04-03", amount: 200, category: "Shopping", type: "expense", description: "New shoes" },
  { id: 5, date: "2026-04-04", amount: 1500, category: "Freelance", type: "income", description: "Web project" },
  { id: 6, date: "2026-04-05", amount: 90, category: "Bills", type: "expense", description: "Electricity bill" },
  { id: 7, date: "2026-04-05", amount: 60, category: "Food", type: "expense", description: "Dinner out" },
  { id: 8, date: "2026-03-25", amount: 4800, category: "Salary", type: "income", description: "Previous paycheck" },
  { id: 9, date: "2026-03-28", amount: 300, category: "Food", type: "expense", description: "Bulk groceries" },
  { id: 10, date: "2026-03-30", amount: 150, category: "Bills", type: "expense", description: "Internet bill" },
];

export const balanceTrendData = [
  { month: "Jan", balance: 4200 },
  { month: "Feb", balance: 5100 },
  { month: "Mar", balance: 4800 },
  { month: "Apr", balance: 5600 },
];

export const categoryColors = {
  Food: "#10b981",
  Travel: "#3b82f6",
  Shopping: "#f59e0b",
  Bills: "#ef4444",
  Salary: "#6366f1",
  Freelance: "#8b5cf6",
};

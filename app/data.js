// Sample household data for the Alvarez family, November 2026.
// Everything here is made-up demo data that ships with the site so every
// screen has real figures on first load. The app copies it into localStorage
// on first run and the user can edit, add and delete from there.

export const HOUSEHOLD = {
  name: "The Alvarez Household",
  month: "November 2026",
  currency: "USD",
  members: ["Maya", "Daniel", "Sofia (9)", "Leo (6)"],
};

export const INCOME = [
  { id: "inc-1", source: "Maya — salary (teacher)", amount: 4200, day: 1 },
  { id: "inc-2", source: "Daniel — salary (electrician)", amount: 2650, day: 15 },
];

export const CATEGORIES = [
  { id: "housing", name: "Housing", budget: 1850, color: "#7c5cbf", icon: "⌂" },
  { id: "groceries", name: "Groceries", budget: 750, color: "#3d9b6d", icon: "◍" },
  { id: "transport", name: "Transport", budget: 420, color: "#2f7fb8", icon: "➤" },
  { id: "kids", name: "Kids & school", budget: 380, color: "#e08a3c", icon: "✎" },
  { id: "utilities", name: "Utilities", budget: 320, color: "#c95d6a", icon: "☀" },
  { id: "health", name: "Health", budget: 260, color: "#4ba3a3", icon: "+" },
  { id: "dining", name: "Dining out", budget: 240, color: "#b8549e", icon: "☕" },
  { id: "misc", name: "Everyday misc", budget: 200, color: "#8a8f98", icon: "○" },
  { id: "entertainment", name: "Entertainment", budget: 150, color: "#d9a441", icon: "♪" },
  { id: "clothing", name: "Clothing", budget: 120, color: "#6b7fd7", icon: "✂" },
  { id: "savings", name: "Savings transfer", budget: 900, color: "#2e7d5b", icon: "⬢" },
];

export const TRANSACTIONS = [
  { id: "t01", date: "2026-11-01", desc: "Mortgage payment", category: "housing", amount: 1850 },
  { id: "t02", date: "2026-11-01", desc: "GreenMart weekly shop", category: "groceries", amount: 132.40 },
  { id: "t03", date: "2026-11-02", desc: "Fuel — Shell station", category: "transport", amount: 48.20 },
  { id: "t04", date: "2026-11-03", desc: "School lunch money — Sofia", category: "kids", amount: 45.00 },
  { id: "t05", date: "2026-11-04", desc: "GreenMart weekly shop", category: "groceries", amount: 118.75 },
  { id: "t06", date: "2026-11-05", desc: "StreamFlix subscription", category: "entertainment", amount: 17.99 },
  { id: "t07", date: "2026-11-06", desc: "Pizza night — Tony's", category: "dining", amount: 34.50 },
  { id: "t08", date: "2026-11-07", desc: "Pharmacy — cold medicine", category: "health", amount: 28.60 },
  { id: "t09", date: "2026-11-08", desc: "GreenMart weekly shop", category: "groceries", amount: 141.90 },
  { id: "t10", date: "2026-11-09", desc: "Bus passes — both kids", category: "transport", amount: 56.00 },
  { id: "t11", date: "2026-11-10", desc: "Dentist check-up — Leo", category: "health", amount: 85.00 },
  { id: "t12", date: "2026-11-11", desc: "Electricity bill — City Power", category: "utilities", amount: 186.30 },
  { id: "t13", date: "2026-11-12", desc: "Kids' winter coats", category: "clothing", amount: 96.40 },
  { id: "t14", date: "2026-11-13", desc: "Takeaway — Noodle House", category: "dining", amount: 41.20 },
  { id: "t15", date: "2026-11-14", desc: "GreenMart weekly shop", category: "groceries", amount: 126.55 },
  { id: "t16", date: "2026-11-15", desc: "Internet — FiberNet", category: "utilities", amount: 79.00 },
  { id: "t17", date: "2026-11-16", desc: "Savings transfer", category: "savings", amount: 900.00 },
  { id: "t18", date: "2026-11-17", desc: "Fuel — Shell station", category: "transport", amount: 52.10 },
  { id: "t19", date: "2026-11-18", desc: "Water bill — City Water", category: "utilities", amount: 64.20 },
  { id: "t20", date: "2026-11-19", desc: "Sofia's piano lesson", category: "kids", amount: 60.00 },
  { id: "t21", date: "2026-11-20", desc: "Cinema — family film night", category: "entertainment", amount: 38.00 },
  { id: "t22", date: "2026-11-21", desc: "GreenMart weekly shop", category: "groceries", amount: 109.80 },
  { id: "t23", date: "2026-11-22", desc: "Car insurance — monthly", category: "transport", amount: 132.00 },
  { id: "t24", date: "2026-11-23", desc: "Birthday gift — Grandma", category: "misc", amount: 42.00 },
  { id: "t25", date: "2026-11-24", desc: "Lunch out — Maya & Daniel", category: "dining", amount: 28.75 },
  { id: "t26", date: "2026-11-25", desc: "Phone bill — MobileCo", category: "utilities", amount: 95.00 },
  { id: "t27", date: "2026-11-26", desc: "Leo's school trip", category: "kids", amount: 35.00 },
  { id: "t28", date: "2026-11-26", desc: "Household bits — Corner Store", category: "misc", amount: 23.45 },
];

export const GOALS = [
  { id: "g1", name: "Emergency fund", target: 12000, saved: 8400, note: "6 months of essentials" },
  { id: "g2", name: "Family summer holiday", target: 3500, saved: 1950, note: "Seaside cottage, July 2027" },
  { id: "g3", name: "Replace the old car", target: 9000, saved: 2300, note: "Saving $250 a month" },
];

export const BILLS = [
  { id: "b1", name: "Mortgage", amount: 1850, due: "2026-11-01", paid: true },
  { id: "b2", name: "StreamFlix", amount: 17.99, due: "2026-11-05", paid: true },
  { id: "b3", name: "Electricity — City Power", amount: 186.30, due: "2026-11-12", paid: true },
  { id: "b4", name: "Internet — FiberNet", amount: 79.00, due: "2026-11-15", paid: true },
  { id: "b5", name: "Water — City Water", amount: 64.20, due: "2026-11-18", paid: true },
  { id: "b6", name: "Car insurance", amount: 132.00, due: "2026-11-22", paid: true },
  { id: "b7", name: "Phone — MobileCo", amount: 95.00, due: "2026-11-25", paid: true },
  { id: "b8", name: "Gym membership", amount: 45.00, due: "2026-11-28", paid: false },
  { id: "b9", name: "Home insurance", amount: 88.00, due: "2026-11-30", paid: false },
];

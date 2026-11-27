// Hearth & Ledger — the household's own figures for November 2026.
// Every total on the site is computed from these two tables, so the
// dashboard, the budget page and the transaction list can never disagree.
// Amounts are US dollars. Category "actual" = sum of its transactions.

export const HOUSEHOLD = {
  name: 'The Alvarez Household',
  month: 'November 2026',
  members: ['Maya', 'Daniel', 'Sofia (9)', 'Leo (6)'],
  currency: 'USD',
};

// Money in, November 2026: 4,200 + 2,300 + 250 = 6,750.
export const INCOME = [
  { date: 'Nov 1', source: "Maya's salary — school district", amount: 4200.0 },
  { date: 'Nov 1', source: "Daniel's salary — transit authority", amount: 2300.0 },
  { date: 'Nov 15', source: 'Weekend tutoring (Maya)', amount: 250.0 },
];

// Planned budget per category. "actual" is never typed here — app.js sums
// the transactions below, so a category can only be over or under by real
// spending. Planned total = 5,650.
export const BUDGET = [
  { id: 'housing', label: 'Housing — rent', planned: 1850, note: 'Fixed lease, due 1st' },
  { id: 'groceries', label: 'Groceries', planned: 720, note: '4 weekly shops' },
  { id: 'utilities', label: 'Utilities', planned: 310, note: 'Power, water, internet, gas' },
  { id: 'transport', label: 'Transport', planned: 420, note: 'Fuel + metro passes' },
  { id: 'dining', label: 'Dining out', planned: 260, note: '2 family meals out / week' },
  { id: 'kids', label: 'Kids & school', planned: 480, note: 'Lunch, supplies, piano' },
  { id: 'health', label: 'Health', planned: 230, note: 'Pharmacy, dentist, vitamins' },
  { id: 'entertainment', label: 'Entertainment', planned: 180, note: 'Streaming, movies, games' },
  { id: 'clothing', label: 'Clothing', planned: 150, note: 'Winter jackets for the kids' },
  { id: 'savings', label: 'Savings transfer', planned: 900, note: 'Auto-transfer on payday' },
  { id: 'misc', label: 'Miscellaneous', planned: 150, note: 'Small household odds & ends' },
];

// Every dollar out in November. Per-category sums (checked by hand):
// housing 1,850 · groceries 684.00 · utilities 296.00 · transport 438.00
// dining 291.00 · kids 455.00 · health 187.00 · entertainment 164.00
// clothing 96.00 · savings 900.00 · misc 132.00 — total spent 5,493.00.
export const TRANSACTIONS = [
  { date: 'Nov 1', category: 'housing', desc: 'Monthly rent — Maple Court Apt 4B', amount: 1850.0 },
  { date: 'Nov 1', category: 'savings', desc: 'Auto-transfer to emergency fund', amount: 900.0 },
  { date: 'Nov 2', category: 'transport', desc: 'Fuel — Shell, 14.2 gal', amount: 58.0 },
  { date: 'Nov 3', category: 'groceries', desc: 'Weekly shop — GreenMart', amount: 212.4 },
  { date: 'Nov 4', category: 'dining', desc: 'Family dinner — Taqueria Luna', amount: 42.8 },
  { date: 'Nov 5', category: 'utilities', desc: 'Electric bill — City Power', amount: 128.4 },
  { date: 'Nov 5', category: 'misc', desc: 'Light bulbs + batteries', amount: 28.4 },
  { date: 'Nov 6', category: 'kids', desc: 'School lunch — November, 2 kids', amount: 145.0 },
  { date: 'Nov 7', category: 'health', desc: 'Pharmacy — prescriptions', amount: 42.3 },
  { date: 'Nov 8', category: 'utilities', desc: 'Water bill', amount: 46.2 },
  { date: 'Nov 9', category: 'transport', desc: 'Fuel — Shell, 15.1 gal', amount: 61.5 },
  { date: 'Nov 9', category: 'entertainment', desc: 'Streaming — November', amount: 15.99 },
  { date: 'Nov 10', category: 'groceries', desc: 'Weekly shop — GreenMart', amount: 168.75 },
  { date: 'Nov 10', category: 'clothing', desc: 'Winter jackets — Sofia & Leo', amount: 96.0 },
  { date: 'Nov 11', category: 'dining', desc: 'Pizza night — delivery', amount: 68.4 },
  { date: 'Nov 12', category: 'utilities', desc: 'Internet — 300 Mbps', amount: 89.0 },
  { date: 'Nov 12', category: 'entertainment', desc: 'Movie night — cinema, 4 tickets', amount: 48.0 },
  { date: 'Nov 13', category: 'kids', desc: 'School supplies — notebooks, pens', amount: 86.5 },
  { date: 'Nov 14', category: 'transport', desc: 'Metro passes — Daniel, monthly', amount: 120.0 },
  { date: 'Nov 15', category: 'dining', desc: 'Lunch out — Saturday', amount: 54.25 },
  { date: 'Nov 16', category: 'transport', desc: 'Fuel — Shell, 13.4 gal', amount: 54.25 },
  { date: 'Nov 17', category: 'groceries', desc: 'Weekly shop — GreenMart', amount: 189.3 },
  { date: 'Nov 17', category: 'misc', desc: 'Curtain rod + hooks', amount: 64.1 },
  { date: 'Nov 18', category: 'health', desc: 'Dentist — Leo check-up', amount: 118.0 },
  { date: 'Nov 19', category: 'kids', desc: 'Piano lessons — Sofia, November', amount: 160.0 },
  { date: 'Nov 20', category: 'utilities', desc: 'Gas bill', amount: 32.4 },
  { date: 'Nov 21', category: 'dining', desc: 'Family dinner — Pho House', amount: 73.9 },
  { date: 'Nov 22', category: 'kids', desc: 'School field trip — science museum', amount: 63.5 },
  { date: 'Nov 23', category: 'transport', desc: 'Fuel — Shell, 15.5 gal', amount: 62.75 },
  { date: 'Nov 23', category: 'entertainment', desc: 'Board game — Catan Jr.', amount: 62.0 },
  { date: 'Nov 24', category: 'groceries', desc: 'Weekly shop — GreenMart', amount: 113.55 },
  { date: 'Nov 24', category: 'health', desc: 'Vitamins + cold medicine', amount: 26.7 },
  { date: 'Nov 25', category: 'transport', desc: 'Car wash + vacuum', amount: 18.5 },
  { date: 'Nov 26', category: 'transport', desc: 'Downtown parking — 3 visits', amount: 63.0 },
  { date: 'Nov 26', category: 'entertainment', desc: 'Concert ticket — school orchestra', amount: 38.01 },
  { date: 'Nov 26', category: 'misc', desc: 'Gift wrap + birthday card', amount: 39.5 },
  { date: 'Nov 27', category: 'dining', desc: 'Thanksgiving lunch — takeout', amount: 51.65 },
];

// Spending in the five months before November, for the trend chart.
export const HISTORY = [
  { month: 'Jun', spent: 5210 },
  { month: 'Jul', spent: 5480 },
  { month: 'Aug', spent: 5360 },
  { month: 'Sep', spent: 5590 },
  { month: 'Oct', spent: 5415 },
  { month: 'Nov', spent: 5493 },
];

// Savings goals. "saved" is the balance on Nov 27.
export const GOALS = [
  { id: 'emergency', label: 'Emergency fund — 3 months of rent + bills', saved: 8450, target: 12000, note: '$1,257 of November left over joins it Dec 1' },
  { id: 'vacation', label: 'Summer vacation — coast trip, July', saved: 1850, target: 3000, note: '$150 / month auto-transfer' },
  { id: 'car', label: 'Next car — down payment', saved: 4200, target: 8000, note: '$200 / month auto-transfer' },
];

// The 50/30/20 rule, applied to this household's real November numbers.
// Needs = housing + groceries + utilities + transport + kids + health.
// Wants = dining + entertainment + clothing + misc.
// Savings = savings transfer + unspent income.
export const RULE_503020 = { needs: 50, wants: 30, savings: 20 };

// Concrete saving tips, each with the monthly amount it is worth here.
export const TIPS = [
  { title: 'Pack lunch twice a week', save: 96, detail: 'Dining is $31 over plan. Two packed lunches a week instead of takeout saves about $24 a week.' },
  { title: 'One fewer fuel stop', save: 58, detail: 'Transport is $18 over plan. Combining errands into one trip a week saves roughly one tank a month.' },
  { title: 'Library instead of one movie night', save: 48, detail: 'The library lends board games and films free. Swap one $48 cinema night a month.' },
  { title: 'Meal-plan the weekly shop', save: 36, detail: 'Groceries are $36 under plan already; a written list keeps it there and stops the $20 impulse aisle.' },
  { title: 'Raise the auto-transfer $50', save: 50, detail: 'The $1,257 left over this month proves the room is there. Lock $50 of it in before December spending starts.' },
];

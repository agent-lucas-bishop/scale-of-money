export interface MoneyPoint {
  amount: number;
  label: string;
  description: string;
  emoji: string;
  category: 'pocket' | 'personal' | 'lifestyle' | 'wealth' | 'corporate' | 'national' | 'global';
}

export const moneyPoints: MoneyPoint[] = [
  { amount: 0.01, label: "A single penny", description: "The smallest US denomination. Costs 2.7¢ to make.", emoji: "🪙", category: "pocket" },
  { amount: 0.05, label: "A nickel", description: "Thomas Jefferson on the front, Monticello on the back.", emoji: "🪙", category: "pocket" },
  { amount: 0.25, label: "A quarter", description: "Enough for a gumball machine or parking meter.", emoji: "🪙", category: "pocket" },
  { amount: 1, label: "A dollar bill", description: "The world's most recognized currency note.", emoji: "💵", category: "pocket" },
  { amount: 1.50, label: "A can of soda", description: "From a vending machine. 39g of sugar.", emoji: "🥤", category: "pocket" },
  { amount: 2.50, label: "A lottery ticket", description: "Your expected return: about $0.50.", emoji: "🎰", category: "pocket" },
  { amount: 5, label: "A coffee", description: "Grande latte at Starbucks. 150mg of caffeine.", emoji: "☕", category: "pocket" },
  { amount: 8, label: "A burrito", description: "Chipotle with guac. Yes, guac is extra.", emoji: "🌯", category: "pocket" },
  { amount: 13, label: "A movie ticket", description: "Average US ticket price in 2024. Popcorn not included.", emoji: "🎬", category: "pocket" },
  { amount: 20, label: "An hour at minimum wage", description: "Federal minimum is $7.25, but most states are higher.", emoji: "⏰", category: "pocket" },
  { amount: 35, label: "A book", description: "Hardcover bestseller. Or ~3 months of Kindle Unlimited.", emoji: "📚", category: "pocket" },
  { amount: 50, label: "A nice dinner for two", description: "Appetizer, entrées, and a glass of wine each.", emoji: "🍽️", category: "pocket" },
  { amount: 75, label: "A tank of gas", description: "15 gallons at ~$5/gal. Gets you about 400 miles.", emoji: "⛽", category: "personal" },
  { amount: 120, label: "A pair of sneakers", description: "Nike Air Force 1s. The most popular sneaker ever.", emoji: "👟", category: "personal" },
  { amount: 200, label: "A grocery run", description: "A week of groceries for a family of four.", emoji: "🛒", category: "personal" },
  { amount: 350, label: "An ER copay", description: "Average emergency room copay with insurance.", emoji: "🏥", category: "personal" },
  { amount: 500, label: "A PlayStation 5", description: "Or 10,000 gumballs. Your choice.", emoji: "🎮", category: "personal" },
  { amount: 800, label: "A new iPhone", description: "iPhone 16. You'll replace it in 2-3 years.", emoji: "📱", category: "personal" },
  { amount: 1200, label: "One month's rent (US average)", description: "Median rent for a 1-bedroom apartment.", emoji: "🏠", category: "personal" },
  { amount: 2000, label: "A round-trip flight to Europe", description: "Economy class from the East Coast.", emoji: "✈️", category: "personal" },
  { amount: 3500, label: "A used car down payment", description: "About 10-20% on a reliable sedan.", emoji: "🚗", category: "personal" },
  { amount: 5000, label: "A semester of community college", description: "Average tuition. Best ROI in education.", emoji: "🎓", category: "personal" },
  { amount: 8000, label: "An engagement ring", description: "US average. The 'three months salary' rule is a myth.", emoji: "💍", category: "lifestyle" },
  { amount: 15000, label: "A new economy car", description: "Nissan Versa or Kia Rio. Gets you from A to B.", emoji: "🚙", category: "lifestyle" },
  { amount: 25000, label: "Average US student loan debt", description: "Takes 20 years to pay off at minimum payments.", emoji: "🎓", category: "lifestyle" },
  { amount: 40000, label: "A Tesla Model 3", description: "The car that made EVs mainstream.", emoji: "⚡", category: "lifestyle" },
  { amount: 59000, label: "Median US household income", description: "Before taxes. After taxes, more like $47K.", emoji: "💼", category: "lifestyle" },
  { amount: 100000, label: "A year at Harvard", description: "Tuition, room, board, and fees. Financial aid helps.", emoji: "🏛️", category: "lifestyle" },
  { amount: 200000, label: "A starter home (rural US)", description: "3-bed, 2-bath in the Midwest or South.", emoji: "🏡", category: "lifestyle" },
  { amount: 350000, label: "Median US home price", description: "Good luck in San Francisco though ($1.4M).", emoji: "🏘️", category: "lifestyle" },
  { amount: 500000, label: "A Rolls-Royce Phantom", description: "Hand-stitched leather. Starlight headliner. Peak luxury.", emoji: "🚘", category: "wealth" },
  { amount: 1000000, label: "One million dollars", description: "Invested wisely, generates ~$40K/year forever.", emoji: "💰", category: "wealth" },
  { amount: 2500000, label: "A mansion in Texas", description: "6,000+ sq ft, pool, guest house. In NYC? A 2-bedroom.", emoji: "🏰", category: "wealth" },
  { amount: 5000000, label: "A private island (small)", description: "In the Caribbean or Canada. Utilities not included.", emoji: "🏝️", category: "wealth" },
  { amount: 10000000, label: "A Gulfstream G280 jet", description: "Seats 10. Range: 3,600 nautical miles.", emoji: "✈️", category: "wealth" },
  { amount: 25000000, label: "A Picasso painting", description: "Mid-range. His record sale was $179M.", emoji: "🎨", category: "wealth" },
  { amount: 50000000, label: "An NFL franchise fee", description: "The avg team is worth $4.6B though.", emoji: "🏈", category: "wealth" },
  { amount: 100000000, label: "A superyacht", description: "300+ feet. Crew of 50. $10M/year to maintain.", emoji: "🛥️", category: "wealth" },
  { amount: 250000000, label: "Jeff Bezos' yacht", description: "The 'Koru' — 417 feet, 3 masts, its own support yacht.", emoji: "⛵", category: "corporate" },
  { amount: 500000000, label: "The most expensive building ever", description: "Apple Park cost $5B. This is one wing.", emoji: "🏗️", category: "corporate" },
  { amount: 1000000000, label: "One billion dollars", description: "If you earned $5K/day since Columbus sailed, you'd almost have this.", emoji: "🏦", category: "corporate" },
  { amount: 3500000000, label: "A sports franchise", description: "Average NFL team value. Cowboys: $9B.", emoji: "🏟️", category: "corporate" },
  { amount: 10000000000, label: "NASA's annual budget", description: "Sounds like a lot until you compare it to defense ($886B).", emoji: "🚀", category: "corporate" },
  { amount: 25000000000, label: "The GDP of Iceland", description: "A whole country's economy. Population: 380,000.", emoji: "🇮🇸", category: "corporate" },
  { amount: 50000000000, label: "Cost of the International Space Station", description: "The most expensive object ever built. 925,000 lbs.", emoji: "🛸", category: "corporate" },
  { amount: 100000000000, label: "Elon Musk's net worth (ish)", description: "Fluctuates by billions daily. Mostly Tesla stock.", emoji: "🧑‍💼", category: "national" },
  { amount: 250000000000, label: "Annual US military R&D budget", description: "Stealth bombers, AI weapons, and classified stuff.", emoji: "🎖️", category: "national" },
  { amount: 500000000000, label: "Revenue of Walmart", description: "The largest company by revenue. 2.1M employees.", emoji: "🏪", category: "national" },
  { amount: 886000000000, label: "US defense budget", description: "More than the next 10 countries combined.", emoji: "🛡️", category: "national" },
  { amount: 1000000000000, label: "One trillion dollars", description: "A stack of $100 bills would be 631 miles high.", emoji: "📊", category: "national" },
  { amount: 3500000000000, label: "Apple's market cap", description: "The most valuable company in history.", emoji: "🍎", category: "national" },
  { amount: 6900000000000, label: "Annual US federal revenue", description: "Mostly income tax. Still not enough — we run a deficit.", emoji: "🏛️", category: "national" },
  { amount: 10000000000000, label: "China's annual GDP (approx)", description: "Second largest economy. Was $300B in 1980.", emoji: "🇨🇳", category: "global" },
  { amount: 28000000000000, label: "US annual GDP", description: "The largest economy. About 26% of global GDP.", emoji: "🇺🇸", category: "global" },
  { amount: 36000000000000, label: "US national debt", description: "That's $107,000 per citizen. And growing.", emoji: "📉", category: "global" },
  { amount: 50000000000000, label: "Global stock market value", description: "All publicly traded companies on Earth.", emoji: "📈", category: "global" },
  { amount: 100000000000000, label: "Global GDP", description: "Everything the world produced in a year. You scrolled through it all.", emoji: "🌍", category: "global" },
];

export const categoryColors: Record<string, { bg: string; accent: string; text: string }> = {
  pocket: { bg: '#fefce8', accent: '#a16207', text: '#713f12' },
  personal: { bg: '#fef9ee', accent: '#b45309', text: '#78350f' },
  lifestyle: { bg: '#f0fdf4', accent: '#15803d', text: '#14532d' },
  wealth: { bg: '#ecfdf5', accent: '#047857', text: '#064e3b' },
  corporate: { bg: '#f0fdfa', accent: '#0f766e', text: '#134e4a' },
  national: { bg: '#eff6ff', accent: '#1d4ed8', text: '#1e3a5f' },
  global: { bg: '#eef2ff', accent: '#4338ca', text: '#312e81' },
};

export function formatMoney(amount: number): string {
  if (amount < 1) return `$${amount.toFixed(2)}`;
  if (amount < 1000) return `$${amount.toLocaleString('en-US', { minimumFractionDigits: amount % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
  if (amount >= 1e12) return `$${(amount / 1e12).toFixed(amount % 1e12 === 0 ? 0 : 1)}T`;
  if (amount >= 1e9) return `$${(amount / 1e9).toFixed(amount % 1e9 === 0 ? 0 : 1)}B`;
  if (amount >= 1e6) return `$${(amount / 1e6).toFixed(amount % 1e6 === 0 ? 0 : 1)}M`;
  if (amount >= 1e3) return `$${(amount / 1e3).toFixed(amount % 1e3 === 0 ? 0 : 1)}K`;
  return `$${amount.toLocaleString('en-US')}`;
}

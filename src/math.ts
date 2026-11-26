// Pure calculation functions. Kept separate from the UI so they are easy to check.

/** Monthly EMI for a loan. rate = yearly % ; months = tenure in months. */
export function emi(principal: number, ratePct: number, months: number) {
  const r = ratePct / 12 / 100;
  const pay = r === 0 ? principal / months : (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1);
  const total = pay * months;
  return { emi: pay, total, interest: total - principal };
}

/** Year-by-year loan breakdown: principal and interest paid in each year, and the balance left. */
export function amortization(principal: number, ratePct: number, months: number) {
  const r = ratePct / 12 / 100;
  const pay = emi(principal, ratePct, months).emi;
  let balance = principal;
  const years: { year: number; principal: number; interest: number; balance: number }[] = [];
  for (let m = 1; m <= months; m++) {
    const int = balance * r;
    const prin = Math.min(pay - int, balance);
    balance = Math.max(0, balance - prin);
    const y = Math.ceil(m / 12);
    if (!years[y - 1]) years[y - 1] = { year: y, principal: 0, interest: 0, balance: 0 };
    years[y - 1].principal += prin;
    years[y - 1].interest += int;
    years[y - 1].balance = balance;
  }
  return years;
}

/** BMI with WHO adult categories. */
export function bmi(heightCm: number, weightKg: number) {
  const m = heightCm / 100;
  const value = weightKg / (m * m);
  const category = value < 18.5 ? 'Underweight' : value < 25 ? 'Healthy weight' : value < 30 ? 'Overweight' : 'Obese';
  return { value, category, healthyMin: 18.5 * m * m, healthyMax: 24.9 * m * m };
}

/** GST: add tax to a price, or take it out of a price that already includes it. */
export function gst(amount: number, ratePct: number, mode: 'add' | 'remove') {
  const base = mode === 'add' ? amount : (amount * 100) / (100 + ratePct);
  const tax = (base * ratePct) / 100;
  return { base, tax, total: base + tax, half: tax / 2 };
}

/** SIP future value, contributions at the start of each month, compounded monthly. */
export function sip(monthly: number, annualPct: number, years: number) {
  const i = annualPct / 12 / 100;
  const byYear: { year: number; invested: number; value: number }[] = [];
  let value = 0;
  for (let m = 1; m <= years * 12; m++) {
    value = (value + monthly) * (1 + i);
    if (m % 12 === 0) byYear.push({ year: m / 12, invested: monthly * m, value });
  }
  const invested = monthly * years * 12;
  return { invested, value, gains: value - invested, byYear };
}

/** Exact age between two dates in years, months and days. */
export function age(birth: Date, on: Date) {
  // birth date moved forward by n months, clamped to the end of shorter months (31 Jan + 1 month = 28/29 Feb)
  const addMonths = (n: number) => {
    const first = new Date(birth.getFullYear(), birth.getMonth() + n, 1);
    const last = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    return new Date(first.getFullYear(), first.getMonth(), Math.min(birth.getDate(), last));
  };
  let months = (on.getFullYear() - birth.getFullYear()) * 12 + (on.getMonth() - birth.getMonth());
  let anchor = addMonths(months);
  if (anchor > on) anchor = addMonths(--months);
  const dayMs = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  const d = Math.round((dayMs(on) - dayMs(anchor)) / 86_400_000);
  const y = Math.floor(months / 12);
  const m = months % 12;
  const totalDays = Math.floor((Date.UTC(on.getFullYear(), on.getMonth(), on.getDate()) - Date.UTC(birth.getFullYear(), birth.getMonth(), birth.getDate())) / 86_400_000);
  // next birthday (29 Feb birthdays fall on 1 Mar in non-leap years)
  let next = new Date(on.getFullYear(), birth.getMonth(), birth.getDate());
  if (next <= on) next = new Date(on.getFullYear() + 1, birth.getMonth(), birth.getDate());
  const daysToNext = Math.ceil((next.getTime() - on.getTime()) / 86_400_000);
  return { years: y, months: m, days: d, totalDays, daysToNext, nextBirthday: next };
}

export function discount(price: number, pct: number, extraPct: number) {
  const afterFirst = price * (1 - pct / 100);
  const final = afterFirst * (1 - extraPct / 100);
  return { final, saved: price - final, effectivePct: price ? ((price - final) / price) * 100 : 0 };
}

/* ---------- formatting ---------- */

export const inr = (n: number, digits = 0) =>
  '₹' + (Number.isFinite(n) ? n : 0).toLocaleString('en-IN', { maximumFractionDigits: digits, minimumFractionDigits: digits });

/** ₹12.5 L / ₹1.2 Cr style for big numbers. */
export function inrShort(n: number) {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2).replace(/\.?0+$/, '')} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2).replace(/\.?0+$/, '')} L`;
  if (n >= 1e3) return `₹${(n / 1e3).toFixed(1).replace(/\.0$/, '')}K`;
  return inr(n);
}

export const num = (n: number, digits = 0) => n.toLocaleString('en-IN', { maximumFractionDigits: digits, minimumFractionDigits: digits });

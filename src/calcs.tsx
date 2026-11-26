import { useMemo, useState, type ReactNode } from 'react';
import { Activity, BadgePercent, Cake, Calculator, Landmark, PiggyBank, Receipt, type LucideIcon } from 'lucide-react';
import { age, amortization, bmi, discount, emi, gst, inr, inrShort, num, sip } from './math';
import { BmiScale, Donut, Legend, StackedYears } from './charts';
import { NumberField, Segmented, ShareBar } from './shared';

export interface CalcMeta {
  slug: string;
  name: string;
  icon: LucideIcon;
  tagline: string;
  usedBy: string[];
  why: string;
  lead: { business: string; offer: string; button: string };
  how: ReactNode;
  Component: () => ReactNode;
}

/* ---------- layout helpers ---------- */

function CalcCard({ inputs, results, share }: { inputs: ReactNode; results: ReactNode; share: string }) {
  return (
    <div className="card overflow-hidden grid lg:grid-cols-[1fr_1.05fr]">
      <div className="p-6 sm:p-8 space-y-7">{inputs}</div>
      <div className="p-6 sm:p-8 bg-paper/70 border-t lg:border-t-0 lg:border-l border-line flex flex-col gap-6" aria-live="polite">
        {results}
        <div className="mt-auto pt-2"><ShareBar text={share} /></div>
      </div>
    </div>
  );
}

function Big({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">{label}</div>
      <div className="mt-1 font-display text-4xl sm:text-5xl font-bold tabular-nums">{value}</div>
      {sub && <div className="mt-1 text-sm text-ink-muted">{sub}</div>}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white border border-line px-4 py-3">
      <div className="text-xs text-ink-muted">{label}</div>
      <div className="mt-0.5 font-semibold tabular-nums">{value}</div>
    </div>
  );
}

const plural = (n: number, w: string) => `${n} ${n === 1 ? w : w + 's'}`;
const PROTO = '\n\nCalculated with Trinity Calculator (Prototype) by Trinity Tech.';

/* ---------- 1. EMI ---------- */

function EmiCalc() {
  const [amount, setAmount] = useState(2_500_000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const r = useMemo(() => emi(amount, rate, years * 12), [amount, rate, years]);
  const sched = useMemo(() => amortization(amount, rate, years * 12), [amount, rate, years]);
  return (
    <CalcCard
      inputs={<>
        <NumberField label="Loan amount" value={amount} onChange={setAmount} min={50_000} max={50_000_000} step={50_000} prefix="₹" hint={inrShort(amount)} />
        <NumberField label="Interest rate (per year)" value={rate} onChange={setRate} min={1} max={30} step={0.05} suffix="%" />
        <NumberField label="Loan tenure" value={years} onChange={setYears} min={1} max={30} suffix="years" />
      </>}
      results={<>
        <Big label="Monthly EMI" value={inr(r.emi)} sub={`for ${years * 12} months`} />
        <Donut a={amount} b={r.interest} labelA="Principal" labelB="Total interest" center={inrShort(r.total)} />
        <details className="rounded-2xl bg-white border border-line">
          <summary className="cursor-pointer px-4 py-3 text-sm font-semibold">Year-by-year schedule</summary>
          <div className="max-h-64 overflow-auto border-t border-line">
            <table className="w-full text-sm tabular-nums">
              <thead className="sticky top-0 bg-white text-ink-muted text-xs">
                <tr><th className="text-left px-4 py-2 font-medium">Year</th><th className="text-right px-2 py-2 font-medium">Principal</th><th className="text-right px-2 py-2 font-medium">Interest</th><th className="text-right px-4 py-2 font-medium">Balance</th></tr>
              </thead>
              <tbody>
                {sched.map(y => (
                  <tr key={y.year} className="border-t border-line/70">
                    <td className="px-4 py-1.5">{y.year}</td><td className="text-right px-2">{inr(y.principal)}</td><td className="text-right px-2">{inr(y.interest)}</td><td className="text-right px-4">{inr(y.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </>}
      share={`Loan EMI\nLoan: ${inr(amount)} at ${rate}% for ${years} years\nMonthly EMI: ${inr(r.emi)}\nTotal interest: ${inr(r.interest)}\nTotal payment: ${inr(r.total)}${PROTO}`}
    />
  );
}

/* ---------- 2. BMI ---------- */

function BmiCalc() {
  const [unit, setUnit] = useState<'cm' | 'ft'>('cm');
  const [cm, setCm] = useState(170);
  const [ft, setFt] = useState(5);
  const [inch, setInch] = useState(7);
  const [kg, setKg] = useState(70);
  const height = unit === 'cm' ? cm : (ft * 12 + inch) * 2.54;
  const r = bmi(height, kg);
  return (
    <CalcCard
      inputs={<>
        <div className="flex items-center justify-between gap-3">
          <span className="label">Height in</span>
          <Segmented label="Height unit" value={unit} onChange={setUnit} options={[{ v: 'cm', l: 'cm' }, { v: 'ft', l: 'feet + inches' }]} />
        </div>
        {unit === 'cm' ? (
          <NumberField label="Height" value={cm} onChange={setCm} min={100} max={230} suffix="cm" />
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <NumberField label="Feet" value={ft} onChange={setFt} min={3} max={7} suffix="ft" slider={false} />
            <NumberField label="Inches" value={inch} onChange={setInch} min={0} max={11} suffix="in" slider={false} />
          </div>
        )}
        <NumberField label="Weight" value={kg} onChange={setKg} min={25} max={250} step={0.5} suffix="kg" />
      </>}
      results={<>
        <Big label="Your BMI" value={r.value.toFixed(1)} sub={r.category} />
        <BmiScale value={r.value} />
        <div className="grid grid-cols-2 gap-2">
          <Stat label="Healthy weight for your height" value={`${r.healthyMin.toFixed(1)} – ${r.healthyMax.toFixed(1)} kg`} />
          <Stat label={kg > r.healthyMax ? 'To reach healthy range' : kg < r.healthyMin ? 'To reach healthy range' : 'Status'}
            value={kg > r.healthyMax ? `Lose ${(kg - r.healthyMax).toFixed(1)} kg` : kg < r.healthyMin ? `Gain ${(r.healthyMin - kg).toFixed(1)} kg` : 'In healthy range'} />
        </div>
        <p className="text-xs text-ink-muted">BMI is a screening number for adults, not a diagnosis. Doctors often use lower cut-offs for South Asian adults (overweight from 23). Ask a doctor for advice.</p>
      </>}
      share={`BMI check\nHeight: ${height.toFixed(0)} cm, Weight: ${kg} kg\nBMI: ${r.value.toFixed(1)} (${r.category})\nHealthy weight: ${r.healthyMin.toFixed(1)}–${r.healthyMax.toFixed(1)} kg${PROTO}`}
    />
  );
}

/* ---------- 3. GST ---------- */

function GstCalc() {
  const [amount, setAmount] = useState(10_000);
  const [rate, setRate] = useState(18);
  const [custom, setCustom] = useState(false);
  const [mode, setMode] = useState<'add' | 'remove'>('add');
  const [supply, setSupply] = useState<'intra' | 'inter'>('intra');
  const r = gst(amount, rate, mode);
  return (
    <CalcCard
      inputs={<>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <span className="label">I want to</span>
          <Segmented label="GST mode" value={mode} onChange={setMode} options={[{ v: 'add', l: 'Add GST' }, { v: 'remove', l: 'Remove GST' }]} />
        </div>
        <NumberField label={mode === 'add' ? 'Price before GST' : 'Price including GST'} value={amount} onChange={setAmount} min={1} max={100_000_000} step={100} prefix="₹" slider={false} />
        <div>
          <span className="label">GST rate</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {[5, 18, 40].map(v => (
              <button key={v} type="button" onClick={() => { setRate(v); setCustom(false); }} aria-pressed={!custom && rate === v}
                className={`h-10 px-4 rounded-full border text-sm font-semibold ${!custom && rate === v ? 'bg-ink text-white border-ink' : 'bg-white border-line hover:border-ink/30'}`}>{v}%</button>
            ))}
            <button type="button" onClick={() => setCustom(true)} aria-pressed={custom}
              className={`h-10 px-4 rounded-full border text-sm font-semibold ${custom ? 'bg-ink text-white border-ink' : 'bg-white border-line hover:border-ink/30'}`}>Other</button>
          </div>
          {custom && <div className="mt-4"><NumberField label="Custom rate" value={rate} onChange={setRate} min={0} max={50} step={0.25} suffix="%" slider={false} /></div>}
          <p className="mt-2 text-xs text-ink-muted">Since 22 Sept 2025 most items are taxed at 5% or 18%, with 40% for luxury and sin goods. Check the rate for your item.</p>
        </div>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <span className="label">Sale is</span>
          <Segmented label="Supply type" value={supply} onChange={setSupply} options={[{ v: 'intra', l: 'Within state' }, { v: 'inter', l: 'Other state' }]} />
        </div>
      </>}
      results={<>
        <Big label="Total price" value={inr(r.total, 2)} sub={`${inr(r.base, 2)} + ${rate}% GST`} />
        <div className="grid grid-cols-2 gap-2">
          <Stat label="Price before GST" value={inr(r.base, 2)} />
          <Stat label={`GST amount (${rate}%)`} value={inr(r.tax, 2)} />
          {supply === 'intra' ? (<>
            <Stat label={`CGST (${rate / 2}%)`} value={inr(r.half, 2)} />
            <Stat label={`SGST (${rate / 2}%)`} value={inr(r.half, 2)} />
          </>) : <Stat label={`IGST (${rate}%)`} value={inr(r.tax, 2)} />}
        </div>
      </>}
      share={`GST calculation (${rate}%)\nPrice before GST: ${inr(r.base, 2)}\nGST: ${inr(r.tax, 2)}${supply === 'intra' ? ` (CGST ${inr(r.half, 2)} + SGST ${inr(r.half, 2)})` : ' (IGST)'}\nTotal: ${inr(r.total, 2)}${PROTO}`}
    />
  );
}

/* ---------- 4. SIP ---------- */

function SipCalc() {
  const [monthly, setMonthly] = useState(5_000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);
  const r = useMemo(() => sip(monthly, rate, years), [monthly, rate, years]);
  return (
    <CalcCard
      inputs={<>
        <NumberField label="Monthly investment" value={monthly} onChange={setMonthly} min={500} max={500_000} step={500} prefix="₹" />
        <NumberField label="Expected return (per year)" value={rate} onChange={setRate} min={1} max={30} step={0.5} suffix="%" />
        <NumberField label="Time period" value={years} onChange={setYears} min={1} max={40} suffix="years" />
      </>}
      results={<>
        <Big label="Estimated value" value={inr(r.value)} sub={`after ${years} years`} />
        <Legend items={[
          { color: '#2563EB', label: 'Amount invested', value: inr(r.invested) },
          { color: '#C47F17', label: 'Estimated returns', value: inr(r.gains) },
        ]} />
        <StackedYears rows={r.byYear.map(y => ({ year: y.year, a: y.invested, b: y.value - y.invested }))} labelA="Invested" labelB="Returns" legend={false} />
        <p className="text-xs text-ink-muted">An illustration with a fixed yearly return. Real market returns go up and down and are not guaranteed. This is not investment advice.</p>
      </>}
      share={`SIP estimate\n${inr(monthly)} per month for ${years} years at ${rate}% a year\nInvested: ${inr(r.invested)}\nEstimated returns: ${inr(r.gains)}\nEstimated value: ${inr(r.value)}${PROTO}`}
    />
  );
}

/* ---------- 5. Age ---------- */

const toInput = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fromInput = (s: string) => {
  const [y, m, d] = s.split('-').map(Number);
  return y && m && d ? new Date(y, m - 1, d) : null;
};

function AgeCalc() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [birth, setBirth] = useState('2015-06-15');
  const [on, setOn] = useState(toInput(today));
  const b = fromInput(birth);
  const o = fromInput(on);
  const error = !b ? 'Please enter a date of birth.' : !o ? 'Please enter the date to calculate on.' : b > o ? 'Date of birth must be before the "age on" date.' : '';
  const r = !error && b && o ? age(b, o) : null;
  return (
    <CalcCard
      inputs={<>
        <label className="block">
          <span className="label">Date of birth</span>
          <input type="date" value={birth} max={on} onChange={e => setBirth(e.target.value)} className="input mt-2" />
        </label>
        <label className="block">
          <span className="label">Age on</span>
          <input type="date" value={on} onChange={e => setOn(e.target.value)} className="input mt-2" />
          <span className="mt-1.5 block text-xs text-ink-muted">Today by default. Schools use a cut-off date (for example 1 June) to check admission age.</span>
        </label>
        {error && <p className="text-sm font-medium text-red-600">{error}</p>}
      </>}
      results={r ? <>
        <Big label="Age" value={plural(r.years, 'year')} sub={`${plural(r.months, 'month')} and ${plural(r.days, 'day')}`} />
        <div className="grid grid-cols-2 gap-2">
          <Stat label="Total months" value={num(r.years * 12 + r.months)} />
          <Stat label="Total days" value={num(r.totalDays)} />
          <Stat label="Next birthday" value={r.nextBirthday.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} />
          <Stat label="Days to go" value={r.daysToNext === 0 ? 'Today! 🎂' : `${num(r.daysToNext)} days`} />
        </div>
      </> : <p className="text-ink-muted">Enter valid dates to see the age.</p>}
      share={r ? `Age calculation\nDate of birth: ${b!.toLocaleDateString('en-IN')}\nAge on ${o!.toLocaleDateString('en-IN')}: ${plural(r.years, 'year')}, ${plural(r.months, 'month')}, ${plural(r.days, 'day')}${PROTO}` : ''}
    />
  );
}

/* ---------- 6. Discount & percentage ---------- */

function DiscountCalc() {
  const [tab, setTab] = useState<'discount' | 'percent'>('discount');
  const [price, setPrice] = useState(2_499);
  const [off, setOff] = useState(30);
  const [extra, setExtra] = useState(0);
  const [x, setX] = useState(15);
  const [y, setY] = useState(2_000);
  const [from, setFrom] = useState(1_200);
  const [to, setTo] = useState(1_500);
  const d = discount(price, off, extra);
  const change = from ? ((to - from) / from) * 100 : 0;

  return (
    <CalcCard
      inputs={<>
        <Segmented label="Calculator" value={tab} onChange={setTab} options={[{ v: 'discount', l: 'Discount' }, { v: 'percent', l: 'Percentage' }]} />
        {tab === 'discount' ? <>
          <NumberField label="Original price" value={price} onChange={setPrice} min={1} max={10_000_000} prefix="₹" slider={false} />
          <NumberField label="Discount" value={off} onChange={setOff} min={0} max={100} suffix="%" />
          <NumberField label="Extra discount (optional)" value={extra} onChange={setExtra} min={0} max={100} suffix="%" hint="Applied after the first discount, like a coupon on a sale price." />
        </> : <>
          <div className="grid grid-cols-2 gap-4">
            <NumberField label="What is" value={x} onChange={setX} min={0} max={1000} suffix="%" slider={false} />
            <NumberField label="of" value={y} onChange={setY} min={0} max={100_000_000} slider={false} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <NumberField label="Change from" value={from} onChange={setFrom} min={0.01} max={100_000_000} slider={false} />
            <NumberField label="to" value={to} onChange={setTo} min={0} max={100_000_000} slider={false} />
          </div>
        </>}
      </>}
      results={tab === 'discount' ? <>
        <Big label="You pay" value={inr(d.final, 2)} sub={`instead of ${inr(price, 2)}`} />
        <div className="grid grid-cols-2 gap-2">
          <Stat label="You save" value={inr(d.saved, 2)} />
          <Stat label="Total discount" value={`${d.effectivePct.toFixed(1)}%`} />
        </div>
        {extra > 0 && <p className="text-sm text-ink-muted">{off}% + {extra}% is {d.effectivePct.toFixed(1)}% off in total, not {off + extra}%, because the extra discount applies to the already reduced price.</p>}
      </> : <>
        <Big label={`${x}% of ${num(y)}`} value={num((x / 100) * y, 2)} />
        <div className="grid grid-cols-2 gap-2">
          <Stat label={`${num(from)} → ${num(to)}`} value={`${change >= 0 ? '+' : ''}${change.toFixed(2)}%`} />
          <Stat label={`${num(to)} is what % of ${num(from)}`} value={from ? `${((to / from) * 100).toFixed(2)}%` : '—'} />
        </div>
      </>}
      share={tab === 'discount'
        ? `Discount\nPrice: ${inr(price, 2)}\nDiscount: ${off}%${extra ? ` + ${extra}%` : ''}\nYou pay: ${inr(d.final, 2)} (save ${inr(d.saved, 2)})${PROTO}`
        : `Percentage\n${x}% of ${num(y)} = ${num((x / 100) * y, 2)}\n${num(from)} to ${num(to)} = ${change.toFixed(2)}% change${PROTO}`}
    />
  );
}

/* ---------- registry ---------- */

const F = ({ children }: { children: ReactNode }) => <code className="block rounded-xl bg-paper border border-line px-4 py-3 text-sm font-mono text-ink">{children}</code>;

export const CALCS: CalcMeta[] = [
  {
    slug: 'emi', name: 'EMI / Loan calculator', icon: Landmark, tagline: 'Monthly EMI, total interest and a year-by-year schedule.',
    usedBy: ['Loan agents & DSAs', 'Banks & NBFCs', 'Car & bike dealers', 'Builders'],
    why: 'People check the EMI before they enquire. A loan agent who gives them the calculator gets the enquiry too.',
    lead: { business: 'Sample Finance', offer: 'get the best home loan offer', button: 'Request a callback' },
    how: <><p>EMI uses the standard reducing-balance formula:</p><F>EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)</F><p>P is the loan amount, r is the monthly rate (yearly rate ÷ 12 ÷ 100) and n is the number of months.</p></>,
    Component: EmiCalc,
  },
  {
    slug: 'bmi', name: 'BMI calculator', icon: Activity, tagline: 'Body Mass Index with a clear healthy-weight range.',
    usedBy: ['Gyms & trainers', 'Dietitians', 'Clinics & hospitals', 'Yoga studios'],
    why: 'Someone who just learned they are 6 kg over the healthy range is ready to book a consultation.',
    lead: { business: 'Sample Fitness Studio', offer: 'book a free body-composition check', button: 'Book free session' },
    how: <><F>BMI = weight (kg) ÷ height (m)²</F><p>Adult categories (WHO): under 18.5 underweight, 18.5–24.9 healthy, 25–29.9 overweight, 30 and above obese.</p></>,
    Component: BmiCalc,
  },
  {
    slug: 'gst', name: 'GST calculator', icon: Receipt, tagline: 'Add or remove GST, with the CGST / SGST / IGST split.',
    usedBy: ['CA & tax firms', 'Shops & wholesalers', 'Billing software', 'Freelancers'],
    why: 'Shop owners and freelancers use it every week. A CA firm that offers it stays top of mind at filing time.',
    lead: { business: 'Sample Tax Consultants', offer: 'get GST registration & filing help', button: 'Talk to an expert' },
    how: <><p>Adding GST:</p><F>GST = price × rate ÷ 100</F><p>Removing GST from a price that already includes it:</p><F>price before GST = total × 100 ÷ (100 + rate)</F><p>Within a state the GST splits equally into CGST and SGST; for another state it is charged as IGST.</p></>,
    Component: GstCalc,
  },
  {
    slug: 'sip', name: 'SIP calculator', icon: PiggyBank, tagline: 'See how a monthly investment could grow over the years.',
    usedBy: ['Mutual fund distributors', 'Financial advisors', 'Insurance agents', 'Investment apps'],
    why: 'Seeing ₹5,000 a month grow into lakhs is the moment people want to talk to an advisor.',
    lead: { business: 'Sample Wealth Advisors', offer: 'plan your first SIP with an expert', button: 'Get a free call' },
    how: <><F>Value = P × ((1 + i)ⁿ − 1) ÷ i × (1 + i)</F><p>P is the monthly amount, i is the monthly return (yearly return ÷ 12 ÷ 100) and n is the number of months, with each instalment invested at the start of the month.</p></>,
    Component: SipCalc,
  },
  {
    slug: 'age', name: 'Age calculator', icon: Cake, tagline: 'Exact age in years, months and days on any date.',
    usedBy: ['Schools (admission age)', 'Exam & job coaching', 'Passport & visa agents', 'Insurance'],
    why: 'Parents check admission eligibility before applying. A school that answers it on its site gets the admission enquiry.',
    lead: { business: 'Sample Public School', offer: 'admissions open for next year', button: 'Enquire now' },
    how: <><p>The age counts whole years, then whole months, then the remaining days. When a birthday falls on a day the month doesn't have (like 31st or 29 Feb), it is counted from the last day of that month.</p></>,
    Component: AgeCalc,
  },
  {
    slug: 'discount', name: 'Discount & percentage', icon: BadgePercent, tagline: 'Sale prices, stacked discounts and quick percentages.',
    usedBy: ['Shops & showrooms', 'E-commerce stores', 'Students', 'Accountants'],
    why: 'A shop running a sale can show exactly how much customers save, and send them straight to the offer.',
    lead: { business: 'Sample Fashion Store', offer: 'get this week\'s sale offers on WhatsApp', button: 'Send me offers' },
    how: <><F>Final price = price × (1 − discount ÷ 100) × (1 − extra ÷ 100)</F><p>Two discounts multiply, so 30% + 10% is 37% off in total, not 40%.</p><F>Change % = (new − old) ÷ old × 100</F></>,
    Component: DiscountCalc,
  },
];

export const getCalc = (slug: string) => CALCS.find(c => c.slug === slug);
export { Calculator };

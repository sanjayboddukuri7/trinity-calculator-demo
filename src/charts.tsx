import { useState } from 'react';
import { inr, inrShort } from './math';

/* Small hand-made SVG charts. Series colours: s1 blue #2563EB, s2 gold #C47F17 (validated pair).
   Text never uses the series colour; identity comes from the swatch beside it. */

const S1 = '#2563EB';
const S2 = '#C47F17';
const SURFACE = '#FFFFFF';

export function Legend({ items }: { items: { color: string; label: string; value: string }[] }) {
  return (
    <ul className="space-y-2">
      {items.map(it => (
        <li key={it.label} className="flex items-center justify-between gap-4 text-sm">
          <span className="flex items-center gap-2 text-ink-soft">
            <span className="w-3 h-3 rounded-[3px] shrink-0" style={{ background: it.color }} />
            {it.label}
          </span>
          <span className="font-semibold tabular-nums text-ink">{it.value}</span>
        </li>
      ))}
    </ul>
  );
}

/** Two-part donut, e.g. principal vs interest. */
export function Donut({ a, b, labelA, labelB, center }: { a: number; b: number; labelA: string; labelB: string; center: string }) {
  const [hover, setHover] = useState<'a' | 'b' | null>(null);
  const total = a + b || 1;
  const r = 70;
  const c = 2 * Math.PI * r;
  const gap = 2; // surface gap between segments, in px of arc length
  const lenA = Math.max(0, (a / total) * c - gap);
  const lenB = Math.max(0, (b / total) * c - gap);
  const pct = (v: number) => `${Math.round((v / total) * 100)}%`;
  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div className="relative w-44 h-44 shrink-0">
        <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90" role="img" aria-label={`${labelA} ${pct(a)}, ${labelB} ${pct(b)}`}>
          <circle cx="90" cy="90" r={r} fill="none" stroke="#F1ECE2" strokeWidth="22" />
          <circle cx="90" cy="90" r={r} fill="none" stroke={S1} strokeWidth={hover === 'a' ? 26 : 22}
            strokeDasharray={`${lenA} ${c - lenA}`} strokeDashoffset={-gap / 2}
            onMouseEnter={() => setHover('a')} onMouseLeave={() => setHover(null)} style={{ transition: 'stroke-width .15s' }} />
          <circle cx="90" cy="90" r={r} fill="none" stroke={S2} strokeWidth={hover === 'b' ? 26 : 22}
            strokeDasharray={`${lenB} ${c - lenB}`} strokeDashoffset={-((a / total) * c) - gap / 2}
            onMouseEnter={() => setHover('b')} onMouseLeave={() => setHover(null)} style={{ transition: 'stroke-width .15s' }} />
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center pointer-events-none">
          <div>
            <div className="text-[11px] uppercase tracking-[0.12em] text-ink-muted">{hover ? (hover === 'a' ? labelA : labelB) : 'Total'}</div>
            <div className="font-display text-xl font-bold tabular-nums">{hover ? pct(hover === 'a' ? a : b) : center}</div>
          </div>
        </div>
      </div>
      <div className="w-full">
        <Legend items={[
          { color: S1, label: `${labelA} (${pct(a)})`, value: inr(a) },
          { color: S2, label: `${labelB} (${pct(b)})`, value: inr(b) },
        ]} />
      </div>
    </div>
  );
}

/** Stacked columns per year (e.g. invested + gains), with a hover tooltip. */
export function StackedYears({ rows, labelA, labelB, legend = true }: { rows: { year: number; a: number; b: number }[]; labelA: string; labelB: string; legend?: boolean }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 560;
  const H = 220;
  const pad = { l: 48, r: 8, t: 12, b: 26 };
  const max = Math.max(...rows.map(r => r.a + r.b), 1);
  // clean tick step
  const raw = max / 4;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= raw) ?? raw;
  const top = Math.ceil(max / step) * step;
  const ticks = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step);
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;
  const band = plotW / rows.length;
  const barW = Math.min(24, band * 0.7);
  const y = (v: number) => pad.t + plotH - (v / top) * plotH;
  const every = Math.ceil(rows.length / 10);
  const h = hover !== null ? rows[hover] : null;

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={`${labelA} and ${labelB} by year`}>
        {ticks.map(t => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#ECE6DA" strokeWidth="1" />
            <text x={pad.l - 6} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#6F685C">{inrShort(t).replace('₹', '')}</text>
          </g>
        ))}
        {rows.map((r, i) => {
          const cx = pad.l + band * i + band / 2;
          const x = cx - barW / 2;
          const ya = y(r.a);
          const yb = y(r.a + r.b);
          const radius = 4;
          return (
            <g key={r.year} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              {/* hit target bigger than the mark */}
              <rect x={pad.l + band * i} y={pad.t} width={band} height={plotH} fill="transparent" />
              {hover === i && <rect x={pad.l + band * i + 1} y={pad.t} width={band - 2} height={plotH} fill="#F7F4EE" />}
              <rect x={x} y={ya} width={barW} height={Math.max(0, y(0) - ya)} fill={S1} />
              {r.b > 0 && (
                <path
                  d={`M${x},${ya - 2} V${yb + radius} Q${x},${yb} ${x + radius},${yb} H${x + barW - radius} Q${x + barW},${yb} ${x + barW},${yb + radius} V${ya - 2} Z`}
                  fill={S2}
                />
              )}
              {r.b > 0 && <rect x={x} y={ya - 2} width={barW} height={2} fill={SURFACE} />}
              {(i % every === 0 || i === rows.length - 1) && (
                <text x={cx} y={H - 8} textAnchor="middle" fontSize="11" fill="#6F685C">Y{r.year}</text>
              )}
            </g>
          );
        })}
        <line x1={pad.l} x2={W - pad.r} y1={y(0)} y2={y(0)} stroke="#D8D0C2" strokeWidth="1" />
      </svg>
      {h && (
        <div className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 rounded-xl bg-ink text-white text-xs px-3 py-2 shadow-soft tabular-nums">
          <div className="font-semibold mb-1">Year {h.year}</div>
          <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: S1 }} />{labelA}: {inr(h.a)}</div>
          <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: S2 }} />{labelB}: {inr(h.b)}</div>
          <div className="mt-1 border-t border-white/20 pt-1">Total: {inr(h.a + h.b)}</div>
        </div>
      )}
      {legend && <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-soft">
        <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-[3px]" style={{ background: S1 }} /> {labelA}</span>
        <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-[3px]" style={{ background: S2 }} /> {labelB}</span>
      </div>}
    </div>
  );
}

/** BMI scale with labelled zones and a marker. Status colours always come with a text label. */
export function BmiScale({ value }: { value: number }) {
  const min = 14;
  const max = 40;
  const zones = [
    { from: min, to: 18.5, label: 'Under', color: '#60A5FA' },
    { from: 18.5, to: 25, label: 'Healthy', color: '#22A06B' },
    { from: 25, to: 30, label: 'Over', color: '#E2A400' },
    { from: 30, to: max, label: 'Obese', color: '#D9473B' },
  ];
  const pos = (v: number) => ((Math.min(max, Math.max(min, v)) - min) / (max - min)) * 100;
  return (
    <div className="pt-7" role="img" aria-label={`BMI ${value.toFixed(1)} on a scale from ${min} to ${max}`}>
      <div className="relative">
        <div className="absolute -top-7 -translate-x-1/2 flex flex-col items-center transition-[left] duration-300" style={{ left: `${pos(value)}%` }}>
          <span className="rounded-md bg-ink text-white text-xs font-bold px-1.5 py-0.5 tabular-nums">{value.toFixed(1)}</span>
          <span className="w-0 h-0 border-x-[5px] border-x-transparent border-t-[6px] border-t-ink" />
        </div>
        <div className="flex h-3 rounded-full overflow-hidden gap-[2px]">
          {zones.map(z => <span key={z.label} style={{ width: `${pos(z.to) - pos(z.from)}%`, background: z.color }} />)}
        </div>
      </div>
      <div className="relative h-9 mt-1.5 text-[11px] text-ink-muted">
        {zones.map(z => (
          <span key={z.label} className="absolute -translate-x-1/2 text-center leading-tight" style={{ left: `${(pos(z.from) + pos(z.to)) / 2}%` }}>
            {z.label}<br />{z.from === min ? `< ${z.to}` : z.to === max ? `${z.from}+` : `${z.from}–${z.to - 0.1}`}
          </span>
        ))}
      </div>
    </div>
  );
}

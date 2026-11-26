import { useEffect, useId, useState, type FormEvent, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Copy, LayoutGrid, MessageCircle, PhoneCall } from 'lucide-react';

export const TRINITY_URL = 'https://trinity-tech.vercel.app';
export const START_PROJECT_URL = `${TRINITY_URL}/project?category=${encodeURIComponent('Calculator Tools')}`;
export const trinityWhatsapp = (about: string) =>
  `https://wa.me/917075452718?text=${encodeURIComponent(`Hi Trinity Tech, I saw ${about} in Trinity Calculator (Prototype) and would like calculator tools on my website.`)}`;

/* ---------- routing ---------- */

const parse = () => window.location.hash.replace(/^#\/?/, '').split('/')[0] || '';
export function useRoute(): string {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const on = () => {
      setRoute(parse());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 16, behavior: reduce ? 'auto' : 'smooth' });
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

/* ---------- Trinity prototype chrome ---------- */

export function PrototypeBar({ title, index, total, prev, next }: { title: string; index: number; total: number; prev?: { slug: string }; next?: { slug: string } }) {
  return (
    <div role="note" className="bg-gradient-to-r from-[#b8741a] via-[#e8a33d] to-[#f6d28a] text-[#1b1407] text-[12.5px]">
      <div className="wrap py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
        <a href="#/" className="inline-flex items-center gap-1.5 font-semibold hover:underline underline-offset-2">
          <LayoutGrid className="w-3.5 h-3.5" /> All calculators
        </a>
        <span className="flex items-center gap-2">
          <span className="rounded-full bg-[#1b1407] text-gold-light px-2 py-0.5 text-[10.5px] font-bold tracking-[0.14em]">PROTOTYPE</span>
          <span>Calculator {index + 1} of {total}: <b>{title}</b></span>
        </span>
        <span className="flex items-center gap-3 font-semibold">
          {prev && <a href={`#/${prev.slug}`} className="inline-flex items-center gap-1 hover:underline underline-offset-2"><ArrowLeft className="w-3.5 h-3.5" /> Prev</a>}
          {next && <a href={`#/${next.slug}`} className="inline-flex items-center gap-1 hover:underline underline-offset-2">Next <ArrowRight className="w-3.5 h-3.5" /></a>}
        </span>
      </div>
    </div>
  );
}

export function TrinityLogo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#/" className="flex items-center gap-2.5">
      <img src="/mark.png" alt="" className="w-10 h-8 object-contain drop-shadow-[0_0_10px_rgba(232,163,61,0.45)]" />
      <span className="leading-none">
        <span className={`block font-brand font-bold tracking-[0.12em] text-[15px] ${dark ? 'text-white' : 'text-ink'}`}>
          TRINITY CALCULATOR <span className="font-sans tracking-normal text-gold-dark text-[13px]">(Prototype)</span>
        </span>
        <span className={`block text-[11px] mt-1 ${dark ? 'text-white/50' : 'text-ink-muted'}`}>by Trinity Tech</span>
      </span>
    </a>
  );
}

export function TrinityCredit({ dark = false }: { dark?: boolean }) {
  return (
    <a href={TRINITY_URL} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 text-xs ${dark ? 'text-white/60' : 'text-ink-muted'}`}>
      <img src="/mark.png" alt="" className="w-6 h-5 object-contain" />
      <span className={`font-brand tracking-[0.14em] ${dark ? 'text-white' : 'text-ink'}`}>TRINITY TECH</span>
      <span>· Build. Innovate. Transform.</span>
    </a>
  );
}

/* ---------- inputs ---------- */

/** Number input with an optional slider. Shows an error instead of calculating with a bad value. */
export function NumberField({
  label, value, onChange, min, max, step = 1, prefix, suffix, slider = true, hint,
}: {
  label: string; value: number; onChange: (v: number) => void; min: number; max: number; step?: number;
  prefix?: string; suffix?: string; slider?: boolean; hint?: string;
}) {
  const id = useId();
  const [text, setText] = useState(String(value));
  const [error, setError] = useState('');
  useEffect(() => {
    // keep the box in sync when the slider moves
    if (Number(text) !== value) setText(String(value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const commit = (raw: string) => {
    setText(raw);
    const n = Number(raw.replace(/,/g, ''));
    if (raw.trim() === '' || !Number.isFinite(n)) return setError('Please enter a number.');
    if (n < min || n > max) return setError(`Enter a value from ${min.toLocaleString('en-IN')} to ${max.toLocaleString('en-IN')}.`);
    setError('');
    onChange(n);
  };
  const fill = `${((value - min) / (max - min)) * 100}%`;

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="label">{label}</label>
        <div className={`flex items-center rounded-xl border bg-white ${error ? 'border-red-500' : 'border-line focus-within:border-gold-dark'} w-40`}>
          {prefix && <span className="pl-3 text-ink-muted text-sm">{prefix}</span>}
          <input id={id} inputMode="decimal" value={text} onChange={e => commit(e.target.value)} aria-invalid={Boolean(error)}
            className="w-full min-w-0 h-10 px-2 bg-transparent outline-none text-right font-semibold tabular-nums text-[15px]" />
          {suffix && <span className="pr-3 text-ink-muted text-sm">{suffix}</span>}
        </div>
      </div>
      {slider && (
        <input type="range" min={min} max={max} step={step} value={Math.min(max, Math.max(min, value))}
          onChange={e => commit(e.target.value)} style={{ ['--fill' as string]: fill }} className="mt-3" aria-label={`${label} slider`} />
      )}
      {error ? <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p> : hint && <p className="mt-1.5 text-xs text-ink-muted">{hint}</p>}
    </div>
  );
}

export function Segmented<T extends string | number>({ value, options, onChange, label }: { value: T; options: { v: T; l: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex flex-wrap p-1 rounded-full bg-paper border border-line">
      {options.map(o => (
        <button key={String(o.v)} type="button" onClick={() => onChange(o.v)} aria-pressed={value === o.v}
          className={`px-3.5 h-9 rounded-full text-sm font-semibold transition-colors ${value === o.v ? 'bg-ink text-white' : 'text-ink-soft hover:text-ink'}`}>
          {o.l}
        </button>
      ))}
    </div>
  );
}

/* ---------- results ---------- */

export function ShareBar({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  };
  return (
    <div className="flex flex-wrap gap-2">
      <button onClick={copy} className="btn-ghost h-10">{copied ? <><Check className="w-4 h-4" /> Copied</> : <><Copy className="w-4 h-4" /> Copy result</>}</button>
      <a href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" className="btn h-10 bg-[#25D366] text-[#062b14]">
        <MessageCircle className="w-4 h-4" /> Share on WhatsApp
      </a>
    </div>
  );
}

/** Shows how a business turns calculator visitors into enquiries. Saves only in this browser. */
export function LeadBox({ business, offer, button, slug }: { business: string; offer: string; button: string; slug: string }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setError('Please enter your name.');
    if (!/^\+?\d[\d\s-]{8,13}\d$/.test(phone.trim())) return setError('Please enter a valid phone number.');
    try {
      const key = `trinity-calculator-demo:${slug}:leads`;
      const list = JSON.parse(localStorage.getItem(key) || '[]');
      localStorage.setItem(key, JSON.stringify([...list, { name: name.trim(), at: new Date().toISOString() }]));
    } catch { /* ignore */ }
    setError('');
    setDone(true);
  };
  return (
    <div className="rounded-3xl bg-night text-white p-6 sm:p-7">
      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-light">How a business uses this</div>
      <h3 className="mt-2 font-display text-xl font-bold">{business}: {offer}</h3>
      {done ? (
        <p className="mt-4 flex items-start gap-2 text-white/80" role="status">
          <Check className="w-5 h-5 text-gold shrink-0" /> Thanks, {name.trim()}! In a real site the business gets your number and calls you. Prototype only: nothing was sent.
        </p>
      ) : (
        <form onSubmit={submit} noValidate className="mt-4 flex flex-col sm:flex-row gap-2">
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" autoComplete="name" aria-label="Your name"
            className="h-11 rounded-full bg-white/10 px-4 text-white placeholder:text-white/50 outline-none focus:bg-white/15 flex-1 min-w-0" />
          <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone" inputMode="tel" autoComplete="tel" aria-label="Phone number"
            className="h-11 rounded-full bg-white/10 px-4 text-white placeholder:text-white/50 outline-none focus:bg-white/15 flex-1 min-w-0" />
          <button className="btn-gold"><PhoneCall className="w-4 h-4" /> {button}</button>
        </form>
      )}
      {error && <p className="mt-2 text-sm text-gold-light">{error}</p>}
      <p className="mt-3 text-xs text-white/50">Sample business for this prototype. The form only saves in your browser.</p>
    </div>
  );
}

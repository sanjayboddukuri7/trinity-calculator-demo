import { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Code2, Globe, MessageCircle, MousePointerClick, PhoneCall, Repeat, Search, Share2, Smartphone, Sparkles,
} from 'lucide-react';
import { CALCS, type CalcMeta } from './calcs';
import { LeadBox, PrototypeBar, Reveal, START_PROJECT_URL, TrinityCredit, TrinityLogo, scrollToId, trinityWhatsapp } from './shared';

/* ---------- one calculator ---------- */

export function CalcPage({ calc }: { calc: CalcMeta }) {
  const index = CALCS.indexOf(calc);
  const { Component, icon: Icon } = calc;
  useEffect(() => {
    document.title = `${calc.name} — Trinity Calculator (Prototype)`;
  }, [calc]);

  return (
    <>
      <PrototypeBar title={calc.name} index={index} total={CALCS.length} prev={CALCS[index - 1]} next={CALCS[index + 1]} />
      <header className="wrap h-16 flex items-center justify-between gap-4">
        <TrinityLogo />
        <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-gold hidden sm:inline-flex h-10">Get calculators on your site <ArrowUpRight className="w-4 h-4" /></a>
      </header>

      <main className="wrap pb-20">
        <section className="pt-6 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="flex items-start gap-4">
            <span className="w-14 h-14 rounded-2xl bg-gold-soft text-gold-dark grid place-items-center shrink-0"><Icon className="w-7 h-7" /></span>
            <div>
              <h1 className="font-display text-3xl sm:text-[40px] leading-tight font-bold">{calc.name}</h1>
              <p className="mt-1 text-ink-soft text-lg">{calc.tagline}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5 md:justify-end md:max-w-sm">
            {calc.usedBy.map(u => <span key={u} className="rounded-full bg-white border border-line px-3 py-1 text-xs font-medium text-ink-soft">{u}</span>)}
          </div>
        </section>

        <Component />

        <section className="mt-8 grid lg:grid-cols-2 gap-5">
          <div className="card p-6 sm:p-7 space-y-3 text-[15px] text-ink-soft leading-relaxed">
            <h2 className="font-display text-xl font-bold text-ink">How it's calculated</h2>
            {calc.how}
          </div>
          <div className="space-y-4">
            <div className="card p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold">Why businesses add this</h2>
              <p className="mt-2 text-ink-soft">{calc.why}</p>
            </div>
            <LeadBox slug={calc.slug} {...calc.lead} />
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold">More calculators</h2>
          <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {CALCS.filter(c => c.slug !== calc.slug).map(c => (
              <a key={c.slug} href={`#/${c.slug}`} className="group card p-4 flex items-center gap-3 hover:-translate-y-0.5 transition-transform">
                <span className="w-10 h-10 rounded-xl bg-gold-soft text-gold-dark grid place-items-center shrink-0"><c.icon className="w-5 h-5" /></span>
                <span className="text-sm font-semibold leading-tight">{c.name}</span>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Footer({ dark = false }: { dark?: boolean }) {
  return (
    <footer className={`border-t ${dark ? 'border-white/10' : 'border-line'}`}>
      <div className={`wrap py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm ${dark ? 'text-white/50' : 'text-ink-muted'}`}>
        <p><b className={dark ? 'text-white' : 'text-ink'}>Trinity Calculator (Prototype)</b> is a prototype by Trinity Tech. Sample businesses are made up.</p>
        <TrinityCredit dark={dark} />
      </div>
    </footer>
  );
}

/* ---------- home ---------- */

const BENEFITS = [
  { icon: Search, title: 'Found on Google', text: 'People search "EMI calculator" or "GST calculator" every day. A good tool brings them to your site.' },
  { icon: Repeat, title: 'Visitors come back', text: 'A useful tool gets bookmarked and reused, so your brand stays in front of them.' },
  { icon: PhoneCall, title: 'Turns into enquiries', text: 'Right next to the result, a "get a callback" box catches people at the moment they are ready.' },
  { icon: Share2, title: 'Shared on WhatsApp', text: 'Results can be copied or shared, and every share carries your name.' },
];

export function Home() {
  useEffect(() => {
    document.title = 'Trinity Calculator (Prototype) — calculator tools by Trinity Tech';
  }, []);
  return (
    <div className="bg-night text-white">
      <div role="note" className="bg-gradient-to-r from-[#b8741a] via-[#e8a33d] to-[#f6d28a] text-[#1b1407] text-[12.5px]">
        <div className="wrap py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <span className="rounded-full bg-[#1b1407] text-gold-light px-2 py-0.5 text-[10.5px] font-bold tracking-[0.14em]">PROTOTYPE</span>
          <span>Sample calculator tools by Trinity Tech. The businesses shown are made up.</span>
        </div>
      </div>
      <header className="wrap h-16 flex items-center justify-between gap-4">
        <TrinityLogo dark />
        <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-gold hidden sm:inline-flex h-10">Get calculators on your site <ArrowUpRight className="w-4 h-4" /></a>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_85%_20%,rgba(232,163,61,0.18),transparent_70%)]" />
        <div className="wrap relative pt-10 sm:pt-16 pb-20 grid lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
          <div>
            <span className="inline-flex rounded-full bg-white/10 text-gold-light px-3 py-1 text-xs font-semibold">What are calculator tools?</span>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="mt-5 font-serif text-[42px] sm:text-[60px] leading-[1.05] font-bold">
              Useful tools that<br />
              <span className="bg-gradient-to-r from-[#e8a33d] to-[#f6d28a] bg-clip-text text-transparent">bring customers back.</span>
            </motion.h1>
            <p className="mt-6 text-lg text-white/70 max-w-xl">
              Calculator tools are <b className="text-white">small, free calculators on your website</b>, like an EMI calculator on a loan
              agent's site or a BMI calculator on a gym's site. Visitors come to use the tool, trust you for it, and leave their number.
            </p>
            <p className="mt-3 text-white/60 max-w-xl">Try the <b className="text-white">{CALCS.length} working calculators</b> below. Each one shows the kind of business that would use it.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => scrollToId('tools')} className="btn-gold">See the calculators <ArrowDown className="w-4 h-4" /></button>
              <a href={trinityWhatsapp('the calculator tools')} target="_blank" rel="noreferrer" className="btn bg-white/10 text-white hover:bg-white/15">
                <MessageCircle className="w-4 h-4" /> Ask Trinity Tech
              </a>
            </div>
          </div>
          <FlowCard />
        </div>
      </section>

      <section className="bg-paper text-ink py-20 sm:py-24">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold">Why add a calculator to your website?</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.06}>
                <div className="h-full card p-6">
                  <span className="w-10 h-10 rounded-xl bg-gold-soft text-gold-dark grid place-items-center"><b.icon className="w-5 h-5" /></span>
                  <h3 className="mt-4 font-semibold">{b.title}</h3>
                  <p className="mt-1.5 text-sm text-ink-soft leading-relaxed">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="tools" className="py-20 sm:py-28">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex rounded-full bg-white/10 text-gold-light px-3 py-1 text-xs font-semibold">The calculators</span>
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold mt-4">Pick one and try it.</h2>
            <p className="mt-4 text-white/60 text-lg">Results update as you type. Each page also shows the formula and a sample enquiry box.</p>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CALCS.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 0.06} className="h-full">
                <a href={`#/${c.slug}`} className="group h-full rounded-3xl bg-white text-ink p-6 flex flex-col hover:-translate-y-1 transition-transform shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]">
                  <span className="w-12 h-12 rounded-2xl bg-gold-soft text-gold-dark grid place-items-center"><c.icon className="w-6 h-6" /></span>
                  <h3 className="mt-4 font-display text-xl font-bold">{c.name}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{c.tagline}</p>
                  <p className="mt-3 text-sm flex-1"><b>Used by:</b> <span className="text-ink-soft">{c.usedBy.join(', ')}</span></p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark">
                    Try it <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6">
            <a href={START_PROJECT_URL} target="_blank" rel="noreferrer"
              className="group flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border-2 border-dashed border-white/20 p-6 hover:border-gold transition-colors">
              <div>
                <div className="font-serif text-xl font-bold">Need a different calculator?</div>
                <p className="text-sm text-white/60 mt-1">Fee calculator, quote estimator, home loan eligibility, solar savings, interior cost… we build it for your business.</p>
              </div>
              <span className="text-sm font-semibold text-gold-light group-hover:underline inline-flex items-center gap-1">Start a project <ArrowUpRight className="w-4 h-4" /></span>
            </a>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper text-ink py-20">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="font-serif text-3xl sm:text-[40px] leading-tight font-bold">Every calculator includes</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { icon: Sparkles, t: 'Instant results', d: 'Updates as you type or drag a slider.' },
              { icon: MousePointerClick, t: 'Input checks', d: 'Clear messages instead of wrong answers.' },
              { icon: Smartphone, t: 'Works on phones', d: 'Big touch-friendly sliders and buttons.' },
              { icon: Code2, t: 'Fits your website', d: 'Your colours, logo and enquiry form.' },
            ].map(x => (
              <div key={x.t} className="card p-5">
                <x.icon className="w-5 h-5 text-gold-dark" />
                <h3 className="mt-3 font-semibold">{x.t}</h3>
                <p className="mt-1 text-sm text-ink-soft">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="wrap">
          <Reveal>
            <div className="rounded-[36px] bg-gradient-to-br from-[#26211A] to-night border border-white/10 px-6 py-14 sm:p-16 text-center">
              <Globe className="w-10 h-10 mx-auto text-gold" />
              <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold mt-5">Want calculators on your website?</h2>
              <p className="mt-4 text-white/60 text-lg max-w-xl mx-auto">Trinity Tech builds them in your brand, connected to your enquiry form or WhatsApp.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-gold">Start a project <ArrowRight className="w-4 h-4" /></a>
                <a href={trinityWhatsapp('the calculator tools')} target="_blank" rel="noreferrer" className="btn bg-[#25D366] text-[#062b14]"><MessageCircle className="w-4 h-4" /> WhatsApp us</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <Footer dark />
    </div>
  );
}

/** Visitor uses the calculator -> sees result -> leaves number. */
function FlowCard() {
  return (
    <div className="mx-auto w-full max-w-md" aria-label="Example: a visitor checks their EMI on a loan agent's website, sees the result, and requests a callback.">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-3xl bg-white text-ink p-5 shadow-glow">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-ink-muted">sample-finance.in / emi-calculator</span>
          <span className="rounded-full bg-gold-soft text-gold-dark px-2 py-0.5 font-semibold">Free tool</span>
        </div>
        <div className="mt-4 space-y-3">
          {[{ l: 'Loan amount', v: '₹25,00,000', f: '55%' }, { l: 'Interest rate', v: '8.5%', f: '28%' }, { l: 'Tenure', v: '20 years', f: '66%' }].map(r => (
            <div key={r.l}>
              <div className="flex justify-between text-sm"><span className="text-ink-soft">{r.l}</span><b className="tabular-nums">{r.v}</b></div>
              <div className="mt-1.5 h-1.5 rounded-full bg-line"><div className="h-full rounded-full bg-gold" style={{ width: r.f }} /></div>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-2xl bg-paper p-4 flex items-end justify-between">
          <div><div className="text-xs text-ink-muted">Monthly EMI</div><div className="font-display text-3xl font-bold tabular-nums">₹21,696</div></div>
          <div className="text-right text-xs text-ink-muted">Total interest<br /><b className="text-ink text-sm tabular-nums">₹27.07 L</b></div>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
        className="relative -mt-3 mx-6 rounded-2xl bg-[#1c1712] border border-white/10 p-4 flex items-center gap-3">
        <PhoneCall className="w-5 h-5 text-gold shrink-0" />
        <div className="text-sm"><b>Want a lower rate?</b> <span className="text-white/60">Leave your number for a callback.</span></div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2 }}
        className="mt-4 mx-auto w-fit rounded-full bg-[#25D366] text-[#062b14] px-4 py-2 text-sm font-bold">New enquiry: Ravi · 98xxx xxx10</motion.div>
    </div>
  );
}

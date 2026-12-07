import SectionHeader from '@/components/SectionHeader';
import Icon from '@/components/Icons';
import Reveal from '@/components/Reveal';
import { HOME_PROOF } from '@/lib/site';

// Dark proof panel inside the warm section. TRUE facts only (owner-confirmed 2026-12-06): two countries, free audit in 24h, four core services, since 2025.
export default function HomeProof() {
  return (
    <section className="bg-paper pb-16 lg:pb-24" aria-labelledby="proof-title">
      <div className="container-site">
        <div className="on-dark grid items-center gap-12 rounded-lg bg-ink-900 p-6 sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:p-16">
          <div>
            <SectionHeader id="proof-title" eyebrow="Why it works" title="Plain, honest work with" accent="no surprises." lead="You always know what we are working on, why we are doing it and what it costs." className="!mb-8" />
            <ul className="space-y-4">
              {HOME_PROOF.checklist.map((c) => (
                <li key={c} className="flex items-start gap-3 text-ink-0">
                  <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-pill bg-accent/20 text-accent"><Icon name="check" className="h-3.5 w-3.5" /></span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <ul className="grid grid-cols-2 gap-4">
            {HOME_PROOF.stats.map((s, i) => (
              <Reveal as="li" key={s.label} delay={i * 80} className="rounded-lg border border-ink-700 bg-ink-800 p-6">
                <p className="h2 text-ink-0">{s.value}</p>
                <p className="mt-2 text-sm font-semibold text-ink-0">{s.label}</p>
                <p className="mt-1 text-xs text-ink-300">{s.note}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

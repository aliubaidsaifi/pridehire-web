import { PORTFOLIO_NAMES, TRUST_BADGES } from '@/lib/site';

// Strip under the hero: the seven owner-approved project names (names only, no logos until the owner supplies them with permission) and the existing site wording
// "Free Consultation / No Long-Term Contracts". No ratings, counts, claims or links.
export default function ClientStrip() {
  return (
    <section className="border-y border-line bg-paper py-10 sm:py-12" aria-labelledby="clients-title">
      <div className="container-px">
        <p id="clients-title" className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted">Selected clients and projects</p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-12">
          {PORTFOLIO_NAMES.map((n) => (
            <li key={n} className="font-display text-lg font-semibold tracking-tight text-ink/60 transition-colors hover:text-ink sm:text-xl">{n}</li>
          ))}
        </ul>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {TRUST_BADGES.map((b) => (
            <li key={b} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-3.5 w-3.5 text-accent" aria-hidden><path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

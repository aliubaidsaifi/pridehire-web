import { PORTFOLIO_PROJECTS, MIN_STRIP_NAMES, TRUST_BADGES } from '@/lib/site';

// Strip under the hero: the owner-confirmed project names (names only, no logos until the owner supplies them with permission) and the existing site wording
// "Free Consultation / No Long-Term Contracts". No ratings, counts, claims or links.
export default function ClientStrip() {
  if (PORTFOLIO_PROJECTS.length < MIN_STRIP_NAMES) return null; // too few names for a "selected clients" strip (the code stays; add names to lib/site.js to bring it back)
  return (
    <section className="border-y border-line bg-paper py-10 sm:py-12" aria-labelledby="clients-title">
      <div className="container-px">
        <p id="clients-title" className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted">Selected clients and projects</p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-12">
          {PORTFOLIO_PROJECTS.map((p) => (
            <li key={p.name} className="font-display text-lg font-semibold tracking-tight text-ink/60 transition-colors hover:text-ink sm:text-xl">{p.name}{p.label && <span className="ms-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted">{p.label}</span>}</li>
          ))}
        </ul>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {TRUST_BADGES.map((b) => (
            <li key={b} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-3.5 w-3.5 text-accent" aria-hidden><path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

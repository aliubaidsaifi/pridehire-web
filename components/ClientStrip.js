import { PORTFOLIO_PROJECTS, MIN_STRIP_NAMES } from '@/lib/site';
import SectionHeader from '@/components/SectionHeader';
import { toneBg } from '@/lib/tone';

// Compact strip under the showcase: the owner-confirmed project names as plain text wordmarks (no logos until the owner supplies them with permission) in a slow marquee.
// Names only: no ratings, counts, claims or links. The FIRST list is the real, readable one; the other lists are aria-hidden copies that only fill the marquee.
function Names({ hidden = false, ownBrand, projects }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex flex-none items-center gap-x-12 pe-12">
      {projects.map((p) => (
        <li key={p.name} className="whitespace-nowrap font-display text-h3 font-bold text-muted transition-colors hover:text-ink">
          {p.name}{p.label && <span className="ms-3 align-middle text-xs font-semibold uppercase tracking-wider text-muted">{ownBrand || p.label}</span>}
        </li>
      ))}
    </ul>
  );
}

export default function ClientStrip({ tone, eyebrow = 'Trusted by ambitious brands across the world', ownBrand, projects = PORTFOLIO_PROJECTS }) {
  if (projects.length < MIN_STRIP_NAMES) return null; // too few names for the strip (add names to lib/site.js to bring it back)
  return (
    <section className={`${toneBg(tone)} py-12 lg:py-16`} aria-labelledby="clients-title">
      <div className="container-site">
        <SectionHeader id="clients-title" eyebrow={eyebrow} align="center" className="!mb-6" />
      </div>
      <div className="marquee">
        <div className="marquee-track flex w-max animate-marquee">
          <div className="flex flex-none"><Names ownBrand={ownBrand} projects={projects} /><Names hidden ownBrand={ownBrand} projects={projects} /><Names hidden ownBrand={ownBrand} projects={projects} /></div>
          <div aria-hidden className="flex flex-none"><Names hidden ownBrand={ownBrand} projects={projects} /><Names hidden ownBrand={ownBrand} projects={projects} /><Names hidden ownBrand={ownBrand} projects={projects} /></div>
        </div>
      </div>
    </section>
  );
}

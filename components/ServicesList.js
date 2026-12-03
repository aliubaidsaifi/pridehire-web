import Link from 'next/link';
import { SERVICES } from '@/lib/site';

/* Clean solutions list — no accordion. Each row: label + description + Read more. */
export default function ServicesList() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container-px">
        <h2 className="font-display text-4xl font-semibold tracking-tightest text-ink sm:text-6xl">Our solutions</h2>

        <div className="mt-12 border-t border-line">
          {SERVICES.map((s, i) => (
            <div key={s.slug} id={s.slug} className="scroll-mt-28 grid items-center gap-6 border-b border-line py-10 sm:grid-cols-[1fr_minmax(0,220px)] sm:gap-10 sm:py-12 lg:grid-cols-[72px_260px_1fr_minmax(0,220px)]">
              <span className="ph-numeral hidden font-display text-5xl font-semibold leading-none lg:block" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-ink sm:col-span-2 lg:col-span-1">{s.title}</h3>
              <div className="sm:col-start-1 lg:col-start-3">
                <p className="ph-left max-w-xl font-display text-xl font-medium leading-snug tracking-tight text-ink sm:text-2xl">
                  {s.outcome}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.points.map((pt) => <li key={pt} className="rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">{pt}</li>)}
                </ul>
                <Link href={`/services/${s.slug}`} className="btn-ghost mt-7 group">
                  Read more<span className="sr-only"> about {s.title}</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 transition-transform duration-500 ease-expo ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
              <img src={`/services/${s.slug}.webp`} alt="" loading="lazy" decoding="async" width="440" height="330" className="hidden aspect-[4/3] w-full rounded-2xl border border-line object-cover sm:row-span-2 sm:col-start-2 sm:row-start-2 sm:block lg:col-start-4 lg:row-span-1 lg:row-start-auto" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
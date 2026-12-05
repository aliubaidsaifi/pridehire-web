import { notFound } from 'next/navigation';
import LpNav from '@/components/LpNav';
import LeadForm from '@/components/LeadForm';
import { LANDING, SERVICE_DETAILS, TRUST_BADGES, SITE } from '@/lib/site';
import { contactFor, waLink, telLink } from '@/lib/markets';
import { FaqSchema } from '@/components/Schema';


export function generateStaticParams() {
  return Object.keys(LANDING).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const lp = LANDING[slug];
  if (!lp) return {};
  return {
    title: `${lp.badge} — ${SITE.name}`,
    description: lp.sub,
    robots: { index: false, follow: false },
  };
}

export default async function LandingPage({ params }) {
  const { slug } = await params;
  const lp = LANDING[slug];
  const detail = SERVICE_DETAILS[slug];
  if (!lp) notFound();

  return (
    <>
     <FaqSchema faqs={lp.faqs} />
      <LpNav />

      <section className="relative overflow-hidden pt-14 sm:pt-20">
        <div aria-hidden className="bg-grid bg-grid-fade pointer-events-none absolute inset-x-0 top-0 h-[520px]" />
        <div aria-hidden className="pointer-events-none absolute -end-32 top-10 h-[380px] w-[420px] rounded-full bg-accent/[0.08] blur-[120px]" />
        <div className="container-px relative grid items-start gap-12 pb-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-20">
          <div className="lg:pt-8">
            <span className="eyebrow">{lp.badge}</span>
            <h1 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tightest text-ink sm:text-6xl">{lp.hero}</h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted">{lp.sub}</p>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {lp.benefits.slice(0, 3).map((b) => (
                <span key={b.title} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-3.5 w-3.5 text-accent"><path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  {b.title}
                </span>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-muted">
              {TRUST_BADGES.join(' · ')}
            </div>
          </div>
          <div className="lg:sticky lg:top-24" id="quote"><LeadForm service={lp.badge} /></div>
        </div>
      </section>

      {detail && (
        <section className="border-t border-line py-12 sm:py-16">
          <div className="container-px">
            <div className="max-w-3xl">
              <span className="eyebrow">What we do</span>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tightest text-ink sm:text-5xl">{detail.heroTitle}</h2>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-muted">{detail.intro}</p>
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-line bg-paper py-12 sm:py-16">
        <div className="container-px">
          <div className="max-w-2xl">
            <span className="eyebrow">Why choose us</span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tightest text-ink sm:text-5xl">The benefits you get</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {lp.benefits.map((b) => (
              <div key={b.title} className="rounded-3xl border border-line bg-white p-7">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/10 text-accent">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5"><path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-ink">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Replaces the former "Results we've delivered" and testimonial sections (owner decision, 2026-12-02): only confirmed facts, no names, ratings or figures. */}
      <section className="border-t border-line bg-paper py-12 sm:py-16">
        <div className="container-px">
          <div className="max-w-2xl">
            <span className="eyebrow">How to get started</span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tightest text-ink sm:text-5xl">Tell us what you need</h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-muted">
              Send your details with the form on this page, call, email or message us on WhatsApp. We reply with the next step.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-12 sm:py-16">
        <div className="container-px grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tightest text-ink sm:text-4xl">Common questions</h2>
            <p className="mt-4 text-muted">Still unsure? Message us on WhatsApp — we reply fast.</p>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-6">Ask on WhatsApp</a>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {lp.faqs.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-lg font-semibold text-ink marker:content-none">
                  {item.q}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
                </summary>
                <p className="mt-3 text-pretty leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-ink py-16 text-white sm:py-24">
        <div className="container-px grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tightest sm:text-5xl">Ready to grow your business?</h2>
            <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-white/70">Get a free quote today. No obligation, no pressure — just honest advice on what will actually work for you.</p>
            <div className="mt-8 space-y-3 text-sm text-white/80">
              <a href={telLink()} className="flex items-center gap-3 hover:text-white"><span className="text-accent">Phone</span> {contactFor().display}</a>
              <a href={`mailto:${SITE.contactEmail}`} className="flex items-center gap-3 hover:text-white"><span className="text-accent">Email</span> {SITE.contactEmail}</a>
              <a href={waLink()} className="flex items-center gap-3 hover:text-white"><span className="text-accent">WhatsApp</span> Chat with us</a>
            </div>
          </div>
          <LeadForm service={lp.badge} />
        </div>
      </section>
    </>
  );
}
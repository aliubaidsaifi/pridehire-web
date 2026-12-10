import { notFound } from 'next/navigation';
import LpNav from '@/components/LpNav';
import LeadForm from '@/components/LeadForm';
import { LANDING, SERVICE_DETAILS, TRUST_BADGES, SITE } from '@/lib/site';
import { contactFor, waLink, telLink } from '@/lib/markets';
import { FaqSchema } from '@/components/Schema';
import Icon from '@/components/Icons';
import Reveal from '@/components/Reveal';
import SectionHeader from '@/components/SectionHeader';
import { Sec } from '@/components/service/Sections';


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

      <section className="svc-hero pb-14 pt-12 sm:pt-16 lg:pb-20">
        <div className="container-site grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="lg:pt-6">
            <p className="eyebrow">{lp.badge}</p>
            <h1 className="svc-h1 mt-5 text-balance text-ink">{lp.hero}</h1>
            <p className="lead mt-6 max-w-xl">{lp.sub}</p>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {lp.benefits.slice(0, 3).map((b) => (
                <li key={b.title} className="inline-flex items-center gap-2 rounded-pill border border-line-warm bg-white px-4 py-2 text-sm font-semibold text-ink">
                  <Icon name="check" className="h-3.5 w-3.5 text-accent-ink" />{b.title}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-muted">{TRUST_BADGES.join(' · ')}</p>
          </div>
          <div className="lg:sticky lg:top-24" id="quote"><LeadForm service={lp.badge} /></div>
        </div>
      </section>

      {detail && (
        <Sec tone="white" id="what" labelledby="what-title">
          <div className="max-w-3xl">
            <SectionHeader id="what-title" eyebrow="What we do" title={detail.heroTitle.split(' ').slice(0, -2).join(' ')} accent={detail.heroTitle.split(' ').slice(-2).join(' ')} lead={detail.intro} className="!mb-0 !max-w-none" />
          </div>
        </Sec>
      )}

      <Sec tone={detail ? 'warm' : 'white'} id="benefits" labelledby="benefits-title">
        <SectionHeader id="benefits-title" align="center" eyebrow="Why choose us" title="The benefits" accent="you get." />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lp.benefits.map((b, i) => (
            <Reveal as="li" key={b.title} delay={(i % 3) * 80} className="svc-card svc-card-hover p-6">
              <span className="icon-chip"><Icon name="check" className="h-5 w-5" /></span>
              <h3 className="mt-5 text-lg font-semibold text-ink">{b.title}</h3>
              <p className="mt-2 text-sm text-muted">{b.body}</p>
            </Reveal>
          ))}
        </ul>
      </Sec>

      {/* Replaces the former "Results we've delivered" and testimonial sections (owner decision, 2026-12-02): only confirmed facts, no names, ratings or figures. */}
      <Sec tone={detail ? 'white' : 'warm'} id="start" labelledby="start-title">
        <div className="max-w-3xl">
          <SectionHeader id="start-title" eyebrow="How to get started" title="Tell us" accent="what you need." lead="Send your details with the form on this page, call, email or message us on WhatsApp. We reply with the next step." className="!mb-0 !max-w-none" />
        </div>
      </Sec>

      <Sec tone={detail ? 'warm' : 'white'} id="faq" labelledby="faq-title">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeader id="faq-title" eyebrow="FAQ" title="Common" accent="questions." lead="Still unsure? Message us on WhatsApp, we reply fast." className="!mb-8" />
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost">Ask on WhatsApp</a>
          </div>
          <div className="divide-y divide-line-warm border-y border-line-warm">
            {lp.faqs.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-semibold text-ink marker:content-none">
                  {item.q}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 shrink-0 text-accent-ink transition-transform duration-base group-open:rotate-45" aria-hidden><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
                </summary>
                <p className="mt-3 text-pretty text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Sec>

      <section className="section bg-white" aria-labelledby="cta-title">
        <div className="container-site">
          <div className="svc-cta grid items-center gap-12 rounded-lg px-6 py-14 text-ink sm:px-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
            <div>
              <SectionHeader id="cta-title" title="Ready to" accent="grow your business?" lead="Get a free quote today. No obligation, no pressure, just honest advice on what will actually work for you." className="!mb-8 !max-w-none" />
              <div className="space-y-3 text-sm font-semibold text-ink">
                <a href={telLink()} className="flex items-center gap-3 hover:underline"><Icon name="phone" className="h-4 w-4" />{contactFor().display}</a>
                <a href={`mailto:${SITE.contactEmail}`} className="flex items-center gap-3 hover:underline"><Icon name="mail" className="h-4 w-4" />{SITE.contactEmail}</a>
                <a href={waLink()} className="flex items-center gap-3 hover:underline"><Icon name="whatsapp" className="h-4 w-4" />Chat with us on WhatsApp</a>
              </div>
            </div>
            <LeadForm service={lp.badge} />
          </div>
        </div>
      </section>
    </>
  );
}

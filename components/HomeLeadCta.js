import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import LeadForm from '@/components/LeadForm';
import WhatsAppLink from '@/components/WhatsAppLink';
import { CtaLink } from '@/components/SaTracked';
import { toneBg } from '@/lib/tone';
import { PHONES, waLink } from '@/lib/markets';

// Closing call to action of the home page: a dark rounded panel with a short inline lead form (name, phone, service; the same validation and tracking as the
// landing-page form) and a WhatsApp button. Both phone numbers are listed on the India home, labelled by who they serve.
// Saudi homes pass `cta` (their own title, lead, buttons, one phone, opening hours) and `form` (the form's labels, so it can be Arabic).
const INDIA = {
  title: 'Ready to', accent: 'grow your business?',
  lead: 'Tell us what you need and we will call you back within one business day, or start with a free audit of your website and Google presence.',
  whatsapp: { href: waLink('global'), label: 'WhatsApp us' },
  secondary: { href: '/free-audit', label: 'Get a free website audit' },
  note: 'Free · No obligation · No lock-in',
  phones: [{ label: 'India & international', ...PHONES.IN }, { label: 'Saudi Arabia', ...PHONES.SA }],
  hours: null,
};
const OUTLINE = 'btn border-white/30 text-white hover:border-white hover:bg-white/10';

export default function HomeLeadCta({ tone, services = [], cta = INDIA, form }) {
  const c = { ...INDIA, ...cta };
  return (
    <section className={`section ${toneBg(tone)}`} aria-labelledby="cta-title">
      <div className="container-site">
        <div className="on-dark relative overflow-hidden rounded-lg bg-ink-900 px-6 py-16 text-center sm:px-12 sm:py-24">
          <div aria-hidden className="pointer-events-none absolute -top-28 start-1/2 h-72 w-[560px] -translate-x-1/2 rounded-pill bg-accent/20 blur-3xl rtl:translate-x-1/2" />
          <div className="relative">
            <SectionHeader id="cta-title" align="center" title={c.title} accent={c.accent} lead={c.lead} className="!mb-8" />
            <LeadForm variant="inline" services={services} labels={form} />
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <WhatsAppLink href={c.whatsapp.href} location="home_cta" className={OUTLINE}>{c.whatsapp.label}</WhatsAppLink>
              {c.secondary && (c.secondary.tracked
                ? <CtaLink href={c.secondary.href} location="home_cta" className={OUTLINE}>{c.secondary.label}</CtaLink>
                : <Link href={c.secondary.href} className={OUTLINE}>{c.secondary.label}</Link>)}
            </div>
            {c.note && <p className="mt-6 text-center text-xs text-white/60">{c.note}</p>}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 text-sm text-white/60 sm:flex-row sm:gap-10">
              {c.phones.map((p) => (
                <p key={p.e164}>{p.label}: <a href={`tel:${p.e164}`} dir="ltr" className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">{p.display}</a></p>
              ))}
              {c.hours && <p>{c.hours}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

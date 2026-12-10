import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import LeadForm from '@/components/LeadForm';
import WhatsAppLink from '@/components/WhatsAppLink';
import { CtaLink } from '@/components/SaTracked';
import { toneBg } from '@/lib/tone';
import { PHONES, waLink } from '@/lib/markets';
import BRAND from '@/lib/brand';

// Closing call to action of the home page: a dark rounded panel with a short inline lead form (name, phone, service; the same validation and tracking as the
// landing-page form) and a WhatsApp button. Both phone numbers are listed on the India home, labelled by who they serve.
// Saudi homes pass `cta` (their own title, lead, buttons, one phone, opening hours) and `form` (the form's labels, so it can be Arabic).
const INDIA = {
  title: 'Ready to', accent: 'grow your business?',
  lead: `Tell us what you need and we will call you back ${BRAND.replyTime}, or start with a free audit of your website and Google presence.`,
  whatsapp: { href: waLink('global'), label: BRAND.cta.whatsapp },
  secondary: { href: '/free-audit', label: BRAND.cta.nav },
  note: 'Free · No obligation · No lock-in',
  phones: [{ label: 'India & international', ...PHONES.IN }, { label: 'Saudi Arabia', ...PHONES.SA }],
  hours: null,
};
const OUTLINE = 'btn border-white/30 text-white hover:border-white hover:bg-white/10';

const OUTLINE_CORAL = 'btn border-ink/40 text-ink hover:border-ink hover:bg-white/40';

// `coral`: the service-page variant, a coral gradient panel with ink text (the footer stays the only dark block).
export default function HomeLeadCta({ tone, services = [], cta = INDIA, form, defaultService = '', coral = false }) {
  const c = { ...INDIA, ...cta };
  const outline = coral ? OUTLINE_CORAL : OUTLINE;
  return (
    <section className={`section ${toneBg(tone)}`} aria-labelledby="cta-title">
      <div className="container-site">
        <div className={`relative overflow-hidden rounded-lg px-6 py-16 text-center sm:px-12 sm:py-24 ${coral ? 'svc-cta text-ink' : 'on-dark bg-ink-900'}`}>
          <div aria-hidden className={`pointer-events-none absolute -top-28 start-1/2 h-72 w-[560px] -translate-x-1/2 rounded-pill blur-3xl rtl:translate-x-1/2 ${coral ? 'bg-white/35' : 'bg-accent/20'}`} />
          <div className="relative">
            <SectionHeader id="cta-title" align="center" title={c.title} accent={c.accent} lead={c.lead} className="!mb-8" />
            <LeadForm variant="inline" services={services} labels={form} defaultService={defaultService} onCoral={coral} />
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <WhatsAppLink href={c.whatsapp.href} location="home_cta" className={outline}>{c.whatsapp.label}</WhatsAppLink>
              {c.secondary && (c.secondary.tracked
                ? <CtaLink href={c.secondary.href} location="home_cta" className={outline}>{c.secondary.label}</CtaLink>
                : <Link href={c.secondary.href} className={outline}>{c.secondary.label}</Link>)}
            </div>
            {c.note && <p className={`mt-6 text-center text-xs ${coral ? 'text-ink' : 'text-white/60'}`}>{c.note}</p>}
            <div className={`mt-8 flex flex-col items-center justify-center gap-3 text-sm sm:flex-row sm:gap-10 ${coral ? 'text-ink' : 'text-white/60'}`}>
              {c.phones.map((p) => (
                <p key={p.e164}>{p.label}: <a href={`tel:${p.e164}`} dir="ltr" className={`font-semibold underline underline-offset-4 ${coral ? 'text-ink decoration-ink/40 hover:decoration-ink' : 'text-white decoration-white/30 hover:decoration-white'}`}>{p.display}</a></p>
              ))}
              {c.hours && <p>{c.hours}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

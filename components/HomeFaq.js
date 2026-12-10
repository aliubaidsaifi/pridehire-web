import SectionHeader from '@/components/SectionHeader';
import { toneBg } from '@/lib/tone';
import HomeFaqList from '@/components/HomeFaqList';
import WhatsAppLink from '@/components/WhatsAppLink';
import { FaqSchema } from '@/components/Schema';
import { HOME_FAQS } from '@/lib/site';
import { waLink } from '@/lib/markets';
import BRAND from '@/lib/brand';

const INDIA = { eyebrow: 'FAQ', title: 'Straight', accent: 'answers.', lead: 'The questions business owners ask us first.', ask: 'Still have questions?', wa: BRAND.cta.whatsapp };

// Home page FAQs (visible text and FAQ schema come from the same list, so they always match). Two columns on desktop: heading + WhatsApp button, accordion.
// The Saudi homes pass their own questions (from content/sa/hub.json), labels and WhatsApp link; the FAQPage schema is built from whatever list is shown.
export default function HomeFaq({ tone, faqs = HOME_FAQS, labels = INDIA, whatsappHref = waLink('global'), numbered = false }) {
  return (
    <section id="faq" data-tone={tone === 'warm' ? 'warm' : 'white'} className={`section scroll-mt-32 ${toneBg(tone)}`} aria-labelledby="faq-title">
      <FaqSchema faqs={faqs.map((f) => ({ q: f.q, a: f.a }))} />
      <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeader id="faq-title" eyebrow={labels.eyebrow} title={labels.title} accent={labels.accent} lead={labels.lead} className="!mb-8" />
          {labels.ask && <p className="mb-4 text-sm font-semibold text-ink">{labels.ask}</p>}
          <WhatsAppLink href={whatsappHref} location="home_faq" className="btn-ghost">{labels.wa}</WhatsAppLink>
        </div>
        <HomeFaqList faqs={faqs} numbered={numbered} />
      </div>
    </section>
  );
}

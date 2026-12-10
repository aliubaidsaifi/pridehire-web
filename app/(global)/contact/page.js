import ContactClient from '@/components/ContactClient';
import { WebPageSchema } from '@/components/Schema';
import NextSteps from '@/components/page/NextSteps';
import HomeFaq from '@/components/HomeFaq';
import { buildMetadata } from '@/lib/seo';
import BRAND from '@/lib/brand';

const TITLE = 'Contact Us | Website, SEO & Ads Quote, India | Pride Hire';
const DESCRIPTION = `Call, WhatsApp or email Pride Hire about a website, SEO, ads or design for your business. Tell us what you need and we reply ${BRAND.replyTime}.`;

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/contact', absoluteTitle: true });

const STEPS = [
  { step: 'We reply', body: 'Within one business day, by WhatsApp, phone or email, whichever you used.' },
  { step: 'Free audit or a call', body: 'We look at your website and Google presence, or talk through what you need.' },
  { step: 'A clear quote', body: 'You get the plan and the price in writing before any work starts.' },
];

const FAQS = [
  { q: 'Can you work with us remotely?', a: 'Yes. We work remotely with businesses in India and Saudi Arabia, over WhatsApp, phone and email.' },
  { q: 'How fast will you reply?', a: 'Within one business day. For something urgent, message us on WhatsApp.' },
  { q: 'How does payment work?', a: 'You get a clear written quote before work starts, and the payment terms are agreed in writing with it. There are no hidden fees.' },
  { q: 'Do I need to know exactly what I want?', a: 'No. Tell us about your business and what you want to achieve. We will suggest what makes sense, including what you do not need.' },
];

export default function ContactPage() {
  return (
    <>
      <WebPageSchema path="/contact" name={TITLE} description={DESCRIPTION} type="ContactPage" />
      <ContactClient />
      <NextSteps tone="white" lead="What to expect after you get in touch." steps={STEPS} />
      <HomeFaq tone="warm" numbered faqs={FAQS} labels={{ eyebrow: 'FAQ', title: 'Before you', accent: 'get in touch.', lead: 'Short answers to what people ask before getting in touch.', ask: 'Still have questions?', wa: BRAND.cta.whatsapp }} />
    </>
  );
}

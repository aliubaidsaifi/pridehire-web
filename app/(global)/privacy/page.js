import { SITE } from '@/lib/site';
import { WebPageSchema } from '@/components/Schema';
import LegalPage from '@/components/page/LegalPage';
import { buildMetadata } from '@/lib/seo';
import BRAND from '@/lib/brand';

export const metadata = buildMetadata({ title: 'Privacy Policy | How We Handle Your Data | Pride Hire', description: 'How Pride Hire collects, uses and protects the details you share through our forms. We never sell your data or send marketing emails you did not ask for.', path: '/privacy', absoluteTitle: true });

const UPDATED = 'July 2026';

const SECTIONS = [
  {
    h: 'Who we are',
    p: [`Pride Hire ("we", "us") is a digital agency helping businesses grow with websites, SEO and advertising. This policy explains what personal information we collect through our website and how we handle it.`],
  },
  {
    h: 'What we collect',
    p: ['We only collect information you choose to give us through our forms — typically your name, business name, email address, phone number, website URL, and any message or review you submit.'],
    list: ['Contact and enquiry forms', 'Free audit requests', 'Call-back requests', 'Reviews you submit'],
  },
  {
    h: 'How we use it',
    p: ['We use your information to respond to your enquiry, prepare your free audit, call you back when you ask us to, and — with your permission — publish reviews you submit.'],
    list: ['To reply to you and deliver what you asked for', 'To prepare quotes and proposals', 'To publish reviews (only after we verify them with you)'],
  },
  {
    h: 'What we don’t do',
    p: ['We do not sell, rent or trade your personal information. We do not send marketing emails you didn’t ask for.'],
  },
  {
    h: 'Who we share it with',
    p: ['Only the service providers we need to run our website and email — for example our email delivery provider and our website host. They process data on our behalf and aren’t allowed to use it for anything else.'],
  },
  {
    h: 'Cookies and analytics',
    p: ['Our website uses only essential cookies needed for it to function. If we add analytics in future, we will update this policy.'],
  },
  {
    h: 'How long we keep it',
    p: ['We keep enquiry information for as long as needed to respond and for our own business records. You can ask us to delete it at any time.'],
  },
  {
    h: 'Your rights',
    p: ['You can ask us what information we hold about you, ask us to correct it, or ask us to delete it. Just email us and we’ll sort it out.'],
  },
  {
    h: 'Changes to this policy',
    p: ['If we change how we handle your information, we’ll update this page and change the date at the top.'],
  },
];

export default function PrivacyPage() {
  return (
    <>
    <WebPageSchema path="/privacy" name="Privacy Policy" description="How Pride Hire handles your data." />
    <LegalPage title="Privacy Policy" updated={UPDATED} sections={SECTIONS} boxTitle="Questions about your data?">
      <>Email us at <a href={`mailto:${SITE.contactEmail}`} className="link-underline font-semibold text-ink">{SITE.contactEmail}</a> and we&apos;ll get back to you {BRAND.replyTime}.</>
    </LegalPage>
    </>
  );
}

import SectionHeading from '@/components/SectionHeading';
import HomeFaqList from '@/components/HomeFaqList';
import { FaqSchema } from '@/components/Schema';
import { HOME_FAQS } from '@/lib/site';

// Home page FAQs (visible text and FAQ schema come from the same list, so they always match).
export default function HomeFaq() {
  return (
    <section className="ph-section" aria-labelledby="faq-title">
      <FaqSchema faqs={HOME_FAQS.map((f) => ({ q: f.q, a: f.a }))} />
      <div className="container-px grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Straight answers" sub="The questions business owners ask us first." />
        <HomeFaqList faqs={HOME_FAQS} />
      </div>
    </section>
  );
}

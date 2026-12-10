import SectionHeader from '@/components/SectionHeader';
import { toneBg } from '@/lib/tone';
import { IconChip } from '@/components/Icons';
import Reveal from '@/components/Reveal';
import { HOME_WHY } from '@/lib/site';

const DEFAULTS = { eyebrow: 'Why Pride Hire', title: 'Honest work, built to bring customers', lead: 'No jargon, no hidden fees, no lock-in.' };

// Why Pride Hire: three cards in a row. Only statements the site already makes elsewhere (honest advice, results tied to enquiries, one team).
export default function HomeWhy({ tone, eyebrow = DEFAULTS.eyebrow, title, accent, lead = DEFAULTS.lead, items = HOME_WHY }) {
  return (
    <section className={`section ${toneBg(tone)}`} aria-labelledby="why-title">
      <div className="container-site">
        <SectionHeader id="why-title" eyebrow={eyebrow} title={title === undefined ? 'Honest work,' : title} accent={title === undefined ? 'built to bring customers.' : accent} lead={lead} align="center" />
        <ul className="grid gap-5 md:grid-cols-3">
          {items.map((w, i) => (
            <Reveal as="li" key={w.title} delay={i * 80} className="card card-hover p-6">
              <IconChip name={w.icon} />
              <h3 className="h3 mt-6 text-ink">{w.title}</h3>
              <p className="mt-2 text-sm text-muted">{w.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

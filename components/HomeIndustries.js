import SectionHeader from '@/components/SectionHeader';
import { IconChip } from '@/components/Icons';
import Reveal from '@/components/Reveal';
import { toneBg } from '@/lib/tone';
import { HOME_INDUSTRIES } from '@/lib/site';

// Industries we serve: six cards (icon chip, name, one line). No links yet (the /industries/<slug> pages come later), so the cards are plain, not interactive.
export default function HomeIndustries({ tone, eyebrow = 'Industries', title, accent, lead = 'Local businesses across India and Saudi Arabia, from first website to steady enquiries.', items = HOME_INDUSTRIES }) {
  return (
    <section className={`section ${toneBg(tone)}`} aria-labelledby="industries-title">
      <div className="container-site">
        <SectionHeader id="industries-title" eyebrow={eyebrow} title={title === undefined ? 'Industries' : title} accent={title === undefined ? 'we serve.' : accent} lead={lead} align="center" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((x, i) => (
            <Reveal as="li" key={x.slug} delay={(i % 3) * 80} className="card p-6">
              <IconChip name={x.icon} />
              <h3 className="h3 mt-6 text-ink">{x.name}</h3>
              <p className="mt-2 text-sm text-muted">{x.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

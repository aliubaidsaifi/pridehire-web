import SectionHeader from '@/components/SectionHeader';
import Icon from '@/components/Icons';
import { toneBg } from '@/lib/tone';
import { areasFor } from '@/lib/markets';

// Areas we serve: plain text chips (no links yet). The list comes from lib/markets.js (India: Muzaffarnagar, Meerut, Shamli, Saharanpur; Saudi: Khobar, Dammam, Dhahran).
export default function HomeAreas({ tone, market = 'global', areas: areasProp, eyebrow = 'Areas we serve', title, accent, lead = 'We work with businesses in these areas and deliver remotely worldwide.' }) {
  const areas = areasProp || areasFor(market);
  return (
    <section className={`section ${toneBg(tone)}`} aria-labelledby="areas-title">
      <div className="container-site">
        <SectionHeader id="areas-title" eyebrow={eyebrow} title={title === undefined ? 'Local businesses,' : title} accent={title === undefined ? 'wherever you are.' : accent} lead={lead} align="center" />
        <ul className="flex flex-wrap items-center justify-center gap-3">
          {areas.map((a) => (
            <li key={a} className="inline-flex items-center gap-2 rounded-pill border border-line bg-white px-5 py-3 text-sm font-semibold text-ink"><Icon name="pin" className="h-4 w-4 text-accent-ink" />{a}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

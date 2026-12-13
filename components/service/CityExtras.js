import Link from 'next/link';
import RichText from '@/components/RichText';
import { Sec } from '@/components/service/Sections';

// City landing pages: the local-context block (real, general facts about the place only) plus the internal links that tie the page into the site: the parent service, the same service in the
// other cities, and the other services in this city. Server component; `extras` comes from lib/city-pages.js.
const linkCls = 'font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink';

function LinkList({ title, items }) {
  if (!items || !items.length) return null;
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((l) => <li key={l.href}><Link href={l.href} className={linkCls}>{l.label}</Link></li>)}
      </ul>
    </div>
  );
}

export default function CityExtras({ tone, extras }) {
  const { heading, paragraphs, parent, extraLinks, sameService, sameCity, labels } = extras;
  return (
    <Sec tone={tone} id="local" labelledby="local-title">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 id="local-title" className="h2">{heading}</h2>
          <div className="mt-5 space-y-4 text-base text-muted">
            {paragraphs.map((t, i) => <p key={i}><RichText text={t} /></p>)}
          </div>
        </div>
        <nav aria-label={labels.locations} className="space-y-6 rounded-2xl border border-line bg-white p-6">
          <LinkList title={labels.part} items={[parent]} />
          <LinkList title={labels.also} items={sameService.map((x) => ({ href: x.href, label: x.label }))} />
          <LinkList title={`${labels.moreIn} ${extras.cityName}`} items={[...sameCity, ...extraLinks]} />
        </nav>
      </div>
    </Sec>
  );
}

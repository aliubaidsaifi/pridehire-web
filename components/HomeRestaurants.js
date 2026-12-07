import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import Icon from '@/components/Icons';
import Reveal from '@/components/Reveal';
import { toneBg } from '@/lib/tone';

// "For restaurants & cafés": a wide panel (warm on a white section, white on a warm one, so it always stands out) with the heading, four checks and a button on one side and a
// menu mockup on the other. The mockup is pure CSS (no photo, no text, aria-hidden): a phone-shaped menu with category pills, dish rows, a QR block and a calorie chip.
// Mirrors in right-to-left pages (logical properties only). Used by the Saudi homes.
const QR = ['1110111', '1010101', '1110111', '0001000', '1101011', '0110101', '1011101']; // decorative 7x7 pattern, not a real code

function Mockup() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-sm py-4">
      <div className="relative mx-auto w-64 rounded-lg border border-line bg-white p-4 shadow-lift sm:w-72">
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-pill bg-ink/15" />
        <div className="mb-4 flex gap-2">
          <span className="h-6 w-16 rounded-pill bg-ink" />
          <span className="h-6 w-14 rounded-pill bg-ink/10" />
          <span className="h-6 w-14 rounded-pill bg-ink/10" />
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-3 border-b border-line py-3 last:border-0">
            <span className="h-12 w-12 flex-none rounded-md bg-gradient-to-br from-accent/30 to-accent-soft" />
            <span className="flex-1 space-y-2">
              <span className="block h-2.5 w-3/4 rounded-pill bg-ink/80" />
              <span className="block h-2 w-full rounded-pill bg-ink/10" />
              <span className="block h-2 w-1/2 rounded-pill bg-ink/10" />
            </span>
            <span className="h-3 w-8 rounded-pill bg-accent" />
          </div>
        ))}
        <span className="mt-3 inline-flex h-6 items-center gap-1.5 rounded-pill bg-accent-soft px-3"><span className="h-2 w-2 rounded-pill bg-accent" /><span className="h-2 w-10 rounded-pill bg-ink/30" /></span>
      </div>
      <div className="absolute -bottom-2 end-2 grid w-24 grid-cols-7 gap-px rounded-md border border-line bg-white p-2 shadow-lift sm:end-6 sm:w-28">
        {QR.join('').split('').map((c, i) => <span key={i} className={`aspect-square ${c === '1' ? 'bg-ink' : 'bg-white'}`} />)}
      </div>
    </div>
  );
}

export default function HomeRestaurants({ tone, eyebrow, title, accent, lead, checks, button, href }) {
  const panel = tone === 'warm' ? 'bg-white' : 'bg-paper';
  return (
    <section className={`section ${toneBg(tone)}`} aria-labelledby="restaurants-title">
      <div className="container-site">
        <div className={`${panel} grid items-center gap-12 rounded-lg border border-line p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:p-16`}>
          <div>
            <SectionHeader id="restaurants-title" eyebrow={eyebrow} title={title} accent={accent} lead={lead} className="!mb-8" />
            <ul className="mb-10 grid gap-3 sm:grid-cols-2">
              {checks.map((c) => (
                <li key={c.label} className="flex items-start gap-3 font-semibold text-ink">
                  <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-pill bg-accent text-ink-900"><Icon name="check" className="h-4 w-4" /></span>
                  {c.href ? <Link href={c.href} className="underline decoration-ink/30 underline-offset-4 hover:text-accent-ink-dark hover:decoration-current">{c.label}</Link> : c.label}
                </li>
              ))}
            </ul>
            <Link href={href} className="btn-dark">{button}<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>
          </div>
          <Reveal><Mockup /></Reveal>
        </div>
      </div>
    </section>
  );
}

import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import CreativeVideo from '@/components/CreativeVideo';
import Icon from '@/components/Icons';
import { toneBg } from '@/lib/tone';

// Home "Ads & creatives" section (owner, 2026-12): split layout, checklist on the start side, video card over a coral backplate on the end side.
// Media (owner supplies them): public/work/creative.mp4 and a poster public/work/creative-poster.webp (.jpg / .png also work).
//   video + poster -> poster card with a play button that opens the MP4 in a lightbox
//   poster only    -> poster card, no play button
//   neither        -> the section is not rendered
const DIR = path.join(process.cwd(), 'public', 'work');
const has = (f) => { try { return fs.existsSync(path.join(DIR, f)); } catch { return false; } };

const POINTS = [
  'Scroll-stopping video ads for Instagram and Facebook',
  'Posters, posts and flex that match your brand',
  'Built around one clear offer and a WhatsApp button',
  'Tested and improved with real ad results',
];

/** Which media exist: { video, poster } (each a public URL or null). The page uses this to leave the section out of the section order (so the white / warm rhythm holds). */
export function creativeMedia() {
  const poster = ['creative-poster.webp', 'creative-poster.jpg', 'creative-poster.png'].find(has);
  return { video: has('creative.mp4') ? '/work/creative.mp4' : null, poster: poster ? `/work/${poster}` : null };
}

export default function HomeCreative({ tone, eyebrow = 'Ads & creatives', title = <>Creative that stops<br /></>, accent = <>the scroll and<br />brings enquiries.</>, points = POINTS, cta = { href: '/services/marketing', label: 'See marketing services' }, label = 'Our work', alt = '' }) {
  const { video, poster } = creativeMedia();
  if (!video && !poster) return null;
  return (
    <section id="creative" className={`section ${toneBg(tone)}`} aria-labelledby="creative-title">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeader id="creative-title" eyebrow={eyebrow} title={title} accent={accent} className="!mb-8" />
          <ul className="border-t border-line-warm">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-4 border-b border-line-warm py-4">
                <span aria-hidden className="grid h-8 w-8 flex-none place-items-center rounded-pill bg-accent text-ink"><Icon name="check" className="h-4 w-4" /></span>
                <span className="text-lg font-medium text-ink">{p}</span>
              </li>
            ))}
          </ul>
          {cta && <Link href={cta.href} className="btn-primary mt-8 inline-flex">{cta.label} <Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>}
        </div>
        <div className="pe-4 pt-4 sm:pe-6 sm:pt-6">
          <CreativeVideo video={video} poster={poster} label={label} alt={alt} />
        </div>
      </div>
    </section>
  );
}

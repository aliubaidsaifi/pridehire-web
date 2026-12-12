'use client';

import Icon from '@/components/Icons';
import { trackPhone, trackEmail } from '@/lib/track';

// Top utility bar: desktop only (lg and up), dark ink-900, 40px. Phone, email, opening hours and the social icons (LinkedIn, Facebook, Instagram: only the ones with a URL in lib/brand.js). All values come from lib/markets.js through RootShell
// (the Saudi pages show the Saudi number and hours). It scrolls away with the page; the sticky navbar then moves to the top.
export default function UtilityBar({ phone, phoneDisplay, email, hours, socials = [] }) {
  const hit = (fn, what) => () => { try { fn({ location: 'utility_bar', what }); } catch { /* ignore */ } };
  const link = 'inline-flex items-center gap-2 text-white/80 transition-colors hover:text-white';
  return (
    <div className="hidden h-10 bg-ink-900 text-xs text-white lg:block" data-utility-bar>
      <div className="container-site flex h-full items-center justify-between">
        <div className="flex items-center gap-6">
          <a href={`tel:${phone}`} className={link} onClick={hit(trackPhone, 'phone')}><Icon name="phone" className="h-3.5 w-3.5 text-accent" /><span dir="ltr">{phoneDisplay}</span></a>
          <a href={`mailto:${email}`} className={link} onClick={hit(trackEmail, 'email')}><Icon name="mail" className="h-3.5 w-3.5 text-accent" />{email}</a>
        </div>
        <div className="flex items-center gap-6">
          <span className="inline-flex items-center gap-2 text-white/80"><Icon name="clock" className="h-3.5 w-3.5 text-accent" />{hours}</span>
          {socials.length > 0 && <span className="flex items-center gap-1">{socials.map((s) => <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-6 w-6 place-items-center rounded-pill text-white/80 transition-colors hover:text-white"><Icon name={s.key} className="h-3.5 w-3.5" /></a>)}</span>}
        </div>
      </div>
    </div>
  );
}

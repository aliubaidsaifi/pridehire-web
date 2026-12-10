'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Icon from '@/components/Icons';
import { trackWhatsApp } from '@/lib/track';

// Floating WhatsApp button for EVERY India / global page (mounted once in RootShell). Bottom-end, 56px (see `.wa-float` in globals.css). The chat opens with a prefilled message
// "Hi Pride Hire, I'm interested in <page or service>"; the page name comes from `names` (service pages) or, for any other page, from the document title.
// Hidden: on mobile when the page shows the sticky bottom bar (.svc-bar, service pages), while the mobile menu is open, and while a modal <dialog> is open (all in CSS).
export default function SiteWhatsApp({ base, names = {}, fallback = 'Pride Hire services', label = 'Chat with us on WhatsApp' }) {
  const pathname = usePathname() || '/';
  const [what, setWhat] = useState(fallback);

  useEffect(() => {
    const clean = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
    if (names[clean]) { setWhat(names[clean]); return; }
    if (clean === '/') { setWhat(fallback); return; }
    const t = (document.title || '').split('|')[0].trim(); // blog posts, landing pages, ...
    setWhat(t || fallback);
  }, [pathname, names, fallback]);

  const href = `${base}?text=${encodeURIComponent(`Hi Pride Hire, I'm interested in ${what}`)}`;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="wa-float" data-site="" onClick={() => { try { trackWhatsApp({ location: 'floating_button' }); } catch { /* ignore */ } }}>
      <Icon name="whatsapp" className="h-7 w-7" />
    </a>
  );
}

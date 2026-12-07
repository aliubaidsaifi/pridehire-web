'use client';

import Icon from '@/components/Icons';
import { trackWhatsApp } from '@/lib/track';

// Floating WhatsApp button, bottom-end (logical: bottom-right in LTR, bottom-left in RTL). 56px, WhatsApp green. Hidden while the mobile menu is open (the navbar sets
// data-menu-open on <html>; see `.wa-float` in globals.css).
export default function WhatsAppFloat({ href, label = 'Chat with us on WhatsApp' }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="wa-float" onClick={() => { try { trackWhatsApp({ location: 'floating_button' }); } catch { /* ignore */ } }}>
      <Icon name="whatsapp" className="h-7 w-7" />
    </a>
  );
}

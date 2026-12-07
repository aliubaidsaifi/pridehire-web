'use client';

import Icon from '@/components/Icons';
import { trackWhatsApp } from '@/lib/track';

// A WhatsApp link (opens wa.me in a new tab) that records the WhatsAppClick event. `location` says which block it sits in.
export default function WhatsAppLink({ href, location, className = '', children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={() => { try { trackWhatsApp({ location }); } catch { /* ignore */ } }}>
      <Icon name="whatsapp" className="h-5 w-5" />
      {children}
    </a>
  );
}

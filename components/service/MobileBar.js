'use client';

import { useEffect, useState } from 'react';
import Icon from '@/components/Icons';
import WhatsAppLink from '@/components/WhatsAppLink';
import { trackPhone } from '@/lib/track';

// Mobile sticky bottom bar (WhatsApp + Call). Hidden on desktop (CSS) and once the closing CTA form is in view or behind the visitor.
export default function MobileBar({ waHref, phone, display, labels = { wa: 'WhatsApp', call: 'Call' }, targetId = 'cta-title' }) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const el = document.getElementById(targetId);
    const sec = el && (el.closest('section') || el);
    if (!sec || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([e]) => setHidden(e.isIntersecting || e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(sec);
    return () => io.disconnect();
  }, [targetId]);
  return (
    <div className="svc-bar" data-hidden={hidden ? 'true' : 'false'} role="region" aria-label={labels.call}>
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <WhatsAppLink href={waHref} location="service_mobile_bar" className="btn-ghost">{labels.wa}</WhatsAppLink>
        <a href={`tel:${phone}`} onClick={() => { try { trackPhone({ location: 'service_mobile_bar' }); } catch { /* ignore */ } }} className="btn-dark" aria-label={`${labels.call} ${display}`}>
          <Icon name="phone" className="h-5 w-5" />{labels.call}
        </a>
      </div>
    </div>
  );
}

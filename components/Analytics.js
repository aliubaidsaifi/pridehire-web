'use client';

import { useEffect } from 'react';
import { afterInteractionOrDelay } from '@/lib/defer-load';
import { analyticsAllowed, initConsentMode, onConsent } from '@/lib/consent';

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

// Google Tag Manager is loaded after the visitor's first interaction or 5 seconds after the page has loaded, whichever is first, AND only when lib/consent.js allows it
// (never after Decline; on Saudi pages only after Accept). It used to load right after hydration and blocked the main thread. The dataLayer exists from the start, so every event pushed earlier (page views, AI-referrer, form events) is kept
// and GTM processes it when it arrives. Known trade-off: a visit shorter than 5 seconds with no scroll, tap, click or key press is not recorded by GTM.
export function GTMScript() {
  useEffect(() => {
    if (!GTM_ID) return undefined;
    window.dataLayer = window.dataLayer || [];
    initConsentMode();
    const load = () => {
      if (!analyticsAllowed() || document.getElementById('gtm-loader')) return; // a declined visitor never loads it; an undecided Saudi visitor waits for Accept
      window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
      const j = document.createElement('script');
      j.id = 'gtm-loader'; j.async = true; j.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.appendChild(j);
    };
    const cancel = afterInteractionOrDelay(load);
    const off = onConsent((v) => { if (v === 'accepted') load(); }); // Accept loads it at once, even on an opt-in market
    return () => { cancel(); off(); };
  }, []);
  return null;
}

export function GTMNoScript() {
  if (!GTM_ID) return null;
  return (
    <noscript>
      <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} title="gtm" />
    </noscript>
  );
}

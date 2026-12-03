'use client';

import { useEffect } from 'react';
import { afterInteractionOrDelay } from '@/lib/defer-load';
import { analyticsAllowed, initConsentMode, onConsent } from '@/lib/consent';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

// Google Analytics 4: the gtag queue and the config call are set up immediately (cheap, so nothing is lost), and the gtag.js library itself loads after the
// first interaction or 5 seconds after the page has loaded, whichever is first. Same trade-off as Google Tag Manager (see components/Analytics.js).
export default function GoogleAnalytics() {
  useEffect(() => {
    if (!GA_ID) return undefined;
    window.dataLayer = window.dataLayer || [];
    initConsentMode();
    if (!window.gtag) { window.gtag = function gtag() { window.dataLayer.push(arguments); }; window.gtag('js', new Date()); window.gtag('config', GA_ID); }
    const load = () => {
      if (!analyticsAllowed() || document.getElementById('ga4-loader')) return; // never after Decline; Saudi pages only after Accept
      const s = document.createElement('script');
      s.id = 'ga4-loader'; s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      document.head.appendChild(s);
    };
    const cancel = afterInteractionOrDelay(load);
    const off = onConsent((v) => { if (v === 'accepted') load(); });
    return () => { cancel(); off(); };
  }, []);
  return null;
}

// Cookie-banner consent, connected to analytics and advertising behaviour (client side only).
//
// The banner stores the visitor's choice under `ph-cookie-consent` ('accepted' | 'declined'). This module is the single place that reads it:
//   - declined  -> NO non-essential tag is loaded or fired (Google Tag Manager, Google Analytics, Meta pixel, server-side Meta conversions). Ever, on every market.
//   - accepted  -> everything is allowed.
//   - undecided -> depends on the market's policy below. Saudi pages are OPT-IN (nothing non-essential until Accept). Other markets keep today's behaviour
//                  (analytics load after the first interaction) until a choice is made. The policy is one constant, so the owner can change it.
// Essential processing is never gated: form delivery (/api/contact, /api/audit) and the lead's market attribution inside the email are not analytics.
// Consent Mode signals are also pushed to the dataLayer ('consent' default and update) so tags configured in GTM can honour them.
import { marketFromPath } from '@/lib/lead-market';

export const CONSENT_KEY = 'ph-cookie-consent';
export const OPT_IN_MARKETS = ['sa']; // markets where nothing non-essential runs before the visitor accepts

export function getConsent() {
  try { const v = window.localStorage.getItem(CONSENT_KEY); return v === 'accepted' ? 'accepted' : v === 'declined' ? 'declined' : 'undecided'; } catch { return 'undecided'; }
}

export function analyticsAllowed() {
  if (typeof window === 'undefined') return false;
  const c = getConsent();
  if (c === 'declined') return false;
  if (c === 'accepted') return true;
  return !OPT_IN_MARKETS.includes(marketFromPath(window.location.pathname));
}

// Google tag commands are pushed to the dataLayer as Arguments objects
function gtagPush() { window.dataLayer = window.dataLayer || []; window.dataLayer.push(arguments); }

const signals = (granted) => ({
  analytics_storage: granted ? 'granted' : 'denied',
  ad_storage: granted ? 'granted' : 'denied',
  ad_user_data: granted ? 'granted' : 'denied',
  ad_personalization: granted ? 'granted' : 'denied',
});

/** Pushes the consent default for this page view (before any tag loads). Safe to call more than once. */
export function initConsentMode() {
  if (typeof window === 'undefined' || window.__phConsentInit) return;
  window.__phConsentInit = true;
  gtagPush('consent', 'default', { ...signals(analyticsAllowed()), wait_for_update: 500 });
}

/** Stores the visitor's choice, tells Consent Mode, and wakes anything waiting for it. */
export function setConsent(value) {
  try { window.localStorage.setItem(CONSENT_KEY, value); } catch { /* storage blocked: the choice still applies for this page view */ }
  gtagPush('consent', 'update', signals(value === 'accepted'));
  if (value === 'declined') clearTrackingCookies();
  window.dispatchEvent(new CustomEvent('ph-consent', { detail: value }));
}

/** Opens the consent banner again so the visitor can change the choice (footer "Cookie settings" link). */
export function openConsentSettings() {
  window.dispatchEvent(new CustomEvent('ph-consent-open'));
}

/** Removes the analytics and advertising cookies this site's tags set (Google Analytics, Google Ads, Meta) from this host and its parent domain. First-party only. */
export function clearTrackingCookies() {
  try {
    const names = document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^(_ga|_gid|_gat|_gcl_|_fbp$|_fbc$)/.test(n));
    const parts = window.location.hostname.split('.');
    const domains = ['', window.location.hostname, ...(parts.length > 2 ? ['.' + parts.slice(-2).join('.')] : ['.' + window.location.hostname])];
    for (const n of names) for (const d of domains) document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/` + (d ? `; domain=${d}` : '');
  } catch { /* ignore */ }
}

export function onConsent(cb) {
  const h = (e) => cb(e.detail);
  window.addEventListener('ph-consent', h);
  return () => window.removeEventListener('ph-consent', h);
}

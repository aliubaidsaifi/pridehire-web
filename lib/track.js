import { currentMarket } from '@/lib/lead-market';
import { analyticsAllowed } from '@/lib/consent';


function genEventId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

const META_STANDARD = {
  Lead: 'Lead',
  Contact: 'Contact',
  SubmitForm: 'Lead',
  ViewContent: 'ViewContent',
  PortfolioView: 'ViewContent',
};

// Personal data never goes to the dataLayer, Meta or /api/capi: these keys are dropped from every event even if a caller passes them by mistake
const PII_KEYS = /^(name|full_?name|first_?name|last_?name|email|e_?mail|phone|tel|telephone|mobile|whatsapp|message|comment|company|business_?name|website_?url|maps_?link|address)$/i;
const stripPii = (p) => Object.fromEntries(Object.entries(p).filter(([k]) => !PII_KEYS.test(k)));

export function track(event, params = {}) {
  if (typeof window === 'undefined') return;
  params = stripPii({ market: currentMarket(), language: document.documentElement.lang || '', page_path: window.location.pathname, ...params }); // lead-source attribution, page language and path on every event
  const eventId = params.eventId || genEventId();

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, event_id: eventId, ...params });

  // The event always stays in the local dataLayer (an in-page list). Advertising and server-side conversion sends need consent: none after Decline, and on opt-in
  // markets (Saudi) none before Accept. Form delivery to the team is separate and never depends on this.
  const consented = analyticsAllowed();

  if (consented && window.fbq) {
    const metaName = META_STANDARD[event];
    if (metaName) {
      window.fbq('track', metaName, { content_name: params.label || event, ...params }, { eventID: eventId });
    } else {
      window.fbq('trackCustom', event, params, { eventID: eventId });
    }
  }

  const CAPI_EVENTS = ['Lead', 'Contact', 'SubmitForm'];
  if (consented && CAPI_EVENTS.includes(event)) {
    fetch('/api/capi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: META_STANDARD[event] || event, eventId, eventSourceUrl: window.location.href, params }),
      keepalive: true,
    }).catch(() => {});
  }

  return eventId;
}

export const trackLead = (p) => track('Lead', p);
export const trackContact = (p) => track('Contact', p);
export const trackFormSubmit = (p) => track('SubmitForm', p);
export const trackWhatsApp = (p) => track('WhatsAppClick', p);
export const trackPhone = (p) => track('PhoneClick', p);
export const trackEmail = (p) => track('EmailClick', p);
export const trackPortfolioView = (p) => track('PortfolioView', p);
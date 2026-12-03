'use client';

import Link from 'next/link';
import { track } from '@/lib/track';

// Tracked links for the Saudi pages. Same markup as the plain links they replace; a click also pushes one event to the dataLayer (and Meta Pixel / server
// conversion route through lib/track.js), which adds the lead-source `market` automatically. CtaLink = quote / audit / consultation buttons; WaLink = WhatsApp.
const WA_PATH = 'M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2s-.8.9-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5s-.7-1.6-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.5 1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.5.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 3a9 9 0 00-7.7 13.6L3 21l4.5-1.2A9 9 0 1012 3z';

export function CtaLink({ href, location = 'page', event = 'QuoteClick', children, ...rest }) {
  return <Link href={href} {...rest} onClick={() => { try { track(event, { location, href }); } catch { /* tracking must never block navigation */ } }}>{children}</Link>;
}

export function WaLink({ href, label, location = 'page' }) {
  return (
    <a className="wa" href={href} target="_blank" rel="noopener noreferrer" onClick={() => { try { track('WhatsAppClick', { location }); } catch { /* ignore */ } }}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden><path d={WA_PATH} /></svg>
      <span>{label}</span>
    </a>
  );
}

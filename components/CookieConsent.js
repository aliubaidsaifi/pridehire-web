'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CONSENT_KEY, getConsent, setConsent } from '@/lib/consent';

// `strings` (Saudi pages): the banner text in the page language from content/sa/footer.json. Other markets pass none and keep the English text.
export default function CookieConsent({ strings = null }) {
  const S = (k, d) => (strings && strings[k] != null ? strings[k] : d);
  const [show, setShow] = useState(false);

  useEffect(() => {
    // The banner appears 1.5 s after the page is interactive (same choices, same storage key) so it never competes with the hero for the first large paint.
    let t;
    try {
      if (!localStorage.getItem(CONSENT_KEY)) t = setTimeout(() => setShow(true), 1500);
    } catch { /* ignore */ }
    return () => { if (t) clearTimeout(t); };
  }, []);

  // The footer "Cookie settings" link reopens the banner so a visitor can change the choice later (Escape closes it without changing anything).
  useEffect(() => {
    const open = () => setShow(true);
    const esc = (e) => { if (e.key === 'Escape') setShow(false); };
    window.addEventListener('ph-consent-open', open);
    window.addEventListener('keydown', esc);
    return () => { window.removeEventListener('ph-consent-open', open); window.removeEventListener('keydown', esc); };
  }, []);

  const decide = (value) => {
    const before = getConsent();
    setConsent(value); // stores the choice and tells analytics and advertising (lib/consent.js): Decline stops every non-essential tag
    setShow(false);
    // Withdrawing after Accept: tags already loaded in this page cannot be unloaded, so reload; the next page view loads none of them.
    if (before === 'accepted' && value === 'declined') window.location.reload();
  };

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] p-4 sm:p-6" role="dialog" aria-label={S('cookie.text', 'Cookie settings')}>
      <div className="mx-auto flex max-w-4xl flex-col items-start gap-4 rounded-3xl border border-line bg-white p-5 shadow-lift sm:flex-row sm:items-center sm:gap-6 sm:p-6">
        <p className="flex-1 text-sm leading-relaxed text-muted">
          {S('cookie.text', 'We use essential cookies to make this site work and, with your consent, to understand how it’s used.')}{' '}
          <Link href="/privacy" className="link-underline text-ink">{S('cookie.more', 'Learn more')}<span className="sr-only">{typeof document !== 'undefined' && document.documentElement.lang.startsWith('ar') ? ' عن سياسة الخصوصية' : ' about our privacy policy'}</span></Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button type="button" onClick={() => decide('declined')} className="btn-ghost !px-5 !py-2.5 text-sm">{S('cookie.decline', 'Decline')}</button>
          <button type="button" onClick={() => decide('accepted')} className="btn-primary !px-5 !py-2.5 text-sm">{S('cookie.accept', 'Accept')}</button>
        </div>
      </div>
    </div>
  );
}
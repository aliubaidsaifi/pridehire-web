'use client';

import { openConsentSettings } from '@/lib/consent';

// Footer link that reopens the cookie banner so a visitor can change or withdraw consent later. Same look as the footer's Privacy / Terms links.
export default function CookieSettingsLink({ label = 'Cookie settings' }) {
  return <button type="button" onClick={openConsentSettings} className="link-underline hover:text-white">{label}</button>;
}

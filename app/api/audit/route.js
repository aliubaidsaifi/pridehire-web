import { NextResponse } from 'next/server';
import { leadMarketFromRequest, leadSubject } from '@/lib/lead-market';
import { validateLead, firstError } from '@/lib/lead-validation';
import BRAND from '@/lib/brand';

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || 'contact@pridehire.com';
const BREVO_URL = process.env.BREVO_API_URL || 'https://api.brevo.com/v3/smtp/email'; // overridable only so scripts/test-lead-market.js can point it at a local fake mail server
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || 'noreply@pridehire.com';
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function POST(request) {
  try {
    const d = await request.json();
    if (!d || typeof d !== 'object' || Array.isArray(d)) return NextResponse.json({ ok: false, error: 'Please check the details and try again.' }, { status: 400 });
    if (d.website) return NextResponse.json({ ok: true }); // honeypot
    // Input limits: every field that is sent must be text within a sane length
    for (const [k, v] of Object.entries(d || {})) {
      if (v == null || v === '') continue;
      if (typeof v !== 'string' || v.length > ({ message: 5000, name: 200, email: 254, phone: 40 }[k] || 500)) return NextResponse.json({ ok: false, error: 'Some details are too long or not valid text.' }, { status: 400 });
    }
    // Validation (lib/lead-validation.js): the audit report is sent by email, so name and a valid email are required; a phone number is optional but must be valid
    // if given. Invalid input is refused with 400 before anything is sent to the email service.
    const check = validateLead({ name: d.name, email: d.email, phone: d.phone }, { requireEmail: true });
    if (!check.ok) return NextResponse.json({ ok: false, error: firstError(check.errors), errors: check.errors }, { status: 400 });

    d.name = d.name.trim(); d.email = d.email.trim(); // validated above

    const apiKey = process.env.BREVO_API_KEY;
    if (!apiKey) {
      console.warn('[audit] BREVO_API_KEY not set. Lead:', d);
      return NextResponse.json({ ok: false, error: 'Not configured yet.' }, { status: 503 });
    }

    const lead = leadMarketFromRequest(request, d.path); const market = lead.market; // market comes from the page route (Referer / page path), never from a form field
    const rows = [
      ['Market', lead.label], ['Name', d.name], ['Business', d.businessName], ['Has website', d.hasWebsite],
      ['Website', d.websiteUrl], ['Google Maps', d.mapsLink], ['Email', d.email],
      ['Phone', d.phone], ['Service', d.service], ['Budget', d.budget],
      ['Start', d.startWhen], ['Message', d.message],
    ].filter(([, v]) => v).map(([k, v]) => `<p><b>${k}:</b> ${esc(v)}</p>`).join('');

    // notify team
    const notify = await fetch(BREVO_URL, {
      method: 'POST',
      headers: { 'api-key': apiKey, 'Content-Type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        sender: { name: 'Pride Hire Website', email: FROM_EMAIL },
        to: [{ email: TO_EMAIL, name: 'Pride Hire' }],
        replyTo: { email: d.email, name: d.name },
        subject: leadSubject(lead, `🔍 New audit request — ${d.name}`),
        tags: ['website-lead', 'audit-form', `market-${lead.tag.toLowerCase()}`],
        htmlContent: `<div style="font-family:Inter,Arial,sans-serif;font-size:15px;color:#0a0a0b;line-height:1.6"><h2>New free-audit request</h2>${rows}</div>`,
      }),
    });
    if (!notify.ok) {
      console.error('[audit] Brevo error', notify.status, await notify.text().catch(() => ''));
      return NextResponse.json({ ok: false, error: 'Send failed.' }, { status: 502 });
    }

    // thank-you to customer (best-effort)
    fetch(BREVO_URL, {
      method: 'POST',
      headers: { 'api-key': apiKey, 'Content-Type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        sender: { name: 'Pride Hire', email: FROM_EMAIL },
        to: [{ email: d.email, name: d.name }],
        subject: 'We’ve received your free audit request — Pride Hire',
        htmlContent: `<div style="font-family:Inter,Arial,sans-serif;font-size:15px;color:#0a0a0b;line-height:1.6"><p>Hi ${esc(d.name.split(' ')[0])},</p><p>${market === 'sa' ? 'Thanks for requesting your free website audit. Our team will review everything and get back to you.' : 'Thanks for requesting your free website &amp; SEO audit. Our team will review everything and get back to you <b>${BRAND.auditWithin}</b>.'}</p><p>— The Pride Hire team</p></div>`,
      }),
    }).catch(() => {});

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[audit] error', err);
    return NextResponse.json({ ok: false, error: 'Something went wrong.' }, { status: 500 });
  }
}
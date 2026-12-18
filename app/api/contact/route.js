import { NextResponse } from 'next/server';
import { leadMarketFromRequest, leadSubject } from '@/lib/lead-market';
import { validateLead, firstError } from '@/lib/lead-validation';

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || 'hr@pridehire.com';
const BREVO_URL = process.env.BREVO_API_URL || 'https://api.brevo.com/v3/smtp/email'; // overridable only so scripts/test-lead-market.js can point it at a local fake mail server
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || 'noreply@pridehire.com';

const escapeHtml = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function POST(request) {
  try {
    const data = await request.json();
    if (!data || typeof data !== 'object' || Array.isArray(data)) return NextResponse.json({ ok: false, error: 'Please check the details and try again.' }, { status: 400 });
    const { name = '', email = '', phone = '', company = '', projectType = '', budget = '', message = '', website = '' } = data || {};

    if (website) return NextResponse.json({ ok: true }); // honeypot

    // Input limits: every field must be text and within a sane length (stops oversized or non-text payloads reaching the email service)
    const LIMITS = { name: 200, email: 254, phone: 40, company: 200, projectType: 200, budget: 200, message: 5000 };
    for (const [k, v] of Object.entries({ name, email, phone, company, projectType, budget, message })) {
      if (typeof v !== 'string' || v.length > LIMITS[k]) return NextResponse.json({ ok: false, error: 'Some details are too long or not valid text.' }, { status: 400 });
    }

    // Validation (lib/lead-validation.js, the same rules the forms use): name and message required, phone required (India / global) or phone-or-email (Saudi), and every value given must be valid.
    // Invalid input is refused here with 400, before anything is sent to the email service.
    // India / global enquiries need a phone number (email is optional but validated when given); Saudi enquiries keep "phone or email".
    const lead = leadMarketFromRequest(request, data.path); // market comes from the page route (Referer / page path), never from a form field
    const check = validateLead({ name, email, phone, message }, { requireMessage: true, requirePhone: lead.market !== 'sa' });
    if (!check.ok) return NextResponse.json({ ok: false, error: firstError(check.errors), errors: check.errors }, { status: 400 });

    const apiKey = process.env.BREVO_API_KEY;
    if (!apiKey) {
      console.warn('[contact] BREVO_API_KEY not set. Submission:', { name, email, message });
      return NextResponse.json({ ok: false, error: 'Email service isn’t configured yet.' }, { status: 503 });
    }

    const html = `
      <div style="font-family:Inter,Arial,sans-serif;font-size:15px;color:#0e0e12;line-height:1.6">
        <h2 style="margin:0 0 16px">New project enquiry</h2>
        <table cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse">
          <tr><td style="padding:6px 0;color:#6b6b76;width:130px">Market</td><td><b>${lead.label}</b></td></tr>
          <tr><td style="padding:6px 0;color:#6b6b76">Name</td><td>${escapeHtml(name)}</td></tr>
          <tr><td style="padding:6px 0;color:#6b6b76">Email</td><td>${email.trim() ? `<a href="mailto:${escapeHtml(email.trim())}">${escapeHtml(email.trim())}</a>` : '—'}</td></tr>
          <tr><td style="padding:6px 0;color:#6b6b76">Phone</td><td>${escapeHtml(phone.trim()) || '—'}</td></tr>
          <tr><td style="padding:6px 0;color:#6b6b76">Company</td><td>${escapeHtml(company) || '—'}</td></tr>
          <tr><td style="padding:6px 0;color:#6b6b76">Project type</td><td>${escapeHtml(projectType) || '—'}</td></tr>
          <tr><td style="padding:6px 0;color:#6b6b76">Budget</td><td>${escapeHtml(budget) || '—'}</td></tr>
        </table>
        <p style="margin:18px 0 6px;color:#6b6b76">Message</p>
        <div style="white-space:pre-wrap;padding:14px 16px;background:#f7f7fb;border-radius:12px">${escapeHtml(message)}</div>
      </div>
    `;

    const res = await fetch(BREVO_URL, {
      method: 'POST',
      headers: { 'api-key': apiKey, 'Content-Type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        sender: { name: 'PrideHire Website', email: FROM_EMAIL },
        to: [{ email: TO_EMAIL, name: 'PrideHire' }],
        ...(email.trim() ? { replyTo: { email: email.trim(), name } } : {}),
        subject: leadSubject(lead, `New enquiry — ${name}${projectType ? ` · ${projectType}` : ''}`),
        tags: ['website-lead', 'contact-form', `market-${lead.tag.toLowerCase()}`],
        htmlContent: html,
      }),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      console.error('[contact] Brevo error', res.status, detail);
      return NextResponse.json({ ok: false, error: 'Couldn’t send right now. Please try again shortly.' }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[contact] unexpected error', err);
    return NextResponse.json({ ok: false, error: 'Something went wrong.' }, { status: 500 });
  }
}
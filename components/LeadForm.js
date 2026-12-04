'use client';

import { useEffect, useId, useState } from 'react';
import { waLink } from '@/lib/markets';
import { track } from '@/lib/track';
import { currentMarket } from '@/lib/lead-market';
import { validateLead } from '@/lib/lead-validation';

const input = 'w-full rounded-xl border border-line bg-paper px-4 py-3 text-[0.95rem] text-ink placeholder:text-ink/40 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10';
const bad = 'border-red-400 focus:border-red-500 focus:ring-red-100';

// Paid landing-page lead form. Validation (lib/lead-validation.js, also applied by /api/contact): name and phone are required, email is optional but must be valid if given,
// whitespace-only values count as empty, and each problem is shown inline next to its field. The submit button stays disabled until the page has hydrated, because
// before that the browser would submit the form natively (a GET to this same page with the visitor's details in the address bar) instead of running this code.
export default function LeadForm({ service = '' }) {
  const uid = useId();
  const [f, setF] = useState({ name: '', email: '', phone: '', message: '', website: '' });
  const [status, setStatus] = useState('idle');
  const [errors, setErrors] = useState({});
  const [sendError, setSendError] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const u = (k) => (e) => { setF((s) => ({ ...s, [k]: e.target.value })); if (errors[k] || errors.contact) setErrors((x) => ({ ...x, [k]: undefined, contact: undefined })); };

  const submit = async (e) => {
    e.preventDefault();
    const check = validateLead(f, { requirePhone: true });
    if (!check.ok) { setErrors(check.errors); setSendError(''); return; }
    setErrors({}); setSendError(''); setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: f.name.trim(), email: f.email.trim(), phone: f.phone.trim(), company: '',
          projectType: service, budget: '',
          message: `Landing page: ${service}\nPhone: ${f.phone.trim()}\n\n${f.message.trim() || 'No message'}`,
          website: f.website, market: currentMarket(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 400 && data.errors) { setErrors(data.errors); setStatus('idle'); return; }
      if (!res.ok || !data.ok) throw new Error();
      setStatus('sent');
      track('Lead', { label: service, service });
      track('SubmitForm', { label: service, service });
    } catch { setStatus('error'); setSendError('Couldn’t send. Call or WhatsApp us instead.'); }
  };

  if (status === 'sent') {
    return (
      <div className="grid min-h-[300px] place-items-center rounded-3xl border border-line bg-white p-8 text-center">
        <div>
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-accent text-3xl text-white">✓</div>
          <h3 className="mt-5 font-display text-2xl font-semibold text-ink">Thank you, {f.name.trim().split(' ')[0]}!</h3>
          <p className="mt-2 text-pretty text-muted">We’ve received your enquiry and will get back to you within one business day. For anything urgent, WhatsApp us anytime.</p>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">Message us on WhatsApp</a>
        </div>
      </div>
    );
  }

  const missing = errors.name || errors.phone ? (!f.name.trim() && !f.phone.trim() ? 'Please add your name and phone number.' : '') : '';
  const field = (k) => ({ id: `${uid}-${k}`, 'aria-invalid': errors[k] || (k !== 'name' && errors.contact) ? 'true' : undefined, 'aria-describedby': errors[k] ? `${uid}-${k}-err` : undefined });
  const err = (k) => errors[k] && <p id={`${uid}-${k}-err`} role="alert" className="mt-1.5 text-sm text-red-600">{errors[k]}</p>;

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-white p-6 shadow-soft sm:p-8">
      <h2 className="font-display text-xl font-semibold tracking-tight text-ink">Get your free quote</h2>
      <p className="mt-1.5 text-sm text-muted">Fill this in and we’ll call you back within one business day.</p>
      <div className="mt-5 space-y-4">
        <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={u('website')} className="absolute -left-[9999px] h-0 w-0 opacity-0" />
        {missing && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{missing}</p>}
        <div>
          <input type="text" {...field('name')} autoComplete="name" value={f.name} onChange={u('name')} placeholder="Your name *" className={`${input} ${errors.name ? bad : ''}`} />
          {err('name')}
        </div>
        <div>
          <input type="tel" {...field('phone')} autoComplete="tel" inputMode="tel" value={f.phone} onChange={u('phone')} placeholder="Phone number *" className={`${input} ${errors.phone ? bad : ''}`} />
          {err('phone')}
        </div>
        <div>
          <input type="email" {...field('email')} autoComplete="email" value={f.email} onChange={u('email')} placeholder="Email (optional)" className={`${input} ${errors.email ? bad : ''}`} />
          {err('email')}
        </div>
        {errors.contact && <p role="alert" className="text-sm text-red-600">{errors.contact}</p>}
        <textarea rows={3} value={f.message} onChange={u('message')} placeholder="What do you need? (optional)" className={`${input} resize-none`} />
        {errors.message && <p role="alert" className="text-sm text-red-600">{errors.message}</p>}
        {sendError && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{sendError}</p>}
        <button type="submit" disabled={!ready || status === 'sending'} className="btn-primary w-full disabled:opacity-70">
          {status === 'sending' ? 'Sending…' : 'Get My Free Quote'}
        </button>
        <p className="text-center text-xs text-muted">No spam. Your details stay private.</p>
      </div>
    </form>
  );
}

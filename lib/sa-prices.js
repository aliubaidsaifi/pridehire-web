// Fills {{price:<plan id>}} tokens in Saudi content text with the price from PRICING.sa (lib/markets.js), so a price is never typed into a content file.
// Plan ids: business-website, ecommerce-website, monthly-marketing. English uses "SAR 3,500"; Arabic uses the same figure with Latin digits ("3,500 ر.س.").
import { pricingFor, formatPrice } from './markets.js';

export function fillPrices(text, lang = 'en') {
  if (typeof text !== 'string' || !text.includes('{{price:')) return text;
  const m = pricingFor('sa');
  return text.replace(/\{\{price:([a-z-]+)\}\}/g, (_, id) => {
    const plan = m.plans.find((p) => p.id === id);
    if (!plan || !Number.isFinite(plan.from) || plan.from <= 0) throw new Error(`[sa-prices] no SAR price for plan "${id}" in PRICING.sa`); // fail the build rather than show a bare token
    return lang === 'ar' ? new Intl.NumberFormat('ar-SA-u-nu-latn', { style: 'currency', currency: m.currency, maximumFractionDigits: 0 }).format(plan.from) : formatPrice('sa', plan.from);
  });
}

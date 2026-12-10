/**
 * CLIENT TESTIMONIALS (India home page, "Client words"). Starts EMPTY on purpose: nothing is shown until a real client has said yes.
 *
 * HOW TO ADD ONE (about two minutes):
 *   1. Get the words from the client in writing (WhatsApp message, email, or a Google review) AND their OK to publish them with their name. Keep that message.
 *   2. Copy the template below into the TESTIMONIALS list, fill every field with the client's own words (fix typos only, never improve or shorten the meaning):
 *        { quote: '...', name: 'Full name', role: 'Owner', business: 'Business name', service: 'Website Development',
 *          consent: true, source: 'whatsapp', date: '2026-12-15' }
 *      source = where the message came from: 'whatsapp' | 'email' | 'google'.   date = when they gave it (YYYY-MM-DD).
 *      Set consent to true ONLY when they agreed. An entry with consent: false (or missing) is never shown anywhere.
 *   3. Save. The section appears on the home page by itself once there are TWO consenting entries (one alone is not shown). With three or more it becomes a slider.
 *
 * Rules (the tests enforce them): no invented or sample testimonials, no star ratings, and no Review / AggregateRating schema (that needs a verifiable source such as a Google profile).
 * The home-trust test accepts the quotes of entries listed here with consent: true and fails on any other reviewer card.
 *
 * CommonJS so that the Node test scripts can read the same list the page uses.
 */
const TESTIMONIALS = [
  // { quote: '', name: '', role: '', business: '', service: '', consent: true, source: 'whatsapp', date: 'YYYY-MM-DD' },
];

const SOURCES = ['whatsapp', 'email', 'google'];
const MIN_SHOWN = 2;

/** Entries that may be published: consent is exactly true and the fields that make a testimonial real are present. */
const published = () => TESTIMONIALS.filter((t) => t && t.consent === true && SOURCES.includes(t.source) && t.quote && t.name && t.business);
/** What the home page shows: the published entries, or none at all when there are fewer than MIN_SHOWN. */
const shown = () => { const p = published(); return p.length >= MIN_SHOWN ? p : []; };

module.exports = { TESTIMONIALS, published, shown, MIN_SHOWN };

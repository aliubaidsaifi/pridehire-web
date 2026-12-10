# Remaining India pages: design brief

Same design language and quality bar as `SERVICE-PAGE-BRIEF.md`: tokens only, `SectionHeader` (centred or split), white / warm section rhythm, cream (`line-warm`) card borders, CSS / SVG illustrations (no stock photos, no fake screenshots), honest content only. URLs, schema, tracking and form behaviour do not change. Saudi pages (`/sa/en`, `/sa/ar`) are untouched; the shared contact and audit forms keep their Saudi branch as it is.

Footer rule: the heading band shows on pages without their own final CTA panel (About, Portfolio, Blog, legal, 404, Contact, Free audit) and is hidden where a CTA panel exists (home, service pages).

## /about
- Hero split. H1 "A small team that / builds for / growing businesses." Right: CSS collage of three overlapping cards (website frame, design artboard, WhatsApp chat) for our three crafts. Decorative, `aria-hidden`.
- Story: sticky heading "Why Pride Hire exists" on the start side, three short paragraphs on the end side. Facts only: started in 2025, India-based, serves India and Saudi Arabia remotely.
- Values: four cards with large ink-500 numerals 01-04 (Honest advice, Built to bring leads, One team, We stay after launch).
- How we work: `ProcessSteps`.
- "What we don't do" trust list: no fake reviews, no lock-in contracts, no ranking guarantees.
- No final CTA panel; footer band shows.

## /contact
- Split. Start: H1 "Let's talk about / your business.", lead, three contact cards (WhatsApp, Call, Email) with the hours line for the market. End: the contact form in a white card with a cream border.
- "What happens next": three-step mini timeline (We reply within one business day, Free audit or call, Clear quote).
- FAQ, 3-4 questions (working remotely, response time, payment). FAQPage schema from the same list.

## /free-audit
- Hero split. H1 "Get a free / website audit / in 24 hours." Right: CSS audit report card (score bars, checklist ticks), `aria-hidden`.
- "What you get": six checks as cards (speed, mobile, Google listing, SEO basics, enquiry flow, tracking).
- Audit form in a prominent card, then a three-step timeline, then FAQ.

## /portfolio
- Centred hero "Work we're proud of."
- Grid of the three confirmed projects as large cards: browser-frame thumbnail only when a real image exists, otherwise a clean coral / cream typographic tile. Category chip, name; Modora Elan labelled "Our own brand". No descriptions, metrics or links we cannot prove.
- Closing: "Want your project here?" as a band; footer band shows.

## /blog and /blog/[slug]
- Index: centred header, category chips (filter), first post as a wide featured card, then a three-column grid. CSS cover (category colour + icon) when a post has no image.
- Post: 720px reading column, breadcrumb, category, date and read time, H1, lead, table of contents (sticky on desktop, built from the h2 headings), typography for h2 / h3 / lists / tables / blockquote, related services box at the end, author line "Pride Hire team", BlogPosting schema as today.

## /lp/[slug]
- Same tokens and buttons. Single focused column: hero + benefits + form above the fold. Navbar stays logo + phone only. Tracking and form unchanged. Not indexed (as today).

## /privacy, /terms, 404
- Legal: 720px reading column with the post typography, same text.
- 404: centred, display-size "404" in ink-200, H1 "This page took a day off.", buttons Home and Services.

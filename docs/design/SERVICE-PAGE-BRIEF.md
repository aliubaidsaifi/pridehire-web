# Service page brief (owner, 2026-12-07)

Act as a senior product designer + front-end engineer. The homepage looked generic because previous briefs were checklists. This brief specifies composition, visual devices and details.

REFERENCE: ltsthink.com/web-development — study its composition and devices. Beat it; never copy its text, images, logo or teal. Our accent is coral, our content is honest (no unproven numbers).

## DESIGN LANGUAGE (apply everywhere)
- Card borders: warm cream (add token --line-warm ≈ #EADFD2), not grey. Cards on warm sections are white; on white sections cards sit on #FAF7F2.
- Signature devices: (1) coral-dot eyebrow, (2) last 1–3 heading words in coral, (3) CSS-built illustration per service (no stock photos), (4) hairline dividers + large numerals 01–0N, (5) exactly one dark band per page.
- Rhythm: section backgrounds alternate white/warm; vertical spacing 96/64; header→content 48.
- Content is NEVER hidden waiting for an animation. Reveal = opacity .001→1 + 12px rise via IntersectionObserver, with content visible by default if JS fails, on print, on fast scroll and in screenshots. prefers-reduced-motion: no motion.
- Contrast AA everywhere, including big decorative numerals (use ink-300 minimum, not near-white).

## SERVICE PAGE TEMPLATE (components/ServicePage.js, market-aware so Saudi reuses it)
Build the India page /services/web-development first, exactly like this:

S1 HERO — split 6/6 on desktop, stacked on mobile, warm background with faint coral glow top-right.
- Left: breadcrumb (Home / Services / Web Development), eyebrow "WEBSITE DESIGN & DEVELOPMENT", H1 at h1 size in 3 lines, last line coral: "Website design / & development / for growing businesses." Lead 2 lines max. Buttons: primary "Start your project →" + ghost "What we build" (anchor). Under a hairline: 3 icon-facts (no numbers we can't prove): "Mobile-first", "SEO-ready at launch", "You own the code".
- Right: CSS illustration — browser window (cream frame, 3 traffic dots, URL pill "yourbusiness.in"), skeleton layout in coral/cream blocks; overlapping phone frame bottom-right with mini layout; 2 floating chips with icons ("Loads fast", "Responsive") that gently float (4s, 6px). Pure CSS/SVG, no images.

S2 TECH MARQUEE — full-bleed band, white, hairline top/bottom, 15px semibold ink-500 words with small coral dots: Next.js · React · WordPress · Shopify · Tailwind · Node.js · WhatsApp API · Razorpay (India) / Salla · Zid · mada (Saudi). Pauses on hover, reduced-motion = static.

S3 WHAT WE BUILD — SectionHeader "High-performance websites that bring customers." 3×2 grid: Business websites, E-commerce stores, Landing pages, Web applications, Website redesign, Integrations. Card: 40px icon chip (coral-soft bg), title 18/600, 2-line text. The 4th card is "featured": coral-soft tinted background and a slightly larger shadow.

S4 BUILT TO PERFORM — split. Left: SectionHeader "Fast, findable, built to convert." + 2×2 mini-features (icon + title + line): Fast loading, Responsive, SEO-ready, Secure. Right: 4 score rings (Performance, Accessibility, Best practices, SEO) drawn in SVG, coral stroke. Values come from a data file filled ONLY with a real Lighthouse run of a site we built (record which site and date in a caption "Lighthouse, <site>, <date>"). If no real data, render the rings as a "What we check before launch" checklist instead of scores.

S5 PROCESS — centred header "From idea to launch." Horizontal 4-step timeline: 48px outlined circles with numbers, connected by a hairline that fills coral as it enters the viewport; title + 2-line text under each. Mobile: vertical timeline on the start side.

S6 PLATFORM COMPARISON (AEO) — "Which platform fits your business?" A real <table> with caption: columns Option / Best for / Watch out for / Who updates it. Rows: WordPress, Custom build (Next.js), Shopify (+ Salla/Zid on Saudi). Cream header row, hairline rows, row hover, first column sticky on mobile with horizontal scroll and a scroll hint. No broken row alignment.

S7 WHAT DRIVES THE COST (AEO) + PRICING — table: Factor / Smaller scope / Larger scope (pages, languages, content, functionality, integrations, design). Under it the "Starting from" pricing cards from PRICING (hidden until real prices exist).

S8 INTEGRATIONS — "Make your website work with your business." 3×2 numbered cards (01–06 in small coral-soft pills): WhatsApp enquiries, Payments (UPI/Razorpay — Saudi: mada/Apple Pay), CRM / lead sheet, Google Analytics & Tag Manager, Google Business Profile, Invoicing (Saudi: ZATCA-ready). One honest line under the grid: not every site needs every integration.

S9 PROOF — ONE real project as a wide case card: large screenshot in a browser frame (left 7 cols), right: category, name, "What we did" 3 bullets, stack chips, "View project" only if a page exists. Use Modora Élan ("Our own brand"). No metrics.

S10 QUESTIONS TO ASK BEFORE YOU SIGN — split: left heading; right 6 checklist rows (white cards, coral check): Arabic/Hindi designed or translated? Who owns code, hosting, domain? Can my team edit pages? What SEO is done at launch? How fast on a phone and how measured? What happens after launch? Under it: "Good answers are specific."

S11 AREAS — "Website design across <region>." Stylised SVG map (India: West UP nodes Muzaffarnagar, Meerut, Shamli, Saharanpur + label "and remote across India"; Saudi: Eastern Province nodes Al Khobar, Dammam, Dhahran) with soft coral glowing nodes connected by hairlines. Below: city index row with large numerals 01–04, city name, local-script name (Saudi: Arabic). Only areas we actually serve.

S12 FAQ (only ONE FAQ section) — left: vertical rail with dots; each item: numeral 01–07 (ink-300, AA), question 18/600, plus/minus icon end side; one open at a time; FAQPage schema.

S13 GUIDES — related blog posts as a link list; hide the section if fewer than 3 relevant posts.

S14 FINAL CTA — the one dark band: ink-900 rounded panel, H2 with coral words, inline lead form (name, phone, service pre-selected), WhatsApp + phone.

### EXTRAS that beat the reference
- Sticky in-page sub-nav after the hero on desktop: Overview · What we build · Process · Pricing · FAQ (scroll-spy, coral underline).
- Mobile sticky bottom bar (WhatsApp + Call), hidden when the CTA form is in view.
- Schema: Service + BreadcrumbList + FAQPage; one h1.

## FOOTER (redesign, shared by all markets)
Dark ink-900, big and confident:
- Top: large heading "Let's build something that brings you customers." with coral words + primary and WhatsApp buttons, hairline below.
- 4 columns: (1) logo, 2-line description, phones per market, email; (2) Services (hub links); (3) Company (About, Portfolio, Blog, Contact, Free audit); (4) Areas we serve (city names, links later).
- Bottom row: © year Pride Hire · Udyam no. · Privacy · Terms · market switch "India | Saudi Arabia" (+ EN/ع on Saudi).
- Signature: a giant outlined "PRIDE HIRE" wordmark spanning the container at the very bottom (ink-800 stroke, decorative, aria-hidden).

## URLS & REDIRECTS (same as agreed)
/services overview with 4 hubs; /services/web-development (hub, this design); /services/web-development/business-automation; /services/graphic-design; /services/marketing; /services/marketing/seo, /google-ads, /meta-ads; /services/branding. 301s from the old 5 URLs (one hop, with/without slash). Update internal links, sitemap, llms files, schema. Mega menu lists only existing pages.

## QUALITY BAR
Before reporting, self-review screenshots at 1440, 1024, 768 and 390 against this list and fix: alignment to the 1200 grid, consistent 48/96 rhythm, no orphan words in headings, no element touching container edges, every illustration crisp, no blank areas while scrolling, RTL mirror correct on Saudi.

## PHASING
Phase A now: template + /services/web-development + footer + redirects. Other service pages come next using the same template. Screenshots outside the repo, audit touched routes in chunks of 4, tests one at a time, npm run build, don't commit.

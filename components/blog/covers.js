// Blog cover illustrations: ONE SVG scene per post, in the hero-art style (cream frames, warm borders, coral accents, soft shadows). No text inside, so nothing needs a font and nothing is
// translated. The same scene is used on /blog, the home "Latest guides", the post header and the social share image (app/api/og/[slug]).
//
// Each scene is a plain function `(pal) => <svg>` built only from intrinsic SVG elements (no components, no hooks, no CSS classes), so it renders both in React and in the OG image
// renderer. `pal` maps the colour names to either CSS variables (the site: SITE_PAL) or literal rgb() values (the OG image passes its own). The scene is drawn on a 400x250 canvas with the
// subject inside the centre 250x250, so a square crop (the 120px thumbnail) still shows it; the background decoration runs edge to edge.
//
// To add a post cover: write a scene below, add it to COVERS under the key you put in the post's front matter (`cover: "my-key"`, default = the slug).

const v = (name) => `rgb(var(--rgb-${name}))`;
export const SITE_PAL = { ink: v('ink-900'), ink2: v('ink-700'), ink3: v('ink-300'), line: v('ink-200'), fill: v('ink-100'), paper: v('ink-0'), accent: v('accent'), soft: v('accent-soft'), edge: v('line-warm'), cream: 'rgb(250 247 242)' };

const W = 400;
const H = 250;

// ---- building blocks (functions, not components) ----
const bg = (p, id, tone = 'soft') => (
  <g key="bg">
    <rect width={W} height={H} fill={tone === 'soft' ? p.soft : p.cream} />
    <defs><pattern id={`g-${id}`} width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke={p.ink} strokeOpacity="0.05" /></pattern></defs>
    <rect width={W} height={H} fill={`url(#g-${id})`} />
    <g fill="none" stroke={p.ink} strokeOpacity="0.09"><circle cx="372" cy="-6" r="92" /><circle cx="372" cy="-6" r="64" /><circle cx="372" cy="-6" r="36" /></g>
    <circle cx="28" cy="226" r="46" fill={p.accent} fillOpacity="0.10" />
  </g>
);
const shadow = (p, x, y, w, h, r = 12) => (
  <g key={`s${x}${y}`}>
    <rect x={x} y={y + 9} width={w} height={h} rx={r} fill={p.ink} fillOpacity="0.05" />
    <rect x={x} y={y + 4} width={w} height={h} rx={r} fill={p.ink} fillOpacity="0.07" />
  </g>
);
const card = (p, x, y, w, h, r = 12, fill) => (
  <g key={`c${x}${y}`}>
    {shadow(p, x, y, w, h, r)}
    <rect x={x} y={y} width={w} height={h} rx={r} fill={fill || p.paper} stroke={p.edge} />
  </g>
);
const bar = (p, x, y, w, h = 6, fill, k) => <rect key={k || `b${x}${y}`} x={x} y={y} width={w} height={h} rx={h / 2} fill={fill || p.line} />;
const win = (p, x, y, w, h) => (
  <g key={`w${x}${y}`}>
    {card(p, x, y, w, h, 12, p.cream)}
    <rect x={x} y={y} width={w} height="22" rx="12" fill={p.fill} />
    <rect x={x} y={y + 12} width={w} height="10" fill={p.fill} />
    <line x1={x} y1={y + 22} x2={x + w} y2={y + 22} stroke={p.edge} />
    <circle cx={x + 14} cy={y + 11} r="3.4" fill={p.accent} /><circle cx={x + 26} cy={y + 11} r="3.4" fill={p.ink3} /><circle cx={x + 38} cy={y + 11} r="3.4" fill={p.line} />
    <rect x={x + 52} y={y + 6} width={w - 70} height="10" rx="5" fill={p.paper} stroke={p.edge} />
  </g>
);
const svg = (children) => <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">{children}</svg>;
const pin = (p, cx, cy, s = 1) => (
  <g key={`p${cx}${cy}`} transform={`translate(${cx} ${cy}) scale(${s})`}>
    <ellipse cx="0" cy="3" rx="13" ry="4" fill={p.ink} fillOpacity="0.15" />
    <path d="M0 0C-9-16-26-26-26-44a26 26 0 1 1 52 0C26-26 9-16 0 0Z" fill={p.accent} />
    <circle cx="0" cy="-44" r="10" fill={p.paper} />
  </g>
);
const stars = (p, x, y, n = 5, r = 4) => <g key={`st${x}${y}`}>{Array.from({ length: n }).map((_, i) => <circle key={i} cx={x + i * (r * 2.8)} cy={y} r={r} fill={p.accent} />)}</g>;

// ---- scenes ----
const maps = (p) => svg([
  bg(p, 'maps'),
  card(p, 96, 46, 208, 158, 14),
  <g key="map">
    <rect x="96" y="46" width="208" height="86" rx="14" fill={p.fill} />
    <rect x="96" y="118" width="208" height="14" fill={p.fill} />
    <path d="M96 100 L190 74 L304 96 M150 46 L170 132 M250 46 L232 132" fill="none" stroke={p.paper} strokeWidth="7" />
    <path d="M96 100 L190 74 L304 96" fill="none" stroke={p.line} strokeWidth="1.5" />
    {pin(p, 200, 106, 0.9)}
  </g>,
  bar(p, 112, 146, 96, 9, p.ink3), bar(p, 112, 164, 150, 6), stars(p, 116, 186, 5, 4),
  <rect key="btn" x="236" y="176" width="52" height="18" rx="9" fill={p.accent} />,
  <g key="mini" opacity="0.9"><circle cx="64" cy="190" r="10" fill={p.paper} stroke={p.edge} /><circle cx="64" cy="190" r="4" fill={p.accent} /></g>,
]);

const search = (p) => svg([
  bg(p, 'search', 'warm'),
  win(p, 72, 30, 256, 190),
  <g key="sb"><rect x="90" y="62" width="190" height="24" rx="12" fill={p.paper} stroke={p.edge} /><circle cx="106" cy="74" r="5" fill="none" stroke={p.ink} strokeWidth="2" /><line x1="110" y1="78" x2="115" y2="83" stroke={p.ink} strokeWidth="2" strokeLinecap="round" /></g>,
  <g key="r1"><rect x="90" y="100" width="220" height="48" rx="10" fill={p.soft} stroke={p.accent} /><circle cx="108" cy="116" r="7" fill={p.accent} />{bar(p, 122, 111, 110, 7, p.accent, 'r1a')}{bar(p, 122, 125, 70, 5, p.ink3, 'r1b')}{bar(p, 102, 137, 190, 5, p.line, 'r1c')}</g>,
  <g key="r2">{bar(p, 102, 160, 120, 7, p.ink3, 'r2a')}{bar(p, 102, 174, 180, 5, p.line, 'r2b')}{bar(p, 102, 184, 150, 5, p.fill, 'r2c')}</g>,
  <g key="r3">{bar(p, 102, 198, 100, 7, p.ink3, 'r3a')}{bar(p, 102, 211, 170, 5, p.line, 'r3b')}</g>,
  <g key="lens"><circle cx="300" cy="190" r="26" fill={p.paper} stroke={p.edge} /><circle cx="297" cy="187" r="9" fill="none" stroke={p.accent} strokeWidth="3.5" /><line x1="304" y1="194" x2="312" y2="202" stroke={p.accent} strokeWidth="3.5" strokeLinecap="round" /></g>,
]);

const price = (p) => svg([
  bg(p, 'price'),
  win(p, 70, 44, 190, 150),
  <g key="site"><rect x="84" y="78" width="96" height="9" rx="4.5" fill={p.ink3} />{bar(p, 84, 94, 70, 9, p.ink3, 'a')}{bar(p, 84, 112, 110, 5, p.line, 'b')}<rect x="84" y="128" width="48" height="16" rx="8" fill={p.accent} /><rect x="196" y="78" width="52" height="66" rx="8" fill={p.accent} fillOpacity="0.35" /><rect x="84" y="156" width="164" height="26" rx="6" fill={p.fill} /></g>,
  <g key="tag" transform="translate(262 150) rotate(-12)">
    <path d="M-34-40h46l32 30-32 70h-46z" fill={p.ink} fillOpacity="0.07" transform="translate(3 8)" />
    <path d="M-34-40h46l32 30v50l-32 30h-46z" fill={p.accent} />
    <circle cx="-18" cy="-24" r="5" fill={p.paper} />
    <circle cx="-4" cy="10" r="15" fill="none" stroke={p.paper} strokeWidth="4" />
    <path d="M-10 3h12M-10 10h12" stroke={p.paper} strokeWidth="3.5" strokeLinecap="round" />
  </g>,
]);

const vcard = (p) => svg([
  bg(p, 'vcard', 'warm'),
  <g key="back" transform="translate(212 112) rotate(10)">{shadow(p, -88, -52, 176, 104, 10)}<rect x="-88" y="-52" width="176" height="104" rx="10" fill={p.accent} /><circle cx="52" cy="-8" r="46" fill={p.paper} fillOpacity="0.18" /><circle cx="52" cy="-8" r="28" fill={p.paper} fillOpacity="0.18" /></g>,
  <g key="front" transform="translate(186 118) rotate(-7)">{shadow(p, -92, -56, 184, 112, 10)}<rect x="-92" y="-56" width="184" height="112" rx="10" fill={p.paper} stroke={p.edge} /><rect x="-76" y="-40" width="26" height="26" rx="6" fill={p.accent} />{bar(p, -42, -34, 70, 8, p.ink3, 'n1')}{bar(p, -42, -20, 44, 5, p.line, 'n2')}{bar(p, -76, 6, 120, 5, p.line, 'l1')}{bar(p, -76, 18, 96, 5, p.line, 'l2')}{bar(p, -76, 30, 110, 5, p.fill, 'l3')}</g>,
  <g key="ruler"><rect x="96" y="212" width="208" height="14" rx="3" fill={p.paper} stroke={p.edge} />{Array.from({ length: 14 }).map((_, i) => <line key={i} x1={106 + i * 14} y1="212" x2={106 + i * 14} y2={i % 2 ? 218 : 222} stroke={p.ink3} />)}</g>,
]);

const banner = (p) => svg([
  bg(p, 'banner'),
  card(p, 78, 120, 244, 100, 8, p.cream),
  <g key="front"><rect x="78" y="120" width="244" height="16" rx="8" fill={p.accent} fillOpacity="0.5" />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${86 + i * 30} 136 q15 14 30 0z`} fill={i % 2 ? p.paper : p.accent} />)}<rect x="104" y="168" width="52" height="52" rx="4" fill={p.fill} stroke={p.edge} /><rect x="176" y="160" width="124" height="38" rx="5" fill={p.paper} stroke={p.edge} />{bar(p, 188, 172, 70, 6, p.ink3, 'sg1')}{bar(p, 188, 184, 98, 5, p.line, 'sg2')}</g>,
  <g key="flex">
    {shadow(p, 92, 40, 216, 64, 6)}
    <rect x="92" y="40" width="216" height="64" rx="6" fill={p.accent} />
    <rect x="92" y="40" width="216" height="64" rx="6" fill="none" stroke={p.paper} strokeOpacity="0.55" strokeDasharray="4 4" transform="translate(4 4) scale(0.98 0.92)" />
    <rect x="114" y="58" width="104" height="12" rx="6" fill={p.paper} /><rect x="114" y="78" width="70" height="8" rx="4" fill={p.paper} fillOpacity="0.7" /><rect x="236" y="56" width="52" height="30" rx="6" fill={p.paper} fillOpacity="0.9" />
    {[[100, 48], [300, 48], [100, 96], [300, 96]].map(([cx, cy]) => <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="3.5" fill={p.paper} stroke={p.ink} strokeOpacity="0.35" />)}
  </g>,
  <g key="ropes" stroke={p.ink3} strokeWidth="1.5"><line x1="100" y1="48" x2="100" y2="22" /><line x1="300" y1="48" x2="300" y2="22" /><line x1="100" y1="22" x2="300" y2="22" /></g>,
]);

const whatsapp = (p) => svg([
  bg(p, 'wa'),
  <g key="phone">{shadow(p, 120, 22, 110, 206, 20)}<rect x="120" y="22" width="110" height="206" rx="20" fill={p.paper} stroke={p.ink2} strokeWidth="2.5" /><rect x="152" y="30" width="46" height="5" rx="2.5" fill={p.ink2} /><rect x="130" y="44" width="90" height="20" rx="8" fill={p.accent} /><circle cx="142" cy="54" r="5.5" fill={p.paper} /><rect x="152" y="51" width="42" height="6" rx="3" fill={p.paper} fillOpacity="0.85" /><rect x="130" y="76" width="64" height="28" rx="9" fill={p.fill} />{bar(p, 138, 84, 46, 5, p.ink3, 'm1')}{bar(p, 138, 94, 30, 5, p.line, 'm2')}<rect x="150" y="112" width="70" height="26" rx="9" fill={p.soft} stroke={p.accent} strokeOpacity="0.4" />{bar(p, 158, 122, 48, 5, p.accent, 'm3')}<rect x="130" y="146" width="56" height="22" rx="9" fill={p.fill} />{bar(p, 138, 155, 38, 5, p.ink3, 'm4')}<rect x="130" y="196" width="90" height="18" rx="9" fill={p.fill} /></g>,
  <g key="cat">{card(p, 244, 60, 100, 118, 12)}<rect x="252" y="68" width="40" height="40" rx="7" fill={p.accent} fillOpacity="0.45" /><rect x="298" y="68" width="38" height="40" rx="7" fill={p.fill} /><rect x="252" y="114" width="40" height="30" rx="7" fill={p.fill} /><rect x="298" y="114" width="38" height="30" rx="7" fill={p.accent} fillOpacity="0.25" />{bar(p, 252, 154, 60, 6, p.ink3, 'cb')}<rect x="252" y="164" width="36" height="8" rx="4" fill={p.accent} /></g>,
  <g key="badge"><circle cx="338" cy="52" r="20" fill={p.paper} stroke={p.edge} /><path d="M338 41a11 11 0 0 0-9.4 16.7L327 63l5.5-1.5A11 11 0 1 0 338 41z" fill="none" stroke={p.accent} strokeWidth="2.6" strokeLinejoin="round" /></g>,
]);

const adsvs = (p) => svg([
  bg(p, 'adsvs', 'warm'),
  <g key="meta">{card(p, 66, 50, 118, 150, 12)}<circle cx="82" cy="68" r="7" fill={p.accent} />{bar(p, 94, 64, 50, 6, p.ink3, 'x')}<rect x="76" y="82" width="98" height="70" rx="8" fill={p.accent} fillOpacity="0.55" /><rect x="86" y="92" width="58" height="9" rx="4.5" fill={p.paper} /><rect x="86" y="108" width="38" height="9" rx="4.5" fill={p.paper} /><rect x="86" y="130" width="40" height="14" rx="7" fill={p.paper} /><path d="M86 172c-6-5-9-8-9-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 3-3 6-9 11z" fill={p.accent} />{bar(p, 108, 168, 54, 5, p.line, 'y')}</g>,
  <g key="goog">{card(p, 216, 50, 118, 150, 12)}<rect x="226" y="62" width="98" height="18" rx="9" fill={p.fill} /><circle cx="238" cy="71" r="4" fill="none" stroke={p.ink} strokeWidth="1.8" /><rect x="226" y="90" width="98" height="46" rx="8" fill={p.soft} stroke={p.accent} strokeOpacity="0.6" /><rect x="232" y="96" width="20" height="10" rx="5" fill={p.accent} />{bar(p, 232, 112, 70, 6, p.accent, 'g1')}{bar(p, 232, 124, 82, 5, p.ink3, 'g2')}{bar(p, 230, 148, 76, 6, p.ink3, 'g3')}{bar(p, 230, 160, 88, 5, p.line, 'g4')}{bar(p, 230, 176, 66, 6, p.ink3, 'g5')}{bar(p, 230, 188, 80, 5, p.line, 'g6')}</g>,
  <g key="vs"><circle cx="200" cy="126" r="19" fill={p.ink} /><path d="M192 118l8 16 8-16" fill="none" stroke={p.paper} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></g>,
]);

const landing = (p) => svg([
  bg(p, 'landing'),
  <g key="one">{card(p, 70, 40, 96, 172, 12, p.cream)}<rect x="82" y="54" width="72" height="42" rx="7" fill={p.accent} fillOpacity="0.4" />{bar(p, 82, 106, 64, 7, p.ink3, 'a')}{bar(p, 82, 119, 50, 5, p.line, 'b')}<rect x="82" y="134" width="72" height="14" rx="7" fill={p.paper} stroke={p.edge} /><rect x="82" y="154" width="72" height="14" rx="7" fill={p.paper} stroke={p.edge} /><rect x="82" y="176" width="72" height="22" rx="11" fill={p.accent} /></g>,
  <g key="arrow"><circle cx="200" cy="126" r="15" fill={p.paper} stroke={p.edge} /><path d="M194 126h12m-5-5 5 5-5 5" fill="none" stroke={p.ink} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></g>,
  <g key="many"><g stroke={p.ink3} strokeWidth="1.8" fill="none"><path d="M268 88v22M268 110H236v20M268 110v20M268 110h32v20" /></g>{card(p, 244, 56, 48, 32, 8)}<rect x="252" y="66" width="32" height="6" rx="3" fill={p.accent} />{card(p, 212, 130, 44, 34, 8)}{card(p, 246, 130, 44, 34, 8)}{card(p, 280, 130, 44, 34, 8)}{bar(p, 218, 142, 30, 5, p.line, 'c1')}{bar(p, 252, 142, 30, 5, p.line, 'c2')}{bar(p, 286, 142, 30, 5, p.line, 'c3')}{card(p, 228, 176, 44, 30, 8)}{card(p, 278, 176, 44, 30, 8)}</g>,
]);

const shop = (p) => svg([
  bg(p, 'shop', 'warm'),
  win(p, 70, 34, 260, 186),
  <g key="grid">{[0, 1, 2].map((i) => <g key={i}><rect x={86 + i * 76} y="68" width="64" height="50" rx="7" fill={i === 1 ? p.accent : p.fill} fillOpacity={i === 1 ? 0.55 : 1} />{bar(p, 90 + i * 76, 126, 44, 6, p.ink3, `n${i}`)}<rect x={90 + i * 76} y="138" width="26" height="9" rx="4.5" fill={p.accent} /></g>)}{[0, 1, 2].map((i) => <rect key={`r${i}`} x={86 + i * 76} y="160" width="64" height="40" rx="7" fill={p.fill} />)}</g>,
  <g key="cart"><circle cx="316" cy="52" r="22" fill={p.accent} /><path d="M304 46h5l4 14h14l3-10h-20" fill="none" stroke={p.paper} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /><circle cx="316" cy="67" r="0" /><circle cx="318" cy="64.5" r="1.8" fill={p.paper} /><circle cx="326" cy="64.5" r="1.8" fill={p.paper} /></g>,
]);

const ai = (p) => svg([
  bg(p, 'ai'),
  card(p, 74, 30, 252, 190, 14),
  <g key="q"><rect x="176" y="46" width="134" height="26" rx="10" fill={p.fill} />{bar(p, 188, 55, 96, 6, p.ink3, 'q1')}{bar(p, 188, 64, 60, 4, p.line, 'q2')}</g>,
  <g key="a"><circle cx="96" cy="100" r="11" fill={p.accent} /><path d="M96 91l2.2 6.2 6.2 2.2-6.2 2.2L96 108l-2.2-6.2-6.2-2.2 6.2-2.2z" fill={p.paper} /><rect x="114" y="84" width="196" height="76" rx="10" fill={p.soft} stroke={p.accent} strokeOpacity="0.45" />{bar(p, 126, 96, 150, 7, p.ink3, 'l1')}{bar(p, 126, 110, 172, 5, p.line, 'l2')}{bar(p, 126, 121, 160, 5, p.line, 'l3')}{bar(p, 126, 132, 120, 5, p.line, 'l4')}{bar(p, 126, 146, 60, 5, p.accent, 'l5')}</g>,
  <g key="src">{[0, 1, 2].map((i) => <g key={i}><rect x={114 + i * 66} y="176" width="58" height="26" rx="13" fill={p.paper} stroke={p.edge} /><circle cx={128 + i * 66} cy="189" r="5.5" fill={i === 0 ? p.accent : p.ink3} />{bar(p, 138 + i * 66, 186, 26, 5, p.line, `s${i}`)}</g>)}</g>,
]);

// post cover key -> scene
export const COVERS = {
  'google-maps': maps,
  'seo-basics': search,
  'website-cost': price,
  'website-cost-india': price,
  'visiting-card-design': vcard,
  'flex-banner-design': banner,
  'whatsapp-business': whatsapp,
  'meta-vs-google-ads': adsvs,
  'landing-page-vs-website': landing,
  'shopify-vs-wordpress': shop,
  'ai-search-visibility': ai,
};
export const coverScene = (key) => COVERS[key] || null;

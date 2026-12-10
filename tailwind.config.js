/** @type {import('tailwindcss').Config} */

// Every value below points at a design token in app/tokens.css (the single source of truth). Change the token, not this file.
// Colours are RGB triplets held in CSS variables, in function form (not an '<alpha-value>' string) so that opacity modifiers (bg-accent/15, text-ink/40) AND
// theme(colors.accent/25%) inside arbitrary values keep working.
const cssVarColor = (name) => ({ opacityVariable, opacityValue }) => {
  if (opacityValue !== undefined) return `rgb(var(${name}) / ${opacityValue})`;
  if (opacityVariable !== undefined) return `rgb(var(${name}) / var(${opacityVariable}, 1))`;
  return `rgb(var(${name}))`;
};

// A type size: [font-size, { line-height, letter-spacing, font-weight }], all tokens. The four body sizes carry no letter-spacing so that text-sm etc. never
// reset a tracking-* set by a parent.
const body = (size, lh) => [`var(--fs-${size})`, { lineHeight: `var(--lh-${lh})` }];
const heading = (size, weight = 'var(--fw-bold)') => [`var(--fs-${size})`, { lineHeight: `var(--lh-${size})`, letterSpacing: `var(--ls-${size})`, fontWeight: weight }];

module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './animations/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  // the design-system classes in globals.css (not used by any page yet) must still be emitted
  safelist: ['display', 'h1', 'h2', 'h3', 'lead', 'eyebrow', 'container-site', 'section'],
  theme: {
    // Breakpoints: these four only (media queries cannot use CSS variables, so they live here). 2xl is retired.
    // Weights 400 / 600 / 700 only (font-normal, font-semibold, font-bold).
    fontWeight: { normal: 'var(--fw-regular)', semibold: 'var(--fw-semibold)', bold: 'var(--fw-bold)' },
    screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px' },
    extend: {
      colors: {
        // ink scale. DEFAULT = 900; `soft` = 800. text-ink, bg-ink/15, border-ink/25 ... keep working.
        ink: {
          DEFAULT: cssVarColor('--rgb-ink-900'), 900: cssVarColor('--rgb-ink-900'), 800: cssVarColor('--rgb-ink-800'), soft: cssVarColor('--rgb-ink-800'),
          700: cssVarColor('--rgb-ink-700'), 500: cssVarColor('--rgb-ink-500'), 300: cssVarColor('--rgb-ink-300'),
          200: cssVarColor('--rgb-ink-200'), 100: cssVarColor('--rgb-ink-100'), 0: cssVarColor('--rgb-ink-0'),
        },
        // aliases (existing names)
        muted: cssVarColor('--rgb-ink-500'),
        line: cssVarColor('--rgb-ink-200'),
        'line-warm': cssVarColor('--rgb-line-warm'),
        canvas: cssVarColor('--rgb-ink-0'),
        paper: cssVarColor('--rgb-bg-warm'), // now #FAF7F2
        // the one accent. `dark` and `hover` are the same token; Saudi pages still override --accent-* in .sa-brand (DEPRECATED, see tokens.css)
        accent: {
          DEFAULT: cssVarColor('--accent'), hover: cssVarColor('--accent-dark'), dark: cssVarColor('--accent-dark'), soft: cssVarColor('--accent-soft'),
          ink: cssVarColor('--accent-ink'), 'ink-dark': cssVarColor('--accent-ink-dark'),
        },
        whatsapp: cssVarColor('--rgb-whatsapp'),
        danger: cssVarColor('--rgb-danger'),
        success: cssVarColor('--rgb-success'),
        // DEPRECATED (design decision 2026-12-05): the logo colours below and their -ink variants (teal, blue, purple, coral) are retired as UI colours. Not removed yet:
        // pages still use some of them; replace each use when its component is ported, then delete this line.
        brand: { violet: '#0A0A0B', indigo: '#26262A', glow: '#A1A1AA', coral: '#EA7268', teal: '#17AFB5', 'teal-ink': '#0B7F86', blue: '#527DAE', 'blue-ink': '#3E6A9C', purple: '#8880AF', 'purple-ink': '#6F5E94' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      // Type scale (8 sizes): xs sm base lg h3 h2 h1 display. Tailwind's xl..9xl stay available for existing pages (DEPRECATED: port to the scale).
      fontSize: {
        xs: body('xs', 'xs'), sm: body('sm', 'sm'), base: body('base', 'base'), lg: body('lg', 'lg'),
        h3: heading('h3'), h2: heading('h2'), h1: heading('h1'), display: heading('display'),
      },
      letterSpacing: { tightest: 'var(--ls-display)' },
      // `container` keeps its legacy 78rem (DEPRECATED) so existing pages do not reflow in this step; `site` is the 1200px container (+ gutters) of the new system.
      maxWidth: { container: 'var(--container-legacy)', site: 'calc(var(--container) + 2 * var(--gutter))' },
      boxShadow: { soft: 'var(--shadow-soft)', md: 'var(--shadow-md)', lift: 'var(--shadow-lift)' },
      // sm 8 / md 14 / lg 20 / pill. 2xl is the same 20px as lg; xl (12px), 3xl and 4xl are legacy sizes (DEPRECATED) kept so existing pages do not change.
      borderRadius: { sm: 'var(--radius-sm)', md: 'var(--radius-md)', lg: 'var(--radius-lg)', pill: 'var(--radius-pill)', '2xl': 'var(--radius-lg)', '3xl': '1.75rem', '4xl': '2.25rem' },
      // one easing, three durations (duration-300 / duration-500 etc. still work)
      transitionTimingFunction: { brand: 'var(--ease)' },
      transitionDuration: { fast: 'var(--dur-fast)', base: 'var(--dur-base)', slow: 'var(--dur-slow)' },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(120deg, #0A0A0B 0%, #26262A 100%)',
        'soft-radial': 'radial-gradient(60% 60% at 50% 0%, rgba(10,10,11,0.035) 0%, rgba(10,10,11,0) 70%)',
      },
      keyframes: { marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } } },
      animation: { marquee: 'marquee 32s linear infinite' },
    },
  },
  plugins: [],
};

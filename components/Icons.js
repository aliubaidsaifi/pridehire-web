// Small line-icon set (24px grid, 1.8 stroke, currentColor) used by the redesigned home page, the mega menu and the chips. One place, so every icon has the same weight.
const PATHS = {
  code: <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  palette: <path d="M12 3a9 9 0 100 18c1.4 0 2-1 1.6-2.1-.4-1.1.2-2.3 1.5-2.3H17a4 4 0 004-4c0-5-4-9.6-9-9.6zM7.5 11h.01M10 7.5h.01M14.5 7.5h.01" />,
  megaphone: <path d="M4 10v4h3l7 4V6L7 10H4zM17.5 9.5a4 4 0 010 5" />,
  badge: <path d="M12 3l2.4 2.1 3.2-.2.9 3.1 2.7 1.8-1.1 3 1.1 3-2.7 1.8-.9 3.1-3.2-.2L12 21l-2.4-2.1-3.2.2-.9-3.1L2.8 14.2l1.1-3-1.1-3 2.7-1.8.9-3.1 3.2.2L12 3zM9 12l2 2 4-4" />,
  search: <path d="M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5" />,
  chart: <path d="M4 19V5M4 15l5-4 4 3 7-7M20 9V5h-4" />,
  automation: <path d="M13 3L5 13h6l-1 8 8-10h-6l1-8z" />,
  shield: <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.500-7-10V6l7-3zM9 12l2 2 4-4" />,
  target: <path d="M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8zM12 12h.01" />,
  users: <path d="M16 20v-1.500a3.500 3.500 0 00-3.500-3.500h-5A3.500 3.500 0 004 18.500V20M10 11a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM20 20v-1.500a3.500 3.500 0 00-2.500-3.300M15.500 4.200a3.500 3.500 0 010 6.600" />,
  listen: <path d="M4 5h16v10H9l-5 4V5zM8 9h8M8 12h5" />,
  plan: <path d="M9 4h6a1 1 0 011 1v1H8V5a1 1 0 011-1zM8 6H6a1 1 0 00-1 1v13a1 1 0 001 1h12a1 1 0 001-1V7a1 1 0 00-1-1h-2M9 12h6M9 16h4" />,
  design: <path d="M4 20l1-4L16.500 4.500a2.100 2.100 0 013 3L8 19l-4 1zM14 7l3 3" />,
  build: <path d="M3 5h18v12H3zM8 21h8M12 17v4M9 9l-2 2 2 2M15 9l2 2-2 2" />,
  launch: <path d="M5 19c0-3 1-5 4-8l4-4c2-2 5-3 7-3 0 2-1 5-3 7l-4 4c-3 3-5 4-8 4zM9 15l-4 1 1-4M14 10h.01" />,
  grow: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  check: <path d="M5 12l5 5L20 7" />,
  clock: <path d="M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2" />,
  chat: <path d="M4 5h16v11H9l-5 4V5z" />,
  phone: <path d="M5 4h4l2 5-2.500 1.500a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />,
  mail: <path d="M4 6h16v12H4zM4 7l8 6 8-6" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowUp: <path d="M7 17L17 7M9 7h8v8" />,
  chevronLeft: <path d="M15 6l-6 6 6 6" />,
  chevronRight: <path d="M9 6l6 6-6 6" />,
  restaurant: <path d="M7 3v7a2 2 0 01-2 2M7 3v18M5 3v5M9 3v5M17 3c-2 2-3 5-3 8h3v10" />,
  heart: <path d="M12 20s-7-4.500-7-10a4 4 0 017-2.500A4 4 0 0119 10c0 5.500-7 10-7 10z" />,
  bag: <path d="M5 8h14l-1 12H6L5 8zM9 8a3 3 0 016 0" />,
  building: <path d="M4 21V5l8-2 8 2v16M9 9h2M13 9h2M9 13h2M13 13h2M10 21v-4h4v4" />,
  scissors: <path d="M6 5a2 2 0 100 4 2 2 0 000-4zM6 15a2 2 0 100 4 2 2 0 000-4zM8 8l12 8M8 16L20 8" />,
  cap: <path d="M3 9l9-5 9 5-9 5-9-5zM7 11.500V16c0 1 2.500 3 5 3s5-2 5-3v-4.500M21 9v6" />,
  pin: <path d="M12 21s-6-5.500-6-11a6 6 0 1112 0c0 5.500-6 11-6 11zM12 7.500a2.500 2.500 0 100 5 2.500 2.500 0 000-5z" />,
  grid: <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />,
};

// Brand glyphs (filled): WhatsApp and LinkedIn.
const BRAND = {
  whatsapp: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z',
  linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
};

// <Icon name="code" className="h-5 w-5" /> — decorative by default (aria-hidden); pass `title` for a labelled icon.
export default function Icon({ name, className = 'h-5 w-5', title }) {
  const a11y = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true };
  if (BRAND[name]) return <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...a11y}><path d={BRAND[name]} /></svg>;
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...a11y}>
      {PATHS[name] || PATHS.grid}
    </svg>
  );
}

// Icon chip: soft coral square with a coral line icon (the card icons on the home page).
export function IconChip({ name, className = '' }) {
  return <span className={`icon-chip ${className}`}><Icon name={name} className="h-5 w-5" /></span>;
}

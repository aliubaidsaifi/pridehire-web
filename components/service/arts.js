import Icon from '@/components/Icons';
import WebArt from '@/components/service/WebArt';

// Hero illustrations for the service pages, one per page (pure CSS / SVG, no images). Same visual language as WebArt: cream frames, warm borders, coral accents, soft shadows, gentle
// float on the chips. Decorative, so every one is aria-hidden. Logical offsets (start / end), so they mirror in RTL.
export const Bar = ({ w, h = 'h-2.5', cls = 'bg-ink-200' }) => <span className={`block rounded-pill ${h} ${cls}`} style={{ width: w }} />;
export const Dots = () => <span className="flex gap-1.5"><i className="block h-2.5 w-2.5 rounded-pill bg-accent" /><i className="block h-2.5 w-2.5 rounded-pill bg-ink-300" /><i className="block h-2.5 w-2.5 rounded-pill bg-ink-200" /></span>;
export const Wrap = ({ children }) => <div aria-hidden="true" className="relative mx-auto w-full max-w-[34rem] pb-12 pe-4 lg:max-w-none lg:pe-8">{children}</div>;
export const Chip = ({ icon, label, cls = '', delay = 0 }) => (
  <span className={`svc-float absolute inline-flex items-center gap-2 rounded-pill border border-line-warm bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lift ${cls}`} style={delay ? { animationDelay: `${delay}s` } : undefined}>
    <span className="icon-chip !h-7 !w-7 !rounded-pill"><Icon name={icon} className="h-4 w-4" /></span>{label}
  </span>
);
export const Win = ({ url, children, className = '' }) => (
  <div className={`relative overflow-hidden rounded-lg border border-line-warm bg-paper shadow-lift ${className}`}>
    <div className="flex items-center gap-3 border-b border-line-warm bg-ink-100 px-4 py-3">
      <Dots />
      <span dir="ltr" className="mx-auto w-3/5 truncate rounded-pill border border-line-warm bg-white px-4 py-1 text-center text-xs font-semibold text-muted">{url}</span>
      <span className="w-10" />
    </div>
    {children}
  </div>
);
export const Card = ({ children, className = '' }) => <div className={`rounded-md border border-line-warm bg-white p-3 shadow-soft ${className}`}>{children}</div>;
export const GRAD = 'linear-gradient(140deg, rgb(var(--accent) / .6), rgb(var(--rgb-accent-soft)))';

// ---- business automation: Form -> WhatsApp -> Sheet / CRM, with a coral dot travelling along the path
function AutomationArt({ chips = [] }) {
  return (
    <Wrap>
      <div className="relative rounded-lg border border-line-warm bg-paper p-5 shadow-lift sm:p-8">
        <div className="relative flex items-stretch justify-between gap-3 py-6">
          <span className="absolute inset-x-[14%] top-1/2 block h-px bg-ink-300" />
          <span className="svc-travel absolute top-1/2 -mt-1.5 block h-3 w-3 rounded-pill bg-accent shadow-lift" />
          <Card className="relative z-10 w-[30%] space-y-2"><span className="svc-pill">Form</span><Bar w="90%" /><Bar w="70%" /><span className="block h-5 rounded-pill bg-accent" /></Card>
          <Card className="relative z-10 w-[30%] space-y-2">
            <span className="flex items-center gap-1.5"><Icon name="whatsapp" className="h-4 w-4 text-accent-ink" /><Bar w="40%" cls="bg-ink-300" /></span>
            <span className="block rounded-md bg-ink-100 p-2"><Bar w="85%" h="h-2" /></span>
            <span className="block rounded-md bg-accent-soft p-2"><Bar w="65%" h="h-2" cls="bg-accent" /></span>
          </Card>
          <Card className="relative z-10 w-[30%] space-y-1.5"><span className="svc-pill">Sheet</span>{[0, 1, 2, 3].map((i) => <span key={i} className="grid grid-cols-3 gap-1"><Bar w="100%" h="h-2" cls={i === 0 ? 'bg-accent' : 'bg-ink-200'} /><Bar w="100%" h="h-2" /><Bar w="100%" h="h-2" /></span>)}</Card>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-3 text-center text-xs font-semibold text-muted"><span>New enquiry</span><span>Instant reply</span><span>Saved to your CRM</span></div>
      </div>
      {chips[0] && <Chip icon={chips[0].icon} label={chips[0].label} cls="-top-5 end-8" />}
      {chips[1] && <Chip icon={chips[1].icon} label={chips[1].label} cls="bottom-1 end-6" delay={-2} />}
    </Wrap>
  );
}

// ---- graphic design: artboard with a visiting card, a flex banner, two social tiles (slightly rotated) and a colour-swatch row
function DesignArt({ chips = [] }) {
  return (
    <Wrap>
      <div className="relative aspect-[5/4] overflow-hidden rounded-lg border border-line-warm bg-paper shadow-lift" style={{ backgroundImage: 'radial-gradient(var(--ink-200) 1px, transparent 1px)', backgroundSize: '18px 18px' }}>
        <div className="absolute start-[6%] top-[9%] w-[44%] -rotate-6 rounded-md border border-line-warm bg-white p-4 shadow-lift">
          <span className="block h-7 w-7 rounded-sm bg-accent" /><span className="mt-4 block"><Bar w="70%" h="h-3" cls="bg-ink-300" /></span><span className="mt-2 block"><Bar w="50%" /></span><span className="mt-4 block"><Bar w="85%" h="h-2" cls="bg-ink-100" /></span><span className="mt-1.5 block"><Bar w="60%" h="h-2" cls="bg-ink-100" /></span>
        </div>
        <div className="absolute end-[5%] top-[14%] w-[42%] rotate-3 overflow-hidden rounded-md border border-line-warm bg-white shadow-lift">
          <div className="space-y-2 p-4" style={{ background: GRAD }}><Bar w="60%" h="h-3.5" cls="bg-ink-300" /><Bar w="40%" h="h-3.5" cls="bg-ink-300" /><span className="mt-3 block h-6 w-20 rounded-pill bg-white" /></div>
          <div className="flex justify-between p-2"><Bar w="30%" h="h-1.5" /><Bar w="20%" h="h-1.5" /></div>
        </div>
        <div className="absolute bottom-[22%] start-[10%] h-[24%] w-[24%] rotate-3 rounded-md border border-line-warm shadow-lift" style={{ background: 'linear-gradient(135deg, var(--ink-900), var(--ink-800))' }}><span className="absolute inset-3 block rounded-sm border border-white/30" /><span className="absolute bottom-3 start-3 block h-2 w-8 rounded-pill bg-accent" /></div>
        <div className="absolute bottom-[20%] end-[12%] h-[26%] w-[26%] -rotate-3 rounded-md border border-line-warm bg-accent-soft p-3 shadow-lift"><span className="block h-full rounded-sm bg-white/70" /></div>
        <div className="absolute inset-x-[6%] bottom-[6%] flex items-center gap-3"><span className="block h-6 w-6 rounded-pill bg-accent" /><span className="block h-6 w-6 rounded-pill bg-ink-900" /><span className="block h-6 w-6 rounded-pill bg-accent-soft ring-1 ring-line-warm" /><span className="block h-6 w-6 rounded-pill bg-ink-300" /><span className="block h-6 w-6 rounded-pill bg-white ring-1 ring-line-warm" /></div>
      </div>
      {chips[0] && <Chip icon={chips[0].icon} label={chips[0].label} cls="-top-5 end-8" />}
      {chips[1] && <Chip icon={chips[1].icon} label={chips[1].label} cls="bottom-2 end-8" delay={-2} />}
    </Wrap>
  );
}

// ---- marketing: small dashboard, rising bars + funnel (Visitors -> Enquiries -> Customers)
function MarketingArt({ chips = [] }) {
  const bars = [28, 38, 34, 52, 66, 84];
  return (
    <Wrap>
      <Win url="yourbusiness.in/reports">
        <div className="grid gap-4 p-5 sm:grid-cols-[1.2fr_1fr] sm:p-6">
          <Card className="!p-4"><Bar w="35%" cls="bg-ink-300" />
            <div className="mt-4 flex h-28 items-end gap-2">{bars.map((h, i) => <span key={i} className={`block flex-1 rounded-t-sm ${i === bars.length - 1 ? 'bg-accent' : 'bg-accent-soft'}`} style={{ height: `${h}%` }} />)}</div>
            <span className="mt-2 block h-px bg-ink-200" />
          </Card>
          <Card className="!p-4 space-y-2"><Bar w="40%" cls="bg-ink-300" />
            {[['Visitors', '100%'], ['Enquiries', '78%'], ['Customers', '58%']].map(([l, w], i) => (
              <span key={l} className="block"><span className={`block rounded-sm py-1.5 text-center text-xs font-semibold leading-none ${i === 2 ? 'bg-accent text-ink' : 'bg-accent-soft text-ink'}`} style={{ width: w, marginInline: 'auto' }}>{l}</span></span>
            ))}
          </Card>
        </div>
      </Win>
      {chips[0] && <Chip icon={chips[0].icon} label={chips[0].label} cls="-top-5 end-8" />}
      {chips[1] && <Chip icon={chips[1].icon} label={chips[1].label} cls="bottom-1 end-8" delay={-2} />}
    </Wrap>
  );
}

// ---- SEO: Google-style results with "Your Business" highlighted in coral, plus a map-pack card with a pin
function SeoArt({ chips = [] }) {
  return (
    <Wrap>
      <Win url="google.com/search">
        <div className="space-y-4 p-5 sm:p-6">
          <span className="flex items-center gap-3 rounded-pill border border-line-warm bg-white px-4 py-2.5"><Icon name="search" className="h-4 w-4 text-muted" /><Bar w="45%" cls="bg-ink-300" /></span>
          <div className="space-y-1.5 px-1"><Bar w="30%" h="h-2" /><Bar w="75%" h="h-3" cls="bg-ink-300" /><Bar w="90%" h="h-2" cls="bg-ink-100" /></div>
          <div className="space-y-1.5 rounded-md border-2 border-accent bg-white p-3 shadow-lift"><span className="text-xs font-semibold text-accent-ink-dark">Your Business</span><Bar w="70%" h="h-3" cls="bg-ink-300" /><Bar w="92%" h="h-2" cls="bg-ink-200" /><Bar w="60%" h="h-2" cls="bg-ink-100" /></div>
          <div className="space-y-1.5 px-1"><Bar w="35%" h="h-2" /><Bar w="65%" h="h-3" cls="bg-ink-300" /><Bar w="85%" h="h-2" cls="bg-ink-100" /></div>
        </div>
      </Win>
      <div className="absolute bottom-0 end-0 w-[46%] rounded-lg border border-line-warm bg-white p-3 shadow-lift">
        <div className="relative h-20 overflow-hidden rounded-md bg-ink-100" style={{ backgroundImage: 'linear-gradient(var(--ink-200) 1px, transparent 1px), linear-gradient(90deg, var(--ink-200) 1px, transparent 1px)', backgroundSize: '18px 18px' }}>
          <Icon name="pin" className="absolute start-[42%] top-[18%] h-8 w-8 text-accent-ink" />
        </div>
        <div className="mt-2 space-y-1.5"><Bar w="60%" h="h-2.5" cls="bg-ink-300" /><span className="flex gap-1">{[0, 1, 2, 3, 4].map((i) => <span key={i} className="block h-2.5 w-2.5 rounded-sm bg-accent" />)}</span></div>
      </div>
      {chips[0] && <Chip icon={chips[0].icon} label={chips[0].label} cls="-top-5 end-8" />}
      {chips[1] && <Chip icon={chips[1].icon} label={chips[1].label} cls="bottom-2 start-[6%]" delay={-2} />}
    </Wrap>
  );
}

// ---- Google Ads: search results with a "Sponsored" ad card, a cursor click and a call badge
function AdsArt({ chips = [] }) {
  return (
    <Wrap>
      <Win url="google.com/search">
        <div className="space-y-4 p-5 sm:p-6">
          <span className="flex items-center gap-3 rounded-pill border border-line-warm bg-white px-4 py-2.5"><Icon name="search" className="h-4 w-4 text-muted" /><Bar w="50%" cls="bg-ink-300" /></span>
          <div className="relative space-y-2 rounded-md border border-line-warm bg-white p-4 shadow-lift">
            <span className="text-xs font-semibold text-ink">Sponsored</span>
            <Bar w="68%" h="h-3.5" cls="bg-ink-300" /><Bar w="92%" h="h-2" cls="bg-ink-200" /><Bar w="55%" h="h-2" cls="bg-ink-100" />
            <span className="mt-1 inline-flex items-center gap-2 rounded-pill bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent-ink-dark"><Icon name="phone" className="h-3.5 w-3.5" />Call now</span>
            <svg viewBox="0 0 24 24" className="absolute -bottom-3 end-10 h-9 w-9 drop-shadow" fill="var(--ink-900)" stroke="white" strokeWidth="1.5"><path d="M5 3l14 8-6 2 4 7-3 1.500-4-7-5 4z" /></svg>
          </div>
          <div className="space-y-1.5 px-1"><Bar w="30%" h="h-2" /><Bar w="70%" h="h-3" cls="bg-ink-300" /><Bar w="88%" h="h-2" cls="bg-ink-100" /></div>
          <div className="space-y-1.5 px-1"><Bar w="34%" h="h-2" /><Bar w="60%" h="h-3" cls="bg-ink-300" /></div>
        </div>
      </Win>
      {chips[0] && <Chip icon={chips[0].icon} label={chips[0].label} cls="-top-5 end-8" />}
      {chips[1] && <Chip icon={chips[1].icon} label={chips[1].label} cls="bottom-1 end-8" delay={-2} />}
    </Wrap>
  );
}

// ---- Meta ads: a phone with an Instagram-style ad post and a WhatsApp chat bubble popping out
function MetaArt({ chips = [] }) {
  return (
    <Wrap>
      <div className="relative mx-auto aspect-[5/4] w-full max-w-md rounded-lg border border-line-warm bg-paper shadow-lift">
        <div className="absolute inset-y-4 start-1/2 w-[46%] -translate-x-1/2 rounded-lg border-2 border-ink-700 bg-white p-2.5 rtl:translate-x-1/2">
          <span className="mx-auto mb-2 block h-1.5 w-8 rounded-pill bg-ink-700" />
          <span className="flex items-center gap-2"><span className="block h-6 w-6 rounded-pill bg-accent" /><Bar w="45%" h="h-2" cls="bg-ink-300" /></span>
          <span className="mt-2 block aspect-square rounded-sm" style={{ background: GRAD }} />
          <span className="mt-2 flex gap-2"><Icon name="heart" className="h-4 w-4 text-accent-ink" /><Icon name="chat" className="h-4 w-4 text-ink" /></span>
          <span className="mt-2 block"><Bar w="80%" h="h-2" /></span>
          <span className="mt-2 block rounded-pill bg-accent py-1.5 text-center text-xs font-semibold leading-none text-ink">Send message</span>
        </div>
        <div className="svc-float absolute start-[3%] top-[22%] w-[40%] rounded-lg rounded-es-sm border border-line-warm bg-white p-3 shadow-lift">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-ink"><Icon name="whatsapp" className="h-4 w-4 text-accent-ink" />WhatsApp</span>
          <span className="mt-2 block rounded-md bg-accent-soft px-2 py-1.5 text-xs font-semibold leading-snug text-ink">Hi, I saw your ad</span>
        </div>
        <div className="svc-float absolute end-[3%] bottom-[18%] w-[34%] rounded-lg rounded-ee-sm border border-line-warm bg-white p-3 shadow-lift" style={{ animationDelay: '-2s' }}>
          <span className="block rounded-md bg-ink-100 px-2 py-1.5 text-xs font-semibold leading-snug text-ink">Happy to help!</span>
        </div>
      </div>
      {chips[0] && <Chip icon={chips[0].icon} label={chips[0].label} cls="-top-5 end-8" />}
      {chips[1] && <Chip icon={chips[1].icon} label={chips[1].label} cls="bottom-1 start-[8%]" delay={-2} />}
    </Wrap>
  );
}

// ---- branding: logo construction grid, colour palette and a type specimen
function BrandArt({ chips = [] }) {
  return (
    <Wrap>
      <div className="relative grid gap-4 rounded-lg border border-line-warm bg-paper p-5 shadow-lift sm:grid-cols-[1.2fr_1fr] sm:p-6">
        <div className="relative aspect-square overflow-hidden rounded-md border border-line-warm bg-white">
          <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
            <g fill="none" strokeWidth="1" className="stroke-ink-300" strokeDasharray="3 4">
              <circle cx="100" cy="100" r="70" /><circle cx="100" cy="100" r="42" /><path d="M100 10v180M10 100h180M36 36l128 128M164 36L36 164" />
            </g>
            <circle cx="100" cy="100" r="42" className="fill-accent" />
            <path d="M100 58l42 42-42 42-42-42z" className="fill-ink" />
            <circle cx="100" cy="100" r="14" className="fill-white" />
          </svg>
        </div>
        <div className="grid gap-4">
          <Card className="flex items-center gap-4 !p-4"><span className="text-h1 font-bold leading-none text-ink">Aa</span><span className="space-y-1.5 flex-1"><Bar w="80%" h="h-2.5" cls="bg-ink-300" /><Bar w="55%" /><Bar w="70%" cls="bg-ink-100" /></span></Card>
          <div className="grid grid-cols-5 gap-2">{['bg-accent', 'bg-ink-900', 'bg-accent-soft', 'bg-ink-300', 'bg-ink-100'].map((c) => <span key={c} className={`block aspect-[3/5] rounded-md ring-1 ring-line-warm ${c}`} />)}</div>
          <Card className="!p-4 space-y-2"><span className="svc-pill">Guidelines</span><Bar w="85%" /><Bar w="60%" cls="bg-ink-100" /></Card>
        </div>
      </div>
      {chips[0] && <Chip icon={chips[0].icon} label={chips[0].label} cls="-top-5 end-8" />}
      {chips[1] && <Chip icon={chips[1].icon} label={chips[1].label} cls="bottom-1 end-8" delay={-2} />}
    </Wrap>
  );
}

export const ARTS = { web: WebArt, automation: AutomationArt, design: DesignArt, marketing: MarketingArt, seo: SeoArt, ads: AdsArt, meta: MetaArt, brand: BrandArt };

// Small tiles for the overview's hub cards (a mini composition + a big icon)
export function HubThumb({ id, icon }) {
  return (
    <div aria-hidden="true" className="relative aspect-[16/7] overflow-hidden rounded-md border border-line-warm" style={{ background: 'radial-gradient(90% 120% at 85% 0%, rgb(var(--accent) / .35), transparent 60%), linear-gradient(140deg, rgb(var(--rgb-accent-soft)), var(--bg-warm))' }}>
      <span className="absolute start-5 top-1/2 grid h-14 w-14 -translate-y-1/2 place-items-center rounded-lg bg-white text-accent-ink shadow-lift"><Icon name={icon} className="h-7 w-7" /></span>
      <span className="absolute end-5 top-1/2 flex w-[48%] -translate-y-1/2 flex-col gap-2">
        {id === 'web' && <><Bar w="100%" h="h-3" cls="bg-ink-300" /><Bar w="70%" /><span className="mt-1 block h-6 w-20 rounded-pill bg-accent" /></>}
        {id === 'design' && <span className="flex gap-2"><span className="block h-12 w-12 -rotate-6 rounded-md bg-white shadow-soft" /><span className="block h-12 w-12 rotate-3 rounded-md bg-accent" /><span className="block h-12 w-12 -rotate-3 rounded-md bg-ink-900" /></span>}
        {id === 'marketing' && <span className="flex h-14 items-end gap-1.5">{[30, 45, 40, 65, 90].map((h, i) => <span key={i} className={`block flex-1 rounded-t-sm ${i === 4 ? 'bg-accent' : 'bg-white'}`} style={{ height: `${h}%` }} />)}</span>}
        {id === 'branding' && <span className="flex items-center gap-2"><span className="block h-12 w-12 rounded-pill bg-accent" /><span className="block h-12 w-12 rotate-45 rounded-sm bg-ink-900" /><span className="block h-12 w-3 rounded-pill bg-white" /></span>}
      </span>
    </div>
  );
}

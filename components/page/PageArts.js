import Icon from '@/components/Icons';
import { Bar, Wrap, Chip, Win, Card, GRAD } from '@/components/service/arts';
import BRAND from '@/lib/brand';

// Hero illustrations for the inner pages (pure CSS / SVG, decorative, aria-hidden). Same visual language as the service-page art.

// About: three overlapping cards for our three crafts: a website frame, a design artboard and a WhatsApp chat.
// Saudi pages pass their own address pill and chip word (Arabic DRAFT); the India page passes nothing.
export function CollageArt({ url = 'yourbusiness.in', chip = 'One team' } = {}) {
  return (
    <Wrap>
      <div className="relative mx-auto aspect-[5/4] w-full">
        <Win url={url} className="absolute start-0 top-6 w-[72%]">
          <div className="space-y-2.5 p-4">
            <Bar w="55%" h="h-3" cls="bg-ink-300" />
            <Bar w="85%" /><Bar w="70%" cls="bg-ink-100" />
            <span className="mt-1 block h-6 w-20 rounded-pill bg-accent" />
          </div>
        </Win>
        <div className="absolute end-0 top-0 w-[44%] rotate-3 rounded-lg border border-line-warm bg-white p-3 shadow-lift">
          <div className="aspect-[4/5] rounded-md" style={{ background: GRAD }}>
            <div className="space-y-2 p-3"><span className="block h-6 w-6 rounded-sm bg-white/80" /><Bar w="70%" h="h-3" cls="bg-ink-300" /><Bar w="45%" h="h-3" cls="bg-ink-300" /></div>
          </div>
          <div className="mt-2 flex gap-1.5"><i className="block h-4 w-4 rounded-pill bg-accent" /><i className="block h-4 w-4 rounded-pill bg-ink-300" /><i className="block h-4 w-4 rounded-pill bg-accent-soft" /></div>
        </div>
        <div className="absolute bottom-0 end-[8%] w-[56%] -rotate-2 rounded-lg border border-line-warm bg-white p-3.5 shadow-lift">
          <span className="flex items-center gap-2"><Icon name="whatsapp" className="h-4 w-4 text-accent-ink" /><Bar w="40%" h="h-2" cls="bg-ink-300" /></span>
          <span className="mt-3 block w-[75%] rounded-md bg-ink-100 p-2"><Bar w="90%" h="h-2" /></span>
          <span className="ms-auto mt-2 block w-[60%] rounded-md bg-accent-soft p-2"><Bar w="80%" h="h-2" cls="bg-accent" /></span>
        </div>
      </div>
      <Chip icon="check" label={chip} cls="-top-3 start-[34%]" />
    </Wrap>
  );
}

// Free audit: a report card with a score ring, metric bars and a checklist.
export function AuditArt() {
  const rows = [['Speed', '72%'], ['Mobile', '86%'], ['SEO basics', '58%'], ['Google listing', '64%']];
  return (
    <Wrap>
      <div className="relative mx-auto max-w-md">
        <div className="rounded-lg border border-line-warm bg-white p-5 shadow-lift">
          <div className="flex items-center justify-between border-b border-line-warm pb-4">
            <div><Bar w="7rem" h="h-3" cls="bg-ink-300" /><span className="mt-2 block"><Bar w="4.5rem" h="h-2" /></span></div>
            <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden>
              <circle cx="24" cy="24" r="20" fill="none" strokeWidth="5" className="stroke-ink-100" />
              <circle cx="24" cy="24" r="20" fill="none" strokeWidth="5" strokeLinecap="round" strokeDasharray="125.6" strokeDashoffset="38" transform="rotate(-90 24 24)" className="stroke-accent" />
            </svg>
          </div>
          <ul className="mt-4 space-y-3">
            {rows.map(([k, w]) => (
              <li key={k} className="flex items-center gap-3">
                <span className="grid h-6 w-6 flex-none place-items-center rounded-pill bg-accent-soft text-accent-ink"><Icon name="check" className="h-3.5 w-3.5" /></span>
                <span className="w-24 flex-none text-sm font-semibold text-ink">{k}</span>
                <span className="block h-2 flex-1 overflow-hidden rounded-pill bg-ink-100"><i className="block h-full rounded-pill bg-accent" style={{ width: w }} /></span>
              </li>
            ))}
          </ul>
        </div>
        <Card className="absolute -bottom-12 -end-3 w-[46%] rotate-2 !p-4"><span className="svc-pill">Next steps</span><span className="mt-3 block space-y-1.5"><Bar w="90%" h="h-2" /><Bar w="65%" h="h-2" cls="bg-ink-100" /></span></Card>
      </div>
      <Chip icon="clock" label={`In ${BRAND.auditHours} hours`} cls="-top-5 end-8" />
    </Wrap>
  );
}

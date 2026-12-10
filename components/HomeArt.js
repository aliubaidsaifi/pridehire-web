import Icon from '@/components/Icons';
import { Bar, Chip, Win, Card, GRAD } from '@/components/service/arts';

// Home hero collage (same art style as the service heroes: cream frames, warm borders, coral accents, soft shadows, floating chips). Our four crafts in one picture:
//   a browser window (websites), a phone with a WhatsApp chat (automation), an Instagram-style ad post (marketing), a visiting card with colour swatches (design / branding).
// Pure CSS / SVG, decorative (aria-hidden), logical offsets (start / end) so it mirrors in RTL.
export default function HomeArt({ url = 'yourbusiness.in', chips = [] }) {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[34rem] pe-3 pb-6 lg:max-w-none lg:pe-6">
      <div className="relative aspect-[1/1] w-full sm:aspect-[11/10]">
        {/* browser window: websites */}
        <Win url={url} className="absolute start-0 top-[6%] w-[78%]">
          <div className="space-y-3 p-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2"><span className="block h-5 w-5 rounded-sm bg-accent" /><Bar w="2.5rem" cls="bg-ink-300" /></span>
              <span className="flex items-center gap-2"><Bar w="1.5rem" /><Bar w="1.5rem" /><Bar w="1.5rem" /></span>
            </div>
            <div className="grid grid-cols-[1.1fr_0.9fr] items-center gap-4">
              <div className="space-y-2">
                <Bar w="92%" h="h-3" cls="bg-ink-300" /><Bar w="70%" h="h-3" cls="bg-ink-300" /><Bar w="86%" h="h-2" /><Bar w="58%" h="h-2" />
                <span className="mt-1 block h-6 w-20 rounded-pill bg-accent" />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-md" style={{ background: GRAD }}>
                <span className="absolute bottom-2 start-2 block h-6 w-10 rounded-sm bg-white/80" />
                <span className="absolute bottom-4 end-3 block h-5 w-5 rounded-pill bg-white/70" />
              </div>
            </div>
          </div>
        </Win>

        {/* visiting card + swatches: design / branding */}
        <div className="absolute end-0 top-0 w-[33%] rotate-3 rounded-md border border-line-warm bg-white p-3 shadow-lift">
          <span className="flex items-center gap-2"><span className="block h-6 w-6 rounded-sm bg-accent" /><Bar w="45%" h="h-2.5" cls="bg-ink-300" /></span>
          <span className="mt-4 block"><Bar w="75%" h="h-2" /></span>
          <span className="mt-1.5 block"><Bar w="55%" h="h-2" cls="bg-ink-100" /></span>
          <span className="mt-4 flex items-center gap-1.5"><i className="block h-4 w-4 rounded-pill bg-accent" /><i className="block h-4 w-4 rounded-pill bg-ink-900" /><i className="block h-4 w-4 rounded-pill bg-accent-soft ring-1 ring-line-warm" /></span>
        </div>

        {/* Instagram-style ad post: marketing */}
        <Card className="absolute bottom-0 start-[3%] w-[36%] -rotate-3 !p-2">
          <span className="flex items-center gap-1.5 pb-2"><span className="block h-4 w-4 rounded-pill bg-accent" /><Bar w="40%" h="h-2" cls="bg-ink-300" /></span>
          <span className="relative block aspect-square overflow-hidden rounded-sm" style={{ background: GRAD }}>
            <span className="absolute inset-x-3 top-3 space-y-1.5"><Bar w="70%" h="h-2.5" cls="bg-white/90" /><Bar w="45%" h="h-2.5" cls="bg-white/90" /></span>
            <span className="absolute bottom-3 start-3 block h-5 w-16 rounded-pill bg-white" />
          </span>
          <span className="mt-2 flex items-center gap-2 text-accent-ink"><Icon name="heart" className="h-4 w-4" /><Icon name="chat" className="h-4 w-4" /><Bar w="30%" h="h-2" cls="ms-auto bg-ink-100" /></span>
        </Card>

        {/* phone with a WhatsApp chat: automation */}
        <div className="absolute bottom-[3%] end-[2%] w-[28%] min-w-[5.5rem] rounded-lg border-2 border-ink-700 bg-paper p-2 shadow-lift">
          <span className="mx-auto mb-2 block h-1.5 w-8 rounded-pill bg-ink-700" />
          <span className="mb-2 flex items-center gap-1.5"><Icon name="whatsapp" className="h-4 w-4 text-accent-ink" /><Bar w="45%" h="h-2" cls="bg-ink-300" /></span>
          <div className="space-y-1.5">
            <span className="block w-[78%] rounded-md bg-ink-100 p-1.5"><Bar w="90%" h="h-1.5" /><span className="mt-1 block"><Bar w="60%" h="h-1.5" /></span></span>
            <span className="ms-auto block w-[70%] rounded-md bg-accent-soft p-1.5"><Bar w="85%" h="h-1.5" cls="bg-accent" /></span>
            <span className="block w-[60%] rounded-md bg-ink-100 p-1.5"><Bar w="80%" h="h-1.5" /></span>
            <span className="ms-auto block w-[55%] rounded-md bg-accent-soft p-1.5"><Bar w="70%" h="h-1.5" cls="bg-accent" /></span>
          </div>
        </div>
      </div>
      {chips[0] && <Chip icon={chips[0].icon} label={chips[0].label} cls="-top-4 start-[34%]" />}
      {chips[1] && <Chip icon={chips[1].icon} label={chips[1].label} cls="bottom-[2%] start-[43%]" delay={-2} />}
    </div>
  );
}

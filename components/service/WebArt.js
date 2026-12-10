import Icon from '@/components/Icons';

// Hero illustration for the web-development page: a browser window (cream frame, three dots, URL pill, skeleton layout in coral and cream blocks), an overlapping phone frame
// bottom-end and two floating chips. Pure CSS, no images; decorative, so hidden from assistive technology. Logical offsets, so it mirrors in RTL.
const Bar = ({ w, h = 'h-2.5', cls = 'bg-ink-200' }) => <span className={`block rounded-pill ${h} ${cls}`} style={{ width: w }} />;

export default function WebArt({ url = 'yourbusiness.in', chips = [] }) {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[34rem] pb-12 pe-6 lg:max-w-none lg:pe-10">
      <div className="relative overflow-hidden rounded-lg border border-line-warm bg-paper shadow-lift">
        <div className="flex items-center gap-3 border-b border-line-warm bg-ink-100 px-4 py-3">
          <span className="flex gap-1.5"><i className="block h-2.5 w-2.5 rounded-pill bg-accent" /><i className="block h-2.5 w-2.5 rounded-pill bg-ink-300" /><i className="block h-2.5 w-2.5 rounded-pill bg-ink-200" /></span>
          <span dir="ltr" className="mx-auto w-3/5 truncate rounded-pill border border-line-warm bg-white px-4 py-1 text-center text-xs font-semibold text-muted">{url}</span>
          <span className="w-10" />
        </div>
        <div className="space-y-5 p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2"><span className="block h-6 w-6 rounded-sm bg-accent" /><Bar w="3.5rem" cls="bg-ink-300" /></span>
            <span className="flex items-center gap-3"><Bar w="2rem" /><Bar w="2rem" /><Bar w="2rem" /></span>
          </div>
          <div className="grid grid-cols-[1.1fr_0.9fr] items-center gap-5">
            <div className="space-y-2.5">
              <Bar w="92%" h="h-3.5" cls="bg-ink-300" />
              <Bar w="74%" h="h-3.5" cls="bg-ink-300" />
              <Bar w="88%" /><Bar w="60%" />
              <span className="mt-2 block h-8 w-28 rounded-pill bg-accent" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-md" style={{ background: 'radial-gradient(90% 90% at 80% 15%, rgb(var(--accent) / .55), transparent 60%), linear-gradient(140deg, rgb(var(--rgb-accent-soft)), var(--ink-100))' }}>
              <span className="absolute bottom-3 start-3 block h-10 w-16 rounded-sm bg-white/80" />
              <span className="absolute bottom-6 end-4 block h-8 w-8 rounded-pill bg-white/70" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-2 rounded-md border border-line-warm bg-white p-3">
                <span className={`block h-6 w-6 rounded-sm ${i === 1 ? 'bg-accent' : 'bg-accent-soft'}`} />
                <Bar w="80%" /><Bar w="55%" cls="bg-ink-100" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* phone, overlapping bottom-end */}
      <div className="absolute -bottom-0 end-0 w-[26%] min-w-[5.5rem] rounded-lg border-2 border-ink-700 bg-paper p-2 shadow-lift sm:w-[24%]">
        <span className="mx-auto mb-2 block h-1.5 w-8 rounded-pill bg-ink-700" />
        <div className="space-y-2">
          <Bar w="70%" h="h-2" cls="bg-ink-300" /><Bar w="100%" h="h-1.5" /><Bar w="80%" h="h-1.5" />
          <span className="block aspect-[5/3] rounded-sm" style={{ background: 'linear-gradient(140deg, rgb(var(--accent) / .6), rgb(var(--rgb-accent-soft)))' }} />
          <span className="block h-5 rounded-pill bg-accent" />
          <Bar w="90%" h="h-1.5" cls="bg-ink-100" /><Bar w="65%" h="h-1.5" cls="bg-ink-100" />
        </div>
      </div>

      {chips[0] && (
        <span className="svc-float absolute -top-5 end-8 inline-flex items-center gap-2 rounded-pill border border-line-warm bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lift">
          <span className="icon-chip !h-7 !w-7 !rounded-pill"><Icon name={chips[0].icon} className="h-4 w-4" /></span>{chips[0].label}
        </span>
      )}
      {chips[1] && (
        <span className="svc-float absolute bottom-2 start-[8%] inline-flex items-center gap-2 rounded-pill border border-line-warm bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lift" style={{ animationDelay: '-2s' }}>
          <span className="icon-chip !h-7 !w-7 !rounded-pill"><Icon name={chips[1].icon} className="h-4 w-4" /></span>{chips[1].label}
        </span>
      )}
    </div>
  );
}

import { HOME_SHOWCASE } from '@/lib/site';

// Showcase card, part of the hero (directly under the buttons): a large rounded card (full container width, 16:9 on desktop) with a coral-to-peach gradient panel and a browser frame.
// With a real screenshot (HOME_SHOWCASE.src in lib/site.js) the frame shows it; until then it shows a neutral wireframe illustration that makes no claim about any project.
// No play badge: there is no video.
function Wireframe() {
  return (
    <div aria-hidden className="grid h-full grid-rows-[auto_1fr] gap-4 p-5 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <span className="h-3 w-24 rounded-pill bg-ink/15" />
        <span className="hidden items-center gap-3 sm:flex"><span className="h-2 w-12 rounded-pill bg-ink/10" /><span className="h-2 w-12 rounded-pill bg-ink/10" /><span className="h-2 w-12 rounded-pill bg-ink/10" /><span className="h-6 w-20 rounded-pill bg-accent" /></span>
      </div>
      <div className="grid items-center gap-6 sm:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-3">
          <span className="block h-4 w-3/4 rounded-pill bg-ink/80" />
          <span className="block h-4 w-1/2 rounded-pill bg-accent" />
          <span className="block h-2 w-5/6 rounded-pill bg-ink/10" />
          <span className="block h-2 w-2/3 rounded-pill bg-ink/10" />
          <span className="mt-4 flex gap-2"><span className="h-8 w-24 rounded-pill bg-ink" /><span className="h-8 w-20 rounded-pill border border-line bg-white" /></span>
        </div>
        <div className="hidden aspect-[4/3] rounded-md bg-gradient-to-br from-accent/25 to-accent-soft sm:block" />
      </div>
    </div>
  );
}

export default function HomeShowcase() {
  const { src, alt } = HOME_SHOWCASE;
  return (
    <div className="mt-12 text-start lg:mt-16" {...(src ? { role: 'group', 'aria-label': alt || undefined } : { 'aria-hidden': true })}>
        <div className="showcase-panel relative overflow-hidden rounded-lg p-4 shadow-lift sm:p-8 lg:p-12">
          <div className="mx-auto overflow-hidden rounded-md border border-line bg-white shadow-lift lg:max-w-4xl">
            <div className="flex items-center gap-2 border-b border-line bg-paper px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-pill bg-ink/15" /><span className="h-2.5 w-2.5 rounded-pill bg-ink/15" /><span className="h-2.5 w-2.5 rounded-pill bg-ink/15" />
              <span className="ms-3 h-5 flex-1 rounded-pill bg-white" />
            </div>
            <div className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2/1]">
              {src ? <img src={src} alt={alt} className="h-full w-full object-cover object-top" loading="eager" /> : <Wireframe />}
            </div>
          </div>
      </div>
    </div>
  );
}

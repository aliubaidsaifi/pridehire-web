'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/Icons';

// Video card for the home "Ads & creatives" section: poster image, vertical "Our work" label on the card edge, a round white play button, and a lightbox that plays the MP4.
// With no `video` it is a plain poster card (no play button, no lightbox). The video is not loaded until the lightbox opens (preload none), so it costs nothing on the home page.
export default function CreativeVideo({ video, poster, label = 'Our work', playLabel = 'Play video', closeLabel = 'Close video', alt = '' }) {
  const [open, setOpen] = useState(false);
  const dlg = useRef(null);
  const vid = useRef(null);
  const opener = useRef(null);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return undefined;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    return undefined;
  }, [open]);

  const close = () => { if (vid.current) vid.current.pause(); setOpen(false); if (opener.current) opener.current.focus(); };

  return (
    <div className="relative">
      <div aria-hidden className="absolute -end-4 -top-4 h-full w-full rounded-lg bg-accent sm:-end-6 sm:-top-6" />
      <div className="relative overflow-hidden rounded-lg bg-ink-900 shadow-lift">
        {poster ? <img src={poster} alt={alt} loading="lazy" className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]" /> : <div className="aspect-[4/5] w-full bg-ink-900" />}
        <span aria-hidden className="absolute inset-y-0 start-0 flex items-center ps-3"><span className="text-xs font-semibold uppercase tracking-[.2em] text-white [text-orientation:mixed] [writing-mode:vertical-rl] rotate-180">{label}</span></span>
        {video && (
          <button ref={opener} type="button" onClick={() => setOpen(true)} aria-label={playLabel} aria-haspopup="dialog"
            className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-pill bg-white text-ink shadow-lift transition-transform duration-base ease-brand hover:scale-105 focus-visible:scale-105">
            <Icon name="play" className="ms-1 h-8 w-8 fill-current rtl:-scale-x-100" />
          </button>
        )}
      </div>
      {video && (
        <dialog ref={dlg} onClose={() => { if (vid.current) vid.current.pause(); setOpen(false); }} onClick={(e) => { if (e.target === dlg.current) close(); }}
          className="m-auto w-[min(94vw,960px)] rounded-lg border-0 bg-ink-900 p-0 text-white backdrop:bg-black/70">
          <button type="button" onClick={close} aria-label={closeLabel} className="absolute end-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-pill bg-white text-ink">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden><path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /></svg>
          </button>
          {open && <video ref={vid} src={video} poster={poster || undefined} controls autoPlay playsInline preload="none" className="block max-h-[85vh] w-full" />}
        </dialog>
      )}
    </div>
  );
}

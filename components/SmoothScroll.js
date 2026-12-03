'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { afterInteractionOrDelay } from '@/lib/defer-load';

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  const pathname = usePathname();

  // Lenis (smooth scrolling) is not needed for the first paint, so it is loaded as a separate chunk after the first interaction or 3 seconds after load.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let rafId; let cancelled = false;
    const cancel = afterInteractionOrDelay(() => {
      import('lenis').then(({ default: Lenis }) => {
        if (cancelled) return;
        const lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
        lenisRef.current = lenis;
        const raf = (time) => { lenis.raf(time); rafId = requestAnimationFrame(raf); };
        rafId = requestAnimationFrame(raf);
      });
    }, 3000);
    return () => { cancelled = true; cancel(); if (rafId) cancelAnimationFrame(rafId); if (lenisRef.current) { lenisRef.current.destroy(); lenisRef.current = null; } };
  }, []);

  // Reset to top on every route change (Lenis otherwise keeps the old position)
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return <>{children}</>;
}
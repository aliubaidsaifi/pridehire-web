'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Native scrolling only (Lenis removed: it caused wheel jumps). We only reset the scroll position on route change.
export default function SmoothScroll({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo(0, 0);
  }, [pathname]);

  return <>{children}</>;
}

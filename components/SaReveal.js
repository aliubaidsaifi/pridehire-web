'use client';

import { useEffect } from 'react';

// Scroll reveal for the Saudi homepage (no animation library). Elements marked data-sa-reveal that start BELOW the fold get the project's
// existing .reveal-up class (opacity 0 + 24px rise, see globals.css) and the .is-in class when they enter the viewport (IntersectionObserver).
// Content that is already on screen is left alone, so there is no flash; with JavaScript off, or with prefers-reduced-motion, nothing is
// ever hidden. data-sa-delay="120" adds a small stagger in milliseconds.
export default function SaReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;
    const vh = window.innerHeight;
    const pending = [...document.querySelectorAll('[data-sa-reveal]')].filter((el) => el.getBoundingClientRect().top > vh * 0.92);
    if (!pending.length) return undefined;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    for (const el of pending) {
      el.style.transitionDelay = `${Number(el.dataset.saDelay || 0)}ms`;
      el.classList.add('reveal-up');
      io.observe(el);
    }
    return () => {
      io.disconnect();
      for (const el of pending) { el.classList.remove('reveal-up', 'is-in'); el.style.transitionDelay = ''; }
    };
  }, []);
  return null;
}

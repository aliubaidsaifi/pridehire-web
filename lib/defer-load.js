// Runs `fn` once, after the visitor's first interaction (scroll, wheel, touch, key press, pointer down) or after `ms` milliseconds once the page has loaded,
// whichever comes first. Used to keep third-party scripts (Google Tag Manager, Google Analytics) and non-essential libraries (smooth scroll) out of the
// critical loading path. Client-side only. Anything pushed to window.dataLayer before `fn` runs is kept in the array and processed when the library loads.
export function afterInteractionOrDelay(fn, ms = 5000) {
  if (typeof window === 'undefined') return () => {};
  let done = false;
  const events = ['pointerdown', 'keydown', 'touchstart', 'wheel', 'scroll'];
  let timer = null;
  const run = () => {
    if (done) return;
    done = true;
    events.forEach((e) => window.removeEventListener(e, run));
    if (timer) clearTimeout(timer);
    try { fn(); } catch { /* a blocked third-party script must never break the page */ }
  };
  events.forEach((e) => window.addEventListener(e, run, { once: true, passive: true }));
  const arm = () => { timer = setTimeout(run, ms); };
  if (document.readyState === 'complete') arm(); else window.addEventListener('load', arm, { once: true });
  return () => { done = true; events.forEach((e) => window.removeEventListener(e, run)); if (timer) clearTimeout(timer); };
}

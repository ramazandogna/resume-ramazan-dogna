import { useLayoutEffect } from 'react';

/** Fades `[data-reveal]` elements up the first time they enter the viewport.
 *  Elements already on screen at load arrive as one staggered wave. Uses the
 *  CSS `translate` property, so the cards' own hover `transform` is untouched. */
export function useReveal(deps: unknown[]) {
  // Layout effect: the hidden state must be in place before the first paint.
  useLayoutEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    // Hiding is opt-in: without this class (no JS, other pages) nothing is hidden.
    document.documentElement.classList.add('reveal-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.style.setProperty('--reveal-delay', `${Math.min(order++, 6) * 80}ms`);
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

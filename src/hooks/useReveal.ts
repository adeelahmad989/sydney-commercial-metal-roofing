import { useEffect } from 'react';

/**
 * Activates `.reveal` / `.reveal-img` elements document-wide as they enter the
 * viewport. Runs once per mounted component; observing is idempotent because
 * elements are unobserved after revealing. Respects prefers-reduced-motion
 * via the CSS layer (elements render visible without transitions).
 */
export function useReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('.reveal, .reveal-img');
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
    );

    targets.forEach((t) => {
      if (!t.classList.contains('is-visible')) observer.observe(t);
    });
    return () => observer.disconnect();
  }, []);
}

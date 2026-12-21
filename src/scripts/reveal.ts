/** Sections fade up the first time they scroll into view; the top of a page enters in order. */
let observer: IntersectionObserver | null = null;

export function initReveal() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll<HTMLElement>('.reveal');

  document.querySelectorAll<HTMLElement>('.load').forEach((element, index) => {
    element.style.setProperty('--i', String(index));
  });

  observer?.disconnect();
  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach((target) => target.classList.add('is-in'));
    return;
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer?.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.04 },
  );
  targets.forEach((target) => observer?.observe(target));
}

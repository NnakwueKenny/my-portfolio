/** The header steps aside while reading down and returns on the way up; on small screens it opens the menu. */
let lastY = 0;
let listening = false;

const header = () => document.querySelector<HTMLElement>('[data-header]');
const menu = () => document.querySelector<HTMLElement>('[data-menu]');
const toggle = () => document.querySelector<HTMLButtonElement>('[data-menu-toggle]');

function closeMenu() {
  const panel = menu();
  const button = toggle();
  if (!panel || !button) return;
  panel.hidden = true;
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-label', 'Open menu');
  document.body.style.overflow = '';
}

function onScroll() {
  const bar = header();
  if (!bar) return;
  const y = window.scrollY;
  bar.classList.toggle('is-scrolled', y > 8);
  if (menu()?.hidden !== false) bar.classList.toggle('is-hidden', y > lastY && y > 360);
  lastY = y;
}

export function initHeader() {
  lastY = window.scrollY;
  closeMenu();
  onScroll();

  toggle()?.addEventListener('click', () => {
    const panel = menu();
    const button = toggle();
    if (!panel || !button) return;
    if (!panel.hidden) return closeMenu();
    panel.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    button.setAttribute('aria-label', 'Close menu');
    document.body.style.overflow = 'hidden';
  });
  menu()?.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) closeMenu();
  });

  if (listening) return;
  listening = true;
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

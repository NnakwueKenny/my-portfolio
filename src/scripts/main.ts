/**
 * Starts the page's behaviour. Astro's router swaps pages without a full reload, so everything
 * that binds to the page runs again on each astro:page-load; the transition binds once.
 */
import { initContact } from './contact';
import { initDetails } from './details';
import { initFrames } from './frames';
import { initHeader } from './header';
import { initReveal } from './reveal';
import { applyMode, initTheme, storedMode } from './theme';
import { initTransition } from './transition';
import { initVault } from './vault';

initTransition();

/* The router replaces <html>'s attributes on each move; put the mode and the js class back before the page paints. */
document.addEventListener('astro:after-swap', () => {
  document.documentElement.classList.add('js');
  applyMode(storedMode());
});

document.addEventListener('astro:page-load', () => {
  initTheme();
  initHeader();
  initReveal();
  initFrames();
  initDetails();
  initContact();
  initVault();
});

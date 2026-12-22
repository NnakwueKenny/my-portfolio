/**
 * The move between pages. Astro's router fetches the next page; while it does, the amber sheet
 * rises over the old one, and once the new page is in place the sheet carries on up and away.
 * With reduced motion the page simply changes.
 *
 * The sheet must never be left over the page. It only rises for a move to another page of the
 * site, it comes down if that move fails or takes too long, and it is cleared whenever the
 * browser leaves this page or brings it back from its history.
 */
import type { TransitionBeforePreparationEvent } from 'astro:transitions/client';

const RISE = 520;
const LEAVE = 620;
/** If the next page has not arrived by now, something went wrong: show the page again. */
const GIVE_UP = 8000;

let rescue = 0;

const curtain = () => document.querySelector<HTMLElement>('[data-curtain]');
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

/** A file, such as the CV, is not a page: the browser opens it itself and no page of ours follows. */
const isFile = (url: URL) => /\.[a-z0-9]{2,5}$/i.test(url.pathname) && !url.pathname.endsWith('.html');

function clear() {
  window.clearTimeout(rescue);
  curtain()?.classList.remove('is-rising', 'is-leaving');
}

export function initTransition() {
  document.addEventListener('astro:before-preparation', (event) => {
    const sheet = curtain();
    const preparation = event as TransitionBeforePreparationEvent;
    if (!sheet || reduced() || isFile(preparation.to)) return;

    const load = preparation.loader;
    preparation.loader = async () => {
      sheet.classList.remove('is-leaving');
      sheet.classList.add('is-rising');
      window.clearTimeout(rescue);
      rescue = window.setTimeout(clear, GIVE_UP);
      try {
        await Promise.all([load(), wait(RISE)]);
      } catch (error) {
        clear();
        throw error;
      }
    };
  });

  document.addEventListener('astro:page-load', () => {
    const sheet = curtain();
    window.clearTimeout(rescue);
    if (!sheet || !sheet.classList.contains('is-rising')) return;
    sheet.classList.remove('is-rising');
    sheet.classList.add('is-leaving');
    window.setTimeout(() => sheet.classList.remove('is-leaving'), LEAVE);
  });

  /* Leaving for something that is not one of our pages, then pressing Back, brings this page
     back exactly as it was left. Clear the sheet on the way out and again on the way back in. */
  window.addEventListener('pagehide', clear);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) clear();
  });
}

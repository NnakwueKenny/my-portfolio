/**
 * The move between pages. Astro's router fetches the next page; while it does, the amber sheet
 * rises over the old one, and once the new page is in place the sheet carries on up and away.
 * With reduced motion the page simply changes.
 */
import type { TransitionBeforePreparationEvent } from 'astro:transitions/client';

const RISE = 520;
const LEAVE = 620;

const curtain = () => document.querySelector<HTMLElement>('[data-curtain]');
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

export function initTransition() {
  document.addEventListener('astro:before-preparation', (event) => {
    const sheet = curtain();
    if (!sheet || reduced()) return;
    const preparation = event as TransitionBeforePreparationEvent;
    const load = preparation.loader;
    preparation.loader = async () => {
      sheet.classList.remove('is-leaving');
      sheet.classList.add('is-rising');
      await Promise.all([load(), wait(RISE)]);
    };
  });

  document.addEventListener('astro:page-load', () => {
    const sheet = curtain();
    if (!sheet || !sheet.classList.contains('is-rising')) return;
    sheet.classList.remove('is-rising');
    sheet.classList.add('is-leaving');
    window.setTimeout(() => sheet.classList.remove('is-leaving'), LEAVE);
  });
}

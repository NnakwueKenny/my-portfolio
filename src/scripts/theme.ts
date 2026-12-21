/** Light and dark. Light is the first view; the reader's choice is remembered on their device. */
type Mode = 'light' | 'dark';

const KEY = 'kn-mode';

export function storedMode(): Mode {
  try {
    return localStorage.getItem(KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function applyMode(mode: Mode) {
  document.documentElement.dataset.mode = mode;
  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((button) => {
    button.setAttribute('aria-pressed', String(mode === 'dark'));
    button.setAttribute('aria-label', mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  });
}

export function initTheme() {
  applyMode(storedMode());
  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const next: Mode = document.documentElement.dataset.mode === 'dark' ? 'light' : 'dark';
      applyMode(next);
      try {
        localStorage.setItem(KEY, next);
      } catch {
        /* The choice still applies for this visit. */
      }
    });
  });
}

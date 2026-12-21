/** Two small conveniences: the time in Lagos, and copying the email address. */
let ticking = 0;

function tell() {
  let time = '';
  try {
    time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Lagos' }).format(new Date());
  } catch {
    return;
  }
  document.querySelectorAll<HTMLElement>('[data-lagos-time]').forEach((element) => {
    element.textContent = `${time} local time`;
  });
}

export function initDetails() {
  tell();
  if (!ticking) ticking = window.setInterval(tell, 30_000);

  document.querySelectorAll<HTMLElement>('[data-email-line]').forEach((line) => {
    const address = line.querySelector<HTMLElement>('[data-email]');
    const button = line.querySelector<HTMLButtonElement>('[data-copy-email]');
    if (!address || !button) return;
    const label = button.querySelector<HTMLElement>('[data-button-label]') ?? button;
    const rest = () => window.setTimeout(() => (label.textContent = 'Copy address'), 2000);

    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(address.textContent?.trim() ?? '');
        label.textContent = 'Copied';
      } catch {
        /* No clipboard access: select the address so one keystroke copies it. */
        const range = document.createRange();
        range.selectNodeContents(address);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
        label.textContent = 'Selected, now copy';
      }
      rest();
    });
  });
}

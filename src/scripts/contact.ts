/** The contact form: checks the fields, sends the message without leaving the page, and says plainly how it went. */
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function initContact() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  const status = document.querySelector<HTMLElement>('[data-contact-status]');
  const button = document.querySelector<HTMLButtonElement>('[data-contact-submit]');
  if (!form || !status || !button) return;
  const label = button.querySelector<HTMLElement>('[data-button-label]') ?? button;

  const say = (text: string, state: 'idle' | 'error' | 'success' = 'idle') => {
    status.textContent = text;
    status.dataset.state = state;
  };

  form.addEventListener('input', (event) => {
    (event.target as HTMLElement).closest('[data-field]')?.classList.remove('is-invalid');
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    let missing = 0;
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-field-input]').forEach((field) => {
      const value = field.value.trim();
      const invalid = !value || (field.type === 'email' && !EMAIL.test(value));
      field.closest('[data-field]')?.classList.toggle('is-invalid', invalid);
      if (invalid) missing += 1;
    });
    if (missing) return say(`Fill in the highlighted ${missing === 1 ? 'field' : 'fields'} and try again.`, 'error');

    button.disabled = true;
    label.textContent = 'Sending…';
    say('');

    try {
      const response = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      const result = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(result.error ?? 'Your message could not be sent right now.');
      form.reset();
      say('Thank you. Your message has been sent, and I’ll be in touch soon.', 'success');
    } catch (error) {
      say(error instanceof Error ? error.message : 'Your message could not be sent right now. Please email me instead.', 'error');
    } finally {
      button.disabled = false;
      label.textContent = 'Send message';
    }
  });
}

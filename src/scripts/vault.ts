/**
 * The Vault: signs Kene in, lists the messages sent through the contact form, shows the chosen
 * one, and sends replies. It talks to netlify/functions/admin.mjs at /api/admin.
 *
 * Messages are written by strangers, so every word is put on the page as text, never as markup.
 */
type Reply = { id: number; subject: string; body: string; created_at: string };
type Message = {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  created_at: string;
  last_replied_at: string | null;
  replies?: Reply[];
};

const when = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Lagos' });
const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'Africa/Lagos' });

async function api<T>(path: string, body?: unknown): Promise<T> {
  const response = await fetch(path, {
    method: body === undefined ? 'GET' : 'POST',
    headers: { Accept: 'application/json', ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) },
    credentials: 'same-origin',
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) throw Object.assign(new Error(data.error ?? 'The server could not be reached.'), { status: response.status });
  return data;
}

export function initVault() {
  const root = document.querySelector<HTMLElement>('[data-vault]');
  if (!root) return;

  const find = <T extends HTMLElement>(name: string) => root.querySelector<T>(`[data-vault-${name}]`)!;
  const checking = find('checking');
  const signIn = find<HTMLFormElement>('sign-in');
  const signInStatus = find('sign-in-status');
  const inbox = find('inbox');
  const status = find('status');
  const count = find('count');
  const empty = find('empty');
  const grid = find('grid');
  const list = find<HTMLUListElement>('list');
  const replyForm = find<HTMLFormElement>('reply-form');
  const replyStatus = find('reply-status');
  const repliesBlock = find('replies-block');
  const replies = find<HTMLUListElement>('replies');
  const rowTemplate = find<HTMLTemplateElement>('row');
  const replyTemplate = find<HTMLTemplateElement>('reply');
  const subjectField = replyForm.querySelector<HTMLInputElement>('[name="subject"]')!;
  const bodyField = replyForm.querySelector<HTMLTextAreaElement>('[name="body"]')!;

  let messages: Message[] = [];
  let chosen: number | null = null;

  const say = (target: HTMLElement, text: string, state: 'idle' | 'error' = 'idle') => {
    target.textContent = text;
    target.dataset.state = state;
  };
  const label = (button: HTMLElement) => button.querySelector<HTMLElement>('[data-button-label]') ?? button;
  const stateOf = (message: Message) => (message.status === 'replied' ? 'replied' : 'new');
  const stateWords = (message: Message) => (message.status === 'replied' ? 'Replied' : 'New');

  function show(view: 'checking' | 'sign-in' | 'inbox') {
    checking.hidden = view !== 'checking';
    signIn.hidden = view !== 'sign-in';
    inbox.hidden = view !== 'inbox';
  }

  function drawList() {
    list.replaceChildren();
    messages.forEach((message) => {
      const row = rowTemplate.content.cloneNode(true) as DocumentFragment;
      const button = row.querySelector<HTMLButtonElement>('[data-message]')!;
      button.setAttribute('aria-pressed', String(message.id === chosen));
      row.querySelector('[data-name]')!.textContent = message.name;
      row.querySelector('[data-date]')!.textContent = day.format(new Date(message.created_at));
      row.querySelector('[data-subject]')!.textContent = message.subject;
      const state = row.querySelector<HTMLElement>('[data-state]')!;
      state.textContent = stateWords(message);
      state.dataset.state = stateOf(message);
      button.addEventListener('click', () => {
        chosen = message.id;
        say(replyStatus, '');
        bodyField.value = '';
        drawList();
        drawChosen();
        if (window.innerWidth <= 900) find('detail').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      list.append(row);
    });

    const waiting = messages.filter((message) => message.status !== 'replied').length;
    count.textContent = messages.length ? `${messages.length} in all, ${waiting} not yet answered.` : '';
    empty.hidden = messages.length > 0;
    grid.hidden = messages.length === 0;
  }

  function drawChosen() {
    const message = messages.find((candidate) => candidate.id === chosen);
    if (!message) return;

    const state = find('state');
    state.textContent = stateWords(message);
    state.dataset.state = stateOf(message);
    find('subject').textContent = message.subject;
    find('name').textContent = message.name;
    const email = find<HTMLAnchorElement>('email');
    email.textContent = message.email;
    email.href = `mailto:${message.email}`;
    find('received').textContent = `${when.format(new Date(message.created_at))}, Lagos time`;
    find('replied').textContent = message.last_replied_at ? `${when.format(new Date(message.last_replied_at))}, Lagos time` : 'Not yet';
    find('message').textContent = message.message;
    subjectField.value = `Re: ${message.subject}`;

    replies.replaceChildren();
    (message.replies ?? []).forEach((reply) => {
      const item = replyTemplate.content.cloneNode(true) as DocumentFragment;
      item.querySelector('[data-subject]')!.textContent = reply.subject;
      item.querySelector('[data-date]')!.textContent = when.format(new Date(reply.created_at));
      item.querySelector('[data-body]')!.textContent = reply.body;
      replies.append(item);
    });
    repliesBlock.hidden = !(message.replies ?? []).length;
  }

  async function load() {
    const data = await api<{ messages: Message[] }>('/api/admin/messages');
    messages = data.messages ?? [];
    if (!messages.some((message) => message.id === chosen)) chosen = messages[0]?.id ?? null;
    drawList();
    drawChosen();
  }

  /** A sign-in lasts a day. When the server says it has ended, go back to the door. */
  function ended(error: unknown) {
    if ((error as { status?: number }).status !== 401) return false;
    show('sign-in');
    say(signInStatus, 'Your sign-in has ended. Sign in again.', 'error');
    return true;
  }

  signIn.addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = new FormData(signIn);
    const username = String(form.get('username') ?? '').trim();
    const password = String(form.get('password') ?? '');
    if (!username || !password) return say(signInStatus, 'Enter your username and password.', 'error');

    const button = find('enter');
    button.setAttribute('disabled', 'true');
    label(button).textContent = 'Signing in…';
    say(signInStatus, '');
    try {
      await api('/api/admin/login', { username, password });
      signIn.reset();
      show('inbox');
      say(status, 'Loading your messages…');
      await load();
      say(status, '');
    } catch (error) {
      show('sign-in');
      say(signInStatus, error instanceof Error ? error.message : 'You could not be signed in.', 'error');
    } finally {
      button.removeAttribute('disabled');
      label(button).textContent = 'Sign in';
    }
  });

  find('refresh').addEventListener('click', async () => {
    say(status, 'Checking for new messages…');
    try {
      await load();
      say(status, 'Up to date.');
    } catch (error) {
      if (!ended(error)) say(status, error instanceof Error ? error.message : 'The messages could not be loaded.', 'error');
    }
  });

  find('sign-out').addEventListener('click', async () => {
    await api('/api/admin/logout', {}).catch(() => {});
    messages = [];
    chosen = null;
    list.replaceChildren();
    say(signInStatus, '');
    show('sign-in');
  });

  replyForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (chosen === null) return;
    const subject = subjectField.value.trim();
    const body = bodyField.value.trim();
    if (!subject || !body) return say(replyStatus, 'Write a subject and a message first.', 'error');

    const button = find('send');
    button.setAttribute('disabled', 'true');
    label(button).textContent = 'Sending…';
    say(replyStatus, '');
    try {
      await api('/api/admin/reply', { messageId: chosen, subject, body });
      bodyField.value = '';
      await load();
      say(replyStatus, 'Your reply has been sent.');
    } catch (error) {
      if (!ended(error)) say(replyStatus, error instanceof Error ? error.message : 'Your reply could not be sent.', 'error');
    } finally {
      button.removeAttribute('disabled');
      label(button).textContent = 'Send reply';
    }
  });

  /* Open on whichever side of the door the reader is already on. */
  api<{ authenticated: boolean }>('/api/admin/session')
    .then(async (session) => {
      if (!session.authenticated) return show('sign-in');
      show('inbox');
      await load();
    })
    .catch(() => {
      show('sign-in');
      say(signInStatus, 'The Vault’s server could not be reached. Try again in a moment.', 'error');
    });
}

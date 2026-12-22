# Architecture

How version 3 is built, and why it is built that way.

## The shape of it

A static Astro site. Every page is HTML at build time; the only server code is the contact form's Netlify function. Netlify builds `main` with `npm run build` and serves `dist/`.

```
src/data/site.ts      what the site says
src/styles/           tokens and base rules
src/components/       atoms, molecules, organisms
src/layouts/          the frame around every page
src/pages/            the pages
src/scripts/          behaviour, one file per job
public/images/v3/     this version's pictures
scripts/              capture.mjs (project pictures), devto.mjs (articles)
netlify/functions/    the contact form's server side
```

## Content in one file

`src/data/site.ts` is the only place a fact or a sentence about Kene lives. Pages and components read from it. That keeps one role, one date or one project description from drifting apart across pages, and lets a change of wording be one edit.

## Tokens, then atoms, molecules and organisms

`src/styles/tokens.css` names every colour, type size, space, radius and timing. Dark mode redefines the colour tokens under `[data-mode="dark"]` and changes nothing else, so a component written with tokens works in both modes without knowing about either.

Components are layered so each one can be understood and changed alone:

- an **atom** is one thing and knows nothing about the content (`Button`, `Icon`, `Field`);
- a **molecule** combines atoms for one job (`Lede` is the two-tone heading, `DeviceSwitch` the three buttons on a frame);
- an **organism** is a section of a page (`ProjectFrame`, `HermitPanel`, `SiteHeader`).

Styles are scoped to their component. A parent that needs to influence a child does it through a prop or a CSS variable, which is why `ProjectFrame` sets `--stage` and `--on-stage` and `DeviceSwitch` only reads them.

## Project frames

Each project shows a picture of its live site inside a frame, and the reader can switch between desktop, tablet and phone widths.

- The pictures are taken by `scripts/capture.mjs` and saved as `public/images/v3/<key>-d.jpg`, `-t.jpg` and `-p.jpg`.
- A project's `capture.devices` in `site.ts` lists the widths it has. `DeviceSwitch` draws a button for each, and none when there is only one, so a project with fewer pictures needs no special case.
- `src/scripts/frames.ts` sizes the frame for the chosen device, loads a picture shortly before its frame scrolls into view, and moves the picture inside the frame as the reader scrolls. A frame holds its site at the top until the frame nears the top of the window, so the first thing seen is always the site's opening screen.

Pictures are used, not live embeds, because the sites forbid being framed, an embed would load nine other sites on one page, and a picture cannot break when a client's site changes.

## Moving between pages

Astro's `ClientRouter` fetches the next page and swaps it in without a full reload. `PageCurtain` is kept across the swap; `src/scripts/transition.ts` raises it over the old page while the next one loads and carries it away once the new page is in place. Astro's own cross-fade is turned off in `base.css`.

The sheet must never be left over a page. It rises only for a move to another page of the site, not for a file such as the CV; it comes down if the move fails or has not finished after eight seconds; and it is cleared when the browser leaves the page or brings it back from history. The CV opens in a new tab, so reading it never takes the reader off the page they were on.

Because the router does not reload the page, every script that binds to elements runs again on `astro:page-load` (see `main.ts`), and listeners on `window` are added once. The router also replaces the attributes on `<html>`, so `main.ts` puts the mode and the `js` class back on `astro:after-swap`, before the new page paints.

## Motion that can be done without

The `js` class on `<html>` is what enables entrances: without scripts, every element is in its final place and fully visible. With `prefers-reduced-motion`, entrances, the sheet between pages and the movement inside frames are all off.

## The contact form

`ContactForm` posts to `/api/contact`, served by `netlify/functions/contact.mjs`, which stores the message, notifies Kene and sends the writer a confirmation. `src/scripts/contact.ts` sends it in place and reports the result; with scripts off the form posts normally and the function redirects to `/contact/success/`. The hidden `bot-field` is the spam trap the function checks.

The two emails a message produces, and the reply sent from the dashboard, are built in `netlify/functions/lib/site-admin.mjs`. Mail clients cannot read the site's stylesheet, so that file keeps its own short copy of the colours (`MAIL`); change it there when a colour token changes. The emails show the mark from `public/images/v3/emblem.png`, and fall back to Helvetica or Arial where a mail client will not load the site's font.

## The Vault

`/vault` is Kene's private inbox. The page is a static shell with no messages in it: `src/scripts/vault.ts` asks `/api/admin/session` whether the reader is signed in, shows the sign-in form or the inbox, and fetches messages from `/api/admin/messages` only then. Replies go through `/api/admin/reply`, which sends the email and records it.

The lock is on the server, in `netlify/functions/admin.mjs`: the username and password are the `ADMIN_USERNAME` and `ADMIN_PASSWORD` settings in Netlify, and a sign-in is a signed cookie that lasts a day. Hiding the page is not what protects it; the page is unlinked and marked `noindex` only so it stays out of sight.

Messages are written by strangers, so the script puts every word on the page as text, never as markup. The rows for a message and a reply are `<template>` elements inside `VaultInbox`, so they are styled like any other part of the component.

## Earlier versions

`legacy/portfolio-v1` and `legacy/portfolio-v2` hold the earlier sites. Nothing builds or reads them.

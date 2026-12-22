# Plan

What is built, what is not, and what comes next. Keep it current: change it in the same commit as the work.

## Built in version 3

- Home, Work, a case study for each project, Experience, Writing, About, Contact, the message-sent page, Privacy and a not-found page.
- Light and dark, with light first and the choice remembered on the reader's device.
- Project frames: each project's live site at desktop, tablet and phone width, switched by the buttons on the frame, with the page moving inside the frame as the reader scrolls past.
- The move between pages: a sheet of the brand amber passes over while the page changes.
- The contact form, sending through `netlify/functions/contact.mjs` as before.
- Writing kept in step with DEV every six hours by the existing workflow.
- A favicon at `/favicon.ico`, so a tab showing the CV no longer shows the host's icon.
- Old `/hire` links go to Contact.
- `/cv` goes straight to the CV, as a short link to share.
- The Vault at `/vault`: sign in, read every message sent through the contact form, and reply. It was last on the site in version 1.
- The contact emails in the site's look.
- A picture for link previews (`npm run share-card`) and a sitemap for search engines.
- The CV, rebuilt from an editable source (`cv/cv.html`, printed by `npm run cv`) and brought in line with the site: senior software engineer, CodeHermit as Founder from January 2023, LogRocket part-time, Pilotly under Punch Group, and the products from the Work page.

## Known gaps

- **NaijaGrocer** has one desktop picture, an earlier screenshot, because naijagrocer.com stopped answering (its certificate appears to have lapsed). When the site is back, add it to `scripts/capture.mjs` and give it all three widths in `src/data/site.ts`.
- **Yoris Africa** has no phone picture: the phone view returned a 502 when captured. Try again and add `phone` to its devices.
- **NotJustEvent** was captured with the "This weekend" block left out, because no events were listed that day. When events are live, remove `leaveOut` from its entry in `scripts/capture.mjs` and take it again.
- **True Believer Strategy** links to its Netlify address, because truebelievercc.org did not answer when it was added (no certificate). Change `url` in `src/data/site.ts` once the domain works. Its pictures are taken with animation left on (`motion: true` in `scripts/capture.mjs`): with reduced motion the site draws no content.
- **Linqsy and BriefProbe** link to the GitHub profile. Point each at its own repository in `src/data/site.ts` once they are public.

## Waiting on Kene

Raise these with Kene at the start of the next session on the site. He asked to be reminded.

- **A quote from someone he has worked with.** The site has no one else's voice: no co-founder, client or engineer he led. One or two short quotes, with the person's name and role, would go on the home page or beside the project they are about. He has not decided whether to ask anyone; ask him, and drop this if the answer is no.
- **NotJustEvent's pictures.** The live site listed no events when it was captured. Once he has added events and jobs, take the pictures again (see the gap above).
- **Linqsy and BriefProbe.** He has not given their repository addresses.
- **Netlify's pull-request previews** were failing within a second in December 2026 while the live site deployed normally. The reason is in Netlify's deploy log, which only he can open.

## Next

1. Close the gaps above as the sites come back.

# Plan

What is built, what is not, and what comes next. Keep it current: change it in the same commit as the work.

## Built in version 3

- Home, Work, a case study for each of the nine projects, Experience, Writing, About, Contact, the message-sent page, Privacy and a not-found page.
- Light and dark, with light first and the choice remembered on the reader's device.
- Project frames: each project's live site at desktop, tablet and phone width, switched by the buttons on the frame, with the page moving inside the frame as the reader scrolls past.
- The move between pages: a sheet of the brand amber passes over while the page changes.
- The contact form, sending through `netlify/functions/contact.mjs` as before.
- Writing kept in step with DEV every six hours by the existing workflow.
- A favicon at `/favicon.ico`, so a tab showing the CV no longer shows the host's icon.
- Old `/hire` links go to Contact.

## Known gaps

- **NaijaGrocer** has one desktop picture, an earlier screenshot, because naijagrocer.com stopped answering (its certificate appears to have lapsed). When the site is back, add it to `scripts/capture.mjs` and give it all three widths in `src/data/site.ts`.
- **Yoris Africa** has no phone picture: the phone view returned a 502 when captured. Try again and add `phone` to its devices.
- **NotJustEvent** was captured with the "This weekend" block left out, because no events were listed that day. When events are live, remove `leaveOut` from its entry in `scripts/capture.mjs` and take it again.
- **Pilotly** animates as it scrolls, so its pictures are single screens, not whole pages.
- **Linqsy and BriefProbe** link to the GitHub profile. Point each at its own repository in `src/data/site.ts` once they are public.
- **The CV** (`public/Kenechukwu_Nnakwue_CV_2026.pdf`) is unchanged from version 2. It says "Software Engineering Leader" where the site says senior software engineer, carries NotJustEvent figures the site dropped, and does not list CodeHermit or mark LogRocket part-time.

## Next

1. Kene reviews version 3 on its branch, then it is merged to `main`.
2. Revise the CV to match the site.
3. Close the gaps above as the sites come back.
4. A social preview image in the new look, in place of the portrait photo.

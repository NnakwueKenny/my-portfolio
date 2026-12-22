# Working in this repo

This is Kene Nnakwue's portfolio: an Astro site, deployed by Netlify from `main` to codehermit.netlify.app. Read this before changing anything.

## Whose work this is

- The site is Kene's. He directs the work and it carries his name only.
- Never credit a tool, an assistant or an agent, anywhere: no co-author lines, no "generated with" or "built by" notes, no session links, no tool names in a commit message, a pull request, a code comment, a document or the site itself.
- Commits are authored as `Kenechukwu Nnakwue <44169247+NnakwueKenny@users.noreply.github.com>`. Check `git config user.name` before the first commit of a session and set it if it says anything else.

## Branches, commits and going live

- `main` is the live site. Never commit to it or push to it. Merge only when Kene says to, after he has seen the work.
- Work on a branch named for the change: `feat/…`, `fix/…`, `chore/…` or `docs/…`. Never a tool-generated name.
- Open a pull request only when Kene asks for one.
- A commit message says the area and what changed, in a plain sentence: `Experience: mark the LogRocket role part-time`.
- The GitHub workflow in `.github/workflows/devto.yml` commits `src/data/writing.json` to `main` every six hours. Keep that file at that path.

## Layout

- `src/data/site.ts` holds everything the site says: the profile, projects, roles, skills, channels and navigation. To change wording or a fact, change it there and nowhere else. `src/data/writing.json` is written by `scripts/devto.mjs`; do not edit it by hand.
- `src/styles/tokens.css` holds every colour, size, radius and timing. `src/styles/base.css` holds the reset, the shell and the two entrance classes.
- `src/components/` follows atomic design, in three layers:
  - `atoms/` are single things with no knowledge of the content: `Button`, `Icon`, `TextLink`, `ArrowLink`, `Tag`, `Field`, `Kicker`, `Emblem`, `Separator`.
  - `molecules/` put a few atoms together to do one job: `Lede`, `DeviceSwitch`, `DetailRow`, `DecisionList`, `ExperienceRow`, `ProjectCaption`, `Portrait`, `EmailLine` and the rest.
  - `organisms/` are whole sections of a page: `SiteHeader`, `SiteMenu`, `SiteFooter`, `ProjectFrame`, `ProjectTile`, `ProjectGrid`, `ExperienceList`, `HermitPanel`, `ContactPanel`, `ContactForm`, `VaultSignIn`, `VaultInbox`, `PageCurtain`.
- `src/layouts/BaseLayout.astro` is the frame around every page. `src/pages/` holds the pages; a page arranges organisms and molecules and adds only the layout that is its own.
- `src/scripts/` holds the behaviour, one file per job, started from `main.ts`.
- `public/images/v3/` holds this version's pictures. `scripts/capture.mjs` takes the pictures of the live project sites.
- `cv/cv.html` is the CV's source; `npm run cv` prints it to `public/Kenechukwu_Nnakwue_CV_2026.pdf`. When a role, a date or a fact changes in `site.ts`, change it in the CV too, and the other way round.
- `src/pages/vault/` is the Vault, Kene's private inbox at `/vault`. It is not linked from anywhere, and it must stay that way.
- `netlify/functions/` holds the server side of the contact form and the Vault. `design/prototype-v3/` is the approved design the site was built from. `legacy/` holds versions 1 and 2, kept for reference and never built.
- `docs/PLAN.md` says what is built and what comes next, `docs/ARCHITECTURE.md` how it is built and why, and `docs/DECISIONS.md` what was decided about the design and the reasons.
- `docs/PLAN.md` has a list headed "Waiting on Kene": things he asked to be reminded of. Read it when a session starts and tell him what is on it before anything else.

## Rules for components

- A layer only uses the layers below it: molecules use atoms, organisms use molecules and atoms, pages use all three. An atom never imports a molecule.
- A component's styles live in its own `<style>` block and are scoped to it. To style a child component from a parent, pass a prop or set a CSS variable the child reads; reach for `:global()` only for a child's root element.
- Never write a raw colour, size, radius or timing in a component. Use a token; if none fits, add one to `tokens.css` with a comment that says what it is for.
- Content does not live in components. A component takes it as a prop or reads it from `src/data/site.ts`.
- Class names are the component's name, then `__part`, then `--variant`. State set by a script is `is-…` (`is-in`, `is-hidden`, `is-invalid`).
- A script finds its elements by `data-` attributes, never by class, so a restyle cannot break behaviour. Everything that binds to the page runs on `astro:page-load`, because the router changes pages without a full reload.
- Arrows and other symbols are drawn with `Icon`. A text arrow character is shown as an emoji on some phones.

## The look

Kene's standing instruction: the site must look made by a person, never generated. In practice:

- One quiet sans (Hanken Grotesk) at modest sizes, plenty of space, small precise controls, and the real project sites as the main pictures. The references are in `docs/DECISIONS.md`.
- White and near-black, with amber as the only brand colour. Every other colour belongs to a project and stays inside that project's frame.
- Never: glows or gradient washes, code-comment labels over sections, monospace as decoration, emoji, a grid of identical cards with icons, invented numbers or statistics strips, filler sections.
- Light is the first view. Both modes are designed; neither is an inversion of the other.
- Every project frame opens on the desktop view.
- The site sells Kene for senior and staff engineering roles. It never says he is looking for work, and it shows no prices or services.
- Write in plain words, in the first person, with specific facts. Nothing is claimed that `src/data/site.ts` cannot back up.
- Name the thing. Say what a product does and what Kene did, in words a stranger could repeat. Abstract phrases ("decision-ready intelligence", "operational workflows", "a coherent set of user journeys"), lists of three abstractions and the same sentence shape on every project are what make writing read as generated. A sentence that could describe anyone's work is cut.

## Before you say it is done

- `npm run check` reports no errors, and `npm run build` succeeds.
- Look at every page you touched at about 1440, 820 and 390 pixels wide, in light and in dark. Nothing scrolls sideways, no text is cut off, every picture loads, every link goes somewhere.
- Move between pages with the menu and check the page still works afterwards: the frames switch device, the lantern switches mode, the form validates.
- Say plainly what you checked and what you could not.

# Kene Nnakwue's portfolio

The site at codehermit.netlify.app: who Kene is, what he has built and led, and how to reach him. Built with Astro and deployed by Netlify from `main`.

- [`AGENTS.md`](AGENTS.md): how work is done in this repo. Read it first.
- [`docs/PLAN.md`](docs/PLAN.md): what is built and what comes next.
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md): how it is built, and why.
- [`docs/DECISIONS.md`](docs/DECISIONS.md): what was decided about the design.

## Run it

You need Node 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:4321. The contact form needs Netlify's functions, which `npm run dev:netlify` runs alongside the site.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | The site, rebuilt as you edit |
| `npm run build` | The site as Netlify builds it, into `dist/` |
| `npm run preview` | Serves `dist/` to check the built site |
| `npm run check` | Type-checks the Astro files |
| `npm run writing` | Reads the latest articles from DEV into `src/data/writing.json` |
| `npm run captures` | Takes the pictures of the live project sites (see `scripts/capture.mjs`) |
| `npm run cv` | Prints the CV from `cv/cv.html` to the PDF the site links to |
| `npm run share-card` | Draws the picture shown when the site's link is pasted somewhere |

## Change something

- Wording, a role, a project or a link: `src/data/site.ts`.
- A colour, a size or a timing: `src/styles/tokens.css`.
- A project's pictures: `npm run captures -- <key>`.
- The CV: `cv/cv.html`, then `npm run cv`.

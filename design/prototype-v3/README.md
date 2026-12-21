# Prototype, version 3

The design version 3 was built from: one page that behaves like the whole site, made to be opened, scrolled and judged before any Astro was written. It is the reference for how the site should look and move.

## Open it

From the top of the repository:

```bash
python3 -m http.server 4400
```

Then open http://localhost:4400/design/prototype-v3/. It must be served from the top of the repository, because it reads its pictures from `public/images/v3/`.

## What is here

- `build.py` writes `index.html` from the content at the top of the file. Run `python3 build.py` after changing it.
- `site.css` is the look, and `site.js` the behaviour: pages, the yellow sheet between them, the project frames, light and dark.
- `colours.json` holds the stage colours of the four projects added last.

## How it differs from the real site

- Pages are sections of one file, shown one at a time and addressed by `#name`. The real site has real pages.
- The contact form checks its fields but sends nothing.
- The content here was copied into `src/data/site.ts` when version 3 was built. That file is the one to change now; this folder is a record, and nothing reads from it.

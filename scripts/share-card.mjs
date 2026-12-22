// Draws the picture shown when a link to the site is pasted into LinkedIn, WhatsApp, X or a
// chat: public/images/v3/share.jpg, 1200 by 630.
//
//   npm run share-card
//
// It needs a Chromium: run `npx playwright install chromium` once, or set CHROME_PATH to a
// Chrome or Chromium on this machine. Change the words below, then run it again.

import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const root = new URL('../', import.meta.url);
const file = (path) => pathToFileURL(fileURLToPath(new URL(path, root))).href;
const out = fileURLToPath(new URL('public/images/v3/share.jpg', root));

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
  @font-face { font-family: 'Hanken Grotesk'; font-weight: 500; src: url('${file('node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-500-normal.woff2')}') format('woff2'); }
  @font-face { font-family: 'Hanken Grotesk'; font-weight: 600; src: url('${file('node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-600-normal.woff2')}') format('woff2'); }
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #ffffff; color: #0e0e0c; font-family: 'Hanken Grotesk', Helvetica, Arial, sans-serif; }
  .card { position: relative; display: flex; flex-direction: column; justify-content: space-between; width: 1200px; height: 630px; padding: 64px 72px; }
  .brand { display: flex; align-items: center; gap: 16px; font-size: 26px; font-weight: 600; letter-spacing: -0.01em; }
  .brand img { width: 48px; height: 48px; border-radius: 50%; }
  h1 { max-width: 640px; font-size: 58px; font-weight: 500; line-height: 1.06; letter-spacing: -0.036em; }
  h1 span { color: #8c8c86; }
  .foot { font-size: 24px; color: #6b6b66; }
  .portrait { --d: 400px; position: absolute; right: 72px; bottom: 64px; width: var(--d); height: var(--d); }
  .portrait::before { content: ''; position: absolute; inset: 0; border-radius: 50%; background: #ffb454; }
  .portrait div { position: absolute; overflow: hidden; }
  .portrait .disc { inset: 0; border-radius: 50%; }
  .portrait .rise { left: -10%; right: -10%; top: -30%; height: 80%; }
  .portrait img { position: absolute; left: calc(var(--d) * -0.06); top: calc(var(--d) * -0.115); width: calc(var(--d) * 1.12); }
  .portrait .rise img { left: calc(var(--d) * 0.04); top: calc(var(--d) * 0.185); }
</style>
</head>
<body>
  <div class="card">
    <div class="brand"><img src="${file('public/images/v3/emblem.svg')}" alt="">Kene Nnakwue</div>
    <h1>I build whole products and lead the teams that keep them running. <span>Senior software engineer.</span></h1>
    <p class="foot">codehermit.netlify.app</p>
    <div class="portrait">
      <div class="disc"><img src="${file('public/images/v3/kene.webp')}" alt=""></div>
      <div class="rise"><img src="${file('public/images/v3/kene.webp')}" alt=""></div>
    </div>
  </div>
</body>
</html>`;

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
// The page is opened from a file so it may read the font and the pictures from this repository.
const folder = await mkdtemp(join(tmpdir(), 'share-card-'));
await writeFile(join(folder, 'card.html'), html);
await page.goto(pathToFileURL(join(folder, 'card.html')).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out, type: 'jpeg', quality: 88 });
await browser.close();
await rm(folder, { recursive: true });

console.log(`Share card written to ${out}`);

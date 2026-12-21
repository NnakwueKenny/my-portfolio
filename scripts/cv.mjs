// Prints the CV from its source, cv/cv.html, to the PDF the site links to:
// public/Kenechukwu_Nnakwue_CV_2026.pdf.
//
//   npm run cv
//
// It needs a Chromium: run `npx playwright install chromium` once, or set CHROME_PATH to a
// Chrome or Chromium on this machine. Run `npm install` first; the CV uses the site's font.

import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const source = new URL('../cv/cv.html', import.meta.url);
const pdf = fileURLToPath(new URL('../public/Kenechukwu_Nnakwue_CV_2026.pdf', import.meta.url));

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const page = await browser.newPage();
await page.goto(source.href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true, tagged: true, outline: false });
await browser.close();

console.log(`CV written to ${pdf}`);

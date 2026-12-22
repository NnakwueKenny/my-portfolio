// Takes the pictures of each project's live site that the project frames show: one at desktop
// width, one at tablet width and one at phone width, saved to public/images/v3 as
// <key>-d.jpg, <key>-t.jpg and <key>-p.jpg.
//
//   npm run captures                  every project
//   npm run captures -- nje credway   only these keys
//
// It needs a Chromium: run `npx playwright install chromium` once, or set CHROME_PATH to a
// Chrome or Chromium on this machine. CAPTURE_OUT sends the pictures to another folder.
//
// When a project gains or loses a width, change its `devices` here and in src/data/site.ts
// (capture.devices) so the frame offers the same buttons the pictures exist for.

import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const out = process.env.CAPTURE_OUT || fileURLToPath(new URL('../public/images/v3/', import.meta.url));

/**
 * key      the file name the frames ask for (capture.key in src/data/site.ts)
 * devices  the widths to take
 * leaveOut the heading of a section to leave out (for a block that is empty on the day)
 * motion   for a site that only draws its content by animating it in: leave animation on
 * screens  for a site that animates as it scrolls, so has no one tall page to take: how far down
 *          the page to be for each screen, as a share of its height. The screens are joined, one
 *          under the other, into a picture as tall as the others.
 */
const sites = [
  { key: 'nje', url: 'https://notjustevent.com', devices: ['desktop', 'tablet', 'phone'], leaveOut: { heading: 'This weekend', until: 'Hire for your event' } },
  { key: 'pilotly', url: 'https://www.pilot.ly', devices: ['desktop', 'tablet', 'phone'], screens: [0, 0.192, 0.3], settle: 12000 },
  { key: 'entrecore', url: 'https://entrecore.com', devices: ['desktop', 'tablet', 'phone'] },
  { key: 'flamepay', url: 'https://flamepay.netlify.app', devices: ['desktop', 'tablet', 'phone'] },
  { key: 'ycc', url: 'https://yachtcrewcenter.com', devices: ['desktop', 'tablet', 'phone'] },
  { key: 'skybod', url: 'https://skybodcarepass.com', devices: ['desktop', 'tablet', 'phone'] },
  { key: 'credway', url: 'https://credway.com.ng', devices: ['desktop', 'tablet', 'phone'] },
  { key: 'yoris', url: 'https://yoris.africa', devices: ['desktop', 'tablet'] },
  { key: 'truebeliever', url: 'https://truebelieverstrategy.netlify.app', devices: ['desktop', 'tablet', 'phone'], motion: true },
  // naijagrocer.com has not answered since December 2026; its picture is the earlier screenshot.
];

/** width and height of the window, how tall a picture may be, and the scale that gives the saved width. */
const shapes = {
  desktop: { suffix: 'd', width: 1440, height: 900, tallest: 2700, scale: 1, mobile: false },
  tablet: { suffix: 't', width: 820, height: 1100, tallest: 2750, scale: 1, mobile: true, agent: 'Mozilla/5.0 (iPad; CPU OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1' },
  phone: { suffix: 'p', width: 390, height: 844, tallest: 2532, scale: 600 / 390, mobile: true, agent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1' },
};

const wanted = process.argv.slice(2);
const pause = (page, ms) => page.waitForTimeout(ms);

async function take(browser, site, device) {
  const shape = shapes[device];
  const context = await browser.newContext({
    viewport: { width: shape.width, height: shape.height },
    deviceScaleFactor: shape.scale,
    reducedMotion: site.motion ? 'no-preference' : 'reduce',
    isMobile: shape.mobile,
    hasTouch: shape.mobile,
    userAgent: shape.agent,
  });
  const page = await context.newPage();
  const path = `${out}${site.key}-${shape.suffix}.jpg`;

  try {
    await page.goto(site.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await pause(page, site.settle ?? 2500);

    // Say no to cookies the plain way, so no banner sits over the page.
    for (const name of [/^essential only$/i, /^accept all$/i, /^accept$/i, /^got it$/i, /^i agree$/i]) {
      const button = page.getByRole('button', { name }).first();
      if (await button.isVisible().catch(() => false)) {
        await button.click().catch(() => {});
        break;
      }
    }

    if (site.screens) {
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      const shots = [];
      for (const share of site.screens) {
        const target = Math.round(total * share);
        // Scroll the way a reader does, in steps, so the site's own animation keeps up.
        for (let step = 0; step < 80; step += 1) {
          const left = target - (await page.evaluate(() => window.scrollY));
          if (left <= 0) break;
          const by = Math.min(700, left);
          if (shape.mobile) await page.evaluate((y) => window.scrollBy(0, y), by);
          else await page.mouse.wheel(0, by);
          await pause(page, 450);
        }
        await pause(page, 2500);
        // A button that floats over the page would otherwise be drawn again on every screen after the first.
        if (shots.length) {
          await page.evaluate(() => {
            for (const element of document.querySelectorAll('body *')) {
              const style = getComputedStyle(element);
              if (style.position !== 'fixed' && style.position !== 'sticky') continue;
              const box = element.getBoundingClientRect();
              if (box.width && box.width < 200 && box.height < 200) element.style.setProperty('visibility', 'hidden', 'important');
            }
          });
          await pause(page, 200);
        }
        shots.push((await page.screenshot({ type: 'jpeg', quality: 90 })).toString('base64'));
      }

      // Join the screens on a blank page and take that as the picture.
      const sheet = await context.newPage();
      await sheet.setContent(
        `<body style="margin:0">${shots.map((shot) => `<img src="data:image/jpeg;base64,${shot}" style="display:block;width:${shape.width}px">`).join('')}</body>`,
        { waitUntil: 'load' },
      );
      const height = Math.min(shape.height * shots.length, shape.tallest);
      await sheet.screenshot({ path, type: 'jpeg', quality: 76, fullPage: true, clip: { x: 0, y: 0, width: shape.width, height } });
      return `${shots.length} screens joined, ${height}px tall`;
    }

    if (site.leaveOut) {
      await page.evaluate(({ heading, until }) => {
        const start = [...document.querySelectorAll('h1,h2,h3')].find((element) => element.textContent.trim().toLowerCase() === heading.toLowerCase());
        if (!start) return;
        let block = start;
        while (block.parentElement && !block.parentElement.textContent.includes(until)) block = block.parentElement;
        if (block.parentElement) block.style.setProperty('display', 'none', 'important');
      }, site.leaveOut);
    }

    // Scroll through once so pictures that load late are there, then return to the top.
    const first = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < Math.min(first, shape.tallest); y += Math.round(shape.height * 0.8)) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await pause(page, 600);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await pause(page, 3500);

    // A whole-page picture draws floating things once, in the middle of the page.
    // Keep a bar that sits at the top; take away chat bubbles, tab bars and the like.
    await page.evaluate(() => {
      for (const element of document.querySelectorAll('body *')) {
        const style = getComputedStyle(element);
        if (style.position !== 'fixed' && style.position !== 'sticky') continue;
        const box = element.getBoundingClientRect();
        if (!box.width || !box.height) continue;
        const topBar = box.top <= 4 && box.height < 160 && box.width > innerWidth * 0.6;
        if (topBar) {
          if (style.position === 'fixed') element.style.position = 'absolute';
        } else {
          element.style.setProperty('display', 'none', 'important');
        }
      }
    });
    await pause(page, 400);

    const height = Math.min(await page.evaluate(() => document.documentElement.scrollHeight), shape.tallest);
    await page.screenshot({ path, type: 'jpeg', quality: 76, fullPage: true, clip: { x: 0, y: 0, width: shape.width, height } });
    return `${height}px tall`;
  } finally {
    await context.close();
  }
}

await mkdir(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined,
});

let failed = 0;
for (const site of sites) {
  if (wanted.length && !wanted.includes(site.key)) continue;
  for (const device of site.devices) {
    try {
      console.log(`${site.key} ${device}: ${await take(browser, site, device)}`);
    } catch (error) {
      failed += 1;
      console.log(`${site.key} ${device}: not taken (${String(error.message || error).split('\n')[0]})`);
    }
  }
}

await browser.close();
if (failed) process.exitCode = 1;

// Reads the published articles of the DEV account and writes them to src/data/writing.json,
// which the Writing page and the home page are built from. DEV serves published articles to
// anyone, so no key is needed. The file is only rewritten when something in it changed.
//
//   node scripts/devto.mjs            (DEV_USERNAME picks another account; default codehermit)

import { readFile, writeFile } from 'node:fs/promises';

const username = process.env.DEV_USERNAME || 'codehermit';
const file = new URL('../src/data/writing.json', import.meta.url);
const perPage = 100;

async function page(number) {
  const url = `https://dev.to/api/articles?username=${encodeURIComponent(username)}&per_page=${perPage}&page=${number}`;
  const res = await fetch(url, {
    headers: { accept: 'application/vnd.forem.api-v1+json', 'user-agent': 'codehermit-portfolio' },
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`DEV answered ${res.status} for ${url}`);
  const list = await res.json();
  if (!Array.isArray(list)) throw new Error('DEV did not answer with a list of articles.');
  return list;
}

const found = [];
for (let number = 1; number <= 20; number += 1) {
  const list = await page(number);
  found.push(...list);
  if (list.length < perPage) break;
}

const articles = found
  .filter((a) => a && a.title && a.url && a.published_at)
  .map((a) => ({
    id: a.id,
    title: String(a.title).trim(),
    description: String(a.description || '').trim(),
    url: a.canonical_url && a.canonical_url.startsWith('https://dev.to/') ? a.canonical_url : a.url,
    publishedAt: a.published_at,
    readingMinutes: Math.max(1, Number(a.reading_time_minutes) || 1),
    tags: Array.isArray(a.tag_list) ? a.tag_list.map(String) : [],
    cover: a.cover_image || null,
  }))
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

const next = `${JSON.stringify({ profile: `https://dev.to/${username}`, articles }, null, 2)}\n`;
const before = await readFile(file, 'utf8').catch(() => '');

if (before === next) {
  console.log(`No change: ${articles.length} article(s) on DEV.`);
} else {
  await writeFile(file, next);
  console.log(`Wrote ${articles.length} article(s) to src/data/writing.json.`);
}

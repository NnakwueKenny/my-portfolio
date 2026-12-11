// Articles published on DEV, read by scripts/devto.mjs into writing.json.
import data from './writing.json';

export interface Article {
  id: number;
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  readingMinutes: number;
  tags: string[];
  cover: string | null;
}

export const devProfile: string = data.profile;

export const articles: Article[] = [...(data.articles as Article[])].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt),
);

const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export const publishedOn = (article: Article) => day.format(new Date(article.publishedAt));

import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

/** Pages that are private or only make sense after an action, and so stay out of the sitemap. */
const unlisted = ['/vault/', '/contact/success/'];

// https://astro.build/config
export default defineConfig({
  site: 'https://codehermit.netlify.app/',

  integrations: [
    sitemap({
      filter: (page) => !unlisted.some((path) => page.endsWith(path)),
    }),
  ],

  build: {
    inlineStylesheets: 'auto',
  },

  security: {
    checkOrigin: true,
  },
});

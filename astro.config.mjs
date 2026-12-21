import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://codehermit.netlify.app/',

  build: {
    inlineStylesheets: 'auto',
  },

  security: {
    checkOrigin: true,
  },
});

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/data/site.js';

export default defineConfig({
  site: new URL(site.url).origin,
  base: process.env.BASE_PATH || '/',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});

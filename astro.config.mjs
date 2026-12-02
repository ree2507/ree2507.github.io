import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ree2507.github.io',
  integrations: [sitemap()],
});

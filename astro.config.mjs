import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const port = Number(process.env.PORT) || 4321;

export default defineConfig({
  site: 'https://www.ablepaine.com',
  output: 'static',
  integrations: [sitemap()],
  server: {
    host: '0.0.0.0',
    port,
  },
});

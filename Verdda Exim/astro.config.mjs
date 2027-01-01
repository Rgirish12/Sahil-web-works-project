// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Set `site` once the client confirms the production domain (e.g. 'https://verddaexim.com')
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'mr'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});

import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { atelierTheme } from './src/styles/shiki-theme.mjs';

export default defineConfig({
  site: 'https://hanamdavid.github.io',
  trailingSlash: 'ignore',

  // Inline CSS so first paint never waits on a stylesheet request.
  build: { inlineStylesheets: 'always' },

  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },

  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', es: 'es' },
      },
    }),
  ],

  markdown: {
    shikiConfig: { theme: atelierTheme, wrap: false },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});

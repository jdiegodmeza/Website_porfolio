// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE URL: change this once you have a domain (used for sitemap, canonical and social links).
const SITE_URL = 'https://example.com';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({ filter: (page) => !page.includes('/thanks') }),
  ],
  // Anton + Inter (Google Fonts, SIL Open Font License), self-hosted from src/assets/fonts
  // so pages never wait on a third-party font server.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Anton',
      cssVariable: '--font-display',
      fallbacks: ['Impact', 'Arial Narrow', 'sans-serif'],
      options: {
        variants: [{ src: ['./src/assets/fonts/anton-latin-400-normal.woff2'], weight: 400, style: 'normal' }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-body',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [400, 500, 600].map((weight) => ({
          src: [`./src/assets/fonts/inter-latin-${weight}-normal.woff2`],
          weight,
          style: 'normal',
        })),
      },
    },
  ],
});

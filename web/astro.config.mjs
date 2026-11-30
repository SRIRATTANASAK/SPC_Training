import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  output: 'static',
  site: 'https://srirattanasak.github.io',
  base: process.env.ASTRO_BASE_URL ?? '/SPC_Training',
  integrations: [react(), tailwind()],
  redirects: {
    '/module-02/M2L1-S03': '/SPC_Training/module-02/M2L1-S02',
    '/module-02/M2L4-S04': '/SPC_Training/module-02/M2L4-S03',
  },
});

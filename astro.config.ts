import process from 'node:process';

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const isDev = process.env.NODE_ENV !== 'production' && !process.argv.includes('build');

// https://astro.build/config
export default defineConfig({
  site: 'https://nexusprimerealty.com',
  output: 'static',
  // /projects/pantheon/ -> projects/pantheon/index.html, which Hostinger serves as-is
  build: { format: 'directory' },
  trailingSlash: 'always',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  ...(isDev && {
    image: {
      // Skip sharp processing in dev; serve originals for fast reloads
      service: { entrypoint: 'astro/assets/services/noop' },
    },
  }),
});

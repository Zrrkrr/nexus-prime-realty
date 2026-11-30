// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://nexusprimerealty.com',
  // /projects/pantheon/ -> projects/pantheon/index.html, which any static host (Hostinger included) serves as-is
  build: { format: 'directory' },
  trailingSlash: 'always',
});

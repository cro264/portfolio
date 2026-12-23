import { defineConfig } from 'astro/config';

export default defineConfig({
  // These used to be separate pages; keep old links working.
  redirects: {
    '/research': '/#research',
    '/experience': '/#experience',
    '/contact': '/#contact',
  },
});

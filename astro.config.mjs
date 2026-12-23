import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.caitlinodul.io',
  // These used to be separate pages; keep old links working.
  redirects: {
    '/research': '/#research',
    '/experience': '/#experience',
    '/contact': '/#contact',
  },
});

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sprigandivy.com',
  integrations: [sitemap()],
  redirects: {
    '/blog.html': '/',
    '/blog': '/',
    '/portfolio.html': '/#portfolio',
    '/portfolio': '/#portfolio',
    '/decor.html': '/',
    '/decor': '/',
    '/arches.html': '/',
    '/arches': '/',
    '/terms.html': '/terms/',
    '/contact.html': '/#contact',
    '/contact': '/#contact',
    '/what-are-day-of-coordinators.html': '/sprig-of-holly/',
    '/what-are-day-of-coordinators': '/sprig-of-holly/',
  },
});

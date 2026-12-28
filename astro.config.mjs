import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import rehypeAmazon from './src/rehype-amazon.mjs';

export default defineConfig({
  site: 'https://zillionprocleaners.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap({ filter: (page) => !page.includes('/thank-you') && !page.includes('/application-received') && !page.includes('/404'), lastmod: new Date() })],
  markdown: { rehypePlugins: [rehypeAmazon] },
  vite: { plugins: [tailwindcss()] },
});

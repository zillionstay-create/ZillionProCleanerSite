# Zillion Pro Cleaners website

Static site for https://zillionprocleaners.com, built with Astro + Tailwind.

- Content: `src/data/site.ts` (business info, services, areas, FAQs)
- Pages: `src/pages/`
- Quote form handler: `public/contact.php` (emails hello@zillionprocleaners.com)
- Routing, redirects and caching: `public/.htaccess`

## Build
npm install && npm run build   # output in dist/

Deploy by uploading the contents of `dist/` (including `.htaccess`) to the Hostinger `public_html` folder.

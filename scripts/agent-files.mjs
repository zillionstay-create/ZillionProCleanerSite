// After `astro build`: write a Markdown copy of every page (page.md next to page.html)
// and an llms.txt that summarises the site for AI agents.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import TurndownService from 'turndown';
import { parse } from 'node-html-parser';

const DIST = new URL('../dist/', import.meta.url).pathname;
const SITE = 'https://zillionprocleaners.com';
const SKIP = new Set(['404.html', 'thank-you.html', 'application-received.html']);

const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' });
td.remove(['script', 'style', 'svg', 'form', 'noscript', 'iframe', 'button']);
td.addRule('img', { filter: 'img', replacement: () => '' });

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
});

const pages = [];
for (const file of walk(DIST)) {
  const rel = relative(DIST, file);
  if (SKIP.has(rel)) continue;
  const doc = parse(readFileSync(file, 'utf8'));
  const title = doc.querySelector('title')?.text.trim() ?? '';
  const desc = doc.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
  const url = rel === 'index.html' ? `${SITE}/` : `${SITE}/${rel.replace(/\.html$/, '')}`;
  const main = doc.querySelector('main')?.innerHTML ?? '';
  const body = td.turndown(main).replace(/\n{3,}/g, '\n\n').replace(/\]\(\//g, `](${SITE}/`).trim();
  const md = `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(desc)}\nurl: ${url}\n---\n\n${body}\n\n---\nZillion Pro Cleaners · Calgary, Alberta · Phone 587-377-4721 · hello@zillionprocleaners.com · Free quote: ${SITE}/contact\n`;
  writeFileSync(file.replace(/\.html$/, '.md'), md);
  pages.push({ rel, url, title: title.split(' | ')[0], desc });
}

const pick = (test) => pages.filter((p) => test(p.rel)).sort((a, b) => a.rel.localeCompare(b.rel));
const line = (p) => `- [${p.title}](${p.url}): ${p.desc}`;
const services = pick((r) => /^(airbnb|residential|deep|move|commercial|post-construction)-.*\.html$/.test(r));
const towns = pick((r) => r.startsWith('cleaning-services-'));
const blog = pick((r) => r.startsWith('blog/'));
const core = ['index.html', 'pricing.html', 'service-areas.html', 'contact.html', 'about.html', 'careers.html', 'blog.html']
  .map((r) => pages.find((p) => p.rel === r)).filter(Boolean);
const legal = pick((r) => r === 'privacy.html' || r === 'terms.html');

const llms = `# Zillion Pro Cleaners

> Professional cleaning company in Calgary, Alberta, Canada. Residential, deep, move-in/move-out, Airbnb and short-term rental turnover (from $75), commercial and post-construction cleaning in Calgary, Airdrie, Cochrane, Chestermere and Okotoks. Operated by Zillion Creative Solutions Inc.

Contact: phone 587-377-4721, email hello@zillionprocleaners.com. Request a free quote at ${SITE}/contact.
Every page is also available as Markdown: add .md to the URL (${SITE}/index.md for the homepage) or send Accept: text/markdown.
MCP server (read-only, no sign-in): https://zillionprocleaners.com/mcp (Streamable HTTP). Server card: https://zillionprocleaners.com/.well-known/mcp/server-card.json

## Main pages
${core.map(line).join('\n')}

## Services
${services.map(line).join('\n')}

## Service areas
${towns.map(line).join('\n')}

## Cleaning guides
${blog.map(line).join('\n')}

## Optional
${legal.map(line).join('\n')}
- [ZillionStay](https://zillionstay.com): Sister business for short-, mid- and long-term rentals and property management.
`;
writeFileSync(join(DIST, 'llms.txt'), llms);
console.log(`agent-files: ${pages.length} markdown pages + llms.txt`);

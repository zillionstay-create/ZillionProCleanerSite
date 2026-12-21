// Data for the read-only MCP server (public/mcp.php). Built from the same source as the pages.
import { business, services, serviceAreas, generalFaqs, towns, sisterSites } from '../data/site';

export function GET() {
  const url = business.url;
  const blog = Object.entries(import.meta.glob('./blog/*.md', { eager: true })).map(([file, mod]: [string, any]) => ({
    title: mod.frontmatter.title,
    description: mod.frontmatter.description,
    url: `${url}/blog/${file.split('/').pop()!.replace(/\.md$/, '')}`,
  }));
  const data = {
    business: {
      name: business.name,
      legalName: business.legalName,
      website: url,
      phone: business.phone,
      email: business.email,
      address: `${business.streetAddress}, ${business.city}, ${business.region} ${business.postalCode}, Canada`,
      quoteUrl: `${url}/contact`,
      sisterBusinesses: sisterSites.map((s) => ({ name: s.name, url: s.url, description: s.desc })),
    },
    services: services.map((s) => ({
      id: s.slug,
      name: s.short,
      title: s.title,
      price: s.price,
      priceNote: s.priceNote,
      summary: s.intro,
      goodFor: s.forWho,
      included: s.included,
      faqs: s.faqs,
      url: `${url}/${s.slug}`,
      quoteUrl: `${url}/contact?service=${s.slug}`,
    })),
    serviceAreas: {
      calgary: serviceAreas.calgary,
      nearbyTowns: serviceAreas.nearby,
      townPages: towns.map((t) => ({ name: t.name, url: `${url}/${t.slug}` })),
      pageUrl: `${url}/service-areas`,
    },
    faqs: generalFaqs,
    guides: blog,
  };
  return new Response(JSON.stringify(data, null, 1), { headers: { 'Content-Type': 'application/json' } });
}

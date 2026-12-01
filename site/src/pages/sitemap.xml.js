import { load } from '../lib/paper.mjs';
import { allRoutes, NOINDEX } from '../lib/routes.mjs';
import { lastmodFor } from '../lib/lastmod.mjs';
// Dates come from lastmodFor (R15), the same day the page's JSON-LD and
// "Updated" line show.
export function GET() {
  const { config } = load();
  const urls = allRoutes().filter((u) => !NOINDEX.includes(u)).map((u) => {
    const day = lastmodFor(u);
    const lastmod = day ? `<lastmod>${day}</lastmod>` : '';
    return `  <url><loc>${new URL(u, config.site.url).href}</loc>${lastmod}</url>`;
  }).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

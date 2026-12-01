// robots.txt follows paper.config.json → site.indexable. Sharing the link works
// either way; this only decides whether search engines index the site.
import { load } from '../lib/paper.mjs';
export function GET() {
  const { config } = load();
  const body = config.site.indexable
    ? `# The Capacity Planning Practice welcomes search engines and AI assistants.
# Content signals (https://contentsignals.org): search, AI answers and AI training are all allowed.
User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

Sitemap: ${new URL('/sitemap.xml', config.site.url).href}
# For AI assistants: ${new URL('/llms.txt', config.site.url).href}
`
    : `# The Capacity Planning Practice: not for indexing yet.
# Link-preview bots may read pages so shared links show a card; search engines may not.
User-agent: LinkedInBot
User-agent: Slackbot
User-agent: Slackbot-LinkExpanding
User-agent: Twitterbot
User-agent: facebookexternalhit
User-agent: WhatsApp
User-agent: Discordbot
User-agent: TelegramBot
Allow: /

User-agent: *
Disallow: /
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

// The practice's case studies as plain markdown (R17): long, fictional and
// labeled as such, kept out of /llms-full.txt so that file stays about the
// paper and the guide. Each case keeps its source URL.
import { load } from '../lib/paper.mjs';
import { guide, llmsBody, fictionNote } from '../lib/guide.mjs';
import { citeLine } from '../lib/cite.mjs';
import { lastmodFor, longDay } from '../lib/lastmod.mjs';
export function GET() {
  const { config } = load();
  const abs = (u) => new URL(u, config.site.url).href;
  const out = [`# ${config.site.name}: case studies`,
    `Fictional companies, built from public sources and labeled as fictional on every page. Any resemblance to a real company is for illustration. The paper and the guide are in ${abs('/llms-full.txt')}; the index is ${abs('/llms.txt')}.`];
  for (const p of guide().pages.filter((x) => x.kind === 'case')) {
    out.push('---', `## ${p.title}`, `Source: ${abs(p.url)}`);
    if (p.short) out.push(`*${p.short}*`);
    // R21 pass 17: how to cite the page, that its company is invented, and a
    // Source line with its own anchor under every section.
    const day = longDay(lastmodFor(p.url));
    if (p.version) out.push(`Version ${p.version}, locked ${p.locked}. Corrections go into the next version.`);
    out.push(`Cite as: ${citeLine({ title: p.version ? `${p.seoTitle ?? p.title}, version ${p.version}` : (p.seoTitle ?? p.title), url: abs(p.url), author: 'Martinez, G.', date: (p.locked ? new Date(`${p.locked}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : day) ?? undefined })}`);
    if (fictionNote(p)) out.push(`Fictional: ${fictionNote(p)} Facts from the public record name their source or are marked Reported.`);
    out.push(llmsBody(p, abs));
  }
  return new Response(out.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

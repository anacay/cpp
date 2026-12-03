// The practice's case studies as plain markdown (R17): long, fictional and
// labeled as such, kept out of /llms-full.txt so that file stays about the
// paper and the guide. Each case keeps its source URL.
import { load } from '../lib/paper.mjs';
import { guide } from '../lib/guide.mjs';
export function GET() {
  const { config } = load();
  const abs = (u) => new URL(u, config.site.url).href;
  const out = [`# ${config.site.name}: case studies`,
    `Fictional companies, built from public sources and labeled as fictional on every page. Any resemblance to a real company is for illustration. The paper and the guide are in ${abs('/llms-full.txt')}; the index is ${abs('/llms.txt')}.`];
  for (const p of guide().pages.filter((x) => x.kind === 'case')) {
    out.push('---', `## ${p.title}`, `Source: ${abs(p.url)}`);
    if (p.short) out.push(`*${p.short}*`);
    out.push(String(p.body).replace(/^#\s.*\n/m, '').replace(/^(#+)\s/gm, '#$1 ')
      .replace(/!\[([^\]]*)\]\((?!https?:)[^)]*\)/g, '[Figure: $1]')
      .replace(/\[([^\]]+)\]\((?!https?:)[^)]*\)/g, '$1').trim());
  }
  return new Response(out.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

// The whole seed paper as plain markdown, rebuilt from the manifest's blocks,
// then the guide (the practice's newer, practical pages) and the practice's
// own glossary terms, so a model that reads this file sees the whole body of
// knowledge, not only the seed.
// R17: every paper heading carries the URL of the page it lives on, so a
// passage can be cited to its section, not to this file. The long fictional
// case studies moved to /llms-cases.txt, which keeps this file about half
// the size.
import { load, glossary } from '../lib/paper.mjs';
import { TERM_PAGES } from '../data/term-pages.mjs';
import { guide, llmsBody, fictionNote } from '../lib/guide.mjs';
import { citeLine } from '../lib/cite.mjs';
import { lastmodFor, longDay } from '../lib/lastmod.mjs';
import { pubMeta } from '../data/publications.mjs';
import { PRACTICE_TERMS } from '../data/practice-glossary.mjs';
import { ENTITY, ENTITY_MORE, DEFINITION, SCOPE_Q, SCOPE_A } from '../data/entity.mjs';
import { stream, NDA_LINE, threadUrl } from '../data/room.mjs';
import { QUESTIONS } from '../data/questions.mjs';
export function GET() {
  const ctx = load();
  const { manifest, config } = ctx;
  const abs = (u) => new URL(u, config.site.url).href;
  // R14: the facts a reader most needs come first, because many readers stop
  // after the first 100,000 characters: scope, the short answers, how to join.
  const out = [`# ${config.site.name}`, `${ENTITY} ${ENTITY_MORE}`, `Definition: ${DEFINITION}`,
    `## ${SCOPE_Q}`, SCOPE_A,
    '## How to take part',
    `The community meets in The Commons, on GitHub Discussions: ${stream.url}. Reading needs no account; posting needs a free GitHub account. How to join: ${abs('/join/')}.`,
    `The NDA rule: ${NDA_LINE}`,
    `Live threads: ${threadUrl('introduce')} (introduce yourself), ${threadUrl('forecasting')} (forecasting a launch with no history), ${threadUrl('accelerators')} (planning accelerators).`,
    '---', '# Questions, answered', `Source: ${abs('/questions/')}`];
  for (const x of QUESTIONS.filter((y) => y.q !== SCOPE_Q)) out.push(`## ${x.q}`, `Source: ${abs(`/questions/#${x.id}`)}`, x.a, `More: ${x.more.map(([l, u]) => `${l} (${abs(u)})`).join('; ')}`);
  out.push('---', '# Part 1. The seed paper');
  for (const b of manifest.blocks) {
    if (b.starts_heading) {
      out.push(`${'#'.repeat(b.heading_level)} ${b.heading}`);
      const p = ctx.pageOf.get(b.seq);
      if (p && b.heading_level <= 3) out.push(`Source: ${abs(p.url)}${b.heading_level === 3 && b.anchor ? `#${b.anchor}` : ''}`);
    }
    if (b.type === 'text') { if (b.markdown) out.push(b.markdown); }
    else out.push(`[${b.figure.label}${b.figure.page ? `, page ${b.figure.page}` : ''}. Image description: ${b.figure.alt}]\n\n${b.figure.caption}`);
  }
  out.push('---', '# Part 2. The guide (draft for review) and the publications (versioned)', `The guide's pages are a working draft. Each publication is a locked, numbered version, and says so. The fictional case studies are in a separate file: ${abs('/llms-cases.txt')}.`);
  for (const p of guide().pages.filter((x) => x.kind !== 'case')) {
    out.push(`## ${p.title}`, `Source: ${abs(p.url)}`);
    if (p.short) out.push(`*${p.short}*`);
    // Relative links and figures in the guide's Markdown point at repo files;
    // keep the words and drop the targets.
    // R21 pass 17: a publication states its fiction, and every guide section
    // carries a Source line with its own anchor.
    if (p.kind === 'publication') {
      const m = pubMeta(p.file);
      out.push(`Version ${m.version}, locked ${m.locked}. Corrections go into the next version.`);
      out.push(`Cite as: ${citeLine({ title: `${p.title}. CPP Publication ${m.number}, version ${m.version}`, url: abs(p.url), author: 'Martinez, G.', date: new Date(`${m.locked}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) })}`);
    }
    if (fictionNote(p)) out.push(`Fictional: ${fictionNote(p)} Facts from the public record name their source.`);
    out.push(llmsBody(p, abs));
  }
  out.push('---', '# Part 3. Practice terms', `The seed paper's own terms are in Part 1 and at ${abs('/glossary/')}.`);
  for (const t of PRACTICE_TERMS) out.push(`- **${t.term}**: ${t.def}`);
  // R17: the central terms' own pages, with their invented examples and the
  // words other fields use, so a model can cite the term page itself.
  out.push('---', '# Part 4. Central terms, one page each');
  const gl = glossary(ctx);
  for (const t of TERM_PAGES) {
    const g = gl.find((x) => x.id === t.id);
    out.push(`## ${g ? g.term : t.slug}`, `Source: ${abs(`/glossary/${t.slug}/`)}`, t.plain);
    if (t.example) out.push(`An example (invented; every number is illustrative): ${t.example}`);
    if (t.formula) out.push(`Worked out: ${t.formula}`);
    if (t.not?.length) out.push(t.not.map((x) => `- ${x}`).join('\n'));
    if (t.also) out.push(`What other fields call it: ${t.also}`);
  }
  return new Response(out.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

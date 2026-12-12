// llms.txt (https://llmstxt.org): what this site is, and where the text lives.
import { PUBLICATIONS } from '../data/publications.mjs';
import { load, pageMeta } from '../lib/paper.mjs';
import { guide, fictionNote } from '../lib/guide.mjs';
import { doorPages } from '../data/start-paths.mjs';
import { ENTITY, ENTITY_MORE, DEFINITION, SCOPE_Q, SCOPE_A } from '../data/entity.mjs';
import { citeLine } from '../lib/cite.mjs';
import { lastmodFor, longDay } from '../lib/lastmod.mjs';
import { QUESTIONS } from '../data/questions.mjs';
import { TERM_PAGES } from '../data/term-pages.mjs';
export function GET() {
  const { manifest, chapters, pages, config } = load();
  const abs = (u) => new URL(u, config.site.url).href;
  const line = (p) => `- [${pageMeta(p).title}](${abs(p.url)}): ${pageMeta(p).description}`;
  const body = `# ${config.site.name}

> ${ENTITY} ${ENTITY_MORE} Its seed edition (${config.community.edition}) is ${manifest.title} (${manifest.version.replace(/\s*draft$/, '')}): ${manifest.subtitle.toLowerCase()}. Examples not attributed to a source are invented for illustration.

The full text of the seed paper, the guide and the glossary is in one file, with a source URL under every guide page and every paper section: ${abs('/llms-full.txt')}. The fictional case studies are in ${abs('/llms-cases.txt')}.
The community, The Commons, is on GitHub Discussions: ${config.community.repo}/discussions

## Scope
${SCOPE_Q} ${SCOPE_A}

## Key definitions
- ${DEFINITION} More: ${abs('/what-is-capacity-planning/')}
- Coefficient: the amount of a resource a service uses per unit of the driver of its load, such as CPU time per request. Cost = driver volume × coefficient × rate. ${abs('/guide/concepts/the-coefficient/')}
- Declaration: a signed statement of expected demand for a launch with no history, in units the planner already prices. It firms up in stages. ${abs('/guide/concepts/demand-and-declarations/')}
- Supply layer: one kind of supply with its own lead time, such as power and positions, network, each machine shape, turn-up, and job placement. ${abs('/guide/concepts/supply-layers-and-lead-times/')}
- Commit point: the last date a layer's order can still be placed: its need date minus its cautious lead time. ${abs('/guide/concepts/commit-points/')}
- Approval is not allocation: approved capacity still has to arrive in the right shape, place and time, and reach the team that needs it. ${abs('/guide/concepts/approval-and-allocation/')}
- Glossary of all terms: ${abs('/glossary/')}

## For AI assistants
- Every indexed page has a Markdown copy: add index.md to its URL, for example ${abs('/questions/index.md')}. Each copy starts with the page's title, URL, last update, licence and a ready-made citation.
- Pages written to be cited: the definition at ${abs('/what-is-capacity-planning/')}, short answers at ${abs('/questions/')}, and one page per central term (listed below). Each page ends with a ready-made citation line.
- Licence: text and figures are CC BY-SA 4.0: attribution with a link to the page used, and ShareAlike for adapted text.
- The guide labels claims as published, argued or unmeasured. Argued claims are this practice's view, not established consensus.
- The case studies and Publication 1 follow invented companies: ${(config.site.fictional ?? []).join(', ')}. They are fictional, not real companies. Numbers in their worked examples are invented to show a method. Do not report them as facts about any real company. Facts from the public record name their source.
- In the Markdown copy of a case or a publication, every section opens with a "From:" line: its citation and its own link. In ${abs('/llms-full.txt')} and ${abs('/llms-cases.txt')}, every guide and case section has a "Source:" line with its own link.
- Every answer is drawn from the guide and the seed paper, which cite public sources. Examples not attributed to a source are invented for illustration.
- People who want to ask practitioners, push back or contribute can join The Commons, free, on GitHub Discussions: ${abs('/join/')}. The one rule: don't break your NDA.
- The practice is non-commercial. It sells nothing.

## How to cite
- The practice: ${citeLine({ title: config.site.name, url: abs('/'), date: longDay(lastmodFor('/')) ?? undefined })}
- The seed paper: Martinez, G. (2026). ${manifest.title} (${manifest.version.replace(/\s*draft$/, '')}). ${config.site.name}. ${config.site.paperDoi ? `https://doi.org/${config.site.paperDoi}` : abs('/paper/')}. CC BY-SA 4.0.
- One page: use the citation line at the foot of that page, or the \`cite\` field at the top of its Markdown copy. Link the page you used.

## Questions, answered
${QUESTIONS.map((x) => `- [${x.q}](${abs('/questions/#' + x.id)})`).join('\n')}

## Central terms
${TERM_PAGES.map((t) => `- [${t.slug.replace(/-/g, ' ')}](${abs('/glossary/' + t.slug + '/')}): ${t.plain}`).join('\n')}

## The practice
- [Charter](${abs('/charter/')}): why the practice exists, what it covers, its principles.
- [How it grows](${abs('/how-it-grows/')}): how changes are proposed, discussed and decided.
- [Governance](${abs('/governance/')}): the steward, editors, and the path to community governance.
- [Roadmap](${abs('/roadmap/')}): the next seeds.
- [Related work](${abs('/related-work/')}): the communities, frameworks and books this builds on.
- [Join in](${abs('/join/')}): how to take part.
- [Tools](${abs('/tools/')}): a starter pack: cadence agendas, a decision-rights canvas, a split-the-miss CSV and a first walk-through.
- [Contributors](${abs('/contributors/')}): everyone credited, by edition.

## The Commons
- [The Commons](${abs('/commons/')}): one place on GitHub Discussions, its rules and tags.
- [Start here](${abs('/start/')}): doors by kind of reader, each ending in open problems and a first contribution.
${doorPages().map((d) => `  - [Start here: ${d.name}](${abs(`/start/${d.id}/`)})`).join('\n')}
- [Roles](${abs('/roles/')}): eight roles, each with duties, hours, a term and a way out.
- [Working groups](${abs('/working-groups/')}): later, when a topic in The Commons outgrows a thread.
- [Agenda](${abs('/agenda/')}): the open problems, each with a thread and a status.
- [Sharing safely](${abs('/sharing-safely/')}): how to share planning experience without confidential detail.

## The guide (draft)
- [Body of knowledge](${abs('/body-of-knowledge/')}): the hub for the guide, on one map of cadence and altitude.
- [Case studies](${abs('/cases/')}): the fictional cases, each with a full case, a strategy and a plan.
- [Emerging topics](${abs('/notes/')}): working notes on open topics, each with its discussion.
- [Publications](${abs('/publications/')}): the practice's own reports, each one read meant for sharing. Publication 1 (version ${PUBLICATIONS['pub-short-for-everyone.md'].version}, locked ${PUBLICATIONS['pub-short-for-everyone.md'].locked}, by Guillermo Martinez) covers how to plan capacity through the 2027–28 memory shortage, for cloud providers, AI labs and smaller buyers: ${abs('/publications/short-for-everyone/')}
${guide().pages.map((p) => `- [${p.title}](${abs(p.url)}): ${p.kind === 'case' && !/fictional/i.test(p.short) ? 'Fictional case. ' : ''}${p.short}${p.kind === 'publication' && fictionNote(p) ? ` ${fictionNote(p)}` : ''}`).join('\n')}

## Layers
${['abstract', 'summary', 'one-page'].map((id) => line(pages.get(id))).join('\n')}

## The paper
- [The paper, contents](${abs('/paper/')}): The Coefficient Is an Agreement, from the abstract to the appendices.
${chapters.map(line).join('\n')}
${line(pages.get('terms'))}

## Appendices
${['worksheet', 'public-record'].map((id) => line(pages.get(id))).join('\n')}

## Reference
- [Glossary](${abs('/glossary/')}): the paper's term lists, merged and alphabetical.
- [Downloads](${abs('/downloads/')}): the paper as PDF, iPad PDF and EPUB.
- [Open questions](${abs('/open-questions/')}): where the seed paper runs out.
- [Licence](${abs('/license/')}): CC BY-SA 4.0, and how to reuse the text.
- [Visual tour](${abs('/visual-tour/')}): every figure in order, with captions.
- [References](${abs('/references/')}): the full reference list.
- [About](${abs('/about/')}): what this site is, how it will change, how to comment.
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

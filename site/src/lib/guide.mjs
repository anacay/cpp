// The guide: the body of knowledge as reference pages, laid on the map of
// cadence × altitude. Source: ../body-of-knowledge/guide/*.md (frontmatter +
// Markdown). Rendered with the paper's renderer, so [n] citations and
// "Section 6.2" references link into the seed paper.
import fs from 'node:fs';
import path from 'node:path';
import { load, renderMarkdown, slugify, esc } from './paper.mjs';

export const CADENCES = [
  { id: 'annual', label: 'Annual' },
  { id: 'quarterly', label: 'Quarterly' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'post-launch', label: 'Post-launch' },
];
export const ALTITUDES = [
  { id: 'envelope', label: 'Envelope' },
  { id: 'region', label: 'Region / site' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'launch', label: 'Launch' },
  { id: 'unit', label: 'Unit' },
];
export const LEVELS = [
  { id: 'learning', label: 'Learning' },
  { id: 'practicing', label: 'Practicing' },
  { id: 'leading', label: 'Leading' },
  { id: 'capital', label: 'Capital' },
  { id: 'supply', label: 'Supply' },
];
export const KINDS = {
  foundation: { label: 'Foundations', order: 0 },
  case: { label: 'Case studies', order: 4 },
  note: { label: 'Emerging topics', order: 5 },
  publication: { label: 'Publications', order: 6 },
  stage: { label: 'Through the cycle', order: 1 },
  across: { label: 'Across the cycle', order: 2 },
  concept: { label: 'Concepts', order: 3 },
};

const root = process.cwd();
const dirOf = () => path.resolve(root, load().config.community.foundingDir, 'body-of-knowledge/guide');

export function urlFor(file) {
  const stem = file.replace(/\.md$/, '');
  if (stem.startsWith('case-')) return `/cases/${stem.slice(5)}/`;
  if (stem.startsWith('note-')) return `/notes/${stem.slice(5)}/`;
  if (stem.startsWith('pub-')) return `/publications/${stem.slice(4)}/`;
  if (stem.startsWith('stage-')) return `/guide/${stem.slice(6)}/`;
  if (stem.startsWith('concept-')) return `/guide/concepts/${stem.slice(8)}/`;
  return `/guide/${stem}/`;
}

function parse(file, src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`guide/${file}: no frontmatter`);
  const fm = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w[\w-]*):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].replace(/\s+#.*$/, '').trim();
    if (/^".*"$/.test(v) || /^'.*'$/.test(v)) v = v.slice(1, -1);
    fm[kv[1]] = v;
  }
  const list = (v) => (v ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const expand = (v, all) => (list(v).includes('all') ? all.map((x) => x.id) : list(v));
  for (const k of ['title', 'short', 'kind', 'order']) if (!fm[k]) throw new Error(`guide/${file}: frontmatter lacks ${k}`);
  if (!KINDS[fm.kind]) throw new Error(`guide/${file}: unknown kind ${fm.kind}`);
  return {
    file,
    url: urlFor(file),
    title: fm.title,
    // Optional search title (R10): the page's own words, with the field named.
    seoTitle: fm.seoTitle || undefined,
    short: fm.short,
    // Optional meta description (R14) when `short` runs past 158 characters.
    description: fm.description || fm.short,
    kind: fm.kind,
    order: Number(fm.order),
    cadence: expand(fm.cadence, CADENCES),
    altitude: expand(fm.altitude, ALTITUDES),
    levels: expand(fm.levels, LEVELS),
    seed: list(fm.seed),
    // Credit (cases and notes): comma-separated names or handles, rendered as
    // a byline. Empty means no byline. Add a name only with that person's yes.
    author: list(fm.author),
    reviewers: list(fm.reviewers),
    // Optional (R21): a locked version and its date, e.g. `version: 1.0` and
    // `locked: 2026-12-13`. Shown in place of the "draft for review" tag.
    version: fm.version || undefined,
    locked: fm.locked || undefined,
    body: m[2],
  };
}

let _cache;
export function guide() {
  if (_cache) return _cache;
  const dir = dirOf();
  const pages = fs.readdirSync(dir).filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => parse(f, fs.readFileSync(path.join(dir, f), 'utf8')))
    .sort((a, b) => (KINDS[a.kind].order >= 4 ? KINDS[a.kind].order : 0) - (KINDS[b.kind].order >= 4 ? KINDS[b.kind].order : 0) || a.order - b.order);
  const byFile = new Map(pages.map((p) => [p.file, p]));
  _cache = { pages, byFile, dir };
  return _cache;
}

// Figure SVGs referenced from guide pages: guide-local ones are copied to
// public/guide/figures/ by scripts/sync-guide.mjs; seed figures already live
// at /figures/<id>.svg.
function figureInfo(src) {
  const { dir } = guide();
  let file, url;
  const seed = src.match(/^\.\.\/seed\/figures\/([\w-]+)\.svg$/);
  const local = src.match(/^figures\/([\w-]+)\.svg$/);
  if (seed) { file = path.join(root, 'public/figures', `${seed[1]}.svg`); url = `/figures/${seed[1]}.svg`; }
  else if (local) { file = path.join(dir, 'figures', `${local[1]}.svg`); url = `/guide/figures/${local[1]}.svg`; }
  else throw new Error(`guide: unsupported image path ${src}`);
  if (!fs.existsSync(file)) throw new Error(`guide: missing figure ${src}`);
  const head = fs.readFileSync(file, 'utf8').slice(0, 4000);
  const [, , w, h] = (head.match(/viewBox="([\d.\s-]+)"/)?.[1] ?? '0 0 960 536').trim().split(/\s+/).map(Number);
  const canvas = head.match(/data-canvas="(\w+)"/)?.[1] ?? 'standard';
  return { url, w, h, canvas };
}

const EV = {
  argued: 'Argued from practice and reasoning, not a published result',
  unmeasured: 'Nobody has published data on this yet, as far as we can find',
};

export function renderGuide(p) {
  const ctx = load();
  const { byFile } = guide();
  let html = renderMarkdown(p.body, { targets: ctx.targets, unresolved: ctx.unresolved });
  // Links to other guide pages.
  html = html.replace(/href="([\w-]+\.md)(#[^"]*)?"/g, (m, f, hash = '') => {
    if (!byFile.has(f)) throw new Error(`guide/${p.file}: link to missing page ${f}`);
    return `href="${byFile.get(f).url}${hash}"`;
  });
  // Figures: an image paragraph, optionally followed by an italic-led caption paragraph.
  html = html.replace(/<p><img src="([^"]+)" alt="([^"]*)"><\/p>(?:\s*<p>(<em>[\s\S]*?)<\/p>)?/g, (m, src, alt, cap) => {
    const f = figureInfo(src);
    const caption = cap ? cap.replace(/^<em>([\s\S]*?)<\/em>/, '<strong class="plate__label">$1</strong>') : '';
    return `<figure class="plate plate--${f.canvas}"><a class="plate__card" href="${f.url}"><img src="${f.url}" alt="${alt}" width="${f.w}" height="${f.h}" loading="lazy" decoding="async"></a>
<figcaption><span class="plate__caption">${caption}</span><span class="sr-only">&nbsp;· </span><span class="plate__meta"><a class="plate__open" href="${f.url}">Open full size</a></span></figcaption></figure>`;
  });
  // Evidence labels.
  html = html.replace(/\s?\[(argued|unmeasured)\]/g, (m, k) => ` <span class="ev ev--${k}" title="${EV[k]}">${k}</span>`);
  // Numbered-mechanism tables ("#" and "Mechanism" columns): each row gets a
  // stable short id (#m5) and a long alias (#m5-fulfillment-ledger), and its
  // number links to the row. The cell text is unchanged.
  const rowIds = new Set();
  html = html.replace(/<table>[\s\S]*?<\/table>/g, (t) => {
    if (!/<th>#<\/th>\s*<th>Mechanism<\/th>/.test(t)) return t;
    return t.replace(/<tr>(\s*(?:<td>[^<]*<\/td>\s*)?)<td>(\d+)<\/td>(\s*)<td>([^<]+)<\/td>/g, (m, pre, n, sp, name) => {
      const id = `m${n}`;
      if (rowIds.has(id)) return m;
      rowIds.add(id);
      const alias = `${id}-${slugify(name)}`;
      return `<tr id="${id}" class="row-target">${pre}<td><a class="row-link" id="${alias}" href="#${id}" aria-label="Link to mechanism ${n}, ${name}">${n}</a></td>${sp}<td>${name}</td>`;
    });
  });
  // Column headers say they are column headers (R17 review), for screen readers.
  html = html.replace(/<thead>([\s\S]*?)<\/thead>/g, (m, h) => `<thead>${h.replace(/<th(\s+style="[^"]*")?>/g, '<th scope="col"$1>')}</thead>`);
  // Heading anchors and the page's table of contents.
  const toc = [];
  const seen = new Set();
  // Each heading also gets a self-link (CSS shows it on hover or focus), and,
  // where one applies, a short alias id that survives heading edits:
  //   "Gate 3: …" → #gate-3; "P5. …" → #p5; "Case 1: …" → #case-1;
  //   or an explicit "{#alias}" at the end of the heading's Markdown.
  const autoAlias = (text) => {
    let m = text.match(/^(?:(?:Decision |Stage )?[Gg]ate G?(\d+)\b|G(\d+)[.:]\s)/); if (m) return `gate-${m[1] ?? m[2]}`;
    m = text.match(/^P(\d+[a-z]?)\.\s/); if (m) return `p${m[1]}`;
    m = text.match(/^Case (\d+):/); if (m) return `case-${m[1]}`;
    return null;
  };
  const taken = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((x) => x[1]));
  html = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (m, lvl, inner) => {
    let alias = null;
    inner = inner.replace(/\s*\{#([a-z0-9][a-z0-9-]*)\}\s*$/, (x, a) => { alias = a; return ''; });
    const text = inner.replace(/<[^>]+>/g, '');
    let id = slugify(text) || 'section';
    while (seen.has(id) || taken.has(id)) id += '-2';
    seen.add(id);
    alias = alias ?? autoAlias(text);
    if (alias && (alias === id || seen.has(alias) || taken.has(alias))) alias = null;
    if (alias) seen.add(alias);
    if (lvl === '2') toc.push({ id, text });
    const anchor = alias ? `<span class="h-alias" id="${alias}"></span>` : '';
    const self = `<a class="h-link" href="#${alias ?? id}" aria-label="Link to this section: ${text.replace(/"/g, '&quot;')}">#</a>`;
    return `<h${lvl} id="${id}">${anchor}${inner} ${self}</h${lvl}>`;
  });
  return { html, toc };
}

// The seed-paper sections a page draws from, as links.
export function seedLinks(p) {
  const { targets } = load();
  const key = (s) => /^Appendix/.test(s) ? 1000 + s.charCodeAt(9) : s.split('.').reduce((a, n, i) => a + Number(n) / 100 ** i, 0);
  return [...new Set(p.seed)].sort((a, b) => key(a) - key(b)).map((s) => {
    const ap = s.match(/^Appendix ([A-Z])((?:\.\d+)?)/);
    if (ap) {
      const t = targets.appendix.get(`${ap[1]}${ap[2]}`) ?? targets.appendix.get(ap[1]);
      return { label: s, url: t?.url ?? null };
    }
    const num = s.match(/^(\d+(?:\.\d+)?)/)?.[1];
    const t = num ? targets.section.get(num) : null;
    return { label: /^(\d|Section)/.test(s) ? (s.startsWith('Section') ? s : `Section ${s}`) : s, url: t?.url ?? null };
  });
}

export function neighboursOf(p) {
  const { pages } = guide();
  const i = pages.indexOf(p);
  return { prev: pages[i - 1] ?? null, next: pages[i + 1] ?? null };
}

// R21 pass 17: what the llms files put under each h2 and h3 of a guide page, so a
// passage read alone has its own link and, for a case, says the company is invented.
export function fictionNote(p) {
  if (!['case', 'publication'].includes(p.kind)) return '';
  const n = (load().config.site.fictional ?? []).filter((nm) => p.body.includes(nm.split(' ')[0]));
  if (!n.length) return '';
  const who = n.length > 1 ? `${n.slice(0, -1).join(', ')} and ${n.at(-1)}` : n[0];
  return `${who} ${n.length > 1 ? 'are fictional, not real companies' : 'is fictional, not a real company'}; numbers in the examples are invented.`;
}
// A guide page's Markdown for the llms files: the title line dropped, headings
// one level down, relative links and figures reduced to their words, and a
// "Source:" line with the section's own anchor under every h2 and h3. The
// anchors are read from the rendered page, so they are the ids that exist.
export function llmsBody(p, abs) {
  const ids = [...renderGuide(p).html.matchAll(/<h[23] id="([^"]+)"/g)].map((m) => m[1]);
  const note = fictionNote(p);
  let i = 0, fence = false;
  const lines = String(p.body).replace(/^#\s.*\n/m, '').split('\n').map((l) => {
    if (/^\s*(```|~~~)/.test(l)) fence = !fence;
    if (fence || !/^#+\s/.test(l)) return l;
    if (!/^#{2,3}\s/.test(l)) return `#${l}`;
    const id = ids[i++];
    return `#${l.replace(/\s*\{#[a-z0-9][a-z0-9-]*\}\s*$/, '')}\n\nSource: ${abs(p.url)}#${id}${note ? `\n\n(${note})` : ''}`;
  });
  if (i !== ids.length) throw new Error(`guide/${p.file}: ${i} h2 and h3 headings in the Markdown, ${ids.length} on the page`);
  // R21 pass 19: repeat a short source line before each table and after about
  // 350 words in a long section, so a chunk cut from its middle still carries it.
  let src = null, words = 0, prev = '';
  const paras = [];
  for (const para of lines.join('\n').split(/\n{2,}/)) {
    const m = para.match(/^Source: (\S+)$/);
    if (m) { src = m[1]; words = 0; paras.push(para); prev = para; continue; }
    const w = para.split(/\s+/).length;
    if (src && words > 0 && !/^#+\s/.test(para) && !prev.startsWith('(Continued') && (para.startsWith('|') || words + w > 350)) {
      paras.push(`(Continued from ${src}${note ? `. ${note}` : ''})`); words = 0;
    }
    paras.push(para); prev = para; words += w;
  }
  return paras.join('\n\n')
    .replace(/!\[([^\]]*)\]\((?!https?:)[^)]*\)/g, '[Figure: $1]')
    .replace(/\[([^\]]+)\]\((?!https?:)[^)]*\)/g, '$1').trim();
}

export { esc };

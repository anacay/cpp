// Post-build checks on dist/. Exits non-zero on any failure.
//   1. every manifest block appears, once, on the page it belongs to, in order,
//      with its text unchanged (compared against an independent markdown render);
//   2. every figure sits exactly where the manifest puts it (same image, alt and
//      caption, byte-identical SVG), and appears once in the visual tour;
//   3. no external URL in any src/href, except outbound links inside reference
//      lists (.refs), the steward's site, and the site's own canonical URL;
//   4. no <script> tags;
//   5. every internal link resolves, anchors included;
//   6. every page has a <title>, a meta description and exactly one <h1>;
//   7. no two words fuse across a tag boundary once tags are stripped
//      ("CloudRead", "1Introduction"), as a search snippet would show them;
//   8. no banned term (the public-writing rules) and no placeholder text on
//      any page, outside reference lists;
//   9. no hiring words on the community pages, except where the no-hiring
//      rule itself is stated ([data-rule]);
//  10. no name of anyone without consent in site/src/data/room.mjs;
//  11. sentences of 30 words or fewer on the community pages.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';
import MarkdownIt from 'markdown-it';
import { fusedText } from './fused-text.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);
const { load } = await import('../src/lib/paper.mjs');
const ctx = load();
const { manifest, figures, config } = ctx;
const dist = path.join(root, 'dist');

const results = [];
const check = (name) => { const r = { name, fails: [], notes: [] }; results.push(r); return r; };

// ── Load every built page ────────────────────────────────────────────────────
const htmlFiles = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.html')) htmlFiles.push(p);
  }
})(dist);
const urlOf = (file) => {
  const rel = '/' + path.relative(dist, file).split(path.sep).join('/');
  return rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel;
};
const docs = new Map(htmlFiles.map((f) => [urlOf(f), cheerio.load(fs.readFileSync(f, 'utf8'))]));

// Independent render of the paper's markdown, for the text comparison.
const md = new MarkdownIt({ html: false, linkify: false });
const squash = (s) => s.replace(/\s+/g, '');
const mdText = (m) => squash(cheerio.load(md.render(m)).root().text());

// ── 1. Blocks ────────────────────────────────────────────────────────────────
{
  const c = check('1. Every manifest block appears on its page, in order, text unchanged');
  for (const [, p] of ctx.pages) {
    const $ = docs.get(p.url);
    if (!$) { c.fails.push(`page not built: ${p.url}`); continue; }
    const seen = [];
    $('[data-seq]').each((_, el) => seen.push(Number($(el).attr('data-seq'))));
    const want = p.blocks.map((b) => b.seq);
    if (JSON.stringify(seen) !== JSON.stringify(want)) c.fails.push(`${p.url}: blocks ${seen.join(',')} ≠ manifest ${want.join(',')}`);
    for (const b of p.blocks) {
      if (b.starts_heading) {
        const h = $(`[data-heading-seq="${b.seq}"]`);
        if (h.length !== 1 || h.text().trim() !== b.heading) c.fails.push(`${p.url}: heading of block ${b.seq} missing or changed`);
      }
      if (b.type !== 'text') continue;
      const el = $(`.md[data-seq="${b.seq}"]`).clone();
      el.find('[data-apparatus]').remove();
      if (el.length !== 1) { c.fails.push(`${p.url}: text block ${b.seq} not found once`); continue; }
      if (squash(el.text()) !== mdText(b.markdown)) c.fails.push(`${p.url}: text of block ${b.seq} differs from the manifest`);
    }
  }
  // Each seq on exactly one page across the whole site (reuse is marked differently).
  const where = new Map();
  for (const [u, $] of docs) $('[data-seq]').each((_, el) => {
    const s = $(el).attr('data-seq'); where.set(s, [...(where.get(s) ?? []), u]);
  });
  for (const b of manifest.blocks) {
    const w = where.get(String(b.seq)) ?? [];
    if (w.length !== 1) c.fails.push(`block ${b.seq} appears on ${w.length} pages (${w.join(', ')})`);
  }
  c.notes.push(`${manifest.blocks.length} blocks (${manifest.stats.text_blocks} text, ${manifest.stats.figure_blocks} figure) across ${ctx.pages.size} pages`);
}

// ── 2. Figures ───────────────────────────────────────────────────────────────
{
  const c = check('2. Every figure where the manifest puts it, unaltered, and once in the visual tour');
  const fb = manifest.blocks.filter((b) => b.type === 'figure');
  for (const b of fb) {
    const p = ctx.pageOf.get(b.seq);
    const $ = docs.get(p.url);
    const el = $(`figure[data-seq="${b.seq}"]`);
    const f = b.figure;
    if (el.length !== 1) { c.fails.push(`${f.label} (${f.id}) not on ${p.url}`); continue; }
    if (el.attr('data-fig') !== f.id || el.attr('id') !== f.anchor) c.fails.push(`${f.label}: wrong id or anchor`);
    const img = el.find('img');
    if (img.attr('src') !== `/figures/${f.id}.svg`) c.fails.push(`${f.label}: wrong image ${img.attr('src')}`);
    if (img.attr('alt') !== f.alt) c.fails.push(`${f.label}: alt text differs from the manifest`);
    if (squash(el.find('.plate__caption').text()) !== squash(cheerio.load(md.renderInline(f.caption)).root().text()))
      c.fails.push(`${f.label}: caption differs from the manifest`);
    // Previous and next blocks on the page are the manifest's neighbours.
    const i = manifest.blocks.indexOf(b);
    const prev = el.prevAll('[data-seq]').first().attr('data-seq');
    const prevWant = manifest.blocks[i - 1] && ctx.pageOf.get(manifest.blocks[i - 1].seq) === p ? String(manifest.blocks[i - 1].seq) : undefined;
    if (prev !== prevWant) c.fails.push(`${f.label}: preceded by block ${prev}, manifest says ${prevWant}`);
    // The served SVG is byte-identical to the paper's.
    const served = fs.readFileSync(path.join(dist, 'figures', `${f.id}.svg`));
    if (crypto.createHash('sha256').update(served).digest('hex') !== figures[f.id].sha256) c.fails.push(`${f.label}: SVG altered`);
    const srcPath = path.resolve(root, process.env.PAPER_DIR || config.paperDir, f.svg);
    if (fs.existsSync(srcPath) && !fs.readFileSync(srcPath).equals(served)) c.fails.push(`${f.label}: SVG differs from ${f.svg}`);
  }
  const $t = docs.get('/visual-tour/');
  const tour = [];
  $t('[data-tour-fig]').each((_, el) => tour.push($t(el).attr('data-tour-fig')));
  const want = manifest.visual_tour.map((t) => t.id);
  if (JSON.stringify(tour) !== JSON.stringify(want)) c.fails.push(`visual tour order/count differs: ${tour.length} shown, ${want.length} in manifest`);
  for (const id of new Set(fb.map((b) => b.figure.id))) {
    const n = tour.filter((x) => x === id).length;
    if (n !== 1) c.fails.push(`${id} appears ${n} times in the visual tour`);
  }
  $t('[data-tour-fig]').each((_, el) => {
    const a = $t(el).find('a.context').attr('href');
    const b = fb.find((x) => x.figure.id === $t(el).attr('data-tour-fig'));
    if (a !== `${ctx.pageOf.get(b.seq).url}#${b.figure.anchor}`) c.fails.push(`tour: ${b.figure.label} links to ${a}`);
  });
  c.notes.push(`${fb.length} figure blocks (${manifest.stats.numbered_figures} numbered figures); ${tour.length} in the tour; SVGs byte-identical to the paper's`);
}

// ── 3. External URLs ─────────────────────────────────────────────────────────
{
  const c = check('3. No external URLs in src/href, except reference, source and community links');
  const allowedHosts = new Set([new URL(config.site.host.url).host, new URL(config.site.url).host]);
  // Community links (the repository, the group) are allowed on any <a>; other
  // outbound links only inside reference lists (.refs) or cited-source blocks
  // ([data-outbound]). Nothing external is ever loaded (src).
  const communityHosts = new Set([new URL(config.community.repo).host, ...[config.community.linkedin, config.community.linkedinPage].filter(Boolean).map((u) => new URL(u).host),
    ...Object.entries(config.elsewhere ?? {}).filter(([k, v]) => !k.startsWith('$') && v).map(([, v]) => new URL(v).host)]);
  // R16.1: the paper's DOI and the founder's ORCID iD, as exact links only.
  const idLinks = new Set([config.site.paperDoi && `https://doi.org/${config.site.paperDoi}`, config.site.founder?.orcid && `https://orcid.org/${config.site.founder.orcid}`].filter(Boolean));
  let refLinks = 0, srcLinks = 0, commLinks = 0, idCount = 0;
  const allowed = new Map();
  for (const [u, $] of docs) {
    $('[src], [href]').each((_, el) => {
      for (const attr of ['src', 'href']) {
        const v = $(el).attr(attr);
        if (!v || !/^(https?:)?\/\//i.test(v)) continue;
        const host = new URL(v, 'https://x').host;
        if (attr === 'href' && el.tagName === 'a') {
          if ($(el).closest('.refs').length) { refLinks++; continue; }
          if ($(el).closest('[data-outbound]').length) { srcLinks++; continue; }
          if (communityHosts.has(host)) { commLinks++; continue; }
          if (idLinks.has(v)) { idCount++; continue; }
        }
        if (allowedHosts.has(host)) { allowed.set(v, (allowed.get(v) ?? 0) + 1); continue; }
        c.fails.push(`${u}: ${el.tagName} ${attr}="${v}"`);
      }
    });
  }
  c.notes.push(`${refLinks} outbound links inside reference lists, ${srcLinks} inside cited-source blocks, ${commLinks} community links (allowed)`);
  if (idLinks.size) c.notes.push(`${idCount} links to the paper's DOI and the founder's ORCID record (allowed, exact URLs only)`);
  const own = [...allowed.keys()].filter((v) => v.startsWith(config.site.url)).length;
  c.notes.push(`also allowed: the host link (${config.site.host.url}) and ${own} canonical/og:url self-references to ${config.site.url}`);
  // Stylesheets must be the site's own, and no @import or url() pointing out.
  for (const f of fs.readdirSync(path.join(dist, '_astro'))) {
    if (f.endsWith('.css') && /url\(\s*['"]?(https?:)?\/\//.test(fs.readFileSync(path.join(dist, '_astro', f), 'utf8'))) c.fails.push(`external url() in ${f}`);
  }
}

// ── 4. Scripts ───────────────────────────────────────────────────────────────
{
  const c = check('4. No scripts except the site\'s own /comment.js; nothing inline');
  let withScript = 0, ldjson = 0;
  for (const [u, $] of docs) {
    $('script').each((_, el) => {
      // Structured data is a data block, never executed; it must parse as JSON.
      if ($(el).attr('type') === 'application/ld+json') { try { JSON.parse($(el).html()); ldjson++; } catch { c.fails.push(`${u}: JSON-LD does not parse`); } return; }
      const src = $(el).attr('src');
      if (src !== '/comment.js') c.fails.push(`${u}: script ${src ?? '(inline)'}`);
      else if (($(el).html() ?? '').trim()) c.fails.push(`${u}: inline code in the comment.js tag`);
      else withScript++;
    });
    $('[onclick], [onload], [onerror], [onmouseover]').each(() => c.fails.push(`${u}: inline event handler`));
  }
  if (!fs.existsSync(path.join(dist, 'comment.js'))) c.fails.push('dist/comment.js missing');
  else if (/fetch\(|XMLHttpRequest|sendBeacon|localStorage|document\.cookie|import\(/.test(fs.readFileSync(path.join(dist, 'comment.js'), 'utf8'))) c.fails.push('comment.js does more than build a link');
  c.notes.push(`${withScript} pages load /comment.js (highlight to discuss); it makes no requests and stores nothing`);
  const js = fs.readdirSync(path.join(dist, '_astro')).filter((f) => f.endsWith('.js'));
  if (js.length) c.fails.push(`JavaScript emitted: ${js.join(', ')}`);
  c.notes.push(`${docs.size} HTML files; no bundled JavaScript; ${ldjson} structured-data blocks (data only)`);
}

// ── 5. Internal links ────────────────────────────────────────────────────────
{
  const c = check('5. Every internal link resolves (pages, files and anchors)');
  const ids = new Map();
  for (const [u, $] of docs) {
    const s = new Set();
    $('[id]').each((_, el) => { const id = $(el).attr('id'); if (s.has(id)) c.fails.push(`${u}: duplicate id "${id}"`); s.add(id); });
    ids.set(u, s);
  }
  let n = 0;
  for (const [u, $] of docs) {
    $('a[href], link[href], img[src]').each((_, el) => {
      const v = $(el).attr('href') ?? $(el).attr('src');
      if (/^(https?:|mailto:|\/\/)/i.test(v)) return;
      n++;
      const target = new URL(v, `https://local${u}`);
      const pth = decodeURIComponent(target.pathname);
      const hash = decodeURIComponent(target.hash.slice(1));
      let pageKey = pth;
      if (!docs.has(pageKey)) {
        const file = path.join(dist, pth);
        if (fs.existsSync(file) && fs.statSync(file).isFile()) { if (hash) c.fails.push(`${u}: anchor on a file ${v}`); return; }
        c.fails.push(`${u}: broken link ${v}`);
        return;
      }
      if (hash && !ids.get(pageKey).has(hash)) c.fails.push(`${u}: missing anchor ${v}`);
    });
  }
  // Every citation number resolves to a reference entry.
  const refs = ids.get('/references/');
  const cites = new Set();
  for (const [, $] of docs) $('a.cite').each((_, el) => cites.add($(el).attr('href')));
  c.notes.push(`${n} internal links and images checked; ${cites.size} distinct reference targets cited`);
  if (ctx.unresolved.size) c.notes.push(`cross-references left unlinked (no target): ${[...ctx.unresolved].join(', ')}`);
  void refs;
}

// ── 6. Page metadata ─────────────────────────────────────────────────────────
{
  const c = check('6. Every page has a title, a description and one h1');
  for (const [u, $] of docs) {
    if (!$('title').text().trim()) c.fails.push(`${u}: no <title>`);
    if (!($('meta[name="description"]').attr('content') ?? '').trim()) c.fails.push(`${u}: no meta description`);
    const h1 = $('h1').length;
    if (h1 !== 1) c.fails.push(`${u}: ${h1} h1 elements`);
    if (!$('html').attr('lang')) c.fails.push(`${u}: no lang`);
    if (!$('a.skip[href="#main"]').length || !$('#main').length) c.fails.push(`${u}: no skip link`);
    $('img').each((_, el) => { if ($(el).attr('alt') === undefined) c.fails.push(`${u}: img without alt`); });
  }
}

// ── Extras: robots, sitemap, llms, headers ───────────────────────────────────
{
  const c = check('7. No words fused across a tag boundary');
  for (const [url, $] of docs) for (const h of fusedText($)) c.fails.push(`${url}: ${h.component}: "${h.text}"`);
  c.notes.push('inline tags joined with no space, as a search snippet reads them; see scripts/fused-text.mjs');
}

// ── 8–11. Public-writing rules ───────────────────────────────────────────────
const room = await import('../src/data/room.mjs');
const { doorPages } = await import('../src/data/start-paths.mjs');
const roomRoutes = [...room.ROOM_ROUTES, '/start/', ...doorPages().map((d) => `/start/${d.id}/`)];
// Visible text of a page, with chosen parts removed, block elements broken.
const pageText = ($, drop = '') => {
  const $c = cheerio.load($.html());
  $c('script, style' + (drop ? `, ${drop}` : '')).remove();
  $c('p, li, td, th, dd, dt, h1, h2, h3, h4, h5, h6, blockquote, figcaption, div, section').each((_, el) => { $c(el).append(' \n'); });
  return `${$c('title').text()}\n${$c('meta[name="description"]').attr('content') ?? ''}\n${$c('body').text()}`;
};
{
  const c = check('8. No banned terms and no placeholder text, in every published text file');
  // The banned-term list is private: it is read from site/.banned-terms (or
  // $CPP_BANNED_FILE), which is gitignored and never committed. One regex per
  // line, then a tab and its flags. R16: a missing list FAILS the build, unless
  // CPP_ALLOW_NO_TERM_LIST=1 says so on purpose. Private matches are reported by
  // page and line only, never with the matched text.
  const LIST = process.env.CPP_BANNED_FILE || path.join(root, '.banned-terms');
  const extra = fs.existsSync(LIST)
    ? fs.readFileSync(LIST, 'utf8').split('\n').map((l) => l.replace(/\r$/, '')).filter((l) => l.trim() && !l.startsWith('#')).map((l) => { const [src, flags = ''] = l.split('\t'); return new RegExp(src.trim(), flags.trim()); })
    : [];
  if (!extra.length) {
    if (process.env.CPP_ALLOW_NO_TERM_LIST === '1') c.notes.push('WARNING: no private term list loaded (CPP_ALLOW_NO_TERM_LIST=1); placeholder check only');
    else c.fails.push('no private term list loaded (site/.banned-terms). Put it in place, or set CPP_ALLOW_NO_TERM_LIST=1 on purpose');
  }
  const placeholders = [/\bTODO\b/, /\bTBD\b/, /\bFIXME\b/, /\blorem ipsum\b/i];
  const scan = (where, text) => {
    const lines = text.split('\n');
    lines.forEach((line, k) => {
      extra.forEach((b, bi) => { if (b.test(line)) c.fails.push(`${where}: line ${k + 1}: private term #${bi + 1}`); });
      for (const b of placeholders) { const m = line.match(b); if (m) c.fails.push(`${where}: line ${k + 1}: ${b} in "${line.trim().slice(0, 80)}"`); }
    });
  };
  let files = 0;
  for (const [u, $] of docs) {
    // Visible text (reference lists exempt, as cited titles), plus alt text,
    // titles and the JSON-LD a machine reads.
    const vis = pageText($, '.refs');
    const attrs = $('[alt], [title], [aria-label]').map((_, e) => [$(e).attr('alt'), $(e).attr('title'), $(e).attr('aria-label')].filter(Boolean).join('\n')).get().join('\n');
    // JSON-LD, minus its citation list (cited titles, exempt like .refs).
    const ld = $('script[type="application/ld+json"]').map((_, e) => { try { const j = JSON.parse($(e).html()); const strip = (o) => { if (o && typeof o === 'object') { delete o.citation; Object.values(o).forEach(strip); } }; strip(j); return JSON.stringify(j, null, 1); } catch { return $(e).html(); } }).get().join('\n');
    const meta = $('meta[content]').map((_, e) => $(e).attr('content')).get().join('\n');
    scan(u, [vis, attrs, ld, meta].join('\n'));
    files++;
  }
  // Every other published text file: Markdown twins, llms files, feed, robots.
  (function walkText(d) {
    for (const f of fs.readdirSync(d)) {
      const p = path.join(d, f);
      if (fs.statSync(p).isDirectory()) walkText(p);
      else if (/\.(md|txt|xml)$/.test(f) && !f.startsWith('_')) {
        const rel = '/' + path.relative(dist, p).split(path.sep).join('/');
        let text = fs.readFileSync(p, 'utf8');
        // Cited titles are exempt in text files too: drop the reference list.
        text = text.replace(/\n#+ References[\s\S]*?(?=\n# |\n## (?!\d)|$)/g, '\n');
        scan(rel, text);
        files++;
      }
    }
  })(dist);
  c.notes.push(`${extra.length} private and ${placeholders.length} placeholder patterns on ${files} files; reference lists are exempt, as cited titles`);
}
{
  const c = check('9. No hiring words on the community pages, outside the stated rule');
  const words = /\b(hire[sd]?|hiring|recruit\w*|jobs?|job boards?|salar(y|ies)|referrals?|interview\w*|open to work|careers?|headhunt\w*|poach\w*|candidates?|vacanc(y|ies)|résumés?|resumes?)\b/i;
  for (const u of roomRoutes) {
    const $ = docs.get(u);
    if (!$) { c.fails.push(`community page not built: ${u}`); continue; }
    for (const line of pageText($, '[data-rule]').split('\n')) { const m = line.match(words); if (m) c.fails.push(`${u}: "${m[0]}" in "${line.trim().slice(0, 90)}"`); }
  }
  // The home page keeps its cited job description, but never the hiring verbs.
  for (const line of pageText(docs.get('/'), '[data-rule], [data-outbound] footer').split('\n')) { const m = line.match(/\b(hire[sd]?|hiring|recruit\w*)\b/i); if (m) c.fails.push(`/: "${m[0]}" in "${line.trim().slice(0, 90)}"`); }
  c.notes.push(`${roomRoutes.length} community pages, and the hiring verbs on /; text inside [data-rule] is exempt`);
}
{
  const c = check('10. No name without consent');
  const names = room.unconsentedNames();
  for (const [u, $] of docs) { const t = pageText($); for (const n of names) if (t.includes(n)) c.fails.push(`${u}: "${n}" has not consented`); }
  c.notes.push(`${room.people.length} people in room.mjs; ${names.length} without consent, none shown`);
}
{
  const c = check('11. Sentences of 30 words or fewer on the community pages');
  let n = 0;
  for (const u of roomRoutes) {
    const $ = docs.get(u);
    if (!$) continue;
    $('main p, main li, main td, main th, main dd, main h1, main h2, main h3, main blockquote').each((_, el) => {
      if ($(el).find('p, li, ul, ol, table').length) return; // leaf blocks only
      for (const s of $(el).text().replace(/\s+/g, ' ').split(/(?<=[.!?:;])\s+(?=[A-Z“"‘(0-9#])/)) {
        n++;
        const w = s.split(' ').filter((x) => /\w/.test(x)).length;
        if (w > 30) c.fails.push(`${u}: ${w} words: "${s.slice(0, 80)}…"`);
      }
    });
  }
  c.notes.push(`${n} sentences on ${roomRoutes.length} pages`);
}

{
  const c = check('12. Every indexable page: a Markdown twin, an Updated date, a citation line and JSON-LD');
  const NOIDX = ['/privacy/', '/changes/', '/circle/'];
  let twins = 0;
  for (const [u, $] of docs.entries()) {
    if (u === '/404.html' || NOIDX.includes(u)) continue;
    const dir = path.join(dist, u === '/' ? '' : u);
    const md = path.join(dir, 'index.md');
    if (!fs.existsSync(md)) { c.fails.push(`${u}: no index.md`); continue; }
    twins++;
    const text = fs.readFileSync(md, 'utf8');
    if (!/^---\ntitle: /.test(text) || !/\nurl: https:/.test(text) || !/\ncite: "/.test(text)) c.fails.push(`${u}: index.md lacks title, url or cite`);
    if (text.length < 400) c.fails.push(`${u}: index.md looks empty`);
    // No words run together: a lowercase letter or ")" followed by a capitalized
    // word, where that joined token never appears in the page's own text
    // (so LinkedIn, GitHub or FinOps pass). Links, URLs and code are ignored.
    const prose = text.replace(/```[\s\S]*?```/g, ' ').replace(/`[^`]*`/g, ' ').replace(/\]\([^)]*\)/g, '] ').replace(/https?:\/\/\S+/g, ' ');
    const pageText = $('main').text() + ' ' + $('main [alt]').map((_, e) => $(e).attr('alt')).get().join(' ');
    for (const m of prose.matchAll(/\S*[a-z)\]][A-Z][a-z]\S*/g)) {
      const tok = m[0].replace(/\\/g, '').replace(/^[^A-Za-z]+|[^A-Za-z)]+$/g, '');
      if (/[._]\w/.test(tok)) continue; // file names
      if (!tok || pageText.includes(tok)) continue;
      c.fails.push(`${u}: words run together in index.md: "${tok.slice(0, 60)}"`);
      break;
    }
    if ($('link[rel="alternate"][type="text/markdown"]').attr('href') !== `${u}index.md`) c.fails.push(`${u}: no rel=alternate to its index.md`);
    if (!$('.page-meta time[datetime]').length) c.fails.push(`${u}: no Updated date`);
    if ($('.cite-this').length !== 1) c.fails.push(`${u}: ${$('.cite-this').length} citation lines (want 1)`);
    if (!$('script[type="application/ld+json"]').length) c.fails.push(`${u}: no JSON-LD`);
  }
  c.notes.push(`${twins} Markdown twins`);
}

{
  const c = check('13. Signals agree, and nothing slips (R16)');
  const SITE = config.site.url;
  // Noindex pages are found from their meta robots tag, not a fixed list.
  const NOIDX = [...docs.entries()].filter(([u, $]) => u !== '/404.html' && /noindex/.test($('meta[name="robots"]').attr('content') || '')).map(([u]) => u);
  const indexable = [...docs.keys()].filter((u) => u !== '/404.html' && !NOIDX.includes(u));
  const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
  const lastmods = new Map([...sitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map((m) => [m[1].replace(SITE, ''), m[2].slice(0, 10)]));
  const htmlWords = ($) => {
    const m = $('main').clone();
    m.find('.page-meta, .skip, aside.rfc, nav.progress, .progress__label, [aria-hidden="true"], [hidden], script, style, svg, button').remove();
    return (m.html() || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
  };
  const tokens = (t) => (t.toLowerCase().match(/[a-z0-9]+(?:['’][a-z]+)?/g) || []).map((w) => w.replace(/’/g, "'"));
  let worst = 0, worstU = '';
  for (const u of indexable) {
    const $ = docs.get(u);
    // a) canonical and og:url are this page.
    const can = $('link[rel="canonical"]').attr('href');
    if (can !== SITE + u) c.fails.push(`${u}: canonical is ${can}`);
    if ($('meta[property="og:url"]').attr('content') !== SITE + u) c.fails.push(`${u}: og:url differs from the page`);
    // b) one date: visible, JSON-LD, sitemap, twin.
    const vis = $('.page-meta time[datetime]').attr('datetime');
    const ldDates = $('script[type="application/ld+json"]').map((_, e) => { try { const j = JSON.parse($(e).html()); return [j.dateModified, ...((j['@graph'] || []).map((g) => g.dateModified))].filter(Boolean); } catch { return []; } }).get().map((d) => String(d).slice(0, 10));
    const twinPath = path.join(dist, u === '/' ? '' : u, 'index.md');
    const twin = fs.existsSync(twinPath) ? fs.readFileSync(twinPath, 'utf8') : '';
    const twinDay = (twin.match(/\nupdated: (\S+)/) || [])[1];
    const days = new Set([vis, lastmods.get(u), twinDay, ...ldDates]);
    if (days.size !== 1 || days.has(undefined)) c.fails.push(`${u}: dates disagree or are missing (${[...days].join(', ')})`);
    if (!twin) continue;
    // e) the twin keeps the page's words.
    const want = tokens(htmlWords($)); const have = new Map();
    for (const w of tokens(twin)) have.set(w, (have.get(w) || 0) + 1);
    let missing = 0; for (const w of want) { const n = have.get(w) || 0; if (n) have.set(w, n - 1); else missing++; }
    const share = want.length ? missing / want.length : 0;
    if (share > worst) { worst = share; worstU = u; }
    if (share > 0.03) c.fails.push(`${u}: index.md lacks ${(share * 100).toFixed(1)}% of the page's words`);
    // f) no words run together in the twin, judged against the page's words
    //    split at every tag boundary.
    const alts = $('main [alt]').map((_, e) => $(e).attr('alt')).get().join(' ');
    const known = new Set(((htmlWords($) + ' ' + alts).match(/\S+/g) || []).map((w) => w.replace(/^[^A-Za-z]+|[^A-Za-z)]+$/g, '')));
    const prose = twin.replace(/^---[\s\S]*?\n---/, '').replace(/```[\s\S]*?```/g, ' ').replace(/`[^`]*`/g, ' ').replace(/\]\([^)]*\)/g, '] ').replace(/https?:\/\/\S+/g, ' ');
    for (const m of prose.matchAll(/\S*[A-Za-z)\]][A-Z][a-z]\S*/g)) {
      const tok = m[0].replace(/\\/g, '').replace(/^[^A-Za-z]+|[^A-Za-z)]+$/g, '');
      if (!tok || known.has(tok) || /[._]\w/.test(tok)) continue;
      c.fails.push(`${u}: words run together in index.md: "${tok.slice(0, 40)}"`);
      break;
    }
  }
  // c) noindex pages stay out of the sitemap, llms.txt and have no twin.
  const llms = fs.readFileSync(path.join(dist, 'llms.txt'), 'utf8');
  for (const u of NOIDX) {
    if (sitemap.includes(`<loc>${SITE}${u}</loc>`)) c.fails.push(`${u}: noindex page in the sitemap`);
    if (llms.includes(`${SITE}${u})`)) c.fails.push(`${u}: noindex page in llms.txt`);
    if (fs.existsSync(path.join(dist, u, 'index.md'))) c.fails.push(`${u}: noindex page has a Markdown twin`);
    const r = docs.get(u)?.('meta[name="robots"]').attr('content') || '';
    if (!/noindex/.test(r)) c.fails.push(`${u}: lost its noindex meta`);
  }
  // d) exactly one /*.md block, and it says noindex.
  const hdr = fs.readFileSync(path.join(dist, '_headers'), 'utf8');
  const mdBlocks = [...hdr.matchAll(/^\/\*\.md\n((?:[ \t]+.*\n?)*)/gm)];
  if (mdBlocks.length !== 1 || !/X-Robots-Tag:\s*noindex/i.test(mdBlocks[0]?.[1] || '')) c.fails.push(`_headers: want one /*.md block with X-Robots-Tag: noindex (found ${mdBlocks.length})`);
  // g) every redirect target and the share image exist; downloads match their hashes.
  const red = fs.readFileSync(path.join(dist, '_redirects'), 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#'));
  for (const l of red) {
    const to = l.trim().split(/\s+/)[1] || '';
    if (!to.startsWith('/')) continue;
    const p = to.split('#')[0];
    const f = p.endsWith('/') ? path.join(dist, p, 'index.html') : path.join(dist, p);
    if (!fs.existsSync(f)) c.fails.push(`_redirects: target missing: ${to}`);
  }
  const og = docs.get('/')('meta[property="og:image"]').attr('content') || '';
  if (!fs.existsSync(path.join(dist, og.replace(SITE, '')))) c.fails.push(`og:image missing: ${og}`);
  const dls = JSON.parse(fs.readFileSync(path.join(root, 'src/generated/downloads.json'), 'utf8'));
  for (const d of dls) {
    const f = path.join(dist, d.href);
    if (!fs.existsSync(f)) { c.fails.push(`download missing: ${d.href}`); continue; }
    const h = crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
    if (!d.sha256) c.fails.push(`downloads.json has no sha256 for ${d.name}`);
    else if (h !== d.sha256) c.fails.push(`download differs from downloads.json: ${d.name}`);
  }
  // i) a shallow clone would date every page by its tip.
  try {
    const { execFileSync } = await import('node:child_process');
    const shallow = execFileSync('git', ['rev-parse', '--is-shallow-repository'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (shallow === 'true') c.fails.push('shallow git clone: page dates would be wrong. Fetch full history (git fetch --unshallow)');
  } catch { c.notes.push('no git: dates come from nothing, and check 12 fails if any is missing'); }
  c.notes.push(`${indexable.length} pages: canonical, og:url and one date each; twins lose at most ${(worst * 100).toFixed(1)}% of a page's words (${worstU})`);
}
{
  const c = check('Extras: robots, sitemap, llms.txt, _headers, 404');
  const read = (f) => (fs.existsSync(path.join(dist, f)) ? fs.readFileSync(path.join(dist, f), 'utf8') : null);
  const robots = read('robots.txt') ?? '';
  const hdr = read('_headers') ?? '';
  // The 404 page carries its own noindex (it has no URL of its own); it is
  // left out of the count either way.
  // Pages listed in NOINDEX (housekeeping) carry their own noindex and stay
  // out of the sitemap; they are left out of these counts too.
  const NOINDEX = ['/privacy/', '/changes/', '/circle/'];
  const skip = (u) => u === '/404.html' || NOINDEX.includes(u);
  const meta = [...docs.entries()].filter(([u, $]) => !skip(u) && $('meta[name="robots"]').length).length;
  if (config.site.indexable) {
    if (!/Allow:\s*\/\s*$/m.test(robots) || /Disallow:\s*\/\s*$/m.test(robots)) c.fails.push('indexable, but robots.txt does not allow all');
    // The one allowed X-Robots-Tag: noindex on the Markdown twins (R15), under /*.md only.
    const hdrPages = hdr.replace(/\/\*\.md\n(?:[ \t]+.*\n?)*/g, '');
    if (/X-Robots-Tag/.test(hdrPages)) c.fails.push('indexable, but _headers still sends X-Robots-Tag outside /*.md');
    if (meta) c.fails.push(`indexable, but ${meta} pages carry meta robots`);
  } else {
    if (!/Disallow:\s*\/\s*$/m.test(robots)) c.fails.push('not indexable, but robots.txt does not disallow all');
    if (!/X-Robots-Tag: noindex/.test(hdr)) c.fails.push('not indexable, but _headers lacks X-Robots-Tag');
    if (meta !== [...docs.keys()].filter((u) => !skip(u)).length) c.fails.push(`not indexable, but only ${meta}/${docs.size} pages carry meta robots`);
  }
  c.notes.push(config.site.indexable ? 'indexable: robots allow, no noindex' : 'not indexable: noindex in robots.txt, header and meta');
  const sm = read('sitemap.xml') ?? '';
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  for (const l of locs) if (!docs.has(l)) c.fails.push(`sitemap lists missing page ${l}`);
  for (const u of docs.keys()) if (!skip(u) && !locs.includes(u)) c.fails.push(`sitemap misses ${u}`);
  if (!read('llms.txt')) c.fails.push('no llms.txt');
  if (!read('llms-full.txt')) c.fails.push('no llms-full.txt');
  if (!read('llms-cases.txt')) c.fails.push('no llms-cases.txt');
  // R17: every "Source:" URL in the llms files is a page that exists, and its
  // #anchor is an id on that page, so a model can cite a passage precisely.
  // R17 review 9.4: malformed, indented, off-site or unparsable Source lines
  // fail instead of being skipped, and a floor catches a generator that drops them.
  let srcN = 0;
  const siteOrigin = new URL(config.site.url).origin;
  const perFile = {};
  for (const f of ['llms-full.txt', 'llms-cases.txt']) {
    perFile[f] = 0;
    for (const line of (read(f) ?? '').split(/\r?\n/)) {
      if (!/^\s*source:/i.test(line)) continue;
      const m = /^Source: (\S+)$/.exec(line);
      if (!m) { c.fails.push(`${f}: malformed Source line: ${line.slice(0, 80)}`); continue; }
      let u, id = '';
      try { u = new URL(m[1]); id = decodeURIComponent(u.hash.slice(1)); }
      catch { c.fails.push(`${f}: bad Source URL ${m[1]}`); continue; }
      if (u.origin !== siteOrigin) { c.fails.push(`${f}: Source is not on this site: ${m[1]}`); continue; }
      srcN++; perFile[f]++;
      const $ = docs.get(u.pathname);
      if (!$) c.fails.push(`${f}: source ${u.pathname} is not a page`);
      else if (id && !$('[id]').filter((_, el) => $(el).attr('id') === id).length) c.fails.push(`${f}: no anchor ${u.pathname}${u.hash}`);
    }
  }
  const guideN = [...docs.keys()].filter((u) => u.startsWith('/guide/')).length;
  if (perFile['llms-full.txt'] < guideN) c.fails.push(`llms-full.txt: only ${perFile['llms-full.txt']} Source lines for ${guideN} guide pages`);
  if (perFile['llms-cases.txt'] < 1) c.fails.push('llms-cases.txt: no Source lines');
  // Publications (R21): each declared PDF is published, and links to the live site, not a local server.
  const pubData = fs.readFileSync(path.join(root, 'src/data/publications.mjs'), 'utf8');
  for (const m of pubData.matchAll(/pdf:\s*'([^']+)'/g)) {
    const f = path.join(dist, m[1]);
    if (!fs.existsSync(f)) { c.fails.push(`publication PDF missing from dist: ${m[1]}`); continue; }
    if (fs.readFileSync(f).includes('localhost')) c.fails.push(`publication PDF links to localhost: ${m[1]}`);
  }
  // Every on-site link in llms.txt points at a page or a published file.
  let llmsLinks = 0;
  for (const m of (read('llms.txt') ?? '').matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) {
    let u; try { u = new URL(m[1]); } catch { c.fails.push(`llms.txt: bad link ${m[1]}`); continue; }
    if (u.host !== new URL(config.site.url).host) continue;
    if (u.protocol !== 'https:') { c.fails.push(`llms.txt: not https: ${m[1]}`); continue; }
    llmsLinks++;
    if (!docs.has(u.pathname) && !read(u.pathname.replace(/^\//, ''))) c.fails.push(`llms.txt: link to ${u.pathname}, which is not published`);
  }
  c.notes.push(`llms files: ${srcN} source links (${perFile['llms-full.txt']} full, ${perFile['llms-cases.txt']} cases), each to a page and anchor that exist; ${llmsLinks} llms.txt links, each published`);
  if (!read('404.html')) c.fails.push('no 404.html');
  const h = read('_headers') ?? '';
  if (!/Content-Security-Policy: default-src 'self'; script-src 'self'/.test(h)) c.fails.push('_headers lacks the strict CSP');
  c.notes.push(`sitemap: ${locs.length} URLs`);
}

// ── Report ───────────────────────────────────────────────────────────────────
let failed = 0;
for (const r of results) {
  console.log(`${r.fails.length ? 'FAIL' : 'PASS'}  ${r.name}`);
  for (const n of r.notes) console.log(`      ${n}`);
  for (const f of r.fails.slice(0, 25)) console.log(`      ✗ ${f}`);
  if (r.fails.length > 25) console.log(`      … and ${r.fails.length - 25} more`);
  failed += r.fails.length;
}
const bytes = (function size(d) { return fs.readdirSync(d).reduce((n, f) => { const p = path.join(d, f); return n + (fs.statSync(p).isDirectory() ? size(p) : fs.statSync(p).size); }, 0); })(dist);
console.log(`\n${docs.size} HTML pages · dist ${(bytes / 1048576).toFixed(1)} MB · ${failed ? `${failed} failure(s)` : 'all checks passed'}`);
process.exit(failed ? 1 : 0);

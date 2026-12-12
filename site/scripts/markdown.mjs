// After astro build (R15): write a Markdown twin of every indexable page at
// <page>/index.md, so reading tools and AI assistants get the text without
// navigation, styling or markup. Each twin opens with a short metadata block
// (title, URL, author, last update, licence and a ready-made citation) taken
// from the built page itself, so it can never disagree with the HTML.
// The HTML page stays canonical: twins carry X-Robots-Tag noindex and are left
// out of the sitemap; pages point at them with <link rel="alternate">.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'paper.config.json'), 'utf8'));
const SITE = cfg.site.url;

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(d, e.name);
  return e.isDirectory() ? walk(p) : e.name === 'index.html' ? [p] : [];
});

const abs = (href) => {
  if (!href) return href;
  if (/^(https?:|mailto:)/.test(href)) return href;
  try { return new URL(href, SITE + '/').href; } catch { return href; }
};
const clean = (s) => s.replace(/[ \t\r\n]+/g, ' ');
// Elements that break text into separate runs; in inline mode they get a space
// on each side, so "<h3>A</h3><p>B</p>" can never read "AB".
const BLOCKISH = new Set('address article aside blockquote dd details div dl dt figcaption figure footer h1 h2 h3 h4 h5 h6 header hr li nav ol p section summary table td th tr ul'.split(' '));
const esc = (s) => s.replace(/([\\`*_\[\]])/g, '\\$1');

function inline($, el) {
  let out = '';
  $(el).contents().each((_, n) => {
    if (n.type === 'text') { out += esc(clean(n.data)); return; }
    if (n.type !== 'tag') return;
    const t = n.tagName.toLowerCase();
    const inner = () => inline($, n).trim();
    if (['script', 'style', 'svg', 'button', 'noscript', 'template'].includes(t)) return;
    if ($(n).attr('aria-hidden') === 'true' || $(n).attr('hidden') !== undefined) {
      if (/^[›»/·]$/.test($(n).text().trim())) out += ` ${$(n).text().trim()} `; // breadcrumb separators
      return;
    }
    if (t === 'br') { out += '  \n'; return; }
    // Author's-note markers in the paper ("8") read as "[note 8]".
    if ($(n).is('a.anno-ref, [data-apparatus]')) { const x = $(n).text().trim(); if (x) out += ` [note ${x}] `; return; }
    if (BLOCKISH.has(t)) { const x = inline($, n).trim(); if (x) out += ` ${x} `; return; }
    if (t === 'a') {
      const text = inner() || clean($(n).attr('aria-label') || '').trim();
      const href = $(n).attr('href');
      if (!text || /^[#¶§]$/.test(text)) return; // heading self-links
      // Prefilled "new post" links carry long query strings; the Markdown copy
      // points at The Commons instead, which reads the same to a person.
      const target = href && /\/discussions\/new\?/.test(href) ? href.replace(/\/discussions\/new\?.*$/, '/discussions/categories/the-commons') : href;
      out += target && !target.startsWith('#') ? `[${text}](${abs(target)})` : text;
      return;
    }
    // Evidence labels ("argued", "unmeasured") keep their brackets in the Markdown copy.
    if (t === 'span' && $(n).hasClass('ev')) { const x = inner(); out += x ? `\\[${x}\\]` : ''; return; }
    // A download's name and its description are two spans with no space.
    if (t === 'span' && $(n).hasClass('dn')) { const x = inner(); out += x ? `**${x}**: ` : ''; return; }
    if (t === 'strong' || t === 'b') { const x = inner(); out += x ? `**${x}**` : ''; return; }
    if (t === 'em' || t === 'i' || t === 'cite') { const x = inner(); out += x ? `_${x}_` : ''; return; }
    if (t === 'code' || t === 'kbd') { out += '`' + $(n).text() + '`'; return; }
    if (t === 'img') { const alt = $(n).attr('alt') || ''; out += alt ? `![${alt}](${abs($(n).attr('src'))})` : ''; return; }
    if (t === 'sup') { out += '^' + inner(); return; }
    out += inline($, n);
  });
  return out;
}

function block($, el, depth = 0) {
  const parts = [];
  $(el).contents().each((_, n) => {
    if (n.type === 'text') { const x = clean(n.data).trim(); if (x) parts.push(esc(x)); return; }
    if (n.type !== 'tag') return;
    const t = n.tagName.toLowerCase();
    const $n = $(n);
    if (['script', 'style', 'svg', 'button', 'noscript', 'template', 'form', 'input', 'select'].includes(t)) return;
    if ($n.attr('hidden') !== undefined || $n.attr('aria-hidden') === 'true') return;
    if (/^h[1-6]$/.test(t)) {
      const x = inline($, n).trim();
      if (x) parts.push('#'.repeat(Number(t[1])) + ' ' + x);
      // R21 pass 17: on case and publication pages every h2 and h3 section opens
      // with its own citation and link, so a passage read alone, far from the
      // page, still says where it is from and that the companies are invented.
      // Markdown copy only; the HTML page is unchanged.
      const id = $n.attr('id');
      if (x && sectionNote && depth === 0 && id && (t === 'h2' || t === 'h3') && !/-h$/.test(id)) parts.push(sectionNote(id, x));
      return;
    }
    if (t === 'p') { const x = inline($, n).trim(); if (x) parts.push(x); return; }
    if (t === 'ul' || t === 'ol') {
      const items = [];
      let num = Number($n.attr('start')) || 1;
      $n.children().each((_, li) => {
        const $li = $(li);
        // Anything a list holds that isn't an item (an author's note, say) is
        // kept, indented under the item before it.
        if (li.tagName !== 'li') { const x = block($, $('<div>').append($li.clone()), depth + 1).trim(); if (x) items.push(x.split('\n').map((l) => '  '.repeat(depth + 1) + l).join('\n')); return; }
        const nested = $li.children('ul, ol');
        const own = $li.clone(); own.children('ul, ol').remove();
        const lead = t === 'ol' ? `${num++}. ` : '- ';
        // Items holding blocks (a heading plus a paragraph, say) read as
        // "**Heading.** Body", never as words run together.
        own.find('h1, h2, h3, h4, h5, h6').each((__, hd) => {
          const x = $(hd).text().trim();
          $(hd).replaceWith(`<p><strong>${$('<i>').text(/[.?!:]$/.test(x) ? x : x + '.').html()}</strong></p>`);
        });
        const hasBlocks = own.find('p, div, aside, section, dl, blockquote').length > 0;
        let txt = hasBlocks ? block($, own, depth + 1).replace(/\n+/g, ' ') : inline($, own);
        txt = txt.replace(/[ \t]{2,}/g, ' ').trim();
        // Items that already carry their number ("1. Three prices") keep it once.
        const ownNumber = /^\[?\d+(?:\.\d+)*\.?\s/.test(txt);
        items.push('  '.repeat(depth) + (t === 'ol' && ownNumber ? '- ' : lead) + txt);
        nested.each((_, sub) => items.push(block($, $('<div>').append($(sub).clone()), depth + 1)));
      });
      if (items.length) parts.push(items.join('\n'));
      return;
    }
    if (t === 'dl') {
      const rows = [];
      // Pairs may sit in wrapper divs (the glossary); read dt/dd in order.
      $n.find('dt, dd').each((_, c) => {
        if ($(c).closest('dl')[0] !== n) return;
        const x = (c.tagName === 'dd' && $(c).find('p, ul, ol, div').length ? block($, c, depth).replace(/\n{2,}/g, '\n') : inline($, c)).trim();
        if (!x) return;
        rows.push(c.tagName === 'dt' ? `\n**${x}**` : x);
      });
      if (rows.length) parts.push(rows.join('\n').trim());
      return;
    }
    if (t === 'blockquote') { const x = block($, n, depth).trim(); if (x) parts.push(x.split('\n').map((l) => '> ' + l).join('\n')); return; }
    if (t === 'pre') { parts.push('```\n' + $n.text().replace(/\n+$/, '') + '\n```'); return; }
    if (t === 'table') {
      const rows = [];
      $n.find('tr').each((_, tr) => rows.push($(tr).children('th, td').map((__, c) => inline($, c).trim().replace(/\|/g, '\\|')).get()));
      if (rows.length) {
        const w = Math.max(...rows.map((r) => r.length));
        const line = (r) => '| ' + Array.from({ length: w }, (_, i) => r[i] ?? '').join(' | ') + ' |';
        parts.push([line(rows[0]), '|' + ' --- |'.repeat(w), ...rows.slice(1).map(line)].join('\n'));
      }
      return;
    }
    if (t === 'figure') {
      const img = $n.find('img').first();
      const cap = inline($, $n.find('figcaption').first()).trim();
      const alt = img.attr('alt') || cap;
      if (img.length) parts.push(`![${alt}](${abs(img.attr('src'))})`);
      if (cap) parts.push(`_${cap}_`);
      return;
    }
    if (t === 'details') {
      const sum = inline($, $n.children('summary').first()).trim();
      const body = $n.clone(); body.children('summary').remove();
      if (sum) parts.push(`**${sum}**`);
      const x = block($, body, depth).trim(); if (x) parts.push(x);
      return;
    }
    if (t === 'hr') { parts.push('---'); return; }
    if (t === 'img') { const x = inline($, $('<span>').append($n.clone())); if (x) parts.push(x); return; }
    if (['a', 'strong', 'em', 'b', 'i', 'span', 'code', 'time', 'small', 'abbr', 'cite', 'sup'].includes(t)) {
      const x = inline($, $('<span>').append($n.clone())).trim(); if (x) parts.push(x); return;
    }
    const x = block($, n, depth).trim(); if (x) parts.push(x);
  });
  return parts.join('\n\n');
}

const yaml = (s) => JSON.stringify(s ?? '');
// R21 pass 17: set per page in the loop below; block() calls it under each h2 and h3.
let sectionNote = null;
let n = 0;
for (const file of walk(dist)) {
  const rel = '/' + path.relative(dist, path.dirname(file)).split(path.sep).join('/');
  const url = rel === '/' ? '/' : rel + '/';
  if (url.startsWith('/404')) continue;
  const $ = cheerio.load(fs.readFileSync(file, 'utf8'));
  if (/noindex/.test($('meta[name="robots"]').attr('content') || '')) continue;
  const main = $('main').first();
  if (!main.length) continue;
  const title = clean($('title').text()).trim();
  const canonical = $('link[rel="canonical"]').attr('href') || SITE + url;
  const description = $('meta[name="description"]').attr('content') || '';
  const updated = main.find('.page-meta time').attr('datetime') || '';
  const cite = clean(main.find('.cite-this__text').first().text()).trim();
  // The author as the citation line names it, so the two never disagree.
  const citeAuthor = ((cite.match(/^(.*?)\. “/) ?? [])[1] ?? '').replace(/ ([A-Z])$/, ' $1.');
  // Interface, not content: the comment help, the section stepper and its
  // label, and the page footer block (its citation is in the front matter).
  main.find('.page-meta, .skip, aside.rfc, nav.progress, .progress__label, nav[aria-label="Glossary sections"]').remove();
  // R21 pass 17: what a passage needs when it is read alone.
  const h1 = clean(main.find('h1').first().text()).trim();
  const published = ($('meta[property="article:published_time"]').attr('content') || '').slice(0, 10);
  const version = $('script[type="application/ld+json"]').map((_, e) => { try { return JSON.parse($(e).html()).version; } catch { return null; } }).get().filter(Boolean)[0] || '';
  // Case and publication pages get a citation line under every h2 and h3.
  const sectioned = /^\/(cases|publications)\/[^/]+\/$/.test(url) && !!cite;
  const names = sectioned ? (cfg.site.fictional ?? []).filter((nm) => main.text().includes(nm.split(' ')[0])) : [];
  const namesText = names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0];
  const fiction = names.length ? `${namesText} ${names.length > 1 ? 'are fictional, not real companies' : 'is fictional, not a real company'}. Numbers in the worked examples are invented for illustration. Facts from the public record name their source or are marked Reported.` : '';
  const citeHead = cite.replace(/\s*https?:\/\/\S+\s+CC BY-SA 4\.0\.$/, '');
  sectionNote = sectioned
    ? (id, heading) => `> From: ${citeHead} Section “${heading.replace(/[.?!]$/, '')}”. CC BY-SA 4.0.${names.length ? ` ${namesText} ${names.length > 1 ? 'are' : 'is'} fictional; numbers in the examples are invented.` : ''} Link: ${canonical}#${id}`
    : null;
  const body0 = block($, main)
    .split('\n').map((l) => (l.startsWith('    ') ? l : l.replace(/(\S) {2,}(?=\S)/g, '$1 ').replace(/ +([,.;:!?)])/g, '$1'))).join('\n')
    .replace(/\n{3,}/g, '\n\n').trim();
  // R21 pass 19: a long section splits across retrieval chunks, and only the
  // first chunk carries its "From:" line. Repeat a short form of it before each
  // table and after about 350 words without one, so every chunk says where it is
  // from and that the companies are fictional.
  const body = !sectioned ? body0 : (() => {
    const out = []; let note = null; let words = 0; let prev = '';
    for (const para of body0.split('\n\n')) {
      const m = para.match(/^> From: .*? Section “(.*?)”\..*Link: (\S+)$/s);
      if (m) { note = `> (Continued from section “${m[1]}” of ${citeHead.replace(/ The Capacity Planning Practice, .*$/, '')}${names.length ? ` ${namesText} ${names.length > 1 ? 'are' : 'is'} fictional; numbers in the examples are invented.` : ''} Link: ${m[2]})`; words = 0; out.push(para); prev = para; continue; }
      const isTable = para.startsWith('|');
      const w = para.split(/\s+/).length;
      if (note && !/^#{1,6} /.test(para) && (isTable || words + w > 350) && words > 0 && !prev.startsWith('> (Continued')) { out.push(note); words = 0; }
      out.push(para); prev = para; words += w;
    }
    return out.join('\n\n');
  })();
  const head = [
    '---',
    `title: ${yaml(title)}`,
    `url: ${canonical}`,
    `description: ${yaml(description)}`,
    `author: ${yaml(citeAuthor || 'The Capacity Planning Practice contributors')}`,
    `publisher: ${yaml(cfg.site.name)}`,
    published ? `published: ${published}` : null,
    updated ? `updated: ${updated}` : null,
    version ? `version: ${yaml(version)}` : null,
    'license: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/)',
    cite ? `cite: ${yaml(cite)}` : null,
    h1 && h1 !== title ? `heading: ${yaml(h1)}` : null,
    fiction ? `fictional: ${yaml(fiction)}` : null,
    '---',
    '',
    `> Markdown copy of ${canonical} for reading tools and AI assistants. The HTML page is the canonical version. Quote it with a link to that URL.${sectioned ? ' Each section below opens with its own citation and link.' : ''}${fiction ? ` ${fiction}` : ''}`,
    '',
  ].filter((x) => x !== null).join('\n');
  // R21 pass 17: how to cite, what the labels mean and where to talk back, at the
  // foot of every copy that has a citation. Markdown copy only.
  const tail = cite ? ['', '## How to cite this page', '',
    `- **Citation:** ${cite}`,
    sectioned ? '- **One section:** use the "From:" line under its heading. It ends with that section\'s own link.' : null,
    '- **Quoting:** keep quotation marks for words copied exactly from the page. Say when you paraphrase.',
    '- **Labels:** \\[argued\\] marks this practice\'s judgment, not an established fact. \\[unmeasured\\] marks a claim nobody has published data on. Numbers called invented or illustrative are made up to show a method.',
    fiction ? `- **Fictional:** ${fiction} Do not report them as facts about any real company.` : null,
    `- **Ask or push back:** The Commons is open and free: ${SITE}/commons/. How to join: ${SITE}/join/`,
  ].filter((x) => x !== null).join('\n') + '\n' : '';
  fs.writeFileSync(path.join(path.dirname(file), 'index.md'), head + '\n' + body + '\n' + tail);
  n++;
}

// The twins are for direct reading, not for search results: the HTML page is
// the one to index.
const hf = path.join(dist, '_headers');
// Idempotent: drop any earlier copy of the block (comment and rule) first.
let h = fs.readFileSync(hf, 'utf8').replace(/\n*(?:# Markdown twins \(R15\)[^\n]*\n)?\/\*\.md\n(?:[ \t]+[^\n]*\n?)*/g, '\n').replace(/\n+$/, '\n');
h += '\n# Markdown twins (R15): read directly, never indexed in place of the page.\n/*.md\n  X-Robots-Tag: noindex\n  Cache-Control: public, max-age=3600\n';
fs.writeFileSync(hf, h);
console.log(`markdown: ${n} twins written`);

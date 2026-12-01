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
const esc = (s) => s.replace(/([\\`*_\[\]])/g, '\\$1');

function inline($, el) {
  let out = '';
  $(el).contents().each((_, n) => {
    if (n.type === 'text') { out += esc(clean(n.data)); return; }
    if (n.type !== 'tag') return;
    const t = n.tagName.toLowerCase();
    const inner = () => inline($, n).trim();
    if (['script', 'style', 'svg', 'button', 'noscript', 'template'].includes(t)) return;
    if (t === 'br') { out += '  \n'; return; }
    if (t === 'a') {
      const text = inner();
      const href = $(n).attr('href');
      if (!text || /^[#¶§]$/.test(text)) return; // heading self-links
      // Prefilled "new post" links carry long query strings; the Markdown copy
      // points at The Commons instead, which reads the same to a person.
      const target = href && /\/discussions\/new\?/.test(href) ? href.replace(/\/discussions\/new\?.*$/, '/discussions/categories/the-commons') : href;
      out += target && !target.startsWith('#') ? `[${text}](${abs(target)})` : text;
      return;
    }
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
    if (/^h[1-6]$/.test(t)) { const x = inline($, n).trim(); if (x) parts.push('#'.repeat(Number(t[1])) + ' ' + x); return; }
    if (t === 'p') { const x = inline($, n).trim(); if (x) parts.push(x); return; }
    if (t === 'ul' || t === 'ol') {
      const items = [];
      $n.children('li').each((i, li) => {
        const $li = $(li);
        const nested = $li.children('ul, ol');
        const own = $li.clone(); own.children('ul, ol').remove();
        const lead = t === 'ol' ? `${i + 1}. ` : '- ';
        let txt = inline($, own).trim();
        if (!txt) txt = block($, own, depth + 1).replace(/\n+/g, ' ').trim();
        items.push('  '.repeat(depth) + lead + txt);
        nested.each((_, sub) => items.push(block($, $('<div>').append($(sub).clone()), depth + 1)));
      });
      if (items.length) parts.push(items.join('\n'));
      return;
    }
    if (t === 'dl') {
      const rows = [];
      $n.children().each((_, c) => {
        const x = inline($, c).trim();
        if (!x) return;
        rows.push(c.tagName === 'dt' ? `**${x}**` : `: ${x}`);
      });
      if (rows.length) parts.push(rows.join('\n'));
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
  main.find('.page-meta, .skip').remove();
  const body = block($, main).replace(/\n{3,}/g, '\n\n').trim();
  const head = [
    '---',
    `title: ${yaml(title)}`,
    `url: ${canonical}`,
    `description: ${yaml(description)}`,
    'author: Guillermo Martinez and contributors',
    `publisher: ${yaml(cfg.site.name)}`,
    updated ? `updated: ${updated}` : null,
    'license: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/)',
    cite ? `cite: ${yaml(cite)}` : null,
    '---',
    '',
    `> Markdown copy of ${canonical} for reading tools and AI assistants. The HTML page is the canonical version. Quote it with a link to that URL.`,
    '',
  ].filter((x) => x !== null).join('\n');
  fs.writeFileSync(path.join(path.dirname(file), 'index.md'), head + '\n' + body + '\n');
  n++;
}

// The twins are for direct reading, not for search results: the HTML page is
// the one to index.
const hf = path.join(dist, '_headers');
let h = fs.readFileSync(hf, 'utf8').replace(/\n# Markdown twins \(R15\)[\s\S]*?(?=\n#|\n\/|$)/, '');
h += '\n# Markdown twins (R15): read directly, never indexed in place of the page.\n/*.md\n  X-Robots-Tag: noindex\n  Cache-Control: public, max-age=3600\n';
fs.writeFileSync(hf, h);
console.log(`markdown: ${n} twins written`);

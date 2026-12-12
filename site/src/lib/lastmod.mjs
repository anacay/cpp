// One last-modified date per page URL (R15), shared by the sitemap, the
// JSON-LD, the visible "Updated" line and the Markdown twins, so every
// freshness signal for a page says the same day.
//  - Guide, case and note pages: the git date of their source file.
//  - Pages rendered from the seed paper: the current paper version's date.
//  - /questions/, the definition page and glossary terms: the last commit to
//    their own data file.
//  - Everything else (R17): the page's own source. A repository document
//    (/charter/ …) takes its Markdown file; an Astro page takes its own file
//    and the data files it imports. A page that renders the seed paper is
//    never dated before the current paper version. The shared layout and
//    lib/ code are left out, so a release doesn't re-date unchanged pages.
//    Only when no source file is found: the last commit to site/ or
//    body-of-knowledge/.
// Never the build clock. With no git, lookups return null and callers omit
// the date rather than invent one.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { DOCS } from './community.mjs';
import { guide } from './guide.mjs';
import { guideDates } from './dates.mjs';
import versions from '../data/versions.json';

// The last commit that touched the given paths (relative to site/, where the
// build runs), as YYYY-MM-DD. Scoped so a README edit never moves a page's date.
const _days = new Map();
const gitDay = (paths) => {
  const key = paths.join('|');
  if (!_days.has(key)) {
    let d = null;
    try { d = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...paths.map((x) => `:(literal)${x}`)], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() || null; } catch { d = null; }
    _days.set(key, d);
  }
  return _days.get(key);
};
// Pages whose words live in one data file take that file's date.
const OWN_SOURCES = [
  [(u) => u === '/questions/', ['src/data/questions.mjs', 'src/data/entity.mjs', 'src/pages/questions.astro']],
  [(u) => u === '/what-is-capacity-planning/', ['src/data/entity.mjs', 'src/data/questions.mjs', 'src/pages/what-is-capacity-planning.astro']],
  [(u) => /^\/glossary\/[^/]+\/$/.test(u), ['src/data/term-pages.mjs', 'src/pages/glossary/[term].astro']],
  // Index pages list guide pages, so a new or retitled page dates them too.
  [(u) => u === '/body-of-knowledge/', ['src/pages/body-of-knowledge.astro', 'src/data', '../body-of-knowledge/guide']],
  [(u) => u === '/notes/', ['src/pages/notes/index.astro', '../body-of-knowledge/guide']],
  [(u) => u === '/cases/', ['src/pages/cases/index.astro', '../body-of-knowledge/guide']],
  [(u) => u === '/publications/', ['src/pages/publications/index.astro', '../body-of-knowledge/guide']],
];
// Everything else: the site and the body of knowledge, not the whole repository.
const SITE_SOURCES = ['.', '../body-of-knowledge'];
export const PAPER_ROUTES = ['/paper/', '/summary/', '/abstract/', '/one-page/', '/worksheet/', '/public-record/', '/references/', '/visual-tour/'];
const paperDay = new Date(`${versions.versions[0].date} 12:00 UTC`).toISOString().slice(0, 10);

// The page's own source files, relative to site/ (R17).
// A page counts as rendering the paper only if it imports a function that puts
// paper text on the page, not just load() for the version or title.
const PAPER_RENDER = /import\s*\{[^}]*\b(renderBlocks|quote|renderFigure|glossary)\b[^}]*\}\s*from\s*'[^']*lib\/paper\.mjs'/;
const DOC_BY_URL = new Map(Object.entries(DOCS).map(([f, u]) => [u, f]));
const _own = new Map();
function ownSources(url) {
  if (_own.has(url)) return _own.get(url);
  let out = null;
  if (DOC_BY_URL.has(url)) out = { files: [`../${DOC_BY_URL.get(url)}`], paper: false };
  else {
    const seg = url.replace(/^\/|\/$/g, '');
    const parts = seg.split('/');
    const cands = seg === '' ? ['src/pages/index.astro']
      : parts.length === 1 ? [`src/pages/${seg}.astro`, `src/pages/${seg}/index.astro`]
      : parts.length === 2 && parts[0] === 'start' ? ['src/pages/start/[door].astro']
      : [];
    const page = cands.find((c) => fs.existsSync(c));
    if (page) {
      const src = fs.readFileSync(page, 'utf8');
      const files = [page];
      for (const m of src.matchAll(/from\s+'((?:\.\.\/)+data\/[^']+)'/g)) files.push(path.posix.join(path.posix.dirname(page), m[1]));
      out = { files: [...new Set(files)], paper: PAPER_RENDER.test(src) };
    }
  }
  _own.set(url, out);
  return out;
}

let _files;
const fileByUrl = () => (_files ??= new Map(guide().pages.map((p) => [p.url, p.file])));

// YYYY-MM-DD or null.
export function lastmodFor(url) {
  const f = fileByUrl().get(url);
  const d = f ? guideDates(f) : null;
  if (d) return d.last.slice(0, 10);
  if (PAPER_ROUTES.some((r) => url === r || (r === '/paper/' && url.startsWith(r)))) return paperDay;
  const own = OWN_SOURCES.find(([m]) => m(url));
  if (own) return gitDay(own[1]);
  const mine = ownSources(url);
  if (!mine) return gitDay(SITE_SOURCES);
  const day = gitDay(mine.files);
  if (!day) return gitDay(SITE_SOURCES);
  return mine.paper && paperDay > day ? paperDay : day;
}

// "19 November 2026", for people.
export const longDay = (day) => (day ? new Date(`${day}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : null);

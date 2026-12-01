// One last-modified date per page URL (R15), shared by the sitemap, the
// JSON-LD, the visible "Updated" line and the Markdown twins, so every
// freshness signal for a page says the same day.
//  - Guide, case and note pages: the git date of their source file.
//  - Pages rendered from the seed paper: the current paper version's date.
//  - /questions/, the definition page and glossary terms: the last commit to
//    their own data file.
//  - Everything else (home, /join/ …): the last commit to site/ or
//    body-of-knowledge/, since the shared layout and data they render change
//    with every release.
// Never the build clock. With no git, lookups return null and callers omit
// the date rather than invent one.
import { execFileSync } from 'node:child_process';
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
];
// Everything else: the site and the body of knowledge, not the whole repository.
const SITE_SOURCES = ['.', '../body-of-knowledge'];
export const PAPER_ROUTES = ['/paper/', '/summary/', '/abstract/', '/one-page/', '/worksheet/', '/public-record/', '/references/', '/visual-tour/'];
const paperDay = new Date(`${versions.versions[0].date} 12:00 UTC`).toISOString().slice(0, 10);

let _files;
const fileByUrl = () => (_files ??= new Map(guide().pages.map((p) => [p.url, p.file])));

// YYYY-MM-DD or null.
export function lastmodFor(url) {
  const f = fileByUrl().get(url);
  const d = f ? guideDates(f) : null;
  if (d) return d.last.slice(0, 10);
  if (PAPER_ROUTES.some((r) => url === r || (r === '/paper/' && url.startsWith(r)))) return paperDay;
  const own = OWN_SOURCES.find(([m]) => m(url));
  return gitDay(own ? own[1] : SITE_SOURCES);
}

// "19 November 2026", for people.
export const longDay = (day) => (day ? new Date(`${day}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : null);

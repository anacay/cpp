// One last-modified date per page URL (R15), shared by the sitemap, the
// JSON-LD, the visible "Updated" line and the Markdown twins, so every
// freshness signal for a page says the same day.
//  - Guide, case and note pages: the git date of their source file.
//  - Pages rendered from the seed paper: the current paper version's date.
//  - Everything else (home, /join/, /questions/ …): the date of the commit
//    being built, since the shared layout and data they render change with
//    every release.
// Never the build clock. With no git, lookups return null and callers omit
// the date rather than invent one.
import { execFileSync } from 'node:child_process';
import { guide } from './guide.mjs';
import { guideDates } from './dates.mjs';
import versions from '../data/versions.json';

const siteDate = (() => {
  try { return execFileSync('git', ['log', '-1', '--format=%cs'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() || null; } catch { return null; }
})();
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
  return siteDate;
}

// "19 November 2026", for people.
export const longDay = (day) => (day ? new Date(`${day}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : null);

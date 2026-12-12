// Publications (R21): per-publication details that don't belong in the
// Markdown front matter. Keyed by the guide file name.
//   number   the publication's number in the series
//   month    when it was first published, as printed on the page
//   card     the share card (1200 × 627) used for og:image, under public/
//   cardAlt  the card's alt text
//   pdf      the PDF copy under public/files/ (public/downloads/ is the paper's
//            and is cleared by sync-paper.mjs); the build fails if it is missing
//   version, published, keywords  shown on the page and in its metadata
//   caseUrl  the case the publication condenses
const PUBS = {
  'pub-short-for-everyone.md': {
    number: 1,
    month: 'December 2026',
    card: '/og/pub-1-short-for-everyone.jpg',
    cardAlt: 'CPP Publication 1, by Guillermo Martinez. Short for everyone: planning capacity through the memory shortage, 2027–28. When memory, flash and disk are short for every buyer, money buys a place in line, not supply. Ten findings for capacity planners, finance leads and engineers.',
    pdf: '/files/CPP_Publication_1_Short_for_everyone.pdf',
    version: '1.0',
    locked: '2026-12-13',   // the day this version was locked, printed on the badge
    published: '2026-12-11',
    keywords: ['capacity planning', 'memory shortage', 'DRAM', 'HBM', 'flash', 'infrastructure', 'cloud', 'AI labs'],
    caseUrl: '/cases/kuantillion-memory/',
  },
};

export function pubMeta(file) {
  const m = PUBS[file];
  if (!m) throw new Error(`publications.mjs: no entry for ${file}`);
  return m;
}
export const PUBLICATIONS = PUBS;

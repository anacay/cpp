// Publications (R21): per-publication details that don't belong in the
// Markdown front matter. Keyed by the guide file name.
//   number   the publication's number in the series
//   month    when it was first published, as printed on the page
//   card     the share card (1200 × 627) used for og:image, under public/
//   cardAlt  the card's alt text
//   pdf      the PDF copy under public/; linked only if the file exists
//   caseUrl  the case the publication condenses
const PUBS = {
  'pub-short-for-everyone.md': {
    number: 1,
    month: 'December 2026',
    card: '/og/pub-1-short-for-everyone.jpg',
    cardAlt: 'CPP Publication 1. Short for everyone: planning capacity through the memory shortage, 2027–28. When memory, flash and disk are short for every buyer, money buys a place in line, not supply.',
    pdf: '/downloads/CPP_Publication_1_Short_for_everyone.pdf',
    caseUrl: '/cases/kuantillion-memory/',
  },
};

export function pubMeta(file) {
  const m = PUBS[file];
  if (!m) throw new Error(`publications.mjs: no entry for ${file}`);
  return m;
}
export const PUBLICATIONS = PUBS;

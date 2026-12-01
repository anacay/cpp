# Release record: CPP R15

Easy to cite. R15 makes every page easy for search engines and AI assistants to find, trust and quote. Every page now states when it last changed, who wrote it, its licence and how to cite it, the same way for people and for machines. Every page also gets a clean Markdown copy that reading tools and AI assistants can take whole.

| | |
|---|---|
| Date | 1 December 2026 |
| Worker | `cpp-anacay` |
| Live version | `4fe8dcdc-a672-47ec-86e6-bc2e7c8b8e0b`, deployed 2026-12-01 from merge commit `60af7aa` |
| Previous version | R14, `b7273348-2961-4e69-be1f-67178036f868` |

## What changed

**A Markdown copy of every page**
- Each of the 96 indexable pages has a twin at `<page>/index.md`, for example `/questions/index.md`.
- Each twin opens with a short block: title, URL, description, author, last update, licence and the page's ready-made citation. The text follows, without navigation or styling.
- Pages point at their twin with `<link rel="alternate" type="text/markdown">`, and with a visible link under the page.
- Twins are `noindex` (`/*.md` in `_headers`) and stay out of the sitemap, so the HTML page remains the one search engines index and cite.
- Prefilled "new post" links are shortened in the twins to The Commons' address, to save readers' tokens.
- List items that hold a heading and a paragraph read "**Heading.** Body", and the paper's author's-note markers read "[note 8]", so no words run together.
- The twin's `author` is the one its citation line names.
- The twins are written by `site/scripts/markdown.mjs`, after the build, from the built pages. They can't disagree with the HTML.

**One date per page, everywhere**
- `site/src/lib/lastmod.mjs` gives each page one last-modified day:
  - guide, case and note pages: the git date of their source;
  - pages from the seed paper: the paper version's date;
  - /questions/, the definition page and glossary terms: the last commit to their own data file;
  - everything else: the last commit to `site/` or `body-of-knowledge/`, so a README edit never moves a page's date.
- The same day now appears in the sitemap `lastmod`, the JSON-LD `dateModified`, a visible "Updated" line, and the citation line. Before, citation lines used the paper date (10 October) while the sitemap said 19 November.

**Cite this page, and structured data, on every page**
- Every indexable page ends with "Cite this page" and "Updated …". The 53 pages that lacked a citation line now have one; pages that already had one keep theirs (no duplicates).
- Pages built from the seed paper (/paper/, /summary/, /one-page/ and the like) are cited as the paper, by its author: "Martinez, G. “The Coefficient Is an Agreement: Executive summary.” …". Other pages are cited as the practice's pages. Citation titles never carry the search-title suffix.
- Every page's JSON-LD states `dateModified`. Pages whose own structured data isn't a page (the home page's WebSite, glossary terms) also get the `#webpage` node.
- The 40 pages without structured data now carry a `WebPage`, with `AboutPage` for /about/ and `CollectionPage` for the case, note, start and glossary indexes. Each has `dateModified`, licence, author, publisher and `isPartOf` the site.
- The founder is one entity, `#founder`, declared on the home page. Every article's author points at it.

**llms.txt and robots.txt**
- **llms.txt:**
  - the Scope line now includes its question; it used to start with a bare "No.";
  - a new "How to cite" section covers the practice, the seed paper and single pages;
  - it notes that every page has a Markdown copy.
- **robots.txt:**
  - adds `Content-Signal: search=yes, ai-input=yes, ai-train=yes` (Cloudflare's content-signals policy);
  - adds a pointer to llms.txt;
  - still allows all crawlers.

**Checks**
- New check 12: every indexable page has a Markdown twin with title, URL and citation, with no words run together; a link to it; one "Updated" date; exactly one citation line; and JSON-LD.
- The `_headers` check allows `X-Robots-Tag` only under `/*.md`.

URLs are unchanged.

## Not in R15
- **A DOI for the seed paper** (Zenodo). It waits for the author-note decision. It is the largest remaining trust signal for AI assistants and Google Scholar.
- **`sameAs` links on the founder entity** (LinkedIn, ORCID): to be added once they are live and stable.
- **Serving Markdown on `Accept: text/markdown`** at the same URL: it needs either Cloudflare's Markdown for Agents (Pro plan) or a small Worker script. The `index.md` twins cover the need for now.

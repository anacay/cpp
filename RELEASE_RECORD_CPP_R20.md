# Release record: CPP R20

This release finishes the LLM and search optimization pass. The glossary term pages are linked from their concept pages and from each other. Guide, note and case pages carry fuller structured data with breadcrumbs. Each answer in llms-full.txt has its own Source line, and the feed lists guide pages. No authored content changes beyond link lines.

| | |
|---|---|
| Date | 3 December 2026 (4 December UTC) |
| Worker | `cpp-anacay` |
| Live version | `ede9c122-cf3f-41d5-b60b-596c4da27fb3`, deployed 2026-12-04 03:19 UTC from merge commit `1aa5147` |
| Previous version | R19, `498738b8-df24-4df8-8303-8a2cc9e33a1e` |
| Rollback | `npx wrangler versions deploy 498738b8-df24-4df8-8303-8a2cc9e33a1e@100%` |

## How it was made
- **Step 1, 3 December 2026:** these are the open items from the final end-to-end review's discoverability findings (S3, N1, N6, N7).

## Changes
- **Term pages:**
  - Nine concept and stage pages now end their "Where this comes from" with a line linking the glossary term pages for their terms. These are approval and allocation, buffers and reserves, commit points, demand and declarations, operating mechanisms, supply layers and lead times, the coefficient, three prices, and annual.
  - Each term page gains "Related terms", linking the other term pages with the same tag.
  - Every term page now has at least two inbound links besides the glossary.
- **Structured data:**
  - Guide, note and case pages' TechArticle gains `url`, `mainEntityOfPage`, `inLanguage`, `license` and `image`, and uses the page's `description` where it has one.
  - Each of these pages adds a BreadcrumbList.
- **llms-full.txt:** each answer has its own `Source:` line, to its anchor on /questions/.
- **feed.xml:** across guide pages now appear as "New guide page", dated from their first commit.

## Checks
- **Results:**
  - Build on `r20` and again on `main` after the merge: 105 HTML pages, all checks passed; 135 source links (128 full, 7 cases); clean working tree.
  - Built pages: the coefficient page links /glossary/coefficient/ (1); /guide/selling-capacity/ has a BreadcrumbList (1); llms-full.txt has 24 per-answer Source lines; feed.xml has 9 "New guide page" entries.
  - Live, after deploy: /glossary/commit-point/ has Related terms (1); /guide/selling-capacity/ has a BreadcrumbList (1); llms-full.txt has 24 per-answer Source lines; feed.xml has 9 "New guide page" entries; no X-Robots-Tag header.
  - IndexNow: HTTP 200, 101 URLs sent.

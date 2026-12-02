# Release record: CPP R16

The seed paper's version 7.9.1, the fixes from a ten-angle deep review on 1 December 2026, and checks that guard what they claim to. No new authored content.

| | |
|---|---|
| Date | 1 December 2026 (2 December UTC) |
| Worker | `cpp-anacay` |
| Live version | `82008074-0aba-4bbd-96fc-375c0c91ee77`, deployed 2026-12-02 02:25 UTC from merge commit `a6c0338` |
| Previous version | R15, `4fe8dcdc-a672-47ec-86e6-bc2e7c8b8e0b` |
| Rollback | `npx wrangler versions deploy 4fe8dcdc-a672-47ec-86e6-bc2e7c8b8e0b@100%` |

## What changed

**The seed paper, v7.9.1** (`06_WHITEPAPER/drafts/v7_9_1.md`; 211 checks pass)
- The disclaimer's note on cited works now reads "Some cited works are by authors at organizations where the author has worked", so it stays true over time.
- Reference [72] names both speakers on the earnings call, the CEO and the CFO. The lease quotes are the CFO's.
- The version line reads "Version 7.9.1 · December 2026".
- "What changed in this version" has a first row, "A lasting disclosure (v7.9.1)".
- Downloads are the `_v7_9_1` files. Old links (v7.6 to v7.9) redirect to them. The EPUB metadata says 7.9.1; it had said 7.7.
- /changes/ has a 7.9.1 row, and the feed has a 7.9.1 item; both match the paper.

**Markdown twins** (`site/scripts/markdown.mjs`)
- Glossary terms no longer run into their definitions; definition lists inside wrapper divs are read in order.
- Content inside a list that isn't a list item, such as the author's note in Section 8, is kept.
- Numbered lists respect their start number, and items that carry their own number don't get a second one.
- Download labels and breadcrumb separators are kept apart.
- Interface text is out: the comment help, the section stepper and the map strip.
- The script rewrites its `/*.md` header rule the same way however often it runs.

**Checks** (`site/scripts/check.mjs`, `sync-paper.mjs`)
- **Check 8:**
  - fails when the private term list is missing, unless `CPP_ALLOW_NO_TERM_LIST=1`;
  - scans alt text, JSON-LD, meta tags, the Markdown twins, the llms files and the feed;
  - reports private matches by file and line only.
- **New check 13:**
  - canonical and `og:url` are the page itself;
  - one date per page across the visible line, the JSON-LD, the sitemap and the twin;
  - each twin keeps at least 97% of its page's words, with no words run together;
  - noindex pages stay out of the sitemap and llms.txt, keep their meta tag and have no twin;
  - exactly one `/*.md` noindex rule;
  - redirect targets, the share image and every download's sha256 exist and match;
  - no shallow clone.
- **sync-paper:** fails when the paper folder is unreachable, unless `CPP_ALLOW_STALE_PAPER=1`. `downloads.json` carries each file's sha256.

**One author per page**
- **Pages with a named author** (paper, guide, cases, notes) cite "Martinez, G.". Their meta author, JSON-LD (`#founder`) and twin say the same.
- **Every other page** cites "The Capacity Planning Practice contributors", with `#practice` as the JSON-LD author.
- **Placement:** on guide and paper-section pages, the citation line now sits beside "Updated".

**Newcomers**
- **Home:**
  - the NDA rule, word for word, beside "No jobs, no recruiting, no selling";
  - doors for practicing planners and team leads;
  - AI and accelerator fleets linked;
  - the real button names.
- **"New here?":** the glossary, questions and definition pages now say what the practice is and link the doors.
- **The rules:** stated the same way (NDA, and no jobs, recruiting or selling) on the definition page and in the code of conduct.

**Repository and records**
- **Code of conduct and EDITORS.md:** one honest reporting route. The founder reads cpp@anacay.org, so a report about him goes to GitHub's "Report content". The two house rules are stated.
- **Contributor docs:** CONTRIBUTING, HOW_IT_GROWS, README, the seed README and site/README describe the real buttons ("Talk about this page", "Discuss this passage") and The Commons.
- **Release records:**
  - neutral wording;
  - every preview address and the old-commit table removed;
  - the section on an unreleased branch removed.

  The baseline tag keeps its name, because Case 3 cites it.
- **Version and date consistency:** the home edition line takes its month from the version history, /about/ and the charter no longer name an old version, and CITATION.cff has the v7.9.1 date and a `preferred-citation`.
- **llms.txt:** "It sells nothing." Noindex pages are no longer listed.
- **`_headers`:** day-long caching is scoped to the PDF and EPUB files.
- **Layout:** code blocks scroll inside their column, so /contributing/ no longer scrolls sideways on phones.
- **`wrangler.jsonc`:** no longer turns preview URLs on at every deploy. They are switched on in the dashboard for a review and off after the deploy.

## Not in R16
- **Case 3:** unchanged, by the founder's decision.
- **Page dates:** dates from each page's own source; R17.
- **llms-full.txt:** splitting it, with a source link per paper section; R17.
- **Phone layout:** figures, table scroll cues and the comment hint; R17.
- **New content** (GPU capacity planning, the job-title synonyms, capacity planning vs FinOps, deeper glossary terms, standalone answers): R17, by 9 December.
- **The GitHub Support purge and switching off old previews:** done by hand; see the runbook.

## Checks
- **Build:** `npm run build` at `a6c0338`: 100 HTML pages, 96 Markdown twins, dist 39.4 MB, all checks passed (1 to 13 and the extras).
  - 169 manifest blocks (108 text, 61 figure) across 24 pages; 10,209 internal links and images resolve.
  - Check 8: 26 private and 4 placeholder patterns on 205 files.
  - Check 13: 96 pages agree on canonical, `og:url` and date; twins lose at most 0.3% of a page's words (/glossary/).
  - Sitemap: 96 URLs; indexable, no `X-Robots-Tag`.
- **Live** (2 December): cpp.anacay.org returns 200, /paper/ reads "Version 7.9.1 · December 2026", the v7.9.1 PDF download returns 200, and `curl -sI https://cpp.anacay.org/ | grep -i x-robots` prints nothing.
- **Preview URLs off:** switched off in the dashboard after the deploy (Production and Preview toggles). The R16 and R15 version preview URLs and the workers.dev address all return 404 `error code: 1042`.

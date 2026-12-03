# Release record: CPP R17

Four guide pages on topics people search for: GPU and accelerator capacity planning, buying accelerator capacity, capacity planning and FinOps, and the other names for this work. Also: deeper glossary pages, standalone answers, and the phone and citation fixes held over from R16.

| | |
|---|---|
| Date | 3 December 2026 |
| Worker | `cpp-anacay` |
| Live version | `7009d0db-0e81-4950-baac-fb4d58b3e899`, deployed 2026-12-03 22:35 UTC from merge commit `8397143` |
| Previous version | R16.1, `01fa4b3b-f448-4094-a25b-c4791ecc5788` |
| Rollback | `npx wrangler versions deploy 01fa4b3b-f448-4094-a25b-c4791ecc5788@100%` |

## How it was made
- **Step 1, 2 December 2026:** first drafts of the new pages, the glossary pages and the answers.
- **Step 2, 2 December 2026:** review by five independent agents (facts and arithmetic, seed rules and voice, phone and technical, usefulness and discoverability, consistency with the seed paper and the site). Three research agents looked for newer public sources.
- **Step 3, 3 December 2026:** rework from the review and the research. Every new quote and figure was checked against its source. Items not taken up are tracked in `R17_NOT_IMPLEMENTED.md` (outside the repository).
- **Step 4, 3 December 2026:** an independent check by an agent that hadn't seen the work: no blockers; five should-fix items, all fixed.
- **Step 5, 3 December 2026:** the founder reviewed each item section by section and approved it. The FinOps page was revised once more, at his request.
- **Step 6, 3 December 2026:** a pre-deploy review of the whole release by a second model: no blockers; nine fixes and five nits applied.

## New authored content (from public sources; approved by the founder before release)
- **/guide/accelerators/: GPU and accelerator capacity planning.** Covers:
  - why GPU capacity feels different, with public figures on fleet use and idle time;
  - what stays the same, and what changes: the unit for each part of the plan, training against inference, the token as an uneven driver, demand as policy, topology as a shape, goodput, and fleets as vintages;
  - an invented worked example, per second, with named buffers;
  - what to do first, and open questions.

  It notes that the cause of stranded chips reported in the seed paper's reference [103] has been overtaken by a 2026 study. Draws on Sections 4, 5, 6, 11 and 13 of the seed paper and dated public sources.
- **/guide/buying-accelerators/: Buying accelerator capacity (new).** Covers:
  - the lanes (owned, reserved, on-demand, spot or flexible) and token tiers;
  - why a quota, a commitment discount and a reservation are three different things, in the providers' own words;
  - reservation terms as commit points, rising rents, slipping rented supply, own or rent, power lanes, and who gets scarce accelerators.
- **/guide/finops/: Capacity planning and FinOps.** How the two differ, whether capacity planning is part of FinOps, where they meet and pull apart, and one way to split the work using the seed paper's owners. It also reads the seed's Section 7 overrun both ways, translates six FinOps measures, applies the Framework's 9-month break-even test, and gives a handover calendar. Consistent with /related-work/#cpp-and-finops.
- **/guide/names/: Other names for infrastructure capacity planning.** Maps 18 names to the parts of the discipline they cover, with public writing that uses each.
- **Glossary term pages (10):** each gains:
  - an invented, labeled example, rewritten to match the seed paper's own numbers (commit point, coefficient);
  - the formula where there is one;
  - "What … is not";
  - "What other fields call it", with sources.
- **/questions/:**
  - every answer restates its subject in the first sentence;
  - new questions on other names, FinOps, forecasting GPU demand, reserving or on-demand, idle GPUs and planning for agents.

- **/notes/buildings-at-ai-density/:** a new section, "What's changed since October", covers three public 2026 findings: watts per chip as a policy, the curtailment floor on flexible power, and stranding down to chip models. The provenance line now says the first author extended the note once, in December 2026, from public sources only. The note was never on the frozen list.

## Links
- **Buying page:** links to the buildings note.
- **Home:** the Settings card links to settings, the GPU page and buying accelerator capacity.
- **Doors:** the program-manager and chip-expert doors start with the GPU page.
- **Elsewhere:** the concept pages, settings, the buildings note, the definition page and the questions link to the new pages.

## Signals and layout
- **Page dates:**
  - each page is dated from its own source: a repository document from its Markdown file; an Astro page from its own file and the data files it imports;
  - the index pages (/body-of-knowledge/, /notes/, /cases/) also date from the guide folder they list;
  - a page that puts paper text on the page is never dated before the paper version; pages that only read the version number are not;
  - the shared layout no longer re-dates every page at each release.
- **llms-full.txt:**
  - every guide page and paper section carries a `Source:` URL to its page and anchor;
  - the case studies moved to /llms-cases.txt;
  - llms-full.txt is about 554,000 characters, down from 959,169.
- **Phones:**
  - paper figures scroll sideways, with a cue, instead of shrinking;
  - wide tables show edge shadows when they scroll;
  - the home page no longer scrolls sideways at 390 px;
  - the comment tip leaves the footer clear and comes first in keyboard order.

## Checks
- **Extras check:** requires /llms-cases.txt.
- **New:** every `Source:` line in the llms files must be well formed, on this site, and resolve to a page and anchor. There must be at least one per guide page. Every on-site link in llms.txt must be published.
- **Glossary:** outbound source links on term pages sit in cited-source blocks.
- **Results:**
  - **Build:** `npm run build` on r17 and again on merged main: 104 HTML pages, dist 39.7 MB, all checks passed; llms files: 110 source links (103 full, 7 cases); `git status --porcelain` empty.
  - **Preview skipped at the founder's request:** version URLs stayed off; no iPhone preview check. `wrangler triggers deploy` applied the custom domain `cpp.anacay.org`.
  - **IndexNow:** HTTP 200, 100 URLs sent.
  - **Live:** /guide/buying-accelerators/ returns 200; /glossary/commit-point/ has "What other fields call it" (1 match); /llms-cases.txt returns 200; /llms-full.txt has "Part 4" (1 match); no `X-Robots-Tag` on /guide/accelerators/. No rollback needed.

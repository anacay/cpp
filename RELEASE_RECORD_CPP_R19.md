# Release record: CPP R19

A new page on planning capacity you sell. It turns the guide around for cloud and GPU providers. A table also reads common planning measures beside the mechanism each one tests.

| | |
|---|---|
| Date | 3 December 2026 (4 December UTC) |
| Worker | `cpp-anacay` |
| Live version | `498738b8-df24-4df8-8303-8a2cc9e33a1e`, deployed 2026-12-04 02:26 UTC from merge commit `9e21106` |
| Previous version | R18, `2fee7cfa-d0c3-408e-b9af-f95b189c5af2` |
| Rollback | `npx wrangler versions deploy 2fee7cfa-d0c3-408e-b9af-f95b189c5af2@100%` |

## How it was made
- **Step 1, 3 December 2026:** drafts written from the seed paper and its own references, with every new idea marked [argued]. The page adds no new outside sources.
- **Step 2, 3 December 2026:** an independent review: no blockers; six fixes and five nits applied, and the seed's *uncommitted* class added to the seller's checklist.
- **Step 3, 3 December 2026:** the founder reviewed both items and approved them.
- **Step 4, 3 December 2026:** a final end-to-end review of the whole site by a second model, with five agents, one of them for consistency only. It found no error that would mislead a reader. Its content fixes are in this release; see below.

## New authored content (from the seed paper; approved by the founder before release)
- **/guide/selling-capacity/: Planning capacity you sell (new).** It covers:
  - committed demand and the pipeline;
  - the pipeline as a declaration register;
  - supply terms that outlast customer terms;
  - sellable capacity by shape, site and month;
  - oversubscription as a declared firmness class;
  - ramps, take-or-pay floors, renewals and expiries;
  - a seller's checklist before signing, including the *uncommitted* class;
  - who gets capacity when it's short.
- **/guide/concepts/operating-mechanisms/:** "In the words dashboards use", a table that pairs common measures with the mechanism each one tests.
- **/questions/:** two new questions, "How do cloud and GPU providers plan the capacity they sell?" and "How do you measure whether capacity planning is working?"
- **Links:** the buying page's checklist and the settings page now point to the new page.

## Site-wide fixes from the end-to-end review
- **Facts:**
  - the GPU page pins the Copilot trace to version 1;
  - Gartner's condition is stated as theirs: AI revenue falling short;
  - Nebius extended "servers and network equipment";
  - the FinOps data center baseline is from a year earlier;
  - Capelin is marked as a preprint;
  - CMG's roots are given as 1971 everywhere.
- **Consistency:**
  - the finance door gives the rate to the service owner, with finance;
  - the power hint keeps the seed's hedge;
  - the principles page's coefficient example now has resource per unit of driver;
  - the unused line is read as the idle remainder of practical capacity, as in the seed, on the FinOps and operating-mechanisms pages and in one answer;
  - the bridge glossary entry points to approval and allocation;
  - "the week after launch" is now "post-launch".
- **Doors:**
  - the finance door links the FinOps page;
  - the chip-expert and program-manager doors link buying accelerator capacity;
  - the supply door points to "From delivered to live" and the S&OP mapping;
  - the practicing door adds the weekly page;
  - the start page points sellers and readers who use other names to their pages;
  - reading times are updated for the pages that grew.
- **Found and cited:**
  - the paper's version is "v7.9.1" in llms.txt and the chapters' structured data;
  - llms.txt lists the hub pages;
  - the two appendices and Section 5 have whole meta descriptions.
- **Repo:**
  - `_SPEC.md` gains the `seoTitle`, `description`, `case` and `note` fields and the rules on sources, the frozen cases (the founder's decision of 3 December), words, frozen pages and adding a page;
  - `README.md` describes the current guide;
  - `OPERATIONS.md` says the site is open to search engines and that the LinkedIn group isn't used.

## Checks
- **Results:**
  - **Build:** `npm run build` on r19 and again on merged main: 105 HTML pages, dist 39.8 MB, all checks passed; `git status --porcelain` empty. /guide/selling-capacity/ built; "In the words dashboards use" on /guide/concepts/operating-mechanisms/ (1); "v7.9.1 draft" in llms.txt (0); /guide/finops/ linked from /start/finance/ (1); "Appendix A of The Coefficient" on /worksheet/ (1).
  - **No preview step:** version URLs stay off. `wrangler triggers deploy` applied the custom domain `cpp.anacay.org`.
  - **IndexNow:** HTTP 200, 101 URLs sent.
  - **Live:** /guide/selling-capacity/ returns 200; /llms.txt has no "v7.9.1 draft" (0) and lists selling-capacity (1); /start/finance/ links /guide/finops/ (1); no `X-Robots-Tag` on /guide/selling-capacity/. No rollback needed.

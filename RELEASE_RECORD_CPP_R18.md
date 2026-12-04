# Release record: CPP R18

Five additions to the guide's practical coverage, built from the seed paper and public sources. They cover capacity states, sales and operations planning, the weekly reconciliation, qualifying capacity before signing, and the gates from delivered to live.

| | |
|---|---|
| Date | 3 December 2026 (4 December UTC) |
| Worker | `cpp-anacay` |
| Live version | `2fee7cfa-d0c3-408e-b9af-f95b189c5af2`, deployed 2026-12-04 01:07 UTC from merge commit `13bb172` |
| Previous version | R17, `7009d0db-0e81-4950-baac-fb4d58b3e899` |
| Rollback | `npx wrangler versions deploy 7009d0db-0e81-4950-baac-fb4d58b3e899@100%` |

## How it was made
- **Step 1, 3 December 2026:** a review of where the guide's practical coverage was thin.
- **Step 2, 3 December 2026:** drafts written from the seed paper and public sources, with every new idea marked [argued].
- **Step 3, 3 December 2026:** an independent review: no blockers; seven fixes and seven nits applied.
- **Step 4, 3 December 2026:** the founder reviewed each item and approved it. At his request, the turn-up section was rewritten from a public provider account, with six gates and a weekly count by gate.
- **Step 5, 3 December 2026:** a pre-deploy review by a second model: no blockers; four fixes and four nits applied.

## New authored content (from public sources; approved by the founder before release)
- **/guide/concepts/approval-and-allocation/:** a new section, "Forecast, plan, approval and allocation". It places the four records side by side, each with its owner, and lists the states capacity moves through.
- **/questions/:** a new question, "What is the difference between a forecast, a plan and an allocation?"
- **Glossary:** a new practice term, "Plan of record".
- **/guide/names/:** two new rows, for S&OP and IBP, and for S&OE. A new section, "If you come from supply chain", maps the five S&OP steps to this practice.
- **/guide/weekly/:** a new step, "Reconcile the plan with what is running", covering stale allocations, use nobody recorded and supply that moved.
- **/guide/buying-accelerators/:** a new section, "Before you sign: qualify the capacity", an eight-line checklist.
- **/guide/concepts/supply-layers-and-lead-times/:** a new section, "From delivered to live", covering the steps of turn-up, six gates from site ready to live, a weekly count by gate, and what acceptance shows.
- **/guide/finops/:** an invented example of one quarterly handover.
- **/guide/settings/:** a pointer to the 2026 update of reference [103].

## Checks
- **Results:**
  - **Build:** `npm run build` on r18 and again on merged main: 104 HTML pages, dist 39.8 MB, all checks passed; `git status --porcelain` empty. The new anchors (forecast-plan-approval-and-allocation, if-you-come-from-supply-chain, before-you-sign-qualify-the-capacity, from-delivered-to-live), "Reconcile the plan with what is running" on /guide/weekly/ and "Plan of record" in llms-full.txt each found once.
  - **No preview step:** version URLs stay off. `wrangler triggers deploy` applied the custom domain `cpp.anacay.org`.
  - **IndexNow:** HTTP 200, 100 URLs sent.
  - **Live:** /guide/concepts/approval-and-allocation/ carries forecast-plan-approval-and-allocation (1 match); /guide/concepts/supply-layers-and-lead-times/ carries from-delivered-to-live (1); /guide/names/ carries if-you-come-from-supply-chain (2); /llms-full.txt has "Plan of record" (1); no `X-Robots-Tag` on /guide/weekly/. No rollback needed.

# Release record: CPP R21

A new case, Case 4: Kuantillion Cloud in a memory shortage. The fictional hyperscaler of Case 3, built as a composite from public provider statements of 2025–26, faces two years of memory shortage, 2027–28, with a frontier lab, Velloran Labs, as its largest AI customer. A case page sets out the situation; a strategy page shows how the practice solves it from both seats; a third page reads it from inside the lab. The release also starts a new series, CPP Publications: Publication 1, "Short for everyone", condenses Case 4 into one read meant for sharing. Two guide pages and the Cases page link to it.

| | |
|---|---|
| Date | (fill in at deploy) |
| Worker | `cpp-anacay` |
| Live version | (fill in at deploy), from merge commit (fill in) |
| Previous version | R20, `ede9c122-cf3f-41d5-b60b-596c4da27fb3` |
| Rollback | `npx wrangler versions deploy ede9c122-cf3f-41d5-b60b-596c4da27fb3@100%` |

## How it was made
- **Step 1, 9–10 December 2026:** drafted from the seed paper (v7.9.1) and public sources, at the founder's direction, section by section. Every idea of the page's own is marked [argued]; invented figures are labelled illustrative.
- **Step 2, 10 December 2026:** three independent end-to-end reviews by a second model. All blockers fixed.
- **Step 3, 10–11 December 2026:** the founder steered further sections (forecasting, safeguards, regressions, internal service levels, isolation, pooling, degradation, APIs, Case 2) and a credit pass, including the full text of the SRE book's second edition, chapter 15, read by the founder and checked quote by quote.
- **Step 4, 11 December 2026:** a fourth review (4 blockers, 31 should-fix), a fifth, pre-lock review (2 blockers, 22 should-fix), a sixth, final review of the note (2 blockers, 11 should-fix), and a seventh review of the Case 4 recast with fresh research (3 blockers, 14 should-fix, 5 additions taken now: the lab's worked numbers, where the two seats collide, what paying more buys, budgets raised for memory, and moves sorted by regret). All blockers and should-fix items applied, except two left on purpose and recorded in the reviews. Most nice-to-have items were taken; regrouping the sources list was left for later. Then an eighth pass, on flash only, with fresh research: 29 dated findings, eleven angles worked from Kuantillion's 2027–28, 8 stale or wrong lines found, and 30 edits proposed. Of those, 29 were applied: 21 on the strategy page and 8 on the case page. One was dropped, and two lines were reworded, because their figures came from second-hand summaries. It added a new section, "Flash in 2027–28: the same problems, harder", with a worked flash ledger for one quarter, and nine new sources. Seven of the 8 stale lines were fixed; the eighth keeps its dated May 2026 figure. Then a ninth pass, from inside the lab, with fresh research: 27 dated findings, ten angles worked from Velloran's 2027–28, and 21 edits proposed. It added a third page, "The lab's seat", read from three chairs: the capacity planner, the finance lead and the engineers. It carries a worked 2027 at 100%, 85% and 70% delivery, which agrees with the strategy page's numbers. One edit was dropped, and the filing's own wording was cut, because three paraphrases and one figure couldn't be confirmed at the source; the lab facts rest on press reporting of the filing.
- **Step 4, continued, 11 December 2026:** an eleventh pass read all four pages in published order, with AI readers in eleven seats: cloud capacity planner, cloud engineering executive, supply and procurement, fleet operations, service owner, lab capacity planner, finance (cloud and lab), engineer and SRE, smaller buyers, market analyst, and a newcomer with an editor. One blocker (a stale "eight collisions" count) and about 215 smaller fixes were merged and applied; fixes resting on wording not checked at the source were held. Then a twelfth pass asked how to engineer out of the shortage, by quarter, with fresh research, and was questioned on stacking, reliability, thresholds, its own overshoot and the lab's lever order before its edits were applied: a new strategy-page section, "Engineering out of it, by quarter", and short additions to the other three pages.
- **Step 4, final, 11 December 2026:** a thirteenth pass wove four layers through the read in parallel: the people under pressure ("The people who carry it"), the market and its game ("The game underneath"), running it as a program ("Running the response as a program") and the executive's order ("Leading through it"), about 82 edits. A fourteenth pass gave the set a visual language and ten figures. A fifteenth, independent pass verified quotations (all SRE-chapter and seed-paper quotes by script; about 150 more at 84 web sources), recomputed every number, checked figures and counts, and fixed LLM and SEO details: 23 fixes, no blockers, including Markdown twins that had dropped the brackets from evidence labels.
- **Step 4, rendered, 12 December 2026:** a sixteenth pass reviewed the built site as rendered, in six journeys on phone and laptop (LinkedIn arrival, newcomer, executive, planner and engineer, lab reader and deep search arrival, visual design). About 52 fixes landed, including a dashboard list that had rendered as run-on text. In round 2 every journey was approved on both devices, with 346 links and none broken. A seventeenth pass read the pages as an AI assistant would: 40 test prompts over 1,258 passages. It added context, fiction and citation lines to the Markdown twins and llms files, plus citation meta on the case pages. Passages naming the fictional companies without a fiction label fell from 97 of 175 to 34 of 594.
- **Step 5:** founder approval of Case 4 — (fill in date when given).

## New authored content (from the seed paper and public sources)
- **/cases/kuantillion-memory/: Case 4, Kuantillion Cloud in a memory shortage (new case page).** The situation, with sources labeled; the answer in brief; why it is hard; exercises, including one from the lab's seat and one on flash. The answer in brief has nine items; the ninth gives flash its own ledger.
- **/cases/kuantillion-memory-practice/: how the practice solves it (new strategy page).** Begun as a working note and recast as Case 4 on 11 December. About 52,000 words in five parts:
  - the problem: why a memory shortage differs from a GPU shortage, the public record, the scenario, what changes in the numbers, and supply that won't stretch or swap;
  - the response: re-baseline the plan and re-check its safeguards; five moves; tools 1–13 that make efficiency the real supply; Service X through 2027; what each lever risks and an attack in a crunch; degrading on purpose; questioning the organic plan; forecasting organic memory from its driver; the work on the floor; reusing old memory behind CXL; what carries over from Case 3, and the two shortages run together; flash in 2027–28 (the public record on flash, two classes and three budgets, a worked flash ledger and its lever ladder, endurance, who runs out first, supply and qualification, which levers cancel, and what holds if flash loosens); a 30-day calendar;
  - where you sit: inside Kuantillion, and Velloran Labs' side of the contract; smaller buyers; Case 2 (a streaming service) in this shortage; APIs in a shortage;
  - running it: a fifteen-line weekly dashboard and failure modes;
  - looking ahead: earlier shortages, how it ends, and what AI and automation can change.
- **Credit:** "On whose work this builds" names the SRE books' editors and chapter authors (all fifteen authors of the second edition's capacity planning chapter), the cluster-management teams whose papers are used, and the classics of operations research and forecasting.

- **/cases/kuantillion-memory-lab/: the lab's seat (new page, Case 4.2).** Velloran Labs from three chairs. The planner: a unit for each part of the plan, a delivery range by quarter, and a dated range for the training run. Finance: commitments by trigger, 2027 at three fills, cost per token, and the board's question. Engineering: training on 70%, less memory on each chip, serving levers sorted by what they spend, a floor for research, and flash. Then seven contract terms, the provider as investor and rival, other clouds, and three objections. About 3,900 words, with its own sources.

- **/publications/short-for-everyone/: CPP Publication 1, version 1.0 (new).** About 6,400 words, checked by a tenth review (3 accuracy blockers, 2 build blockers, all fixed): ten findings, the public record, why a memory shortage differs, the five moves, who goes short, degrading on purpose, flash, the lab's seat, deciding under uncertainty, what to do first, and where the evidence runs out. A section for buyers who aren't the largest, and five decisions for a leader. Its own share card, a PDF copy at /files/ with bookmarks, Report JSON-LD and citation meta tags. The case page and the lab page now say customers can cut their use "with little notice", as the source does, not "leave in months".
- **/publications/: the series index (new).**

## Other changes
- `stage-weekly.md` and `buying-accelerators.md`: one link line each to Case 4.
- `cases.md`: a Case 4 section.
- `site/src/data/room.mjs`: path tag; `site/src/components/CaseBar.astro`: Case 4 tagline, and a "Lab’s seat" label for case pages ending in -lab.
- `cases.md`: a third link under Case 4, to the lab's seat, and a fourth, to Publication 1.
- A new page kind, `publication` (`pub-*.md` → `/publications/<slug>/`), in `site/src/lib/guide.mjs`; its route, index and `site/src/data/publications.mjs`; `routes.mjs`, `lastmod.mjs`, the feed and llms.txt list it; the guide route skips it.
- `Base.astro`: an optional per-page share card (`ogImage`, `ogImageAlt`) and `twitter:image`. Every other page keeps the site card.
- Home page: a one-line feature for Publication 1 under the hero.
- `Cite.astro`: an optional sources link. `check.mjs`: each publication PDF must be in dist and must not link to localhost. Publication PDFs live in `public/files/`, because `sync-paper.mjs` clears `public/downloads/` of anything that isn't the paper's.

## Rules kept
- Public sources only; company practices are described only as published, in the past tense where the source is a paper.
- The resource pooling system in the SRE chapter is credited, not named. No internal program, exercise or chip names.
- The case page paraphrases; it quotes no single company's material.
- No employer named as the author's. No confidential figures. Case 3 and "Second lives" unchanged; Case 2 quoted only.

## Checks
- **Before deploy (cloud session, branch `r21`):** 110 HTML pages, all checks passed; phone width 390 and desktop 1280 with no horizontal scroll and no console errors.
- **Results:** (fill in: build on `r21` and on `main` after merge; live checks; IndexNow.)

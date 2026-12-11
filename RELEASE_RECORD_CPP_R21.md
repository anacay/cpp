# Release record: CPP R21

A new working note, "A memory shortage, 2027–28". It is an invented scenario built on the public record of late 2026: memory stays short for every buyer for two years, with flash and disk tight too. It shows how a fleet re-baselines, re-checks its safeguards, and runs five moves, thirteen tools and planned degradation to get more from the memory it already owns. Two guide pages gain a link to it.

| | |
|---|---|
| Date | (fill in at deploy) |
| Worker | `cpp-anacay` |
| Live version | (fill in at deploy), from merge commit (fill in) |
| Previous version | R20, `ede9c122-cf3f-41d5-b60b-596c4da27fb3` |
| Rollback | `npx wrangler versions deploy ede9c122-cf3f-41d5-b60b-596c4da27fb3@100%` |

## How it was made
- **Step 1, 9–10 December 2026:** drafted from the seed paper (v7.9.1) and public sources, at the founder's direction, section by section. Every idea of the note's own is marked [argued]; invented figures are labelled illustrative.
- **Step 2, 10 December 2026:** three independent end-to-end reviews by a second model. All blockers fixed.
- **Step 3, 10–11 December 2026:** the founder steered further sections (forecasting, safeguards, regressions, internal service levels, isolation, pooling, degradation, APIs, Case 2) and a credit pass, including the full text of the SRE book's second edition, chapter 15, read by the founder and checked quote by quote.
- **Step 4, 11 December 2026:** a fourth review (4 blockers, 31 should-fix), a fifth, pre-lock review (2 blockers, 22 should-fix), and a sixth, final review (2 blockers, 11 should-fix). All blockers and should-fix items applied, except two left on purpose and recorded in the reviews. Most nice-to-have items were taken; regrouping the sources list was left for later.
- **Step 5:** founder approval of v14 (final release candidate) — (fill in date when given).

## New authored content (from the seed paper and public sources)
- **/notes/memory-shortage/: A memory shortage, 2027–28 (new working note).** About 47,000 words in five parts:
  - the problem: why a memory shortage differs from a GPU shortage, the public record, the scenario, what changes in the numbers, and supply that won't stretch or swap;
  - the response: re-baseline the plan and re-check its safeguards; five moves; tools 1–13 that make efficiency the real supply; Service X through 2027; what each lever risks and an attack in a crunch; degrading on purpose; questioning the organic plan; forecasting organic memory from its driver; the work on the floor; reusing old memory behind CXL; what carries over from Case 3, and the two shortages run together; a 30-day calendar;
  - where you sit: inside a company that sells cloud and builds AI; smaller buyers; Case 2 (a streaming service) in this shortage; APIs in a shortage;
  - running it: a fifteen-line weekly dashboard and failure modes;
  - looking ahead: earlier shortages, how it ends, and what AI and automation can change.
- **Credit:** "On whose work this builds" names the SRE books' editors and chapter authors (all fifteen authors of the second edition's capacity planning chapter), the cluster-management teams whose papers are used, and the classics of operations research and forecasting.

## Other changes
- `stage-weekly.md` and `buying-accelerators.md`: one link line each to the new note.
- `site/src/data/room.mjs`: path tag for the new note.

## Rules kept
- Public sources only; company practices are described only as published, in the past tense where the source is a paper.
- The resource pooling system in the SRE chapter is credited, not named. No internal program, exercise or chip names.
- No employer named as the author's. No confidential figures. Case 3 and "Second lives" unchanged; Case 2 quoted only.

## Checks
- **Before deploy (cloud session, branch `r21`):** 106 HTML pages, all checks passed; phone width 390 and desktop 1280 with no horizontal scroll and no console errors.
- **Results:** (fill in: build on `r21` and on `main` after merge; live checks; IndexNow.)

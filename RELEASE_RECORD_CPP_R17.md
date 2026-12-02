# Release record: CPP R17

New guide pages on the topics people search for (GPU and accelerator capacity planning, the other names for this work, capacity planning and FinOps), deeper glossary pages, standalone answers, and the phone and citation fixes held over from R16.

| | |
|---|---|
| Date | (fill in at deploy) |
| Worker | `cpp-anacay` |
| Live version | (fill in at deploy) |
| Previous version | R16.1, `01fa4b3b-f448-4094-a25b-c4791ecc5788` |
| Rollback | `npx wrangler versions deploy 01fa4b3b-f448-4094-a25b-c4791ecc5788@100%` |

## New authored content (written 2 December 2026, from public sources; approved by the founder before release)
- **/guide/accelerators/: GPU and accelerator capacity planning.** Covers:
  - why accelerators feel different;
  - what stays the same and what moves: the unit per layer, training against inference, the token as a driver, demand as policy, topology as a shape, goodput, and buying lanes;
  - an invented worked example;
  - what to do first, and open questions.

  Draws on Sections 5, 6, 8, 11 and 13 of the seed paper and six public sources.
- **/guide/names/: Other names for this work.** Maps GPU, data center, space and power, compute, fleet, capacity delivery, demand planning, capacity engineering, capacity management, resource management and FinOps to the parts of the discipline they cover.
- **/guide/finops/: Capacity planning and FinOps.** How the two differ, where they overlap and pull apart, and one way to split the work. Consistent with /related-work/#cpp-and-finops.
- **Glossary term pages (10):** each gains an invented example, the formula where there is one, and "What it is not".
- **/questions/:**
  - every answer restates its subject in the first sentence;
  - new questions on other names, and on forecasting GPU demand for inference.

## Links
- **Home:** "GPU and accelerator fleets" now goes to the new page.
- **Doors:** the program-manager and chip-expert doors start with it.
- **Elsewhere:** the "in your words" hints, the definition page and the questions point to it, and settings links to it.

## Signals and layout
- **Page dates:**
  - each page is dated from its own source: a repository document from its Markdown file; an Astro page from its own file and the data files it imports;
  - a page that renders the paper is never dated before the paper version;
  - the shared layout no longer re-dates every page at each release.
- **llms-full.txt:**
  - every paper heading carries a `Source:` URL to its page and anchor;
  - the case studies moved to /llms-cases.txt;
  - llms-full.txt is about 520,000 characters, down from 983,000.
- **Phones:**
  - paper figures scroll sideways, with a cue, instead of shrinking;
  - wide tables show edge shadows when they scroll;
  - the comment tip leaves the footer clear and comes first in keyboard order.

## Checks
- **Check 12:** requires /llms-cases.txt.
- **New:** every `Source:` URL in the llms files resolves to a page and anchor.
- **Results:** (fill in at deploy).

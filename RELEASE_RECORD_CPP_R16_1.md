# Release record: CPP R16.1

The seed paper's DOI and the founder's ORCID iD, wired in. No new authored content.

| | |
|---|---|
| Date | 2 December 2026 |
| Worker | `cpp-anacay` |
| Live version | `01fa4b3b-f448-4094-a25b-c4791ecc5788`, deployed 2026-12-02 18:22 UTC from merge commit `a2a8f1b` |
| Previous version | R16, `82008074-0aba-4bbd-96fc-375c0c91ee77` |
| Rollback | `npx wrangler versions deploy 82008074-0aba-4bbd-96fc-375c0c91ee77@100%` |

## What changed
- **`site/paper.config.json`:**
  - `site.paperDoi` is `10.5281/zenodo.24757463`, the Zenodo DOI for all versions, which always resolves to the latest.
  - `site.founder.orcid` is `0009-0001-7736-553X`.
- **/paper/:** these turn on from the config, as built in R16:
  - the `citation_doi` meta tag;
  - the ScholarlyArticle's `identifier` and `sameAs`;
  - the DOI at the end of the cite line and in the Markdown twin.
- **Home page JSON-LD:** the `#founder` Person has `sameAs` set to the ORCID record.
- **llms.txt:** the paper citation uses the DOI.
- **/about/:** the founder line links the ORCID iD, and a "Seed paper DOI" row is added.
- **/downloads/:** one line saying the paper is also archived on Zenodo, with the DOI.
- **CITATION.cff:**
  - ORCID on the author;
  - `preferred-citation` gets `doi` (all versions) and an `identifiers` entry for the v7.9.1 DOI, `10.5281/zenodo.24757464`.
- **Check 3:** allows exactly two outbound links on any page: the DOI link and the ORCID link. It allows nothing else on doi.org or orcid.org.

## Zenodo record
- https://zenodo.org/records/24757464: Report, CC BY-SA 4.0, version 7.9.1, file sha256 `f9de12dc…`. It is identical to the site's PDF download.

## Checks
- **Build:** `npm run build` on `r16-1-doi` (`14481d2`) and again on `main` after the merge (`a2a8f1b`): 100 HTML pages, 96 Markdown twins, 96 sitemap URLs, dist 39.4 MB, all checks passed (1 to 13 and the extras). Check 3 notes "3 links to the paper's DOI and the founder's ORCID record". `git status --porcelain` printed nothing after each build.
- **Built output:** /paper/ `citation_doi` is `10.5281/zenodo.24757463`; the home page carries `orcid.org/0009-0001-7736-553X`; the DOI link appears once on /about/ and once on /downloads/.
- **No preview step:** version URLs stay off. `wrangler triggers deploy` applied the custom domain `cpp.anacay.org`.
- **IndexNow:** HTTP 200, 96 URLs sent.
- **Live:** /paper/ `citation_doi` is `10.5281/zenodo.24757463`; no `X-Robots-Tag` on /paper/; /about/ carries the ORCID iD (1 match). The R16.1 version preview URL and the workers.dev address both return 404 `error code: 1042`. No rollback needed.

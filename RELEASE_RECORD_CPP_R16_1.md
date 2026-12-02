# Release record: CPP R16.1

The seed paper's DOI and the founder's ORCID iD, wired in. No new authored content.

| | |
|---|---|
| Date | (fill in at deploy) |
| Worker | `cpp-anacay` |
| Live version | (fill in at deploy) |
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
(fill in at deploy)

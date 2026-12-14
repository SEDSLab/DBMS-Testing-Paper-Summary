# DBMS Testing Paper Summary

**English** · [简体中文](README.zh-CN.md)　|　[Browse the online library](https://sedslab.github.io/DBMS-Testing-Paper-Summary/)

Explore research on testing database management systems (DBMSs). The library covers **CCF-A conferences and journals** and lists **arXiv preprints** separately. To browse offline, download the repository and open `DMBS testing website/index.html` in a browser.

- **Find papers.** Search titles, abstracts, authors, topics, or DOIs. Combine a year in the chart with a publication type, venue, or research topic. Choose **By venue** to group the results.
- **Read an abstract.** Click a paper title, the blank area of its card, or **Abstract**. Click again to collapse it. Saved abstracts are available offline. **Abstract pending** means the library has yet to obtain an abstract.
- **Check the source.** Follow **Abstract source** to see where the text came from. **Paper** or **Accepted** opens the paper or the conference listing.

[Collection and coverage guide (Chinese)](CRAWLING.md) · [Catalog](DMBS%20testing%20website/data/papers.js) · [Conference sources](DMBS%20testing%20website/scripts/conferences.json) · [CCF-A venue list](DMBS%20testing%20website/scripts/venues.json) · [Weekly workflow](.github/workflows/pages.yml)

## How the library finds papers

A conference may announce accepted papers before they appear in DBLP, which [indexes proceedings and journal volumes in batches](https://dblp.org/faq/Should%2BI%2Bnotify%2Bdblp%2Bwhenever%2BI%2Bpublish%2Ba%2Bnew%2Bpaper.html). The weekly update checks conference websites first and uses DBLP for historical coverage and publication details.

1. **Read official announcements.** The [conference collectors](DMBS%20testing%20website/scripts/official.py) read accepted-paper lists, research tracks, technical programs, and official PVLDB volumes. They check the previous, current, and next conference years, starting with 2026. The first run covered 2026 and 2027. Each parser targets specific sections. Empty lists, changed layouts, redirects to another year, and request failures appear in `sources.json`. URL templates and track names need periodic review.
2. **Identify accepted papers.** A relevant research paper with named authors at a venue ranked A in the [seventh edition of the CCF list](https://www.ccf.org.cn/Academic_Evaluation/By_category/2026-03-31/870181.shtml) can enter the library with its conference year, an official link, and an **Accepted** label. Several papers can share one announcement page.
3. **Search all publication years.** The [DBLP scanner](DMBS%20testing%20website/scripts/scan.py) reads the [daily XML dump](https://dblp.org/xml/) to find journal articles, older papers, and newly indexed proceedings. It also keeps selected titles that mention only a testing method or only a database system for further screening.
4. **Check abstracts and merge versions.** The [abstract collector](DMBS%20testing%20website/scripts/abstracts.py) uses conference pages, Crossref, arXiv, OpenAlex, and other sources. A direct statement about testing a DBMS can clarify an ambiguous title. Weak matches go to review. When no abstract is available, the title rules still apply. The [merge script](DMBS%20testing%20website/scripts/fetch_papers.py) checks normalized titles, DOIs, and paper-specific links. When a publication matches an accepted paper at the same venue, the library updates the authors, year, link, and available DOI, keeps the original ID and conference link, and removes **Accepted**. Publication years can precede conference years.
5. **Check for omissions.** [SQLancer Impact](https://sqlancer.github.io/impact/) and [awesome-dbms-testing](https://github.com/wengsy150943/awesome-dbms-testing) provide leads for manual review. The workflow never adds a paper solely because it appears on either list.

### arXiv preprints

Choose **arXiv preprints** in the sidebar or **arXiv** in the chart legend or venue menu. You can then narrow the results by year, keyword, and topic. Preprints have no CCF rank.

The weekly update identifies arXiv links and DOIs in DBLP's CoRR records, then applies topic filters and manual exclusions. CoRR can lag behind new submissions. When a preprint and a qualifying conference or journal paper share a normalized title, the library keeps one entry with an arXiv link. Renamed papers, identical titles, and extended journal versions need manual review.

### Conference websites

| Area | Conferences monitored directly |
| --- | --- |
| Databases | SIGMOD, VLDB, ICDE |
| Security | IEEE S&P, USENIX Security, CCS, NDSS |
| Systems | OSDI, SOSP, EuroSys, ASPLOS, FAST, NSDI |
| Software engineering and programming languages | ICSE, FSE, ASE, ISSTA, OOPSLA, PLDI, POPL |

DBLP supplies records for other CCF-A conferences and journals. The venue configuration contains 95 base series keys and draws on a [structured transcription of the CCF list](https://github.com/haozhou-wong/ccf-recommended-list-2026-markdown/blob/main/data/ccf-2026.json).

PVLDB papers appear under VLDB. The VLDB Journal has its own entry. For PACMPL and PACMSE, the issue identifies the conference. PACMMOD publishes both SIGMOD and PODS papers, so a numeric issue alone cannot establish eligibility. The collector checks the title against the official SIGMOD list or uses a manually verified DBLP key.

### Inclusion criteria

- **Research focus.** The system under test can be a DBMS, SQL or graph query engine, optimizer, transaction isolation implementation, or distributed storage system. Search terms cover fuzzing, logic bugs, runtime errors, performance regressions, metamorphic testing, and isolation checking.
- **Publication type.** The formal publication list excludes CCF-B, CCF-C, and unranked venues, as well as workshops, demos, companion proceedings, and industry showcases. Automatic screening of DBLP conference papers generally requires a matching proceedings title and a page range spanning at least eight pages. Page count alone cannot establish the track.
- **Scope boundaries.** Application testing, general SQL injection studies, Text-to-SQL model evaluation, and throughput rankings alone fall outside the scope. Ambiguous cases go to review.
- **Manual corrections.** Record inclusion or exclusion decisions by DBLP key in [decisions.json](DMBS%20testing%20website/scripts/decisions.json). Venue restrictions still apply. Remove incorrect entries already in the catalog from `data/papers.js` as well. For exceptions from conference pages, update `excluded()` in the merge script.

## Coverage checks

The local snapshot verified on **December 14, 2026** contained **147 papers**, including 145 with abstracts.

| Category | Papers |
| --- | ---: |
| CCF-A conferences | 114 |
| CCF-A journals | 10 |
| Standalone arXiv preprints | 23 |

Another 19 conference or journal entries included arXiv links. Each counted once. The collectors parsed 4,828 listings from 24 usable lists or programs across 20 conferences. Sixteen upcoming editions had no usable list at the time. Official announcements supplied OraclePlate at [SIGMOD 2027](https://2027.sigmod.org/sigmod_papers.shtml), State-Induced Approximate Metamorphic Testing at [ICDE 2027](https://icde2027.github.io/accepted-papers.html), and Accio at [CCS 2026](https://www.sigsac.org/ccs/CCS2026/program/accepted-papers.html).

The DBLP snapshot contained 8,581,439 conference and journal records with titles. The [46-paper reference set](DMBS%20testing%20website/scripts/reference.txt) came from the first four DBMS testing topics in the community list, after checking venues, tracks, and versions. The DBLP title search found 45 of 46. The [ICSE 2026 listing for VDBFuzz](https://conf.researchr.org/details/icse-2026/icse-2026-research-track/97/VDBFuzz-Understanding-and-Detecting-Crash-Bugs-in-Vector-Database-Management-Systems) supplied the missing title. All 46 appeared in the final catalog.

**Finding all 46 reference papers does not guarantee complete coverage.** We used the same set to tune the rules and check for regressions. It covers formal publications only and cannot measure recall across the field or on arXiv. Changed layouts, unexpected terminology, renamed papers, and indexing delays can all cause omissions. Check new programs and survey bibliographies periodically to find independent examples.

After a refresh, download the **coverage** artifact from the GitHub Actions run.

| File | What to check |
| --- | --- |
| `sources.json` | Conference URLs, editions, parsed counts, and reasons for failures |
| `report.json` | New entries, publication updates, missing series, and reference-set gaps |
| `abstract-sources.json`, `abstract-review.tsv` | Missing abstracts, lookup errors, and abstract evidence used in screening |
| `official-review.tsv`, `review.tsv` | Conference and DBLP records awaiting review |
| `leads.tsv` | Unmatched citations and community entries, including possible out-of-scope papers |

The workflow stops publication if all conference sources fail, the DBLP scan is incomplete or unusually small, or a core series falls below its minimum count. It also stops if DBLP misses more than one reference title, the final catalog misses any reference title, validation finds duplicates or ineligible venues, or a run adds or promotes more than 50 entries. A temporary source outage leaves existing papers in the catalog.

## Deployment and local use

### GitHub Pages

1. Keep the project at the root of the `main` branch, including `.github/workflows/`. Choose **GitHub Actions** under **Settings → Pages → Build and deployment → Source**. See the [GitHub Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
2. Make sure repository policies and branch rules allow Actions to write to `main`. Open **Actions → DBMS Testing Library → Run workflow**. Clear the refresh checkbox to publish the existing catalog without downloading new data.
3. A push to `main` validates and packages the site. With Pages enabled, the workflow also deploys it. Otherwise, download the **website** artifact from a successful run, extract it, and open `index.html`.
4. A full refresh is scheduled for **Mondays at 09:17 Beijing time (01:17 UTC)**. Successful refreshes commit changes only to `data/papers.js`. The site contains `index.html`, `styles.css`, `app.js`, and `data/papers.js`. Scheduled runs can be delayed, and GitHub may [disable schedules in inactive public repositories](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/disable-and-enable-workflows).

The site and deployment exclude the legacy `data/progress.json`. If a repository previously tracked it, older commits may still contain it.

### Local preview and refresh

From the repository root, enter the website directory and start the optional preview server.

```sh
cd "DMBS testing website"
python server.py
```

Open [the local preview](http://127.0.0.1:8000/). The server exposes only the four static files listed above. Stop it with Ctrl+C before running the following commands in the same directory.

Use Python 3.12. The first three commands install the dependency and run the offline checks. A full refresh downloads about 1.1 GB of compressed DBLP data.

```sh
python -m pip install "lxml>=5,<7"
python -m unittest discover -s scripts
python scripts/fetch_papers.py
python scripts/official.py
curl -fL --retry 3 https://dblp.org/xml/dblp.xml.gz -o ../../dblp.xml.gz
python scripts/scan.py ../../dblp.xml.gz ../matches.json
python scripts/abstracts.py --official ../audit/official.json --matches ../matches.json
python scripts/fetch_papers.py --official ../audit/official.json --abstracts ../audit/abstracts.json ../matches.json
python scripts/crosscheck.py
```

For a conference-only refresh, run `python scripts/official.py` followed by `python scripts/fetch_papers.py --official ../audit/official.json`. Local reports go to `audit/` at the repository root.

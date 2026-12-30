# Search subsystem — engineering review
## Scope and design
This branch upgrades the existing search surfaces without replacing the homepage,
header, command palette, result page, corpus or hosting system. The published
v3.0 web edition and sections 11–12 remain unchanged. The search engine is not
a CTP prescriptive methodology: retrieval suggestions are candidates for inquiry.

### Baseline and gaps
The live homepage and results page were inspected. The query “How do I evaluate
competing explanations?” returned no results. Source inspection identified the
cause: case-insensitive whitespace tokens were combined with an all-terms
substring requirement. Results and suggestions used different ranking boosts.
Existing capabilities retained: Jekyll-generated article search.json, structured
operation/glossary/school indexes, lazy shared loading, keyboard and command
palette interaction, text-node highlighting, same-origin links and PWA data cache.

### Architecture and implementation
- Existing data feeds: article records (title, URL, content), operation registry
  (ID/title/URL/content), glossary (definition, distinction, aliases and explicit
  relations), schools (name, summary, question). No corpus content rewritten.
- One shared ranker in assets/js/site.js, marked BEGIN/END SEARCH ENGINE.
  Unicode normalization, modest plural normalization, bounded query length and
  terms, stopword handling, title/alias/body weighting, exact-number priority,
  title prefix, bounded one-edit typo tolerance (titles/aliases, short queries),
  partial coverage threshold, and URL deduplication. Cached normalized records
  are associated with the current array through a WeakMap. Tie-breaking is
  deterministic. No external calls or dependencies.
- Seven inspectable query cues boost actual operation/component identifiers
  for problem-oriented searches. These are heuristic retrieval cues, not
  semantic equivalences or an exhaustive taxonomy. They are derived from the
  reference's problem-oriented entry points (e.g. §6.8, §4.1, §5.6, §6.5)
  and the existing web registry; adjust SEARCH_INTENTS and SEARCH_WEIGHTS
  in the marked engine section, rerun benchmarks, and review adverse cases.
- Search page keeps the existing form and list styling, adds result-type
  filtering, more-results control, contextual label and snippet selection,
  and a disclosure of explicit glossary relationships. Relationships are not
  used as invented query interpretations or promoted as direct hits.
- Search data loading retains best-effort independent sources, filters malformed
  and unsafe records, and resets the cached load on network recovery. Existing
  PWA data cache keys remain compatible; shell version increments to 3.1.14.
  No new hosting service, paid API, telemetry, ML model or external dependency.

### Local benchmark (source-only; not the production build)
Node 24, selected eight component article bodies retrieved directly from main
(1.7, 3.6, 4.1, 4.3, 5.5, 6.8, 6.5, 8.5), plus all 143 operation records,
725 glossary records and 18 school records: 894 records. Sixteen hand-authored
queries include one expected no-hit case. Success means an acceptable title
in the first five, or zero results for the no-hit query. This intentionally
small, development-facing test suite is NOT an independent relevance study.

| Metric | Original ranker | Candidate |
|---|---:|---:|
| Top-five/no-hit success | 6/16 | 16/16 |
| Mean reciprocal rank (first acceptable result, no-hit treated as success) | .375 | 1.000 |
| Exact operation IDs (candidate) | not measured | 143/143 |
| Warm candidate rank latency p95 | not measured | ~3.8 ms |
| Cold candidate rank latency | not measured | ~83 ms |

Timings are single-run source-only measurements, not browser latency or full
corpus p95. Baseline uses original full-results scoring on the same subset.
The fixture includes Markdown rather than the rendered Jekyll article index.
The index and the existing interface are separate; source-only tests do not
verify rendered HTML, offline installation, accessibility or link integrity.

### Validation & acceptance
The PR includes a non-deploying GitHub Actions workflow that builds with Jekyll,
runs the same relevance suite against the entire generated index, verifies source
page coverage and indexed URLs/anchors, and runs browser checks for identifier
and intent retrieval, typo tolerance, filters, query injection, keyboard use,
mobile dark theme, critical accessibility violations and cached offline retrieval.
The workflow requires development-only Playwright / axe-core; neither is shipped
to readers. To run locally, build the site and run:
`node tools/search-relevance.test.cjs _site`. Serve the build under /ctpbok and
run `node tools/search-browser.test.cjs` with the dev packages installed.

The full validation targets (90% top-five success, 100% coverage and exact IDs,
zero broken links, zero critical accessibility issues, warm p95 <=100ms on a
documented reference browser/device) are release gates, not claims of achieved
production readiness. Resolve reported defects before merge. Current local
environment cannot clone directly or run Ruby/Jekyll, so the generated full
corpus, browser performance and full-site regression remain unverified locally.
WCAG 2.2 AA requires manual testing as well as automated checks.

### Deferred alternatives and limitations
No embedding model, third-party indexing dependency, web worker or separate
backend was added. The existing corpus and lightweight client ranker are the
lowest-complexity hypothesis to validate first; semantic or worker-based
retrieval requires an independent benchmark and mobile cold-load measurements.
Current indexed units remain article, structured operation, glossary and school;
arbitrary subheadings are not separate passage records. No independent recall,
nDCG, memory profiling or blind relevance judgments have been claimed.
Add a held-out query set across sections 11–12 and the glossary, tune on a
separate set, and compare performance/quality before adding broader semantic
or graph capabilities. No production deployment or merge is authorized by
this branch's creation.

# NINURTA KNOWLEDGE ATLAS

**Autonomous Research & Knowledge Intelligence Platform**

> Explore everything. Verify claims. Preserve context. Separate evidence from interpretation.

An interconnected knowledge atlas investigating humanity's knowledge across ancient
civilizations, philosophy, spirituality, mythology, psychology, neuroscience, physics
and modern scientific research — connecting historical knowledge with contemporary
research **without confusing symbolic interpretations with scientific evidence**.

- **Arabic-first** interface with full RTL support · English secondary (one-click toggle)
- **Zero runtime dependencies** — static web application, no servers, no API keys, no cloud AI
- **Persistent local workspace** — notebooks, notes, saved sources, contradiction tracking
- **Evidence-classified claims** — `ESTABLISHED · SUPPORTED · DEBATED · HYPOTHESIS · SPECULATIVE · SYMBOLIC`
- **Tiered sources** — `A primary · B peer-reviewed · C institutional · D academic books · E secondary · F unverified`
- **Interactive knowledge graph** — every edge carries an explanation, supporting references and an anti-inference caution

---

## Quick start

```bash
# 1. serve the static app (no build step, no install required)
node scripts/serve.mjs          # → http://localhost:4173
# or: python3 -m http.server 4173

# 2. run the test suite (74 tests: unit + view + end-to-end DOM)
npm install                     # dev-only: jsdom for integration tests
npm test
```

Open `http://localhost:4173` — the app boots directly into the Arabic RTL dashboard.

## What's inside

| Area | Contents |
|---|---|
| Knowledge domains | 12 domains, extensible without code changes beyond appending data |
| Research dossiers | 12 fully documented topics (background, concepts, original texts, references, claims, interpretations, contradictions, open questions, relations) |
| Knowledge graph | 33 explained connections across 12 nodes |
| Timeline | 53 events on a unified 3000 BCE → today scale |
| Sources | 78 tiered references + 41 original-text entries, bilingual relevance notes |
| Claims | 65 classified claims with bilingual bases |

## Documentation

| Document | Purpose |
|---|---|
| [`docs/INSTALLATION.md`](docs/INSTALLATION.md) | Installation, running, deployment |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Technical architecture & module map |
| [`docs/DATASET.md`](docs/DATASET.md) | Data model, evidence rules, source hierarchy |
| [`docs/TEST_REPORT.md`](docs/TEST_REPORT.md) | Test report — what was executed and verified |
| [`docs/LIMITATIONS.md`](docs/LIMITATIONS.md) | Known limitations |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Future development roadmap |
| [`docs/CI.md`](docs/CI.md) | Optional GitHub Actions test pipeline |

## Project layout

```
index.html              # application shell
css/main.css            # dark-academic theme, RTL-first, responsive, print styles
js/
  main.js               # shell, hash router, global search, language switch
  i18n.js               # bilingual UI dictionary (AR/EN key parity tested)
  store.js              # localStorage workspace store (injectable adapter)
  search.js             # Arabic-aware full-text search index & ranking
  export.js             # JSON backup · Markdown · print-to-PDF
  graph.js              # dependency-free force layout (seeded, deterministic)
  ui.js                 # escaping, badges, distributions, helpers
  data/                 # ← the knowledge base (pure data modules)
    domains.js  topics-part1..3.js  connections.js  timeline.js  index.js
  views/                # one module per navigation section + dossier
tests/                  # node:test suites (data, i18n, search, store, graph, views, e2e)
scripts/serve.mjs       # zero-dependency static server
docs/                   # architecture, dataset, test report, limitations, roadmap
```

## Design principles enforced by tests

1. **No fabricated citations** — every reference carries author, year, title and publisher;
   `url` is only populated with verified stable identifiers (DOI / institutional homepages),
   otherwise `null` with an explicit "no verified link" label.
2. **No placeholder URLs** — tests reject `example.com`, `localhost`, insecure `http:`, whitespace.
3. **Similarity ≠ influence** — every `sharedMotif` / `interpretation` graph edge is required
   to carry the methodological caution; influence edges must cite documented channels.
4. **Every claim classified** — invalid or missing evidence classes fail the build.
5. **Bilingual integrity** — UI dictionaries and all content fields must exist in both AR and EN.

## License

MIT

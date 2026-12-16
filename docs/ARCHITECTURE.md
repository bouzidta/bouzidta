# Technical Architecture — NINURTA KNOWLEDGE ATLAS

## 1. Overview

A **static, dependency-free single-page application** (vanilla ES modules + hash routing)
with a **bundled knowledge base** and a **localStorage workspace**. No build step, no
backend, no external runtime requests.

```
┌────────────────────────────────────────────────────────────────┐
│ index.html — app shell (topbar, sidebar, main, toasts)         │
├───────────────┬────────────────────────────────────────────────┤
│  js/main.js   │ hash router · global search · language (AR/EN) │
├───────────────┴────────────────────────────────────────────────┤
│ views/*  — render(ctx) → HTML string, mount(el, ctx) → events  │
├───────────────┬───────────────────┬────────────────────────────┤
│ js/i18n.js    │ js/store.js       │ js/search.js               │
│ AR/EN dict    │ localStorage      │ Arabic-aware index+rank    │
│ (key parity)  │ workspace state   │                            │
├───────────────┼───────────────────┼────────────────────────────┤
│ js/export.js  │ js/graph.js       │ js/ui.js                   │
│ JSON·MD·PDF   │ seeded force map  │ esc/badges/formatting      │
├───────────────┴───────────────────┴────────────────────────────┤
│ js/data/* — pure data modules (domains, topics, connections,   │
│             timeline) + validateDataset() integrity engine     │
└────────────────────────────────────────────────────────────────┘
```

## 2. Module contracts

### 2.1 Views

Every view module exports:

```js
export function render(ctx, params) → string   // pure HTML (testable in Node)
export function mount(container, ctx, params)  // optional event wiring (jsdom-tested)
```

`ctx` (built by `main.js`): `{ store, state, lang, t, searchIndex, navigate, toast,
setLang, printDoc, fmtYear, TOPIC_OPTIONS }`.

Because `render` is pure, the whole UI is verified headlessly (see `tests/views.test.js`)
and then re-verified end-to-end inside jsdom (`tests/integration.test.js`).

### 2.2 Routing (hash-based)

| Route | View | Notes |
|---|---|---|
| `#/dashboard` | dashboard | default |
| `#/atlas[/:domainId]` | atlas | radial domain map |
| `#/explorer?…` | explorer | `q, domain, evidence, sort` query params |
| `#/topic/:id` | dossier | full research dossier; nav highlights Explorer |
| `#/texts` | texts | tier-A original sources |
| `#/science[?tier=B\|C]` | science | peer-reviewed / institutional refs |
| `#/comparative?a=&b=&type=` | comparative | two-topic comparison + edge catalogue |
| `#/timeline[?zoom=]` | timeline | zoom 1–6 |
| `#/graph` | graph | pan/zoom SVG, node & edge details |
| `#/library?tab=` | library | 8 workspace tabs |
| `#/settings` | settings | language, backup, data health |
| anything else | 404 | error view with home link |

Hash routing means the app works on any static host without rewrites.

### 2.3 State (`js/store.js`)

- Key: `ninurta.v1.state` · schema-versioned (`version: 1`).
- **Adapter-injected**: `new Store(adapter)`; the browser uses `localStorage`,
  tests use an in-memory fake — the same class powers both.
- Entities: `notebooks, notes, bookmarks, savedRefs, collections, contradictions,
  crossRefs, history (capped 200), recentTopics (capped 12), lang`.
- History logging is automatic for workspace actions (bookmarks, notes, exports, searches).
- Backup: `exportBackup()` → versioned JSON; `importBackup()` validates the envelope
  (`app`, `version`, required arrays) before replacing state; `parseBackup()` is pure and tested.

### 2.4 Search (`js/search.js`)

- **Arabic normalisation**: strips harakat/tatweel, unifies `أ إ آ ٱ → ا`, `ى → ي`,
  `ة → ه`, `ؤ → و`, `ئ → ي`, lowercases Latin.
- Index built once at boot over: topic titles/summaries/backgrounds, concepts, claims,
  open questions, references (authors/publisher/year), original texts.
- Ranking: title (6) > claim (3.5) > concept (4) > question (3) > reference (2) > body (1.5),
  + phrase bonus; prefix fallback for tokens ≥ 3 chars.
- Powers both the header dropdown (grouped by kind) and the Explorer free-text filter.

### 2.5 Knowledge graph (`js/graph.js`)

- Pure, dependency-free force model: seeded PRNG (mulberry32) → deterministic layout.
- Forces: pairwise repulsion, springs on edges, centre gravity, per-domain cohesion,
  cooling schedule, velocity clamping, viewport bounding.
- `simulate()` runs a fixed tick count (no animation loop required for correctness);
  the view renders one SVG snapshot with pan (pointer drag) + zoom (wheel) + click details.
- Node radius ∝ degree; edge stroke style ∝ connection type; legend from domain colours.

### 2.6 Export pipeline (`js/export.js`)

| Format | Function | Mechanism |
|---|---|---|
| JSON backup | `backupToJson` | Blob download (`ninurta-backup.json`) |
| Markdown dossier | `topicToMarkdown` | full bilingual section rendering |
| Markdown workspace | `workspaceToMarkdown` | notes, bookmarks, contradictions, cross-refs |
| PDF | `topicToPrintHtml` + `printToPdf` | opens a styled print window → browser *Save as PDF* (no PDF library) |

### 2.7 Internationalisation (`js/i18n.js`)

- Two flat-equivalent nested dictionaries (`ar`, `en`), **297 keys each**, parity enforced by tests.
- `makeT(lang)` returns a resolver with path-fallback (missing key returns the path, never `undefined`).
- Document direction is applied at boot and on toggle: `<html lang dir>` + logical CSS properties
  (`margin-inline`, `inset-inline`, `border-inline-start`) so both directions share one stylesheet.
- Content fields in `js/data/*` are bilingual objects `{ ar, en }`; views pick by `ctx.lang`.

### 2.8 Data integrity engine (`js/data/index.js → validateDataset()`)

Runs offline in tests **and** live in Settings → Data health. Checks:

- unique ids (domains, topics, connections, timeline, references)
- bilingual presence for every content field
- evidence-class enums on concepts & claims
- source-tier enums A–F
- URL hygiene (https, no placeholders, no localhost, no whitespace)
- cross-reference resolution (related topics, connection endpoints, connection reference ownership)
- timeline coverage (every topic has events; years in range)
- minimum research depth per topic (≥3 concepts, ≥3 references, ≥3 claims, ≥3 open questions …)

## 3. Data model (summary)

```
Domain  { id, order, title{ar,en}, blurb{ar,en}, color }
Topic   { id, domainId, title{ar,en}, period, summary, background[{ar,en}],
          concepts[{id, term, definition, evidence}],
          originalTexts[{id, title, originalTitle?, lang, era, preservedIn, tier, note}],
          references[{id, tier, kind, authors, year, title, publisher, url|null, relevance}],
          claims[{id, text, classification, basis}],
          interpretations[{school, claim, assessment}],
          contradictions[{id, question, positions[{side, summary}]}],
          openQuestions[{ar,en}], related[topicId] }
Edge    { id, from, to, type, title, explanation, caution?, references[{topicId, refId}] }
Event   { id, year(+CE/−BCE), display{ar,en}, topicId, kind }
```

Full field documentation: [`DATASET.md`](DATASET.md).

## 4. Quality gates

| Gate | Mechanism |
|---|---|
| Structural integrity | `validateDataset()` in tests + Settings panel |
| i18n parity | `tests/i18n.test.js` |
| No fabricated URLs | `tests/data.test.js` URL hygiene assertions |
| Template correctness | view smoke tests assert no `undefined` / unexpanded `${` |
| Real user flows | jsdom end-to-end suite boots `index.html` + `main.js` |
| Server delivery | `scripts/serve.mjs` tested via HTTP (200s, MIME, traversal → 403/404) |

## 5. Extensibility

- **New domain**: append one object to `js/data/domains.js` (colour + bilingual titles).
  Atlas, filters, legend and graph colours pick it up automatically.
- **New topic**: append to any `topics-part*.js` (or a new part file imported in `index.js`);
  dossier, search index, timeline coverage check and exports include it.
- **New connection / timeline event**: append to `connections.js` / `timeline.js`.
- **New language**: add a dictionary to `i18n.js` and extend `LANGS`; content would need
  a third language field (schema change → `version: 2`).
- **New view**: add module under `js/views/`, register a route in `main.js` and a nav row.

## 6. Performance notes

- Whole knowledge base parses in one shot (< 200 KB of JS total; no JSON fetches).
- Search index built once (~600 documents) with `Set`-based term lookup.
- Graph layout is precomputed deterministically; SVG interactions are class/attribute toggles.
- Zero third-party runtime code → no CDN latency, no supply-chain surface.

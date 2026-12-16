# Test Report — NINURTA KNOWLEDGE ATLAS

**Date:** 2026-12-16 · **Environment:** Node.js v22.22.3, Linux sandbox
**Suite:** `npm test` → `node --test tests/*.test.js`
**Result: 74 passed · 0 failed · 0 skipped** (≈ 7.2 s)

> Rule applied throughout: *no feature is claimed as working unless it was executed and
> observed passing.*

## 1. Test inventory

| # | File | Tests | Scope |
|---|---|---|---|
| 1 | `tests/data.test.js` | 9 | Dataset integrity: structure, enums, cross-links, URL hygiene, timeline coverage, id uniqueness, graph density, caution rules |
| 2 | `tests/i18n.test.js` | 5 | AR/EN key parity (297 keys), non-empty values, resolver fallback, evidence/tier/nav translations |
| 3 | `tests/search.test.js` | 9 | Arabic normalisation (harakat/hamza/taa-marbuta), tokenisation, index coverage, AR+EN queries, prefix matching, ranking monotonicity, empty-query safety |
| 4 | `tests/store.test.js` | 13 | Persistence across instances, corruption fallback, history cap (200), recent cap (12), bookmark/ref toggles, contradiction status, backup export→import round-trip, malformed-import rejection, reset semantics, Markdown exports, filename sanitisation, id uniqueness |
| 5 | `tests/graph.test.js` | 6 | Model coverage, finite/bounded layout, viewport mapping, deterministic seed, PRNG range, node degree ≥ 2 |
| 6 | `tests/views.test.js` | 14 | Every view renders in AR & EN; full dossier for **all 12 topics**; no `undefined` / unexpanded templates / leaked i18n keys; populated workspace rendering |
| 7 | `tests/integration.test.js` | 18 | **End-to-end in jsdom**: boots `index.html` + real `main.js` |

## 2. End-to-end flows actually executed (jsdom)

| Flow | Observed result |
|---|---|
| App boot | `<html lang="ar" dir="rtl">`, 10 nav items, Arabic brand & placeholder, dashboard rendered |
| Routing | 14 routes (all 10 sections + 2 dossiers + atlas sub-route + 404) render expected markers; **zero application errors logged** |
| Global search | `ماعت` → visible results panel → topic result → click navigates to `#/topic/…` |
| Explorer filters | domain + evidence submit → URL params routed → exactly 1 matching dossier (physics/HYPOTHESIS) |
| Explorer text query | `epigenetics` → 1 dossier; `غلغيش` → Gilgamesh dossier |
| Dossier persistence | bookmark ★, reference ☆, and a note created through the form → a **brand-new Store over the same localStorage** sees all of them (simulated refresh) |
| Dossier exports | Markdown & print buttons execute without unhandled errors |
| Library CRUD | create notebook through real form → listed in UI; tab click routes `?tab=notes` |
| Contradiction tracking | tracked from dossier → appears in Library → contradictions tab |
| Language toggle | AR/RTL ⇄ EN/LTR flips `html.lang/dir`, nav labels, brand; **persisted** in localStorage; toggles back |
| Knowledge graph | 12 nodes, ≥ 30 edges, 12-item legend, node click populates detail panel |
| Timeline | ≥ 45 markers + ≥ 45 list rows; zoom button routes `zoom=2` and canvas widens to 2800 px |
| Comparative | ≥ 20 connection cards; type filter routes and narrows; anti-inference caution present |
| Settings | data-health panel shows green `health-ok`; backup controls present |
| Session error log | empty after the entire suite |

## 3. HTTP delivery checks (live server `scripts/serve.mjs :4173`)

| Check | Result |
|---|---|
| 27 assets (index, CSS, all JS incl. data & views) | **200 OK**, correct MIME (`text/html`, `text/css`, `text/javascript; charset=utf-8`) |
| Path traversal `/%2e%2e/%2e%2e/etc/passwd` | **403** (blocked) |
| Missing file | **404** |
| Runtime external requests (`fetch`, XHR, CDN, Google Fonts) in shipped code | **none found** (offline-capable) |

## 4. Requirement verification matrix

| Requirement | Status | Evidence |
|---|---|---|
| 10-section navigation | ✅ | integration: `nav-item == 10`, every route renders |
| Arabic primary + RTL | ✅ | boot test: `dir=rtl`, `lang=ar`; logical CSS; toggle round-trip |
| English secondary | ✅ | toggle test flips labels/brand/direction, persists |
| Evidence classification (6 classes) | ✅ | dataset tests + dossier badges rendered per claim |
| Source hierarchy A–F | ✅ | all six tiers present platform-wide (tested), badges in UI |
| 12+ documented topics | ✅ | 12 topics, each with background/concepts/texts/refs/claims/interpretations/contradictions/questions |
| Knowledge graph with explanations + refs | ✅ | 33 edges, each with bilingual explanation, owned references, caution rules (tested) + interactive SVG (e2e) |
| Similarity ≠ influence rule | ✅ | required `caution` on sharedMotif/interpretation edges (tested) + rendered ⚠ notices (e2e) |
| Research workspace (notebooks, notes, saved sources, bookmarks, collections, contradictions, cross-refs, history) | ✅ | store unit tests + e2e creation flows |
| Markdown + PDF export | ✅ | Markdown content tests + e2e button execution; PDF via print pipeline |
| JSON export/import | ✅ | round-trip test incl. malformed-file rejection |
| Persistent local storage | ✅ | simulated-refresh test over same localStorage |
| Search (AR-aware) | ✅ | 9 search unit tests + 2 e2e queries |
| Filtering / sorting | ✅ | e2e filter submit with URL params |
| Timeline with zoom | ✅ | render + e2e zoom routing |
| Responsive layout | ⚠️ static | breakpoints at 1100/920/800/560 px written & reviewed; no browser available in sandbox for pixel verification (see LIMITATIONS) |
| No API keys / paid APIs / cloud AI | ✅ | zero runtime network code; no env secrets |
| Extensible domains | ✅ | pure-data architecture; validator re-run after append |
| Broken-link protection | ✅ | URL hygiene tests + `null`-link labelling; live URL reachability not testable offline (see LIMITATIONS) |

## 5. Known gaps at delivery

See [`LIMITATIONS.md`](LIMITATIONS.md). In summary: no visual/pixel browser testing in
this sandbox; external URL reachability cannot be probed (network allow-list); PDF output
uses the browser print pipeline rather than a bundled PDF library.

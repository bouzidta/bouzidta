# Known Limitations — NINURTA KNOWLEDGE ATLAS v1.0

Honest disclosure of what is verified, what is approximate, and what is out of scope.

## 1. Testing environment limits

1. **No real browser in the build sandbox.** Functional behaviour was verified in
   jsdom (DOM-level end-to-end, see `tests/integration.test.js`) and every view was
   rendered headlessly. *Visual* aspects — pixel rendering, font availability
   (Arabic serif stacks), animation feel, touch gestures on real mobile devices — were
   **not** verified with a real browser engine. The responsive breakpoints
   (1100/920/800/560 px) and RTL logical-property layout are code-reviewed, not
   screenshot-tested.
2. **External URL reachability cannot be probed.** The sandbox only allows outbound
   access to package registries, so links (DOI / institutional homepages) are validated
   *structurally* (https, no placeholders, format) rather than with live HTTP checks.
   This is also why `url` is `null` for the majority of references: the platform only
   emits a link when a stable identifier is known — never an invented one.
3. **PDF export = browser print pipeline.** `Print / PDF` opens a styled print window
   and invokes `window.print()` (Save-as-PDF). No bundled PDF rasteriser (jsPDF etc.)
   to keep the dependency footprint at zero.

## 2. Product-scope limits

4. **12 dossiers, not a full corpus.** The initial dataset meets the 12-topic brief
   with deliberate depth over breadth. Each topic is a *curated starting point*, not a
   comprehensive literature review of its field.
5. **Bilingual content depth.** All structural fields (titles, summaries, concepts,
   claims, bases, interpretations, contradictions, questions, graph explanations) are
   bilingual. Longer reference *relevance* notes are bilingual as well, but the source
   bibliography itself is intentionally in its original language (standard practice).
6. **Search is lexical, not semantic.** No embeddings, no fuzzy edit-distance
   (beyond prefix matching), no stemming. Arabic normalisation covers diacritics and
   common letter variants but not every dialectal or OCR-noisy form.
7. **Graph layout is precomputed.** The force simulation runs a fixed number of
   deterministic ticks at render time; it does not re-simulate continuously (by design:
   fewer animations, faster loads). Re-layout button resets pan/zoom rather than
   re-seeding physics.
8. **Workspace is per-browser-origin.** localStorage does not sync across devices or
   browsers; clearing site data erases it (mitigated by JSON backup export/import).
9. **No collaborative/multi-user features, no accounts, no server.** Everything is
   local-first by design (requirement: persistent local storage, no mandatory cloud).
10. **Print/PDF of the workspace flattens Markdown** with a simple converter — complex
    Markdown inside notes (tables, nested lists) renders as plain text lines in the
    print window.

## 3. Research-integrity limits

11. **Classifications are editorial judgements**, applied with documented bases and
    reviewable via `validateDataset()` — but they are not a mechanical scoring system.
    New evidence can move a claim between classes; the dataset is versioned with the code.
12. **F-tier entries are critiques, not endorsements.** They are stored as *claim
    records* so the interface can show what speculative discourse is being examined.
    Readers must not mistake their presence for support.
13. **Dating of ancient texts is frequently contested** (Upanishads, Zohar, Gospel of
    Thomas, Sefer Yetzirah…). Wherever scholarly ranges disagree, the dossier labels the
    claim `DEBATED` and states the range instead of picking a silent favourite.

## 4. Operational limits

14. **Static hosting only.** No server-side search index or authentication; if the
    dataset grows by orders of magnitude (>10³ topics), the single-bundle index and
    O(n²) graph layout would need chunking/WebWorker offloading (see ROADMAP).
15. **CI pipeline ships as a recipe** ([`docs/CI.md`](CI.md)) rather than an active
    workflow file: the sandbox's GitHub connection cannot modify `.github/workflows/*`.
    The YAML was written for GitHub-hosted runners and not executed in this sandbox.

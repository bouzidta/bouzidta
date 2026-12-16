# Future Development Roadmap — NINURTA KNOWLEDGE ATLAS

## Phase 2 — Dataset growth (research first)

1. **Dossiers 13–36**: second wave per domain (e.g. Thoth's *Book of the Dead* papyri
   corpus; Atrahasis vs Genesis; Emerald Tablet recension history; Katha Upanishad;
   Visuddhimagga; Sefer Yetzirah redactions; Valentinian *Gospel of Truth*; Aristotle's
   *Metaphysics*; Global Workspace adversarial results; Dutch Hunger Winter follow-ups;
   BAO & dark energy; Propp vs Campbell methods).
2. **Original-language excerpts** (short, cited line-level quotations) where editions are
   public domain, each tied to a specific edition reference.
3. **Peer review pass**: every claim re-audited by domain; add `reviewedBy` /
   `reviewedAt` metadata to the schema (`version: 2`).
4. **Living citation graph**: references gain `citedBy` back-links across topics.

## Phase 3 — Interaction & analysis

5. **Graph clustering & filtering** by domain, evidence class, connection type; WebWorker
   force layout for larger graphs; keyboard navigation & accessibility pass (ARIA on SVG).
6. **Comparative worksheet**: pin N topics (3+) with a diff matrix of concepts/claims.
7. **Timeline cross-filter**: selecting an era filters the explorer and graph simultaneously.
8. **Full-text dossier reader mode** (typography controls, reading progress).

## Phase 4 — Research workspace power features

9. Rich Markdown editor with live preview + attachments (IndexedDB for files).
10. Saved searches & query subscriptions ("new DEBATED claims in domain X").
11. Export packs: per-notebook ZIP (notes + referenced dossiers + bibliography in BibTeX/RIS).
12. Contradiction board: kanban (open → under review → resolved) with evidence threads.

## Phase 5 — Platform & community

13. Optional sync: user-chosen WebDAV/nextcloud endpoint (still no mandatory cloud).
14. Dataset packs as separate JSON modules with signature verification; community
    contributions via GitHub PRs + automated `validateDataset()` gate in CI.
15. i18n expansion: French, Spanish, German UI dictionaries (content stays AR/EN until
    translation review processes exist).
16. Accessibility & localisation audit (screen readers, Arabic numeral conventions).

## Technical debt / engineering items

17. Bundle-size audit + code-splitting of views if the dataset exceeds ~1 MB source.
18. Replace O(n²) repulsion with a Barnes–Hut quadtree when nodes > 200.
19. Playwright-based visual regression suite (needs a browser-capable runner).
20. Live link-checker job (scheduled CI with an internet-enabled runner) that reports
    (never auto-deletes) redirecting/broken references.

## Non-goals (kept out deliberately)

- Cloud AI summarisation or auto-generated citations — would violate the
  no-fabrication rule.
- Paywalled API dependencies (Crossref, Scopus…) — a *optional* offline BibTeX import
  is preferred instead.
- Gamification/leaderboards — the product optimises for research integrity, not engagement metrics.

# Installation & Running — NINURTA KNOWLEDGE ATLAS

## Requirements

- **To run the app:** any modern browser. Nothing else — the application is a static site.
- **To serve it locally:** Node.js ≥ 18 (bundled server) *or* any static file server
  (Python, nginx, GitHub Pages, Netlify, etc.).
- **To run tests:** Node.js ≥ 20 with npm (dev dependency: `jsdom`, used only by tests).

No API keys. No paid services. No build step. No cloud AI dependency.

## Option A — bundled zero-dependency server (recommended for local use)

```bash
node scripts/serve.mjs            # default port 4173
node scripts/serve.mjs 8080       # custom port
PORT=8080 node scripts/serve.mjs  # via environment
```

Open <http://localhost:4173>. The server binds `0.0.0.0` (preview-friendly),
sends correct MIME types, sets `no-cache` headers and blocks path traversal.

## Option B — any static server

```bash
python3 -m http.server 4173       # from the repository root
# or
npx serve -l 4173 .
```

Serve the repository root (the folder containing `index.html`).

## Option C — GitHub Pages / Netlify / any static host

Push the repository and publish the root directory. Because routing is hash-based
(`#/explorer`, `#/topic/…`), **no server-side rewrite rules are needed**.

## Running the tests

```bash
npm install        # installs the dev-only test dependency (jsdom)
npm test           # node --test → data, i18n, search, store, graph, views, e2e DOM suite
```

Expected: `# pass 74 · # fail 0` (see `docs/TEST_REPORT.md`).

## First run checklist

1. The dashboard opens in **Arabic with RTL** layout (toggle `EN` in the header for English/LTR).
2. Sidebar shows the ten required sections.
3. "Data integrity" card on the dashboard reports a clean validation.
4. Search `ماعت` (or `consciousness`) in the header → results dropdown → click to open a dossier.
5. Settings → *Export full backup* downloads `ninurta-backup.json`; *Import* restores it.

## Upgrading / data migration

Workspace data lives in `localStorage` under the key `ninurta.v1.state`
(schema `version: 1`). The loader ignores unknown/corrupted data and falls back to
defaults, so future schema bumps should ship a migration function in `js/store.js`.

## Uninstall / reset

Clear site data for the origin, or use **Settings → Reset workspace data**.
The knowledge base itself ships in code (`js/data/`) and is never modified by user actions.

# Continuous Integration (optional)

The repository ships the platform's default GitHub Actions placeholder untouched
(`.github/workflows/blank.yml`). To enable the NINURTA test pipeline, replace that file
with the following (or add it as `.github/workflows/ninurta-ci.yml`):

```yaml
# NINURTA KNOWLEDGE ATLAS — CI
# Runs the full offline test suite (dataset integrity, i18n parity, search,
# workspace persistence, graph layout, view rendering, jsdom end-to-end).

name: CI

on:
  push:
    branches: [ main, 'arena/**' ]
  pull_request:
    branches: [ main ]
  workflow_dispatch:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: npm

      - name: Install dev dependencies
        run: npm ci

      - name: Run test suite (74 tests)
        run: npm test

      - name: Smoke-serve and check assets
        run: |
          node scripts/serve.mjs 4173 &
          sleep 1
          curl -fsS http://127.0.0.1:4173/ > /dev/null
          curl -fsS http://127.0.0.1:4173/js/main.js > /dev/null
          curl -fsS http://127.0.0.1:4173/css/main.css > /dev/null
          echo "static delivery OK"
```

All steps run offline against package registries only — no secrets, no API keys.

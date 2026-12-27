# js-hook-files

[![npm version](https://badge.fury.io/js/js-hook-files.svg)](https://www.npmjs.com/package/js-hook-files) [![docs](https://img.shields.io/badge/docs-GitHub%20Pages-0f766e)](https://keshavsoft.github.io/js-hook-files/)

Zero-argument auto-hooker for **`app.js`**. Reads `rules.app.canHook` and `mappings` from [`json-api-builder-input`](https://www.npmjs.com/package/json-api-builder-input), checks which files physically exist on disk, hooks every present file via [`js-hook-file`](https://www.npmjs.com/package/js-hook-file), and prints a clean **Execution Summary**.

## Quick Start (`npx`)

```bash
cd my-hono-api
npx js-hook-files
```

Output:

```text
Execution Summary -> app.js
  hooked   read.js                (NEED_BOTH)
  hooked   createAndRedirect.js   (NEED_BOTH)
  skipped  update.js              (already hooked)
  missing  routes.js              (not on disk)

Done! hooked=2, skipped=1, missing=1, errors=0
```

Pass `--json` for machine-readable output.

## Structure

```text
js-hook-files/
├── bin/cli.js                  # npx CLI entry (zero args)
├── src/
│   ├── index.js                # Root barrel exporting hookFiles
│   └── v1/
│       ├── index.js            # Clean orchestrator
│       ├── discoverFiles/      # Reads input rules/mappings & checks disk
│       └── hookPresentFiles/   # Calls js-hook-file for each present file
└── docs/index.html             # GitHub Pages docs
```

---

Powered by [`json-api-builder-input`](https://www.npmjs.com/package/json-api-builder-input) and [`js-hook-file`](https://www.npmjs.com/package/js-hook-file).
# js-hook-files

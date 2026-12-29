# js-hook-files

[![npm version](https://badge.fury.io/js/js-hook-files.svg)](https://www.npmjs.com/package/js-hook-files)
[![GitHub Pages](https://img.shields.io/badge/docs-GitHub%20Pages-0f766e)](https://keshavsoft.github.io/js-hook-files/)
[![GitHub](https://img.shields.io/badge/repo-GitHub-181717)](https://github.com/keshavsoft/js-hook-files)

Zero-argument auto-hooker for **`app.js`**. In **`src/v2/` (`1.2.1`)**, it supports both:

- **Schema-driven mode (`./schemas/*.json` present):** discovers `<table>/{create,read,update,delete}.js` and hooks unique imports (`patientsCreate`, `bookingsRead`, …) + prefixed routes (`/patients/create`, `/bookings/read`, …) into `app.js`.
- **Root mode (no `./schemas/`):** falls back to `rules.app.canHook` and `mappings` from [`json-api-builder-input`](https://www.npmjs.com/package/json-api-builder-input).

## Quick Start (`npx`)

```bash
cd my-api
npx js-hook-files
npx js-hook-files --json
```

## Links

- **npm:** [https://www.npmjs.com/package/js-hook-files](https://www.npmjs.com/package/js-hook-files)
- **Docs (GitHub Pages):** [https://keshavsoft.github.io/js-hook-files/](https://keshavsoft.github.io/js-hook-files/)
- **GitHub:** [https://github.com/keshavsoft/js-hook-files](https://github.com/keshavsoft/js-hook-files)

Powered by [`json-api-builder-input`](https://www.npmjs.com/package/json-api-builder-input) and [`js-hook-file`](https://www.npmjs.com/package/js-hook-file).

## License

MIT © [KeshavSoft](https://github.com/keshavsoft)

# Portfolio

Bilingual (English and Spanish) portfolio website of Alfredo Saltaren, Senior
Software Engineer.

**Status:** in development. The repository is being built spec-first; the full
documentation is written as the features land.

## Getting started

Requires Node.js 26 (see `.nvmrc`) and npm 11.

```bash
npm install
cp .env.example .env.local
npm run dev
```

The E2E tests need a browser once: `npx playwright install --no-shell chromium`.

## Scripts

| Script                      | Purpose                                       |
| --------------------------- | --------------------------------------------- |
| `npm run dev`               | Development server                            |
| `npm run build`, `start`    | Production build and server                   |
| `npm run lint`, `format`    | ESLint and Prettier                           |
| `npm run typecheck`         | Route types and TypeScript                    |
| `npm test`, `test:coverage` | Unit tests, without and with coverage gates   |
| `npm run test:e2e`          | Playwright and axe against a production build |

## Roadmap

- Replace the generic favicon with the author's final mark.

## License

Source code is under the [MIT License](LICENSE). Personal content and assets
are [all rights reserved](LICENSE-CONTENT.md).

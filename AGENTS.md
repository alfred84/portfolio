# Agent Guide

Bilingual portfolio website (Next.js App Router, React, TypeScript, Tailwind).
Built spec-first. Start with [specs/constitution.md](specs/constitution.md); it
wins over every other document.

## Commands

| Command                 | Use                                           |
| ----------------------- | --------------------------------------------- |
| `npm run dev`           | Development server                            |
| `npm run lint`          | ESLint, no warnings allowed                   |
| `npm run typecheck`     | Route types and TypeScript                    |
| `npm test -- <path>`    | Unit tests of one file or folder              |
| `npm run test:coverage` | All unit tests with coverage gates            |
| `npm run test:e2e`      | Builds the site, then runs Playwright and axe |
| `npm run format`        | Prettier                                      |
| `npm run content:check` | Parity, placeholders and review flags         |
| `npm run check:build`   | Static pages and the JavaScript budget        |
| `npm run lighthouse`    | Lighthouse CI against the budgets             |

`analyze` arrives with the task that needs it.

## Workflow

1. Pick the next task in [specs/tasks.md](specs/tasks.md) and read its spec.
2. If the behavior is not specified, change the spec first and commit it.
3. Write failing tests named after requirement IDs. Commit as `test(scope)`.
   Typed stubs keep lint and typecheck passing.
4. Implement the minimum. Commit as `feat(scope)` with the traceability update.
5. Refactor in a separate commit if needed.
6. Record what happened in [docs/ai-usage-log.md](docs/ai-usage-log.md).

## Hard limits

- Never invent facts about the author, clients or results. Use `TODO(me)`.
- Never write a client or product name that content does not mark as `public`.
- Never push, create remotes or rewrite published history.
- Never bypass hooks with `--no-verify`.
- Do not add a dependency without checking its version and peer ranges first.

## Definition of done

- Requirements have passing tests and an updated traceability table.
- Lint, typecheck, unit tests and affected E2E tests pass.
- Both locales and both themes work, also with a keyboard only.
- No personal data or interface text is hardcoded in components.
- Commits are atomic and carry the co-author trailer.

Detailed rules are in `.cursor/rules/`. Repeatable procedures are in
`.cursor/skills/`.

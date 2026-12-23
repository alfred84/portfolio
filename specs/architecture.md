# Architecture

Status: Approved. Rationale: [ADR 001](../docs/adr/001-architecture.md).

## Layers

| Layer          | Path                        | Contains                                             |
| -------------- | --------------------------- | ---------------------------------------------------- |
| Domain         | `src/domain`                | Entities, value objects, Zod schemas, pure rules     |
| Application    | `src/application`           | Use cases and ports (interfaces)                     |
| Infrastructure | `src/infrastructure`        | Adapters that implement the ports                    |
| Composition    | `src/composition`           | Wires adapters to use cases; server only             |
| Presentation   | `src/app`, `src/features/*` | Routes, Server Actions, feature components           |
| Shared         | `src/shared`                | Design-system primitives, i18n, utilities, typed env |

```mermaid
flowchart LR
  presentation[Presentation] --> composition[Composition]
  presentation --> application[Application]
  presentation --> domain[Domain]
  presentation --> shared[Shared]
  composition --> infrastructure[Infrastructure]
  composition --> application
  infrastructure --> application
  infrastructure --> domain
  infrastructure --> shared
  application --> domain
```

## Rules

| ID      | Rule                                                                               |
| ------- | ---------------------------------------------------------------------------------- |
| `AR-01` | Domain imports only from domain. Zod is its single allowed library.                |
| `AR-02` | Application imports only from domain and application.                              |
| `AR-03` | Domain and application never import React, Next.js, infrastructure or shared.      |
| `AR-04` | Only composition instantiates adapters. Presentation never imports infrastructure. |
| `AR-05` | A feature never imports another feature. Shared UI moves to `src/shared`.          |
| `AR-06` | Shared never imports from features, composition, infrastructure or application.    |
| `AR-07` | Composition and server environment modules import `server-only`.                   |
| `AR-08` | Route files stay thin: read params, call composition, render a feature component.  |

`AR-01` to `AR-06` are enforced by `eslint-plugin-boundaries`, which reports in
the editor and in CI. `AR-07` fails the build when broken. `AR-08` is checked in
review.

## Ports

| Port                | Adapters                                      |
| ------------------- | --------------------------------------------- |
| `ContentRepository` | File system (MDX and JSON)                    |
| `ContactNotifier`   | Resend, console (development)                 |
| `BotVerifier`       | Turnstile, always-pass (development and test) |
| `RateLimiter`       | Upstash Redis, in-memory                      |
| `RepositoryStats`   | GitHub API, none (fallback)                   |
| `Clock`             | System clock                                  |

## Folder structure

```
content/                  # personal content, separate from code
  site.config.ts          # identity, links, availability, pinned repositories
  en/  es/                # projects/*.mdx, blog/*.mdx, *.json
messages/                 # UI strings: en.json, es.json
scripts/content-check.ts
src/
  app/[locale]/           # routes only
  application/  composition/  domain/  infrastructure/
  features/<name>/        # components with colocated tests
  shared/config/  shared/i18n/  shared/lib/  shared/ui/
e2e/                      # Playwright journeys
```

## Content and message boundaries

- `content/` holds facts about the author. `messages/` holds interface copy.
- Content is parsed once by its Zod schema when loaded. Components receive typed
  entities and never raw frontmatter.

## Errors

- Use cases return a typed result for expected failures such as invalid input,
  rate limits or failed delivery. They throw only on programming errors.
- Invalid content fails the build and names the file and field.

## Traceability

| Requirement        | Test                                        | Status  |
| ------------------ | ------------------------------------------- | ------- |
| `AR-01` to `AR-06` | `npm run lint` (`eslint-plugin-boundaries`) | Covered |
| `AR-07`            | `npm run build` (`server-only`)             | Planned |
| `AR-08`            | Checked in review                           | Planned |

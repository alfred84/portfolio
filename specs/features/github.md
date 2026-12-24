# Pinned Repositories

Status: Approved. Prefix: `GH`.

## Context

A curated list of public repositories the author chooses. Optional GitHub data
may enrich the list at build time. The site works when that data is missing.

The list is an extra Home block after Approach and before Contact. It is not a
header section, so the shell ids stay unchanged.

## User stories

- As a hiring manager, I open public code the author chose to show.
- As the author, I pick the repositories in config, without depending on GitHub.

## Requirements

| ID      | Requirement                                                                                           |
| ------- | ----------------------------------------------------------------------------------------------------- |
| `GH-01` | Home lists the pinned repositories from `content/site.config.ts`: name, description, tech and link.   |
| `GH-02` | Each entry is chosen by the author. The site never invents a repository, description or technology.   |
| `GH-03` | A missing list, or a placeholder entry, stays visible as `TODO(me)`. It is not a broken link.         |
| `GH-04` | Each description exists in English and Spanish. `content:check` fails when one locale is missing.     |
| `GH-05` | Build-time GitHub data may add stars and the primary language. The curated fields stay if it fails.   |
| `GH-06` | The site builds and renders with no GitHub token and with no network access to GitHub.                |
| `GH-07` | The browser makes no GitHub request. Enrichment runs only on the server, at build time.               |
| `GH-08` | Each repository link is an `https` GitHub URL and has an accessible name that includes the repo name. |

## Acceptance criteria

- **Curated list.** Given two pinned repositories in config, when Home loads,
  then both names, descriptions, technologies and links are visible.
- **No API.** Given GitHub is unreachable, when the site builds, then the
  curated list still appears and the build succeeds.
- **Placeholder.** Given a pinned entry that is still `TODO(me)`, then the text
  is visible and is not rendered as a link.
- **Locale.** Given Home in Spanish, then each description is the Spanish text.

## Edge cases

- Until the author supplies the list, Home shows `TODO(me)`.
- Stars and language are omitted when GitHub data is missing. Visitors see no error.
- A token, if present, stays in a server-only environment variable.

## Non-functional

- Pages stay statically generated. Enrichment does not add a client request.
- Cards are a list. No client JavaScript.

## Out of scope

Contribution graphs, follower counts, automatic pin sync from the GitHub profile,
and featured case studies (those belong to [featured-projects.md](featured-projects.md)).

## Traceability

| Requirement               | Test                                                      | Status  |
| ------------------------- | --------------------------------------------------------- | ------- |
| `GH-01`, `GH-03`, `GH-08` | `src/features/github/pinned-repositories.test.tsx`        | Covered |
| `GH-02`                   | Checked in review against `content/site.config.ts`        | Covered |
| `GH-04`                   | `src/domain/site/site-config.test.ts`                     | Covered |
| `GH-04`                   | `src/infrastructure/content/content-check.test.ts`        | Covered |
| `GH-05`, `GH-06`, `GH-07` | `src/application/github/load-pinned-repositories.test.ts` | Covered |
| First-list criterion      | `src/features/github/pinned-repositories.test.tsx`        | Covered |
| Placeholder criterion     | `e2e/home.spec.ts`                                        | Covered |

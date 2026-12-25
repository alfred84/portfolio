# Publishing

Status: Approved. Prefix: `PB`.

## Context

Decides which content reaches production. Unfinished projects and posts stay out
of the public site without blocking the finished ones.

## User stories

- As the author, I publish finished projects while others are still in progress.
- As the author, I review drafts in development and in preview deployments.
- As a recruiter, I never see an unfinished page.

## Requirements

| ID      | Requirement                                                                                                                                                                 |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PB-01` | Projects and posts have a required `draft` boolean. It must be equal in both locales.                                                                                       |
| `PB-02` | In production, a draft is absent from pages, listings, tags, previous and next links, `generateStaticParams`, sitemap, JSON-LD, social images and RSS. Its URL returns 404. |
| `PB-03` | In development and preview, a draft is visible with a "Draft" label and is marked `noindex`.                                                                                |
| `PB-04` | `DEPLOY_ENV` is `development`, `preview` or `production`. When unset, it is read from the host, then from `NODE_ENV`. An unknown environment counts as production.          |
| `PB-05` | The strict check fails on any `TODO(me)` in published content.                                                                                                              |
| `PB-06` | The strict check fails when an enabled locale has fewer than 3 published featured projects.                                                                                 |
| `PB-07` | Outside strict mode, and for drafts in every mode, `TODO(me)` is a warning.                                                                                                 |
| `PB-08` | In production, a reference to a draft project, for example from a skill, is left out without an error.                                                                      |
| `PB-09` | A production deployment runs the strict check before it builds, so it cannot bypass CI.                                                                                     |

**Published content** is everything in an enabled locale except items with
`draft: true`. Profile, skills and experience have no draft flag, so they are
always published.

## Acceptance criteria

- **Production.** Given a draft project, when the site is built for production,
  then no page, sitemap entry, feed or JSON-LD contains it and its URL returns 404.
- **Preview.** Given the same draft in a preview deployment, then its page opens
  with the "Draft" label and a `noindex` directive.
- **Draft placeholder.** Given a `TODO(me)` only in a draft, when the strict check
  runs, then it passes and lists a warning.
- **Published placeholder.** Given a `TODO(me)` in a published project, when the
  strict check runs, then it fails and names file and field.
- **Minimum.** Given 2 published featured projects, when the strict check runs,
  then it fails and says that 3 are required.

## Edge cases

- A draft is hidden on the site, but its file is still visible in a public
  repository. Confidential facts must never be written in a draft.
- When a published item becomes a draft, its URL returns 404 after the next
  deployment.

## Non-functional

- One domain function decides visibility. Pages, sitemap and feeds all use it.
- E2E runs in two modes: preview, with drafts and both locales, and production.

## Out of scope

Scheduled publishing, private preview links.

## Traceability

| Requirement               | Test                                                                 | Status  |
| ------------------------- | -------------------------------------------------------------------- | ------- |
| `PB-01`, `PB-02`, `PB-08` | `src/domain/publishing/visibility.test.ts`, `e2e/publishing.spec.ts` | Planned |
| `PB-08`                   | `src/application/skill/link-skill-projects.test.ts`                  | Covered |
| `PB-02`                   | `src/application/projects/list-projects.test.ts`                     | Covered |
| `PB-02`                   | `src/application/projects/load-project.test.ts`                      | Covered |
| `PB-02`                   | `e2e/production/projects.spec.ts`                                    | Covered |
| `PB-03`                   | `src/application/projects/list-projects.test.ts`                     | Covered |
| `PB-03`                   | `src/application/projects/load-project.test.ts`                      | Covered |
| `PB-03`                   | `e2e/projects.spec.ts`                                               | Covered |
| `PB-03`                   | `e2e/publishing.spec.ts`                                             | Planned |
| `PB-04`                   | `src/shared/config/deploy-env.test.ts`                               | Covered |
| `PB-05`, `PB-06`, `PB-07` | `src/infrastructure/content/content-check.test.ts`                   | Covered |
| `PB-09`                   | `.github/workflows/ci.yml`, `scripts/prebuild.ts`                    | Covered |

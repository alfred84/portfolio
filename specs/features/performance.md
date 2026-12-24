# Performance

Status: Approved. Prefix: `PF`.

## Context

A slow portfolio argues against its author. Budgets are enforced in CI.

## User stories

- As a recruiter on a phone, I see content almost at once.

## Budgets

| Metric                                  | Budget   | Enforced by                      |
| --------------------------------------- | -------- | -------------------------------- |
| LCP                                     | < 2.5 s  | Lighthouse CI                    |
| CLS                                     | < 0.1    | Lighthouse CI                    |
| TBT, lab substitute for INP             | < 200 ms | Lighthouse CI                    |
| INP                                     | < 200 ms | Field data after release         |
| Lighthouse, all four categories         | >= 95    | Lighthouse CI, median of 3 runs  |
| Initial JavaScript per page, compressed | 170 kB   | Bundle check in CI (provisional) |

INP needs real interactions, so Lighthouse cannot measure it. The JavaScript
budget is provisional: Phase 2 measures the real baseline and this spec is
updated with it.

## Requirements

| ID      | Requirement                                                                                   |
| ------- | --------------------------------------------------------------------------------------------- |
| `PF-01` | Lighthouse CI fails when a budget above is not met.                                           |
| `PF-02` | A bundle check fails when a page exceeds the JavaScript budget.                               |
| `PF-03` | All content pages are statically generated.                                                   |
| `PF-04` | Images use `next/image` with dimensions and `sizes`. At most one image per page has priority. |
| `PF-05` | Fonts are self-hosted, subset and use `display: swap` with an adjusted fallback.              |
| `PF-06` | Mermaid and Turnstile load only when needed.                                                  |
| `PF-07` | No third-party requests on first load. Analytics, if added, is cookie-free and behind a flag. |

## Acceptance criteria

- **Static.** Given a production build, then every content route is reported as
  static.
- **First load.** Given Home, when it loads, then all requests go to the site's
  own origin.

## Edge cases

- Lighthouse results vary on shared runners, so CI uses the median of 3 runs.

## Out of scope

Service worker, offline support.

## Traceability

| Requirement        | Test                           | Status  |
| ------------------ | ------------------------------ | ------- |
| `PF-01`            | `lighthouserc.json` in CI      | Planned |
| `PF-02`, `PF-03`   | `scripts/check-build.ts` in CI | Planned |
| `PF-04` to `PF-07` | `e2e/performance.spec.ts`      | Planned |

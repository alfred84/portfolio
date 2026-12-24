# Tasks

Status: Approved.

Each task is one reviewable step. **Red/green** means two commits: `test(scope)`
with failing tests, then `feat(scope)`. A `refactor(scope)` commit follows only
when needed. The commit that turns a test green also updates the traceability
table of its spec.

## Phase 0: tooling

- [x] T-001 Repository files, Next.js, Tailwind, lint, tests, hooks, typed env, CI (`SC-03`, `SC-06`, `SC-07`)

## Phase 1: SDD setup

- [x] T-101 Core specs and ADR 001
- [x] T-102 Feature specs
- [x] T-103 Plan and tasks
- [x] T-104 `AGENTS.md`, rules and skills
- [x] T-105 Author review of all specs

## Phase 2: foundation

| Task  | Work                                                               | Spec                                                 | Commit                                                  |
| ----- | ------------------------------------------------------------------ | ---------------------------------------------------- | ------------------------------------------------------- |
| T-201 | Layer boundaries in ESLint                                         | `AR-01` to `AR-06`                                   | `build(lint): enforce architecture boundaries`          |
| T-202 | Color, type, spacing tokens with a contrast test                   | `DS-01`, `DS-02`                                     | Red/green `tokens`                                      |
| T-203 | `Container`, `Section`, `Heading`, `Link`, `Button`                | `DS-03` to `DS-06`                                   | Red/green `ui`                                          |
| T-204 | `Card`, `Badge`, `Icon`, `Prose`, `Skeleton`, `Placeholder`        | `DS-07`, `DS-08`                                     | Red/green `ui`                                          |
| T-205 | Locale routing, root redirect, typed messages                      | `IN-01` to `IN-03`, `IN-05`, `IN-11` to `IN-14`      | Red/green `locale`                                      |
| T-206 | Locale-aware dates and numbers                                     | `IN-10`                                              | Red/green `locale`                                      |
| T-207 | Theme provider without flash                                       | `DS-09`                                              | Red/green `theme`                                       |
| T-208 | Security headers, Report-Only CSP and test of inline script hashes | `SC-01`, `SC-02`                                     | Red/green `security`, then `docs(adr)` with the result  |
| T-209 | Server-only environment module                                     | `SC-04`, `AR-07`, `PB-04`                            | Red/green `env`                                         |
| T-210 | Site config schema and `ContentRepository`                         | `AR-04`, `AV-01`, `PB-01`                            | Red/green `content`                                     |
| T-211 | `content:check` with parity, placeholders and review flags         | `IN-06` to `IN-09`, `PB-05` to `PB-07`, `IN-15`      | Red/green `content`                                     |
| T-212 | Header, footer, skip link                                          | `AR-08`, `SH-01`, `SH-02`, `SH-04`, `SH-08`, `SH-09` | Red/green `shell`                                       |
| T-213 | Mobile menu                                                        | `SH-05`, `SH-06`                                     | Red/green `shell`                                       |
| T-214 | Theme toggle and language switcher                                 | `SH-07`, `IN-04`, `IN-13`                            | Red/green `shell`                                       |
| T-215 | Localized not-found and error pages                                | `SH-10`                                              | Red/green `shell`                                       |
| T-216 | axe matrix: locales by themes                                      | `AX-01`, `AX-02`, `AX-05`, `AX-09`, `AX-10`          | `test(accessibility): check every page in all variants` |
| T-217 | Lighthouse CI and build check                                      | `PF-01` to `PF-03`                                   | `ci(performance): enforce budgets`                      |
| T-218 | Development-only `/design` page                                    | `DS-12`, `DS-13`                                     | Red/green `design-preview`                              |
| T-219 | **Author reviews `/design`; Phase 3 waits for approval**           | `DS-01`, `DS-12`                                     | `docs(spec)` with the changes                           |

## Phase 3: home sections

| Task  | Work                                      | Spec                        | Commit                   |
| ----- | ----------------------------------------- | --------------------------- | ------------------------ |
| T-301 | Availability rules and badge              | `AV-02` to `AV-05`          | Red/green `availability` |
| T-302 | Profile schema and hero                   | `HR-01` to `HR-05`          | Red/green `hero`         |
| T-303 | About and certifications                  | `AB-01` to `AB-04`          | Red/green `about`        |
| T-304 | Skills without project links              | `SK-01` to `SK-03`, `SK-06` | Red/green `skills`       |
| T-305 | Experience timeline                       | `EX-01` to `EX-06`          | Red/green `experience`   |
| T-306 | Engineering approach with evidence links  | `EA-01` to `EA-05`          | Red/green `approach`     |
| T-307 | Contact links without the form            | `CT-01`                     | Red/green `contact`      |
| T-308 | Resume page, download and print style     | `RS-01` to `RS-06`          | Red/green `resume`       |
| T-309 | Active-section highlight                  | `SH-03`                     | Red/green `shell`        |
| T-310 | Pinned repositories, optional GitHub data | Spec to add before starting | Red/green `github`       |

## Phase 4: projects

| Task  | Work                                                       | Spec                                                 | Commit               |
| ----- | ---------------------------------------------------------- | ---------------------------------------------------- | -------------------- |
| T-401 | Project schema and confidentiality rules                   | `FP-01`, `FP-11`                                     | Red/green `projects` |
| T-402 | Seed seven project files in both locales, all drafts       | `FP-12`                                              | `feat(projects)`     |
| T-403 | Listing use case and cards                                 | `FP-02` to `FP-04`, `PB-02`, `PB-03`                 | Red/green `projects` |
| T-404 | Case study layout                                          | `FP-05`, `FP-07`, `FP-10`, `FP-13`, `PB-02`, `PB-03` | Red/green `projects` |
| T-405 | Table of contents                                          | `FP-06`                                              | Red/green `projects` |
| T-406 | Screenshots and placeholders                               | `FP-08`                                              | Red/green `projects` |
| T-407 | Diagrams with lazy Mermaid                                 | `FP-09`, `PF-06`                                     | Red/green `projects` |
| T-408 | Skill to project links                                     | `SK-04`, `SK-05`, `PB-08`                            | Red/green `skills`   |
| T-409 | Subtle motion, measured against budget                     | `DS-10`, `DS-11`, `AX-11`                            | Red/green `motion`   |
| T-411 | Strict content check in CI and before the production build | `IN-07`, `PB-09`                                     | `ci(content)`        |
| T-410 | Tag `v0.1.0`                                               | Plan                                                 | Release              |

**MVP cut line.** Everything above ships in `v0.1.0`.

## Phase 5: contact, blog, SEO

| Task  | Work                                                     | Spec                                                   | Commit              |
| ----- | -------------------------------------------------------- | ------------------------------------------------------ | ------------------- |
| T-501 | Contact message schema                                   | `CT-02`, `CT-12`                                       | Red/green `contact` |
| T-502 | `SendContactMessage` with fake ports                     | `CT-03`, `CT-05` to `CT-09`                            | Red/green `contact` |
| T-503 | Resend and console notifiers                             | `CT-12`, `SC-05`                                       | Red/green `contact` |
| T-504 | Turnstile verifier                                       | `CT-06`                                                | Red/green `contact` |
| T-505 | Upstash and in-memory rate limiters                      | `CT-07`, `CT-08`                                       | Red/green `contact` |
| T-506 | Server Action and redacted logs                          | `CT-13`                                                | Red/green `contact` |
| T-507 | Accessible form                                          | `CT-04`, `CT-10`, `CT-11`, `CT-14`, `AX-08`            | Red/green `contact` |
| T-508 | Post schema, listing, tags, header link                  | `BL-01` to `BL-03`, `BL-06`, `BL-09`, `PB-02`, `PB-03` | Red/green `blog`    |
| T-509 | Post page with highlighting and contents                 | `BL-04`, `BL-05`                                       | Red/green `blog`    |
| T-510 | RSS and empty state                                      | `BL-07`, `BL-08`, `PB-02`                              | Red/green `blog`    |
| T-511 | Example draft and `docs/content-backlog.md`              | `BL-03`                                                | `docs(blog)`        |
| T-512 | Metadata and alternates                                  | `SE-01`, `SE-02`, `SE-08`, `IN-12`                     | Red/green `seo`     |
| T-513 | Social images                                            | `SE-03`, `PB-02`                                       | Red/green `seo`     |
| T-514 | Sitemap and robots                                       | `SE-04`, `SE-05`, `PB-02`, `IN-12`                     | Red/green `seo`     |
| T-515 | JSON-LD                                                  | `SE-06`, `SE-07`, `PB-02`                              | Red/green `seo`     |
| T-517 | Generic favicon until the author supplies the final mark | `SE-09`                                                | Red/green `seo`     |
| T-516 | Tag `v0.2.0`                                             | Plan                                                   | Release             |

## Phase 6: hardening and release

| Task  | Work                                               | Spec                      | Commit                |
| ----- | -------------------------------------------------- | ------------------------- | --------------------- |
| T-601 | Keyboard journeys                                  | `AX-03`, `AX-04`          | `test(accessibility)` |
| T-602 | Reflow, target size and reduced motion             | `AX-06`, `AX-07`, `AX-11` | `test(accessibility)` |
| T-603 | Manual accessibility checks with the author        | Accessibility checklist   | `docs(accessibility)` |
| T-604 | Performance tuning against final content           | `PF-04` to `PF-07`        | `perf(...)`           |
| T-605 | Bundle secret check                                | `SC-04`                   | `test(security)`      |
| T-606 | `SECURITY.md`, `CONTRIBUTING.md`, deployment guide | `SC-08`                   | `docs(...)`           |
| T-607 | Full README                                        | Brief                     | `docs(readme)`        |
| T-608 | Removed: moved to T-411, because the MVP needs it  | -                         | -                     |
| T-609 | Tag `v1.0.0`                                       | Definition of done        | Release               |
| T-610 | Enforce the CSP, before T-609                      | `SC-09`                   | Red/green `security`  |

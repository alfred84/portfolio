# Constitution

Status: Approved

Non-negotiable principles. If a spec, rule or task conflicts with this file,
this file wins.

## Purpose

Convince a recruiter or engineering manager within 60 seconds, and hold up to a
deep technical review of the code.

## 1. Honest content

- Facts about the author, clients and results come only from the author.
- A missing fact is a visible `TODO(me)` placeholder, never a guess.
- Client work follows its `confidentiality` flag everywhere: site, repository,
  tests, commit messages and image metadata.
- Drafted Spanish copy is marked as unreviewed until the author approves it.
  Unreviewed text never reaches production.

## 2. Spec first

- Order of work: spec, failing test, implementation, refactor.
- No behavior without a requirement ID, and no requirement without a test or a
  named manual check.

## 3. Accessible by default

- WCAG 2.2 AA in both locales and both themes.
- Everything works with a keyboard. Content never depends on motion.

## 4. Fast by default

- Server Components and static generation unless a requirement needs otherwise.
- Client JavaScript has to justify its cost against the performance budgets.

## 5. Secure by default

- Input is validated on the server. Client validation is only a convenience.
- Secrets stay in server-only environment variables. Logs contain no personal
  data.

## 6. Simple architecture

- Dependencies point inward, and tooling enforces it.
- An abstraction needs a current use: a second adapter, a test seam or a
  boundary. Possible future needs are not enough.

## 7. Language

- Code, comments, commits, specs and docs are in English.
- The site is in English (default) and Spanish.

## 8. Scope

- Phases 0 to 4 produce a deployable site.
- Ideas beyond the brief go to the README roadmap.

## Quality bar

| Gate                             | Threshold                            |
| -------------------------------- | ------------------------------------ |
| Lint, typecheck, formatting      | No errors or warnings                |
| Coverage, domain and application | 100%                                 |
| Coverage, overall                | 90%, exclusions documented in config |
| axe                              | No violations                        |
| Lighthouse                       | 95 or higher in all four categories  |

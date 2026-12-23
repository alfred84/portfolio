# Plan

Status: Approved. The atomic breakdown is in [tasks.md](tasks.md).

| Phase | Goal                                           | Branches                                                        | Exit condition                                              |
| ----- | ---------------------------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------- |
| 0     | Repository and tooling                         | `chore/tooling`                                                 | All local checks pass                                       |
| 1     | Specs, rules, skills                           | `docs/sdd-setup`                                                | **Author approves the specs**                               |
| 2     | Foundation                                     | `feat/design-system`, `feat/i18n`, `feat/content`, `feat/shell` | Empty bilingual site with shell, themes and `content:check` |
| 3     | Home sections                                  | One per section                                                 | Home complete except projects                               |
| 4     | Projects and case studies                      | `feat/projects`                                                 | **Deployable MVP**, tag `v0.1.0`                            |
|       | **MVP cut line: everything above ships first** |                                                                 |                                                             |
| 5     | Contact, blog, SEO                             | `feat/contact-form`, `feat/blog`, `feat/seo`                    | Feature complete, tag `v0.2.0`                              |
| 6     | Hardening and release                          | `chore/hardening`                                               | Definition of done met, tag `v1.0.0`                        |

## MVP cut line

The MVP is Phases 0 to 4, released as `v0.1.0`. It can go to production when:

- the strict content check passes, with at least 3 published featured projects;
- CI is green, including axe and the performance budgets.

| In the MVP                                     | After the MVP                                             |
| ---------------------------------------------- | --------------------------------------------------------- |
| Home, projects and case studies, resume        | Contact form (email and profile links ship in the MVP)    |
| English, and Spanish once approved and enabled | Blog, RSS and the Blog link in the header                 |
| Themes, accessibility checks, security headers | Full metadata, social images, sitemap, robots and JSON-LD |
| Drafts, strict content check, budgets in CI    | Enforced CSP (Report-Only in the MVP)                     |

If scope must shrink, it is cut in this order: motion (T-409), Mermaid rendering
(T-407, static diagrams stay), pinned repositories (T-310). Tests, accessibility
and content integrity are never cut.

## Order and dependencies

```mermaid
flowchart LR
  tokens[DesignTokens] --> primitives[Primitives]
  primitives --> shell[Shell]
  i18n[I18n] --> shell
  boundaries[BoundaryLint] --> content[ContentLayer]
  content --> sections[HomeSections]
  shell --> sections
  sections --> projects[Projects]
  projects --> seo[SEO]
  content --> blog[Blog]
  sections --> contact[ContactForm]
```

- The boundary lint rule comes before the first domain file, so no violation is
  ever committed.
- Security headers come in Phase 2, not Phase 6. Adding a CSP late tends to
  break finished features.
- Lighthouse and the bundle check start in Phase 2, as soon as there is a real
  page to measure.

## Content needed from the author

| Needed for | Content                                                                                |
| ---------- | -------------------------------------------------------------------------------------- |
| Phase 3    | Title, value proposition, bio, start year, certifications, skills, roles, availability |
| Phase 3    | Public email, GitHub and LinkedIn URLs, pinned repositories, resume PDF                |
| Phase 4    | Projects to feature, what may be disclosed, real results, screenshots                  |
| Phase 5    | Domain, Resend and Turnstile accounts, optional Upstash account                        |

Missing content does not block development. It appears as `TODO(me)` and blocks
only the production deployment.

## Risks

| Risk                                                  | Response                                                            |
| ----------------------------------------------------- | ------------------------------------------------------------------- |
| Client confidentiality is broken by a commit          | Neutral slugs and `anonymized` by default until confirmed           |
| Inline script hashes prove unreliable on static pages | Tested in T-208. Fallback is `'unsafe-inline'`, recorded in ADR 002 |
| Animation library exceeds the JavaScript budget       | CSS first; measure before and after adding `motion`                 |
| Tooling lags behind TypeScript 7 and ESLint 10        | Dependabot ignores those majors; reviewed at each release           |

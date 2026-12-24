# Featured Projects

Status: Approved. Prefix: `FP`.

## Context

The most important section. Each project shows a real problem, the decisions
taken and the outcome, first as a card and then as a full case study.

## User stories

- As a recruiter, I scan the cards and see role, problem and stack quickly.
- As an engineering manager, I read the reasoning and trade-offs in depth.
- As the author, I add a project by adding content files, without code changes.

## Data model

One MDX file per project and locale: `content/<locale>/projects/<slug>.mdx`.
Frontmatter holds the structured fields. The body holds the long sections.

| Field             | Type                                                                   | Required |
| ----------------- | ---------------------------------------------------------------------- | -------- |
| `slug`            | kebab-case, equal to the file name                                     | yes      |
| `title`           | text, up to 80 characters                                              | yes      |
| `period`          | start `YYYY-MM`, optional end                                          | yes      |
| `featured`        | boolean                                                                | yes      |
| `order`           | positive integer, unique                                               | yes      |
| `draft`           | boolean, see [publishing.md](publishing.md)                            | yes      |
| `overview`        | text, up to 240 characters                                             | yes      |
| `role`            | text                                                                   | yes      |
| `techStack`       | groups of `category` and `items`                                       | yes      |
| `keyFeatures`     | list, 1 to 8                                                           | yes      |
| `results`         | list of `statement` with optional `metric`                             | yes      |
| `media`           | list of `src`, `alt`, `width`, `height`, optional `caption`            | no       |
| `diagram`         | `src`, `alt`, `description`, or `mermaid` with `alt` and `description` | no       |
| `links`           | optional `repo`, `demo`                                                | no       |
| `confidentiality` | `public`, `anonymized` or `nda`                                        | yes      |
| `needsReview`     | boolean                                                                | no       |

Body sections: Challenge, Solution, Architecture.

## Requirements

| ID      | Requirement                                                                                                                    |
| ------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `FP-01` | Every project is validated by the schema above. Invalid content fails the build with file and field.                           |
| `FP-02` | Home shows featured projects by `order`. `/projects` shows all of them. Drafts follow [publishing.md](publishing.md).          |
| `FP-03` | A card shows title, role, overview, main technologies (up to 5), the first result and a link to the case study.                |
| `FP-04` | The whole card is clickable but contains one link, named after the project.                                                    |
| `FP-05` | A case study has, in order: Overview, Role, Challenge, Solution, Architecture, Tech Stack, Key Features, Results, Screenshots. |
| `FP-06` | A sticky table of contents highlights the current section on wide screens and collapses on small ones.                         |
| `FP-07` | A section without content is not rendered and is not in the table of contents. `TODO(me)` counts as content.                   |
| `FP-08` | Screenshots reserve their aspect ratio. A missing image shows a labeled `Placeholder`.                                         |
| `FP-09` | A diagram has alt text and a visible text description. Mermaid loads only when in view, with the text as fallback.             |
| `FP-10` | `anonymized` and `nda` projects show a confidentiality note.                                                                   |
| `FP-11` | For `anonymized` and `nda`, the schema rejects `links`. For `nda`, it also rejects `media`.                                    |
| `FP-12` | A `TODO(me)` value is shown as a visible placeholder, never hidden and never replaced.                                         |
| `FP-13` | A case study ends with links to the previous and next project and to Contact.                                                  |

## Acceptance criteria

- **Order.** Given three featured projects with order 2, 1 and 3, then Home shows
  them as 1, 2, 3.
- **Confidential.** Given an `nda` project with a repository link, when content
  is validated, then it fails and names `links`.
- **Missing metric.** Given a result that contains `TODO(me)`, then the page shows
  the placeholder and `content:check` reports it.
- **No diagram script.** Given JavaScript is off, then the text description of
  the diagram is readable.
- **Unknown slug.** Given `/en/projects/unknown`, then the response is 404.

## Seed content

Structure only, with neutral slugs. Client and product names are not written in
the repository until the author confirms what may be disclosed. Every seed project
starts with `draft: true`.

| Slug                                      | Initial `confidentiality` |
| ----------------------------------------- | ------------------------- |
| `offline-first-desktop-management-system` | `anonymized`              |
| `multi-tenant-saas-platform`              | `anonymized`              |
| `banking-operations-platform`             | `anonymized`              |
| `credit-scoring-engine`                   | `anonymized`              |
| `public-sector-micro-frontends`           | `anonymized`              |
| `real-time-maritime-tracking`             | `anonymized`              |
| `ai-digital-transformation-apps`          | `anonymized`              |

## Edge cases

- With no featured project, Home shows a short message and a link to all projects.
- With one or two projects, the grid leaves no empty columns.
- Image metadata is stripped, so files do not reveal clients.

## Non-functional

- Pages are statically generated. Mermaid is never part of the initial bundle.

## Out of scope

Filtering, search, comments, view counters.

## Traceability

| Requirement                        | Test                                               | Status  |
| ---------------------------------- | -------------------------------------------------- | ------- |
| `FP-01`, `FP-11`                   | `src/domain/project/project.test.ts`               | Covered |
| `FP-02`                            | `src/application/projects/list-projects.test.ts`   | Covered |
| `FP-03`, `FP-04`, `FP-12`          | `src/features/projects/project-card.test.tsx`      | Covered |
| `FP-05`, `FP-07`, `FP-10`, `FP-13` | `src/features/projects/case-study.test.tsx`        | Covered |
| `FP-06`                            | `src/features/projects/table-of-contents.test.tsx` | Covered |
| `FP-08`                            | `src/features/projects/project-media.test.tsx`     | Covered |
| `FP-09`                            | `src/features/projects/diagram.test.tsx`           | Planned |
| Journey and 404                    | `e2e/projects.spec.ts`                             | Covered |

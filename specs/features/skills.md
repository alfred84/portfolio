# Technical Skills

Status: Approved. Prefix: `SK`.

## Context

Skills grouped by category. Depth is shown by where a skill was used, not by a
self-rating.

## User stories

- As a recruiter, I check that required technologies are present.
- As a hiring manager, I see in which context each one was used.

## Requirements

| ID      | Requirement                                                                              |
| ------- | ---------------------------------------------------------------------------------------- |
| `SK-01` | Categories in order: Frontend, Backend, Mobile/Desktop, Cloud/DevOps, Data, AI, Quality. |
| `SK-02` | Each skill has a name and an optional context of up to 100 characters.                   |
| `SK-03` | No bars, percentages, stars or level labels. The schema has no field for them.           |
| `SK-04` | A skill can reference project slugs. The page links to those case studies.               |
| `SK-05` | A reference to a missing project fails `content:check`.                                  |
| `SK-06` | An empty category is not rendered.                                                       |

## Acceptance criteria

- **Evidence.** Given a skill that references a project, then a link to that case
  study is shown with the project title.
- **Broken reference.** Given a skill that references an unknown slug, when
  `content:check` runs, then it fails and names the skill.

## Edge cases

- A skill used in many projects links to at most three.

## Non-functional

- Semantic lists under category headings. No client JavaScript.

## Out of scope

Filtering, tag clouds, technology logos.

## Traceability

| Requirement      | Test                                               | Status  |
| ---------------- | -------------------------------------------------- | ------- |
| `SK-01`, `SK-06` | `src/features/skills/skills.test.tsx`              | Covered |
| `SK-02`, `SK-03` | `src/domain/skill/skill.test.ts`                   | Covered |
| `SK-04`          | `src/features/skills/skills.test.tsx`              | Covered |
| `SK-05`          | `src/infrastructure/content/content-check.test.ts` | Covered |

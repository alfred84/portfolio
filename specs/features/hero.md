# Hero

Status: Approved. Prefix: `HR`.

## Context

The first screen. It answers who, what and whether the author is available.

## User stories

- As a recruiter, I understand the role and seniority within seconds.
- As a hiring manager, I go straight to projects, resume or contact.

## Requirements

| ID      | Requirement                                                                      |
| ------- | -------------------------------------------------------------------------------- |
| `HR-01` | Shows name (the only `h1`), title and a one-line value proposition from content. |
| `HR-02` | Shows the availability badge defined in [availability.md](availability.md).      |
| `HR-03` | Has three actions: View projects (primary), Download resume, Contact.            |
| `HR-04` | Links to GitHub and LinkedIn with accessible names.                              |
| `HR-05` | The value proposition is at most 140 characters. The schema rejects longer text. |

## Acceptance criteria

- **First screen.** Given a 360 by 740 viewport, when Home loads, then name,
  title, value proposition and the primary action are visible without scrolling.
- **Actions.** Given the hero, when I activate View projects, then the projects
  section is in view and the URL ends in `#projects`.
- **Missing resume.** Given no resume file is configured, then the download
  action is not rendered.

## Edge cases

- Long names and Spanish text wrap without overflow at 320 px.

## Non-functional

- The largest element is text, rendered on the server and not animated.

## Out of scope

Photo, typing effects, background video.

## Traceability

| Requirement            | Test                                 | Status  |
| ---------------------- | ------------------------------------ | ------- |
| `HR-01` to `HR-04`     | `src/features/hero/hero.test.tsx`    | Covered |
| `HR-05`                | `src/domain/profile/profile.test.ts` | Covered |
| First-screen criterion | `e2e/home.spec.ts`                   | Covered |

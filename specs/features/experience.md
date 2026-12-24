# Experience

Status: Approved. Prefix: `EX`.

## Context

A concise timeline of roles. The resume holds the full detail.

## User stories

- As a recruiter, I check seniority, continuity and recent roles.

## Requirements

| ID      | Requirement                                                                             |
| ------- | --------------------------------------------------------------------------------------- |
| `EX-01` | Roles are sorted by start date, newest first. Current roles come before past ones.      |
| `EX-02` | A role shows title, company or neutral description, period, location or remote.         |
| `EX-03` | Each role has two or three impact bullets. The schema rejects other counts.             |
| `EX-04` | A role with `confidential: true` shows its neutral description, never the company name. |
| `EX-05` | The section links to the resume page.                                                   |
| `EX-06` | Dates use `time` with a machine-readable value. A current role says "Present".          |

## Acceptance criteria

- **Order.** Given one current and two past roles, then the current one is first.
- **Confidential.** Given a confidential role, when content is validated, then a
  company name in the file is an error, so it cannot reach the repository.
- **Locale.** Given `/es`, then months and "Present" are in Spanish.

## Edge cases

- Overlapping roles are valid and sorted by start date.
- An end date before the start date fails validation.

## Non-functional

- The timeline is an ordered list. Its line is decorative. No client JavaScript.

## Out of scope

Expandable roles, company logos.

## Traceability

| Requirement               | Test                                          | Status  |
| ------------------------- | --------------------------------------------- | ------- |
| `EX-01`, `EX-03`, `EX-04` | `src/domain/experience/experience.test.ts`    | Covered |
| `EX-02`, `EX-05`, `EX-06` | `src/features/experience/experience.test.tsx` | Covered |

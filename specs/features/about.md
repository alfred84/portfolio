# About

Status: Approved. Prefix: `AB`.

## Context

A short, human summary of experience, specialization and working philosophy.

## User stories

- As a hiring manager, I learn how the author works, not only what they used.
- As a recruiter, I can verify certifications.

## Requirements

| ID      | Requirement                                                                                           |
| ------- | ----------------------------------------------------------------------------------------------------- |
| `AB-01` | Shows two to four short paragraphs from content.                                                      |
| `AB-02` | Shows selected certifications with name, issuer, year and an optional verification link.              |
| `AB-03` | Without certifications, that block and its heading are not rendered.                                  |
| `AB-04` | Years of experience are calculated from a start year in content, so the text does not go out of date. |

## Acceptance criteria

- **Certification link.** Given a certification with a verification URL, then its
  link name includes the certification name.
- **Empty state.** Given no certifications, then no empty heading or list exists.
- **Experience.** Given a start year and a fixed clock, then the page shows the
  expected number of full years.

## Edge cases

- A certification without a URL is plain text, not a dead link.

## Non-functional

- No client JavaScript.

## Out of scope

Personal photo gallery, hobbies, testimonials.

## Traceability

| Requirement               | Test                                                                                   | Status  |
| ------------------------- | -------------------------------------------------------------------------------------- | ------- |
| `AB-01`, `AB-02`, `AB-03` | `src/features/about/about.test.tsx`                                                    | Covered |
| `AB-04`                   | `src/domain/profile/profile.test.ts`, `src/domain/profile/years-of-experience.test.ts` | Covered |

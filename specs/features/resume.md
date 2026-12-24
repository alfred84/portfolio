# Resume

Status: Approved. Prefix: `RS`.

## Context

A web view and a PDF. Recruiters usually need the PDF for their own systems.

## User stories

- As a recruiter, I download the resume from any page in one or two actions.
- As a hiring manager, I read it on my phone without opening a PDF.

## Requirements

| ID      | Requirement                                                                                                                            |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `RS-01` | `/resume` shows the profile about paragraphs as the summary, plus experience, skills and certifications from the same content as Home. |
| `RS-02` | A download link gives the English PDF. The Spanish page offers the Spanish PDF first when it exists.                                   |
| `RS-03` | The link text states format, language and file size.                                                                                   |
| `RS-04` | The downloaded file has a descriptive name from config, not a generic one.                                                             |
| `RS-05` | `content:check` fails when a configured PDF is missing. Without one, no download link is rendered.                                     |
| `RS-06` | The page has a print style: no header, footer or controls, and dark text on white.                                                     |

## Acceptance criteria

- **Download.** Given a configured English PDF, when I activate the link, then a
  PDF is downloaded with the configured name.
- **Fallback.** Given only an English PDF, when I open `/es/resume`, then the link
  says that the file is in English.

## Edge cases

- Print output in dark mode is still dark text on white.

## Non-functional

- The PDF is a static file supplied by the author and is not generated.

## Out of scope

Generating the PDF from content, download tracking.

## Traceability

| Requirement        | Test                                               | Status  |
| ------------------ | -------------------------------------------------- | ------- |
| `RS-01` to `RS-04` | `src/features/resume/resume.test.tsx`              | Planned |
| `RS-05`            | `src/infrastructure/content/content-check.test.ts` | Planned |
| `RS-06`            | `e2e/resume.spec.ts`                               | Planned |

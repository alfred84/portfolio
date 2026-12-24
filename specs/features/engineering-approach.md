# Engineering Approach

Status: Approved. Prefix: `EA`.

## Context

How the author works, in short statements backed by evidence a reviewer can open.

## User stories

- As an engineering manager, I verify claims about quality in the repository.

## Requirements

| ID      | Requirement                                                                                       |
| ------- | ------------------------------------------------------------------------------------------------- |
| `EA-01` | Four topics: Architecture, Quality, Methodology, Security and accessibility.                      |
| `EA-02` | A topic has two to four statements of up to 160 characters.                                       |
| `EA-03` | A statement can link to evidence: a spec, test, ADR or workflow in this repository.               |
| `EA-04` | Evidence is stored as a repository path. `content:check` fails when the path does not exist.      |
| `EA-05` | The AI-assisted workflow is described as it is, with human review, and links to the AI usage log. |

## Acceptance criteria

- **Evidence.** Given a statement with evidence, then its link opens that file on
  the repository's default branch.
- **Moved file.** Given an evidence path that no longer exists, when
  `content:check` runs, then it fails and names the statement.

## Edge cases

- If the repository URL is not configured, statements appear without links.

## Non-functional

- No client JavaScript.

## Out of scope

Long essays. Those belong to the blog.

## Traceability

| Requirement               | Test                                               | Status  |
| ------------------------- | -------------------------------------------------- | ------- |
| `EA-01`, `EA-03`, `EA-05` | `src/features/approach/approach.test.tsx`          | Covered |
| `EA-02`                   | `src/domain/approach/approach.test.ts`             | Covered |
| `EA-04`                   | `src/infrastructure/content/content-check.test.ts` | Covered |

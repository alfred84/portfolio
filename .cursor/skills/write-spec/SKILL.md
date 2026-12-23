---
name: write-spec
description: Creates or changes a feature spec with stable requirement IDs, Given/When/Then criteria and a traceability table. Use when adding a feature, changing behavior, or when asked to write or update a spec.
---

# Write a Spec

1. Read `specs/README.md`, `specs/constitution.md` and related specs. Look for an
   existing requirement before adding one.
2. Ask the author about anything that changes scope. Do not fill gaps with guesses.
3. Write the file in `specs/features/<name>.md` with the template below. For a new
   prefix, add it to the table in `specs/README.md`.
4. Check that:
   - every requirement is testable and has one meaning;
   - every requirement has a traceability row;
   - nothing contradicts the constitution or another spec.
5. Add or update tasks in `specs/tasks.md`.
6. Commit only the spec files as `docs(spec): ...`.

## Template

```markdown
# Name

Status: Draft. Prefix: `XX`.

## Context

## User stories

## Requirements

| ID      | Requirement |
| ------- | ----------- |
| `XX-01` | ...         |

## Acceptance criteria

- **Short name.** Given ..., when ..., then ...

## Edge cases

## Non-functional

## Out of scope

## Traceability

| Requirement | Test | Status  |
| ----------- | ---- | ------- |
| `XX-01`     | path | Planned |
```

Keep a spec under about 120 lines. Split it when it covers two concerns.

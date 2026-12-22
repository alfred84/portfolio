---
name: a11y-review
description: Reviews pages or components against WCAG 2.2 AA with automated and keyboard checks. Use when asked for an accessibility review.
disable-model-invocation: true
---

# Accessibility Review

Scope: the changed UI, or the pages the author names. Requirements:
`specs/features/accessibility.md`.

1. Run `npm run test:e2e` and read the axe results.
2. With the keyboard only, check: order, visible focus, no traps, Escape closes
   overlays, focus returns to its origin.
3. Check structure: landmarks, one `h1`, heading levels, lists, labels, `lang`.
4. Check names: every control and link makes sense out of context.
5. Check states: errors tied to fields, async results announced, current item
   exposed.
6. Check 320 px width, 200% zoom, both themes and reduced motion.
7. Read alt text next to its image.

## Report

| Severity | Where | Problem | WCAG | Fix |
| -------- | ----- | ------- | ---- | --- |

- **Blocker:** a user cannot complete a task.
- **Major:** an AA criterion fails.
- **Minor:** an improvement beyond AA.

List what was not tested, such as real screen readers. Automated checks alone do
not prove conformance. Do not change code unless asked.

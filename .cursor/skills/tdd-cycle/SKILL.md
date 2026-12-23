---
name: tdd-cycle
description: Implements a specified requirement with a red, green, refactor cycle and one commit per step. Use when implementing a task from specs/tasks.md, adding behavior, or fixing a bug.
---

# TDD Cycle

Copy and track:

```
- [ ] Spec read, requirement IDs listed
- [ ] Red: tests fail on behavior, committed
- [ ] Green: minimum code passes, traceability updated, committed
- [ ] Refactor: committed separately, or not needed
- [ ] Full checks pass
```

## 1. Red

1. List the requirement IDs and acceptance criteria the task covers.
2. Write one test per criterion and edge case. Start each title with its ID.
3. Add typed stubs that throw `not implemented`.
4. Run `npm test -- <path>`. Read each failure. A test that already passes is too
   weak: make it stricter.
5. Run lint and typecheck, then commit `test(<scope>): ...`.

## 2. Green

1. Write the smallest code that passes. No extra options or branches.
2. Set the requirement to `Covered` in the spec's traceability table.
3. Commit `feat(<scope>): ...` or `fix(<scope>): ...`.

## 3. Refactor

Improve names, duplication and structure. Tests stay unchanged and green. Commit
`refactor(<scope>): ...`.

## 4. Verify

Run `npm run lint`, `npm run typecheck` and `npm run test:coverage`. For visible
changes, also run `npm run test:e2e`.

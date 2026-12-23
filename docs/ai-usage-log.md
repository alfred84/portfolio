# AI Usage Log

What was asked of the AI assistant (Cursor agent), what it produced, and what
was accepted or corrected. Only real events are recorded.

Entries under "Corrected" name who made the correction. `TODO(me)` marks
judgments that only the author can make.

## 2026-12-22: Phase 0, repository and tooling

**Asked:** set up the repository and tooling from a written brief: verified
compatible versions, strict TypeScript, lint, tests, hooks, typed environment
and CI.

**Produced:** the commits on `chore/tooling`.

**Decided by the author:**

- Every AI-assisted commit carries a `Co-authored-by` trailer.
- MIT license for code; all rights reserved for content.
- The Phase 0 and 1 plan, approved before implementation started.

**Corrected by the assistant during the work:**

- TypeScript 7 and ESLint 10 were the latest releases, but the lint toolchain
  did not support them. Both were held at the previous major version.
- The versions table was described as shared before it had been. It was posted
  before the first install.
- A repeated command produced a duplicate commit, and the lint commit imported
  a plugin installed one commit later. Both were fixed on the local, unpushed
  branch.
- One environment test passed against the unimplemented stub. The assertion was
  made stricter before the implementation was committed.

**Known gap:** the first commit has a body line longer than the 100 characters
that commitlint later enforced.

**Author review:** `TODO(me)`

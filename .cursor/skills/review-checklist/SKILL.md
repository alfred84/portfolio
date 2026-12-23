---
name: review-checklist
description: Reviews a branch against its specs, architecture, tests and the definition of done before a merge. Use when asked to review a branch or prepare a pull request.
disable-model-invocation: true
---

# Review Checklist

Compare the branch with `main`: `git log main..HEAD` and `git diff main...HEAD`.

- [ ] **Spec.** Every behavior change has a requirement ID. Traceability is
      current.
- [ ] **Tests.** They fail without the change and check behavior. Edge cases of
      the spec are covered.
- [ ] **Architecture.** Imports follow the layers. No abstraction without a
      current use.
- [ ] **Components.** Server by default, small client leaves, no needless effects.
- [ ] **Content.** No invented facts, no hardcoded text, both locales complete.
- [ ] **Confidentiality.** No client or product name outside `public` content,
      including commit messages.
- [ ] **Accessibility.** Keyboard, focus, names, contrast in both themes.
- [ ] **Performance.** No new client dependency without a measured cost.
- [ ] **Security.** Server validation, no secrets, no personal data in logs.
- [ ] **History.** Atomic commits, correct types, red before green, trailer.
- [ ] **Docs.** README, ADRs and AI log match reality.

Run `npm run lint`, `npm run typecheck`, `npm run test:coverage` and
`npm run test:e2e`, and report the real results.

## Report

Start with the verdict: ready or not ready. Then list findings by severity with
file, line and a concrete fix. Say what you did not check.

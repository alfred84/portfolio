# ADR 001: Pragmatic Clean Architecture

- Status: Proposed
- Date: 2026-12-22

## Context

The site is mostly static content plus one real workflow: the contact form,
which depends on email delivery, bot verification and rate limiting. The
repository is also evidence of engineering judgment, so both missing structure
and needless structure count against it.

## Decision

1. Use the layers in [specs/architecture.md](../../specs/architecture.md), with
   dependencies pointing inward and enforced by `eslint-plugin-boundaries`.
2. Define ports only where there is a second adapter or a needed test seam.
3. Allow Zod in the domain. A schema defines the entity's type and its rules in
   one place, and the contact form shares it between client and server.
4. Let presentation import domain types directly instead of mapping them to
   identical view models.
5. Wire dependencies with plain functions in `src/composition`. No dependency
   injection container.

## Alternatives considered

- **Feature folders only.** Less code, but delivery and anti-spam logic would
  live in Server Actions, where it is harder to test without mocking modules.
- **Strict Clean Architecture with DTOs and mappers.** Better isolation, but it
  duplicates every type in a site with few business rules.
- **`dependency-cruiser` for enforcement.** Capable and draws graphs, but it
  runs as a separate step. The ESLint plugin reports in the editor.
- **A headless CMS.** Useful for several editors. One author with Git gets
  review, history and type checks without another service.

## Consequences

- Use cases are tested with fakes and without Next.js.
- Changing the email or rate-limit provider touches one adapter and composition.
- The domain depends on Zod, so replacing Zod would touch the domain.
- Simple sections pass through more folders than a small site strictly needs.

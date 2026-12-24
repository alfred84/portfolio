# Security

Status: Approved. Prefix: `SC`. Form hardening is in [contact.md](contact.md).

## Context

A static site with one form. The main risks are form abuse, leaked secrets,
injected scripts and vulnerable dependencies.

## User stories

- As a reviewer, I can see and test how the site protects itself.

## Requirements

| ID      | Requirement                                                                                                                                          |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SC-01` | All responses carry the headers below, defined in one module.                                                                                        |
| `SC-02` | One static CSP without nonces covers all pages. It allows the site's own origin and `https://challenges.cloudflare.com` for Turnstile, nothing else. |
| `SC-03` | Environment variables are validated at startup. Error messages name the variable, never its value.                                                   |
| `SC-04` | Server variables live in a module that imports `server-only`. No secret appears in client bundles.                                                   |
| `SC-05` | Production fails to start when the contact form is enabled without its delivery or Turnstile keys.                                                   |
| `SC-06` | CI runs `npm audit` (high and above), CodeQL and gitleaks. Dependabot opens weekly updates.                                                          |
| `SC-07` | GitHub Actions are pinned to commit hashes and use the least permissions.                                                                            |
| `SC-08` | `SECURITY.md` explains how to report a vulnerability.                                                                                                |
| `SC-09` | The CSP starts as `Content-Security-Policy-Report-Only`. It is enforced before `v1.0.0`, when the exit criteria below are met.                       |

## Headers

| Header                                                                 | Value                                                   |
| ---------------------------------------------------------------------- | ------------------------------------------------------- |
| `Content-Security-Policy-Report-Only`, later `Content-Security-Policy` | See below                                               |
| `Strict-Transport-Security`                                            | `max-age=63072000; includeSubDomains` (production only) |
| `X-Content-Type-Options`                                               | `nosniff`                                               |
| `Referrer-Policy`                                                      | `strict-origin-when-cross-origin`                       |
| `Permissions-Policy`                                                   | camera, microphone, geolocation and payment disabled    |
| `X-Frame-Options`                                                      | `DENY`, together with `frame-ancestors 'none'`          |

## Content Security Policy

Decision and trade-off: [ADR 002](../../docs/adr/002-content-security-policy.md).

| Directive         | Sources                                                                           |
| ----------------- | --------------------------------------------------------------------------------- |
| `default-src`     | `'self'`                                                                          |
| `script-src`      | `'self'`, `https://challenges.cloudflare.com`, inline scripts as decided by T-208 |
| `style-src`       | `'self' 'unsafe-inline'`                                                          |
| `img-src`         | `'self' data:`                                                                    |
| `font-src`        | `'self'`                                                                          |
| `connect-src`     | `'self'`                                                                          |
| `frame-src`       | `https://challenges.cloudflare.com`                                               |
| `object-src`      | `'none'`                                                                          |
| `base-uri`        | `'self'`                                                                          |
| `form-action`     | `'self'`                                                                          |
| `frame-ancestors` | `'none'`                                                                          |

**Exit criteria for Report-Only:** E2E finds no violation on any page, in both
themes and all active locales, including a contact form submission with Turnstile.

## Acceptance criteria

- **Headers.** Given any page, API or static response, then the headers above are
  present with the expected values.
- **No violations.** Given each main page, when it loads and is used, then the
  browser reports no CSP violation.
- **No leak.** Given a build with marker values as secrets, then no client file
  contains them.

## Edge cases

- Development needs `'unsafe-eval'`. It must never reach production.
- Report-Only does not block framing, so `X-Frame-Options: DENY` protects from the
  first release.
- Report-Only has no report endpoint. E2E reads violations in the browser, which
  avoids collecting data from visitors.

## Non-functional

- Security controls add no client JavaScript except Turnstile.

## Out of scope

Authentication, web application firewall, penetration testing.

## Traceability

| Requirement      | Test                                                                 | Status  |
| ---------------- | -------------------------------------------------------------------- | ------- |
| `SC-01`, `SC-02` | `src/shared/config/security-headers.test.ts`, `e2e/security.spec.ts` | Planned |
| `SC-03`          | `src/shared/config/env.test.ts`                                      | Covered |
| `SC-04`          | `scripts/check-build.ts` in CI                                       | Planned |
| `SC-05`          | `src/shared/config/env.server.test.ts`                               | Planned |
| `SC-06`, `SC-07` | `.github/workflows/`, checked in review                              | Present |
| `SC-08`          | File exists, checked in review                                       | Planned |
| `SC-09`          | `e2e/security.spec.ts`                                               | Planned |

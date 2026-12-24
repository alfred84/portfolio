# ADR 002: Static pages with a CSP without nonces

- Status: Accepted. Inline scripts were decided by the test at the end.
- Date: 2026-12-23

## Context

A Content Security Policy limits what an injected script can do. The site is
static content with one form. It renders only the author's own content and has no
accounts, so the injection risk is low. Speed is a main requirement.

The [Next.js CSP guide](https://nextjs.org/docs/app/guides/content-security-policy)
(updated 2026-11-16, read 2026-12-23) describes three approaches:

1. **Nonces.** Every page must be rendered per request. Static optimization, ISR
   and default CDN caching are lost.
2. **Without nonces.** Pages stay static, with `'unsafe-inline'` for scripts.
3. **Hashes through Subresource Integrity (`experimental.sri`).** Pages stay
   static. The option is experimental and adds `integrity` attributes to script
   files.

The third approach does not mention inline scripts. The production build of this
repository on Next.js 16.5.3 has 6 inline scripts in its static home page. Most of
them carry page data, so their hashes change with the page and its content.

## Decision

1. Keep pages static and use one policy without nonces.
2. Allow only the site's own origin and `https://challenges.cloudflare.com`, which
   is what
   [Turnstile requires](https://developers.cloudflare.com/turnstile/reference/content-security-policy/)
   for `script-src` and `frame-src`.
3. Always set `object-src 'none'`, `base-uri 'self'`, `form-action 'self'` and
   `frame-ancestors 'none'`.
4. Start in Report-Only. Enforce before `v1.0.0`, when the exit criteria in
   [the security spec](../../specs/features/security.md) are met.
5. In T-208, test per-page hashes of the inline scripts, generated after the build.
   Adopt them only if they work on every page without a custom server. Otherwise
   use `'unsafe-inline'` for scripts.

## Trade-off

With `'unsafe-inline'`, the policy does not stop an injected inline script. It
still blocks scripts from other origins, plugins, changes to the base URL, forms
sent elsewhere and framing. The remaining risk is reduced at the source: React
escapes output, JSON-LD is escaped, and no visitor input is ever rendered.

Styles need `'unsafe-inline'` because syntax highlighting and diagrams use inline
style attributes.

## Alternatives considered

- **Nonces.** The strictest option, but it slows every page to reduce a small risk.
- **Only `experimental.sri`.** It protects script files, not inline scripts, and
  may change or be removed. It can be added later as an extra layer.
- **No CSP.** Simplest, but it gives up useful protection at almost no cost.

## Consequences

- Pages stay cacheable on a CDN and the LCP budget stays realistic.
- Until the policy is enforced, it reports and does not block. `X-Frame-Options`
  prevents framing in the meantime.
- If the site later renders visitor content or adds accounts, this decision must be
  reviewed.

## Result of T-208

Measured on 2026-12-23 with a production build of Next.js 16.5.3:

| Page          | Rendered   | Inline scripts | Compared with                           |
| ------------- | ---------- | -------------- | --------------------------------------- |
| `/en`         | Build time | 9              | The same page requested again: 0 differ |
| `/es`         | Build time | 9              | `/en`: 5 differ                         |
| `/en/unknown` | On request | 3              | Another unknown address: 1 differs      |
| `/unknown`    | Build time | 6              | -                                       |

Hashes do not work on every page. A page rendered on request, such as the localized
404 page, has a script that changes with the address, so its hash cannot be known
at build time. The hashes of the other pages change with their content, and
would need a separate header per page, written after the build for each host.

Result: `script-src` uses `'unsafe-inline'`, as decided in point 5.

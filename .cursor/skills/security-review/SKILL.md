---
name: security-review
description: Reviews this project's input handling, secrets, headers, dependencies and workflows against its security spec. Use when asked for a security review of the portfolio.
disable-model-invocation: true
---

# Security Review

Requirements: `specs/features/security.md` and `specs/features/contact.md`.

1. **Input.** Follow every input from the request to its use. Is it validated on
   the server, limited in length and encoded where it is used?
2. **Form.** Try to skip the client, the honeypot, the time check, the rate limit
   and Turnstile. Is the order of checks as specified?
3. **Secrets.** Search the build output in `.next/static` for server variables.
   Check that `.env.example` has no real values.
4. **Logs and errors.** No personal data in logs, no internals shown to users.
5. **Headers.** Request a page and a static file from a production build. Compare
   with the spec. Look for CSP violations in the browser console.
6. **Injection.** Check every `dangerouslySetInnerHTML`, email header and link
   built from data.
7. **Dependencies.** Run `npm audit`. Judge whether each finding is reachable.
8. **Workflows.** Pinned actions, least permissions, no untrusted input in shell
   commands.

## Report

| Severity | Location | Issue | How to exploit it | Fix |
| -------- | -------- | ----- | ----------------- | --- |

Separate confirmed issues from suspicions. Never print a secret that you find:
name its location and recommend rotation. Do not change code unless asked.

# Accessibility

Status: Approved. Prefix: `AX`.

## Context

Target: WCAG 2.2 AA in both locales and both themes. Automated tools find only
part of the problems, so this spec also defines manual checks.

## User stories

- As a keyboard user, I can reach and operate everything in a logical order.
- As a screen-reader user, I understand structure, state and errors.

## Requirements

| ID      | Requirement                                                                  | WCAG                |
| ------- | ---------------------------------------------------------------------------- | ------------------- |
| `AX-01` | Landmarks: one `header`, `main` and `footer`; each `nav` has its own label.  | 1.3.1, 2.4.1        |
| `AX-02` | One `h1` per page and no skipped heading levels.                             | 1.3.1, 2.4.6        |
| `AX-03` | Everything works with a keyboard, without traps, in visual order.            | 2.1.1, 2.1.2, 2.4.3 |
| `AX-04` | Focus is visible and not hidden by the sticky header.                        | 2.4.7, 2.4.11       |
| `AX-05` | Text contrast is 4.5:1; controls and focus indicators 3:1.                   | 1.4.3, 1.4.11       |
| `AX-06` | Targets are at least 24 by 24 CSS px.                                        | 2.5.8               |
| `AX-07` | Content reflows at 320 CSS px and at 200% zoom.                              | 1.4.4, 1.4.10       |
| `AX-08` | Labels, hints and errors are tied to fields. Status changes are announced.   | 3.3.1, 3.3.2, 4.1.3 |
| `AX-09` | `lang` is correct on the page and on passages in the other language.         | 3.1.1, 3.1.2        |
| `AX-10` | Meaningful images have alt text; decorative ones have empty alt text.        | 1.1.1               |
| `AX-11` | With reduced motion requested, there are no transitions or smooth scrolling. | 2.3.3 (AAA)         |

## Acceptance criteria

- **axe.** Given each main page, in both locales and both themes, then axe reports
  no violations for WCAG 2.0 to 2.2, A and AA.
- **Keyboard journey.** Given only a keyboard, then I can change language, open a
  case study and send the form.

## Manual checks before a release

- [ ] Screen reader pass with NVDA and Firefox: Home, one case study, Contact
- [ ] Zoom to 200% and 400%
- [ ] Windows high contrast mode
- [ ] Keyboard pass on every page

## Edge cases

- The open mobile menu and the Turnstile widget are included in the axe checks as
  far as the widget's iframe allows.

## Out of scope

AAA conformance, accessibility overlays.

## Traceability

| Requirement                                 | Test                                         | Status  |
| ------------------------------------------- | -------------------------------------------- | ------- |
| `AX-01`, `AX-02`, `AX-05`, `AX-09`, `AX-10` | `e2e/a11y.spec.ts`                           | Covered |
| `AX-03`, `AX-04`                            | `e2e/keyboard.spec.ts`                       | Planned |
| `AX-06`, `AX-07`                            | `e2e/design-system.spec.ts`                  | Planned |
| `AX-11`                                     | `e2e/design-system.spec.ts`                  | Covered |
| `AX-08`                                     | `src/features/contact/contact-form.test.tsx` | Planned |

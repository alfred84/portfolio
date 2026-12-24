# Design System

Status: Approved

Restrained and professional: neutral base, one accent, generous spacing, clear
hierarchy. Tokens live in `@theme` in `src/app/globals.css`.

## Color tokens

Ratios are WCAG contrast against `bg` / `surface`.

| Token       | Light                   | Dark                    | Use                          |
| ----------- | ----------------------- | ----------------------- | ---------------------------- |
| `bg`        | `#ffffff`               | `#0b1120`               | Page                         |
| `surface`   | `#f8fafc`               | `#131c2e`               | Cards, code                  |
| `fg`        | `#0f172a` (17.85/17.06) | `#e6edf6` (15.97/14.44) | Body, headings               |
| `fg-muted`  | `#475569` (7.58/7.24)   | `#a3b1c6` (8.66/7.83)   | Secondary text               |
| `control`   | `#64748b` (4.76/4.55)   | `#7486a3` (5.09/4.61)   | Input and button borders     |
| `border`    | `#e2e8f0`               | `#25324a`               | Decorative separators only   |
| `accent`    | `#0f766e` (5.47/5.23)   | `#5eead4` (12.73/11.51) | Links, primary button, focus |
| `on-accent` | `#ffffff` (5.47)        | `#0b1120` (12.73)       | Text on `accent`             |
| `danger`    | `#b91c1c` (6.47/6.18)   | `#fca5a5` (9.92/8.97)   | Errors                       |

## Type, spacing and shape

- Inter variable for text and JetBrains Mono for code, through `next/font`.
- Fluid sizes with `clamp`: `display` 2.25 to 3.75rem, `h2` 1.75 to 2.5rem, `h3`
  1.25 to 1.5rem, `body` 1 to 1.125rem, `small` 0.875rem.
- Long text is at most 70 characters wide. Page content is at most 72rem wide.
- Spacing uses the Tailwind scale. Section padding is fluid, 4 to 7rem.
- Radius: `sm` 0.375rem, `md` 0.75rem. Shadows: one resting, one raised.

## Primitives (`src/shared/ui`)

`Container`, `Section`, `Heading`, `Button`, `Link`, `Card`, `Badge`, `Icon`,
`Prose`, `Skeleton`, `Placeholder`.

## Rules

| ID      | Rule                                                                                                                     |
| ------- | ------------------------------------------------------------------------------------------------------------------------ |
| `DS-01` | Text pairs reach 4.5:1. Control borders and focus indicators reach 3:1. Both themes.                                     |
| `DS-02` | Components use tokens. No raw color values outside `globals.css`.                                                        |
| `DS-03` | `Heading` separates level from visual size, so heading order stays correct.                                              |
| `DS-04` | `Link` handles internal, external and download links, including `rel="noopener noreferrer"`.                             |
| `DS-05` | Interactive targets are at least 24 by 24 CSS px; primary controls are at least 44 px high.                              |
| `DS-06` | Focus is a 2 px outline with a 2 px offset in `accent`. It is never removed.                                             |
| `DS-07` | `Icon` is decorative (`aria-hidden`) unless it gets a label.                                                             |
| `DS-08` | `Placeholder` is a neutral labeled frame that reserves its aspect ratio.                                                 |
| `DS-09` | Theme follows the system by default. A manual choice persists and causes no flash.                                       |
| `DS-10` | Motion uses only `opacity` and `transform`, lasts at most 300 ms, and stops under reduced motion.                        |
| `DS-11` | Content is visible without JavaScript. Server HTML never starts hidden for an entrance animation.                        |
| `DS-12` | `/design` shows every token with its contrast ratio and every primitive with its states, in light and dark side by side. |
| `DS-13` | `/design` exists only in development. In preview and production it returns 404 and is never linked or listed.            |

`DS-11` exists because animation libraries can render `opacity: 0` on the
server, which hides content until hydration and delays LCP. The largest element
of a page is never animated.

The author reviewed `/design` on 24 December 2026 and approved the palette and
the primitives as proposed. The page is a tool, so it is in English only and
outside the locale routes.

## Motion

Motion is CSS only. First-load JavaScript does not include an animation library.
A project card that leads to a case study lifts with `transform` on hover and on
keyboard focus. Nothing fades in from hidden HTML. Under reduced motion the card
does not move and the page does not smooth-scroll.

## Acceptance criteria

- **Card.** Given a project card, when the pointer hovers it, then it moves with
  `transform` only and the motion ends within 300 ms.
- **Visible.** Given JavaScript is off, then every heading and paragraph in
  `main` is fully opaque.
- **Reduced motion.** Given `prefers-reduced-motion: reduce`, then hovering a
  project card does not move it.

## Traceability

| Requirement      | Test                                                  | Status  |
| ---------------- | ----------------------------------------------------- | ------- |
| `DS-01`          | `src/shared/ui/tokens.test.ts`, `e2e/a11y.spec.ts`    | Covered |
| `DS-02`          | `src/shared/ui/tokens.test.ts`                        | Covered |
| `DS-03`          | `src/shared/ui/heading.test.tsx`                      | Covered |
| `DS-04`          | `src/shared/ui/link.test.tsx`                         | Covered |
| `DS-05`, `DS-06` | `e2e/design-system.spec.ts`                           | Planned |
| `DS-10`, `DS-11` | `e2e/design-system.spec.ts`                           | Planned |
| `DS-07`          | `src/shared/ui/icon.test.tsx`                         | Covered |
| `DS-08`          | `src/shared/ui/placeholder.test.tsx`                  | Covered |
| `DS-09`          | `e2e/theme.spec.ts`                                   | Covered |
| `DS-12`          | `src/features/design-preview/design-preview.test.tsx` | Covered |
| `DS-13`          | `e2e/design-system.spec.ts`                           | Covered |

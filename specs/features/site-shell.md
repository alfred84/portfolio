# Site Shell

Status: Approved. Prefix: `SH`.

## Context

Header, footer and navigation shared by every page.

## User stories

- As a recruiter, I want to jump to a section and reach the resume at any time.
- As a keyboard or screen-reader user, I want to skip repeated navigation.

## Requirements

| ID      | Requirement                                                                                                               |
| ------- | ------------------------------------------------------------------------------------------------------------------------- |
| `SH-01` | A sticky header shows the name, section links, Blog, resume download, language switcher (see `IN-13`) and theme toggle.   |
| `SH-02` | Section links point to stable ids on Home and work from any page (`/en#projects`).                                        |
| `SH-03` | On Home, the link of the section in view has `aria-current="location"` and a visible highlight.                           |
| `SH-04` | A skip link is the first focusable element and moves focus to `main`.                                                     |
| `SH-05` | Below 1024 px, navigation, switcher and toggle are in a menu opened by a button with `aria-expanded` and `aria-controls`. |
| `SH-06` | The open menu traps focus, closes with Escape or on navigation, and returns focus to its button.                          |
| `SH-07` | The theme toggle offers system, light and dark, and exposes the current choice to assistive technology.                   |
| `SH-08` | The footer has the same main links, GitHub, LinkedIn, email, both toggles and a "Built with" repository link.             |
| `SH-09` | Anchored sections are not hidden behind the sticky header.                                                                |
| `SH-10` | Localized `not-found` and `error` (with retry) states keep the shell visible. Static pages have no `loading` state.       |

Section ids: `about`, `projects`, `skills`, `experience`, `approach`, `contact`.

## Acceptance criteria

- **Skip link.** Given a fresh page, when I press Tab then Enter, then focus is
  inside `main`.
- **Mobile menu.** Given a 360 px viewport with the menu open, when I press
  Escape, then the menu closes and its button has focus.
- **Active section.** Given Home, when Skills fills most of the viewport, then
  only the Skills link has `aria-current`.
- **Retry.** Given a page that failed to render, when I activate Retry and the
  cause is gone, then the page content appears.

## Edge cases

- `loading.tsx` around a static page hides its content without JavaScript, against
  `DS-11`. Only a page rendered on request may add one, and there is none today.
- Without JavaScript, links work and the header shows no broken controls.
- At 200% zoom and at 320 px width, nothing overlaps or scrolls sideways.

## Non-functional

- The active-section highlight uses `IntersectionObserver`, not scroll events.

## Out of scope

Search, breadcrumbs in the header, mega menus.

## Traceability

| Requirement               | Test                                                                  | Status  |
| ------------------------- | --------------------------------------------------------------------- | ------- |
| `SH-01`                   | `src/features/shell/header.test.tsx`                                  | Planned |
| `SH-08`                   | `src/features/shell/footer.test.tsx`                                  | Covered |
| `SH-02`, `SH-04`, `SH-09` | `e2e/navigation.spec.ts`                                              | Covered |
| `SH-03`                   | `src/features/shell/section-nav.test.tsx`                             | Planned |
| `SH-05`, `SH-06`          | `src/features/shell/mobile-menu.test.tsx`, `e2e/mobile-menu.spec.ts`  | Covered |
| `SH-07`                   | `src/features/shell/theme-toggle.test.tsx`, `e2e/preferences.spec.ts` | Covered |
| `SH-10`                   | `src/features/shell/status-pages.test.tsx`                            | Planned |

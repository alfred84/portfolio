# Availability

Status: Approved. Prefix: `AV`.

## Context

One configuration entry says whether the author is open to work. The hero and
contact sections both read it.

## User stories

- As a recruiter, I know at once whether it makes sense to write.
- As the author, I change my status in one place.

## Requirements

| ID      | Requirement                                                                                         |
| ------- | --------------------------------------------------------------------------------------------------- |
| `AV-01` | `content/site.config.ts` is the only source: status, remote, time zone and engagement types.        |
| `AV-02` | Status is `open`, `selective` or `unavailable`. Any other value fails validation.                   |
| `AV-03` | The badge states the status in text. Color is never the only signal.                                |
| `AV-04` | Contact shows the full detail: remote, time zone with its current UTC offset, and engagement types. |
| `AV-05` | With `unavailable`, engagement types are hidden and contact stays possible.                         |

Engagement types: `full-time`, `contract`, `collaboration`.

## Acceptance criteria

- **Single source.** Given the status changes in the config, when the site is
  rebuilt, then hero and contact show the new status in both locales.
- **Unavailable.** Given `unavailable`, then no engagement types are shown.
- **Invalid zone.** Given a time zone that is not a valid IANA name, then the
  build fails and names the field.

## Edge cases

- The UTC offset follows daylight saving time. It is calculated from the zone.
- `open` or `selective` without engagement types fails validation.

## Non-functional

- Badge text meets AA contrast in both themes.

## Out of scope

Calendar booking, automatic status changes by date.

## Traceability

| Requirement      | Test                                                                                              | Status  |
| ---------------- | ------------------------------------------------------------------------------------------------- | ------- |
| `AV-01`, `AV-02` | `src/domain/availability/availability.test.ts`                                                    | Covered |
| `AV-03`          | `src/shared/ui/availability-badge.test.tsx`                                                       | Covered |
| `AV-04`, `AV-05` | `src/features/contact/availability-detail.test.tsx`, `src/domain/availability/utc-offset.test.ts` | Covered |

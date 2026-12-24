# Contact

Status: Approved. Prefix: `CT`.

## Context

Direct links plus a validated form. The links ship with the MVP; the form ships
in Phase 5. The form is the only place where the site accepts user input.

## User stories

- As a recruiter, I send a message without opening my mail client.
- As the author, I get real messages and no spam.

## Requirements

| ID      | Requirement                                                                                                    |
| ------- | -------------------------------------------------------------------------------------------------------------- |
| `CT-01` | Shows availability detail, professional email, GitHub and LinkedIn. These work without the form.               |
| `CT-02` | Fields: name (2 to 100), email (up to 254), company (optional, up to 100), message (20 to 4000 characters).    |
| `CT-03` | One Zod schema validates on client and server. The server never trusts the client result.                      |
| `CT-04` | Errors are localized, tied to their field, and focus moves to the first invalid field on submit.               |
| `CT-05` | The server rejects a filled honeypot field and a submission sent less than 3 seconds after the form was shown. |
| `CT-06` | The server verifies the Turnstile token. If verification fails or is unreachable, nothing is sent.             |
| `CT-07` | At most 5 submissions per IP and hour. The IP is stored only as a keyed hash that expires with the window.     |
| `CT-08` | If the rate limiter is unreachable, the submission continues and the failure is logged.                        |
| `CT-09` | Checks run in this order: schema, honeypot and time, rate limit, Turnstile, delivery.                          |
| `CT-10` | Success replaces the form with a confirmation that receives focus.                                             |
| `CT-11` | A failure keeps the typed values, shows a generic message and offers the email address.                        |
| `CT-12` | The email is plain text with `Reply-To` set to the sender. Control characters are removed from header values.  |
| `CT-13` | Logs hold a request id and a result code, never name, email, message or IP.                                    |
| `CT-14` | While sending, the button shows progress and a second submission is ignored.                                   |

## Results

`SendContactMessage` returns `sent`, `invalid`, `rejected` (honeypot, time or
Turnstile), `rate-limited` or `delivery-failed`. The interface shows its own
message for `invalid` and `rate-limited`, and one generic message for the rest.

## Acceptance criteria

- **Success.** Given valid input, when I submit, then the notifier receives one
  message and the confirmation has focus.
- **Bypass.** Given a request that skips the client and has an invalid email,
  then the result is `invalid` and nothing is sent.
- **Spam.** Given a filled honeypot, then the result is `rejected` and neither
  Turnstile nor the notifier is called.
- **Limit.** Given 5 submissions in the last hour from one IP, when a sixth
  arrives, then the result is `rate-limited`.
- **Header injection.** Given a name with line breaks, then the email subject has
  a single line.

## Edge cases

- An autofilled honeypot blocks a real person, so the message offers the email.
- An expired Turnstile token can be renewed without losing the typed text.
- Without JavaScript the form cannot pass Turnstile, so a note offers the email.

## Non-functional

- Turnstile loads only when the form is near the viewport or gets focus.
- The time check uses a value sent by the client and can be forged. It is a cheap
  filter; Turnstile and the rate limit are the real controls.

## Out of scope

Attachments, automatic replies, storing messages.

## Traceability

| Requirement                        | Test                                                   | Status  |
| ---------------------------------- | ------------------------------------------------------ | ------- |
| `CT-02`, `CT-12`                   | `src/domain/contact/contact-message.test.ts`           | Planned |
| `CT-03`, `CT-05` to `CT-09`        | `src/application/contact/send-contact-message.test.ts` | Planned |
| `CT-01`                            | `src/features/contact/contact-links.test.tsx`          | Covered |
| `CT-04`, `CT-10`, `CT-11`, `CT-14` | `src/features/contact/contact-form.test.tsx`           | Planned |
| `CT-13`                            | `src/features/contact/contact-action.test.ts`          | Planned |
| Journey with mocked delivery       | `e2e/contact.spec.ts`                                  | Planned |

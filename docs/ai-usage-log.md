# AI Usage Log

What was asked of the AI assistant (Cursor agent), what it produced, and what
was accepted or corrected. Only real events are recorded.

Entries under "Corrected" name who made the correction. `TODO(me)` marks
judgments that only the author can make.

## 2026-12-22: Phase 0, repository and tooling

**Asked:** set up the repository and tooling from a written brief: verified
compatible versions, strict TypeScript, lint, tests, hooks, typed environment
and CI.

**Produced:** the commits on `chore/tooling`.

**Decided by the author:**

- Every AI-assisted commit carries a `Co-authored-by` trailer.
- MIT license for code; all rights reserved for content.
- The Phase 0 and 1 plan, approved before implementation started.

**Corrected by the assistant during the work:**

- TypeScript 7 and ESLint 10 were the latest releases, but the lint toolchain
  did not support them. Both were held at the previous major version.
- The versions table was described as shared before it had been. It was posted
  before the first install.
- A repeated command produced a duplicate commit, and the lint commit imported
  a plugin installed one commit later. Both were fixed on the local, unpushed
  branch.
- One environment test passed against the unimplemented stub. The assertion was
  made stricter before the implementation was committed.

**Known gap:** the first commit has a body line longer than the 100 characters
that commitlint later enforced.

**Author review:** `TODO(me)`

## 2026-12-22: Phase 1, specs, rules and skills

**Asked:** write the specifications, architecture decision, plan, tasks, agent
guide, rules and skills, then stop for review.

**Produced:** the commits on `docs/sdd-setup`. All specs have the status `Draft`.

**Decided by the author:** nothing yet. The specs are waiting for review.

**Proposed by the assistant, not in the brief:**

- Client and product names stay out of the repository until their disclosure is
  confirmed. All seed projects start as `anonymized`.
- A Content Security Policy without nonces, so that pages can stay static.
- Security headers and performance budgets move forward to Phase 2.
- Palette, form limits, time check and JavaScript budget values.

**Corrected by the assistant during the work:**

- Some commits failed on a temporary Git index error, and filtered output hid
  it. One spec commit then included the files of another. It was split on the
  local, unpushed branch, and the commit rule now requires checking each result.
- A script compared requirement IDs with the task list and found seven without a
  task. They were added.

**Author review:** `TODO(me)`

## 2026-12-23: Review decisions on the specs

**Asked:** apply the author's decisions, mark the MVP cut line, and wait for a green
CI before Phase 2.

**Produced:** the publishing spec, ADR 002, and updates to the affected specs, plan
and tasks, in one commit per decision.

**Decided by the author:**

- Drafts stay out of production everywhere and are visible in development and
  preview. The strict check fails on placeholders in published content and when
  fewer than 3 featured projects are published.
- Unreviewed Spanish blocks production. An `enabledLocales` setting allows an
  English-only release.
- Static pages with a CSP without nonces, as the assistant proposed. The author
  required the fixed directives, tight source lists, a Report-Only start and an ADR.
- The palette is approved as a starting point. The author asked for a development
  page to review it before Phase 3.

**Added by the assistant, open to correction:**

- Development and preview show all locales, so Spanish can be reviewed before it is
  enabled.
- The strict content check moved from Phase 6 to Phase 4, because the MVP needs it.
- A production deployment runs the strict check itself, so it cannot bypass CI.

**Checked by the assistant:** the Next.js documentation on hash-based CSP. The
option is experimental and covers script files. The current build also has inline
scripts, so a test in Phase 2 decides how to treat them.

**Author review:** `TODO(me)`

## 2026-12-24: Phase 2, foundation

**Asked:** check that the repository was sound and continue Phase 2.

**Produced:** the commits on `feat/shell`, from the header through the development
design page. Phase 3 waits for the author to review `/design`.

**Corrected by the assistant during the work:**

- `/en/unknown` showed the default 404 of Next.js, without the header or the
  footer. A localized not-found page was added.
- A `loading.tsx` around the static pages hid the content when JavaScript was
  off. The end-to-end test caught it, the loading page was removed, and the spec
  now says static pages have no loading state.
- The header breakpoint moved from 768 px to 1024 px, because the full header
  does not fit below that width.
- The language cookie now lasts a year. The default cookie ended with the
  browser session.
- Commitlint rejects the scope `a11y`, so the tasks now use `accessibility`.
- Home ships 196 KiB of gzip JavaScript. The provisional budget of 170 kB was
  below that, and the spec now sets 200 KiB.

**Author review:** `TODO(me)`

## 2026-12-24: Author contact facts

**Asked:** record the LinkedIn URL, public email and time zone the author supplied.

**Produced:** `feat(content): record public contact details and time zone` on
`feat/author-facts`, branched from `main` after Phase 2 was merged.

**Decided by the author:** the public email, the LinkedIn profile and Eastern
Time, stored as `America/New_York`.

**Left out:** a phone number. The approved contact surface lists email, GitHub
and LinkedIn, so the number was not written into the repository.

**Author review:** `TODO(me)`

## 2026-12-24: Generic favicon

**Asked:** evaluate a generic favicon and leave the final mark for later.

**Produced:** `SE-09`, a failing end-to-end test, and a temporary `AS` icon in
`public/favicon.ico` on `feat/favicon`. The replacement is on the README roadmap.

**Corrected by the assistant during the work:** putting the icon in `src/app`
made local typecheck fail while `next dev` was running, because the generated
route types imported unused handler symbols. Serving `public/favicon.ico`
avoids that and still answers `/favicon.ico`.

**Author review:** `TODO(me)`

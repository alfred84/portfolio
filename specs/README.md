# Specifications

Specs are versioned code. A behavior change starts with a spec change, committed
before the test and the implementation.

## Reading order

1. [constitution.md](constitution.md): principles that no feature may break
2. [architecture.md](architecture.md): layers and dependency rules
3. [design-system.md](design-system.md): tokens, primitives, motion
4. [features/](features/): one file per concern
5. [plan.md](plan.md) and [tasks.md](tasks.md): order of work

## Lifecycle

| Status        | Meaning                                        |
| ------------- | ---------------------------------------------- |
| `Draft`       | Written, waiting for the author's review       |
| `Approved`    | Reviewed; implementation may start             |
| `Implemented` | Every requirement is covered by a passing test |

A change to an `Approved` or `Implemented` spec is its own `docs(spec)` commit.

## Feature spec structure

Context, user stories, functional requirements, acceptance criteria
(Given/When/Then), edge cases, non-functional requirements, out of scope,
traceability.

## Requirement IDs

`<PREFIX>-<NN>`, for example `CT-01`. IDs are stable: never renumbered and never
reused. A removed requirement stays in the table marked `Removed`.

| Prefix | Spec                 | Prefix | Spec          |
| ------ | -------------------- | ------ | ------------- |
| `SH`   | site-shell           | `CT`   | contact       |
| `IN`   | i18n                 | `AV`   | availability  |
| `HR`   | hero                 | `RS`   | resume        |
| `AB`   | about                | `BL`   | blog          |
| `FP`   | featured-projects    | `SE`   | seo           |
| `SK`   | skills               | `AX`   | accessibility |
| `EX`   | experience           | `PF`   | performance   |
| `EA`   | engineering-approach | `SC`   | security      |
| `PB`   | publishing           |        |               |

Architecture rules use `AR` and design-system rules use `DS`.

## Traceability

- Each spec ends with a table that maps every requirement to a test file.
- Test titles start with the ID they verify: `it('CT-03: rejects ...')`.
- `Planned` means the test file does not exist yet. It becomes `Covered` in the
  commit that makes the test pass.
- A requirement that cannot be automated names its manual check instead.

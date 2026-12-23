---
name: add-project-case-study
description: Adds or updates a portfolio project with content in both locales, assets, confidentiality checks and tests. Use when adding a project, a case study, or project screenshots and diagrams.
---

# Add a Project Case Study

Data model and rules: `specs/features/featured-projects.md`.

## 1. Collect facts

Ask the author for what is missing: role, period, problem, decisions and
trade-offs, results with their source, links, images.

Settle `confidentiality` first:

| Value        | Meaning                                             |
| ------------ | --------------------------------------------------- |
| `public`     | Names, links and images are allowed                 |
| `anonymized` | Generic names, no links, images only when sanitized |
| `nda`        | Generic names, no links, no images                  |

Without an answer, use `anonymized`.

## 2. Write content

1. Create `content/en/projects/<slug>.mdx` and `content/es/projects/<slug>.mdx`
   with the same slug and structure.
2. Write `TODO(me): <what is needed>` for every unknown fact. Never estimate a
   metric.
3. Set `needsReview: true` in the Spanish file.
4. Set `draft: true` in both files. Only the author decides to publish. A draft is
   still readable in a public repository, so it never holds confidential facts.

## 3. Add assets

1. Put images in `public/projects/<slug>/` with neutral file names.
2. Remove metadata. Look at each image for names, logos, addresses and data.
3. Write alt text that says what the image shows. Give diagrams a full text
   description.

## 4. Verify

1. Run `npm run content:check` and the project tests.
2. Open the card and the page in both locales and both themes, also at 360 px.
3. For confidential work, search the diff for the client and product name.
4. Commit as `feat(projects): add <slug> case study`.

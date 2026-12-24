# SEO

Status: Approved. Prefix: `SE`.

## Context

Search engines and link previews must show the right page in the right language.

## User stories

- As a recruiter searching the author's name, I find the site.
- As anyone sharing a link, I get a clear preview.

## Requirements

| ID      | Requirement                                                                                                                      |
| ------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `SE-01` | Every page has a unique title (up to 60 characters) and description (up to 160) per locale.                                      |
| `SE-02` | Every page has a canonical URL. With two active locales it also has `hreflang` for `en`, `es` and `x-default` (the English URL). |
| `SE-03` | Open Graph and Twitter tags use a generated 1200 by 630 image per page, project and post.                                        |
| `SE-04` | `sitemap.xml` lists every public page of the active locales, with alternates when there are two. No drafts.                      |
| `SE-05` | `robots.txt` allows production and links the sitemap. Any other `DEPLOY_ENV` disallows everything.                               |
| `SE-06` | JSON-LD: `Person` and `WebSite` on Home, `BlogPosting` on posts, `CreativeWork` on projects, `BreadcrumbList` on inner pages.    |
| `SE-07` | JSON-LD is escaped so that content cannot close the script element.                                                              |
| `SE-08` | Confidential projects show nothing in metadata, images or JSON-LD that the page itself hides.                                    |
| `SE-09` | `/favicon.ico` returns 200 with an image. A generic mark is acceptable until the author supplies the final icon.                 |

## Acceptance criteria

- **Alternates.** Given `/es/projects/<slug>`, then the canonical is itself and
  the alternates point to both locales and to the English page as `x-default`.
- **Preview.** Given a preview deployment, then `robots.txt` disallows `/`.
- **Escaping.** Given a title with `</script>`, then the JSON-LD parses and the
  page has no extra script element.
- **Favicon.** Given the site, when a browser requests `/favicon.ico`, then the
  response is 200 and the body is an image.

## Edge cases

- A missing GitHub or LinkedIn URL is omitted from `sameAs`.
- Long titles fit the preview image without being cut in the middle of a word.

## Non-functional

- Builders are pure functions, tested without rendering a page.

## Out of scope

Paid search, analytics, search console setup.

## Traceability

| Requirement               | Test                                               | Status  |
| ------------------------- | -------------------------------------------------- | ------- |
| `SE-01`, `SE-02`, `SE-08` | `src/shared/seo/metadata.test.ts`                  | Planned |
| `SE-03`                   | `e2e/seo.spec.ts`                                  | Planned |
| `SE-04`, `SE-05`          | `src/shared/seo/sitemap.test.ts`, `robots.test.ts` | Planned |
| `SE-06`, `SE-07`          | `src/shared/seo/json-ld.test.ts`                   | Planned |
| `SE-09`                   | `e2e/favicon.spec.ts`                              | Covered |

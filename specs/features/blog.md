# Blog

Status: Draft. Prefix: `BL`.

## Context

Infrastructure for technical posts, with one draft example. Posts are written by
the author; the assistant never writes one in the author's name.

## User stories

- As an engineer, I read a post with good code formatting and navigation.
- As a subscriber, I follow new posts by RSS.

## Requirements

| ID      | Requirement                                                                                                 |
| ------- | ----------------------------------------------------------------------------------------------------------- |
| `BL-01` | Frontmatter: `title`, `description`, `publishedAt`, optional `updatedAt`, `tags`, `draft`.                  |
| `BL-02` | `/blog` lists posts by date, newest first, with reading time and tags.                                      |
| `BL-03` | Drafts are visible in development only. In production they are not listed, built, in RSS or in the sitemap. |
| `BL-04` | A post has a table of contents from its `h2` and `h3` headings, each with a stable anchor.                  |
| `BL-05` | Code is highlighted at build time with Shiki in both themes and can be scrolled with the keyboard.          |
| `BL-06` | `/blog/tags/[tag]` lists the posts of a tag. An unknown tag returns 404.                                    |
| `BL-07` | `/[locale]/blog/rss.xml` is a valid RSS 2.0 feed with absolute URLs.                                        |
| `BL-08` | Without published posts, the page shows a short message and the feed is valid and empty.                    |
| `BL-09` | Reading time is words divided by 200, rounded up, at least 1 minute. Code blocks are not counted.           |

## Acceptance criteria

- **Draft.** Given only the example draft in production, then `/blog` shows the
  empty state and the draft URL returns 404.
- **Escaping.** Given a title with `&` and `<`, then the feed is well-formed XML.
- **Same headings.** Given two headings with equal text, then their anchors differ.

## Edge cases

- A post dated in the future is treated as a draft at build time.

## Non-functional

- No highlighting code is sent to the browser.

## Out of scope

Comments, newsletter, search, pagination.

## Traceability

| Requirement               | Test                                      | Status  |
| ------------------------- | ----------------------------------------- | ------- |
| `BL-01`, `BL-09`          | `src/domain/post/post.test.ts`            | Planned |
| `BL-02`, `BL-03`, `BL-06` | `src/application/blog/list-posts.test.ts` | Planned |
| `BL-04`, `BL-05`          | `src/features/blog/post.test.tsx`         | Planned |
| `BL-07`                   | `src/features/blog/rss.test.ts`           | Planned |
| `BL-08`                   | `src/features/blog/blog-list.test.tsx`    | Planned |
| Journey and 404           | `e2e/blog.spec.ts`                        | Planned |

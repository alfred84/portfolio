---
name: add-blog-post
description: Adds a blog post supplied by the author in MDX with validated frontmatter, both locales and checks. Use when adding, translating or publishing a blog post.
---

# Add a Blog Post

Rules: `specs/features/blog.md`.

The author writes the posts. The assistant may format, proofread, translate and
suggest an outline. It never publishes its own text as the author's.

1. Create `content/en/blog/<slug>.mdx` and `content/es/blog/<slug>.mdx`:

   ```yaml
   title: ...
   description: ...
   publishedAt: 2027-01-15
   tags: [architecture]
   draft: true
   ```

2. Reuse existing tags. Add a new tag only when none fits.
3. Start headings at `h2` and do not skip levels. Set a language on code blocks.
4. Mark a drafted Spanish translation with `needsReview: true`.
5. Run `npm run content:check`. Open the post in both themes and check the table
   of contents, code scrolling and links.
6. Set `draft: false` only when the author asks for it.
7. Commit as `feat(blog): add <slug>`.

---
name: seo-review
description: Reviews metadata, alternates, structured data, sitemap and social previews of a production build. Use when asked for an SEO review.
disable-model-invocation: true
---

# SEO Review

Requirements: `specs/features/seo.md`. Review the HTML of a production build, not
the source code.

1. Run `npm run build`, start the server and fetch each page type in both locales.
2. Check for each page:
   - unique title (up to 60 characters) and description (up to 160);
   - canonical to itself; `hreflang` for `en`, `es` and `x-default`, reciprocal
     between locales;
   - one `h1` that matches the topic;
   - Open Graph image that responds with 200 and the right size.
3. Parse all JSON-LD. Compare its values with the visible page.
4. Compare `sitemap.xml` with the real routes. No drafts, no missing locale.
5. Check that `robots.txt` blocks every non-production deployment.
6. For confidential projects, search the full HTML for hidden names.

## Report

| Severity | URL | Problem | Requirement | Fix |
| -------- | --- | ------- | ----------- | --- |

Do not promise rankings. Do not change code unless asked.

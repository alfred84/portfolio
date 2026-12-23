---
name: add-translation
description: Adds or updates interface messages and content in English and Spanish while keeping both locales in parity. Use when adding UI text, translating content, or fixing a missing or outdated translation.
---

# Add a Translation

1. Decide where the text belongs: interface copy in `messages/<locale>.json`,
   facts about the author in `content/<locale>/`.
2. Add the key to both locales in the same commit. Name it by feature and purpose:
   `hero.actions.viewProjects`.
3. Use one full sentence per message, with placeholders and ICU plurals:

   ```json
   { "readingTime": "{minutes, plural, one {# minute} other {# minutes}} read" }
   ```

4. Write neutral, professional Spanish for an international audience. Use "tú"
   consistently. Keep the usual technical terms in English (frontend, backend,
   pipeline).
5. In content files, set `needsReview: true` on drafted Spanish. For messages, add
   the key to `messages/es.needs-review.json`. Only the author removes these marks.
6. Run `npm run typecheck` and `npm run content:check`.
7. Look at the Spanish page at 360 px. Spanish text is often longer.

---
name: atomic-commit
description: Stages and commits one logical change with a Conventional Commit message and the co-author trailer. Use when committing work or splitting changes into several commits.
---

# Atomic Commit

1. Run `git status` and `git diff`. Group the changes by purpose. Two purposes
   mean two commits.
2. Stage one group by file name. Never use `git add .`.
3. Review `git diff --staged`. Look for secrets, client names, debug code and
   unrelated edits.
4. Commit:

   ```bash
   git commit -m "type(scope): subject" -m "Why, when not obvious." --trailer "Co-authored-by: Cursor <cursoragent@cursor.com>"
   ```

5. Confirm the exit code is 0 and `git status` shows what you expect. Only then
   start the next commit. Do not hide the output: a failed commit leaves files
   staged, and the next commit would include them.

## Types

| Type       | Use                              |
| ---------- | -------------------------------- |
| `docs`     | Specs, ADRs, README              |
| `test`     | Failing tests, or tests only     |
| `feat`     | New behavior                     |
| `fix`      | Corrected behavior               |
| `refactor` | Same behavior, better structure  |
| `perf`     | Measured performance improvement |
| `build`    | Dependencies and tooling         |
| `ci`       | Workflows                        |
| `chore`    | Other maintenance                |

If a hook fails, fix the cause. Never use `--no-verify`.

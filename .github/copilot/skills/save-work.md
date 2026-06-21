# Skill: save-work

Trigger: `save work`

## What this skill does

Commits all changes with a Conventional Commits message, pushes to remote,
and opens a pull request.

## Steps

1. Run `git diff --stat` and `git status` to understand what changed
2. Stage all modified and new files relevant to the feature (avoid .env or secrets)
3. Write a Conventional Commits message:
   - Format: `<type>(<scope>): <short description>`
   - Types: feat, fix, style, test, refactor, chore
   - Example: `feat(checkout): apply MediaMarkt Saturn brand colors`
4. Commit with the message
5. Push to the remote branch (create upstream if needed)
6. Create a PR using `gh pr create` with:
   - Title: same as the commit subject
   - Body: summary of what changed and why, referencing the issue number
     (e.g. `Closes #1`)
7. Print the PR URL

Co-Authored-By: Claude (claude-latest) <noreply@anthropic.com>

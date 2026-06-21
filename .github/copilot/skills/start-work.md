# Skill: start-work

Trigger: `start work on #<number>`

## What this skill does

Reads a GitHub issue and creates a feature branch for it.

## Steps

1. Run `gh issue view <number>` to fetch the issue title and body
2. Print a summary of the issue so the user can confirm context
3. Create a branch named `feature/gh-<number>-<slug>` where `<slug>` is a
   short kebab-case version of the issue title (max 5 words)
4. Check out the new branch
5. Confirm the branch is active and remind the user what the issue asks for

Do not make any code changes. Just set context and switch branch.

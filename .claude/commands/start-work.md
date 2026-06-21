Read the GitHub issue number provided as the argument (e.g. `/start-work #1`).

Steps:
1. Use `gh issue view <number>` to fetch the issue title and body
2. Print a summary of the issue so the user can confirm context
3. Create a branch named `feature/gh-<number>-<slug>` where `<slug>` is a
   short kebab-case version of the issue title (max 5 words)
4. Check out the new branch
5. Confirm the branch is active and remind the user what the issue asks for

Do not make any code changes. Just set context and switch branch.

# Skill: review-and-comment

Trigger: `review pr`

## What this skill does

Reviews the current PR diff against the original issue requirements and posts a
GitHub review with comments.

## Steps

1. Run `gh pr view` to get the current PR number and linked issue
2. Run `gh issue view <number>` to retrieve the original requirements
3. Run `gh pr diff` to get the full diff
4. Analyse the diff against the requirements:
   - Does the implementation satisfy every requirement in the issue?
   - Are there any regressions or unrelated changes?
   - Is the CSS using variables (`var(--color-primary)`) not hardcoded values?
   - Are there tests covering the change?
5. Post a review comment via `gh pr review` with:
   - A summary verdict (LGTM / needs changes)
   - Specific inline or general comments for anything missing or inconsistent
   - Praise for anything done particularly well

Be constructive and specific. Reference line numbers where helpful.

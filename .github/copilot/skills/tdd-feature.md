# Skill: tdd-feature

Trigger: `tdd: <description>`

## What this skill does

Writes a failing Vitest test for the described feature, then implements the feature
until the test passes. Follows Red → Green → Refactor strictly.

## Steps

1. Identify the relevant source file(s) from the description
2. Read the existing source file(s) before writing anything
3. Write a test file (`*.test.ts` or `*.test.tsx`) with:
   - At least one failing test that captures the expected behaviour
   - Descriptive test names using `describe` / `it`
4. Run `npm run test` — confirm the test FAILS (red)
5. Implement the minimum code to make the test pass
6. Run `npm run test` again — confirm the test PASSES (green)
7. Clean up any dead code or obvious duplication (refactor)
8. Report: tests written, result before implementation, result after

## Rules

- Do not skip the RED step — a test that passes immediately is not a TDD test
- Do not over-implement — write only enough code to make the tests green
- Use Vitest (`describe`, `it`, `expect`) — no Jest imports needed

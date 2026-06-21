Write a failing Vitest test for the feature described in the argument, then implement
the feature until the test passes.

Argument: a short description of the feature (e.g. `brand color CSS variable`)

Steps:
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

Red → Green → Refactor. Do not skip the red step.

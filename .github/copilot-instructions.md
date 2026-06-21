# MMS Checkout Demo — Copilot Instructions

This is a React/TypeScript checkout UI used for hands-on agentic workflow practice.
No real payments are processed. All API calls are mocked with a 1.5s simulated delay.

## Project structure

```
src/
  App.tsx              — step router: 0=cart, 1=checkout, 2=confirmation
  App.css              — all styles via CSS custom properties (--color-primary, etc.)
  types/payment.ts     — Product, CartItem, Order, PaymentMethod
  mocks/api.ts         — submitPayment() mock
  utils/currency.ts    — formatAmount() stub (Task 4: implement with TDD)
  components/
    Cart.tsx           — hardcoded items, subtotals, total
    CheckoutForm.tsx   — payment method selector + email + submit
    OrderConfirmation.tsx — raw data display (Task 5: replace with receipt)
```

## Conventions

- CSS: always use `var(--token-name)`, never hardcode hex values
- Components: functional + hooks only, no class components
- Types: all props typed, no `any`
- Tests: Vitest, co-located as `*.test.ts` / `*.test.tsx`
- No new npm dependencies without explicit approval

## Available skills

| Trigger | What it does |
|---------|-------------|
| `start work on #N` | Reads issue, creates branch `feature/gh-N-slug` |
| `save work` | Commits (Conventional Commits), pushes, creates PR |
| `review pr` | Diffs PR against issue requirements, posts review |
| `tdd: <description>` | Writes failing test, implements feature (Red→Green→Refactor) |

## Agent

Use `@react-engineer` for all React/TypeScript implementation tasks.
The agent reads the codebase before making any changes.

# MMS Checkout Demo

A three-step payment checkout UI used for agentic workflow practice sessions.
No real payments are processed — everything is mocked.

## Project layout

```
src/
  App.tsx               — step router: 0=cart, 1=checkout, 2=confirmation
  App.css               — all styles via CSS custom properties (--color-primary, etc.)
  types/payment.ts      — Product, CartItem, Order, PaymentMethod
  mocks/api.ts          — submitPayment() with 1.5s simulated delay
  utils/currency.ts     — formatAmount() stub (unimplemented — for TDD exercise)
  components/
    Cart.tsx            — hardcoded items, subtotals, total
    CheckoutForm.tsx    — payment method selector + email + submit
    OrderConfirmation.tsx — raw data display (intentional gap)
```

## Conventions

- CSS: always `var(--token-name)`, never hardcoded hex values
- Components: functional + hooks only
- Types: all props typed, no `any`
- Tests: Vitest, co-located as `*.test.ts` / `*.test.tsx`
- No new npm dependencies without explicit approval

## Commands

```bash
npm run dev    # → http://localhost:5173
npm run test   # Vitest
npm run build
```

---

## GitHub MCP setup (OpenCode)

The `/start-work`, `/save-work`, and `/review-and-comment` commands use the GitHub CLI
(`gh`) by default. To have OpenCode interact with GitHub natively instead, add the GitHub
MCP server to `opencode.json` at the repo root:

```json
{
  "mcp": {
    "github": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_yourtoken"
      }
    }
  }
}
```

Create a PAT at <https://github.com/settings/tokens> with scopes: `repo`, `read:org`,
then replace `ghp_yourtoken` with it.

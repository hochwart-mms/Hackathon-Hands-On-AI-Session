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

## GitHub MCP setup (Claude Code)

The `/start-work`, `/save-work`, and `/review-and-comment` commands use the GitHub CLI
(`gh`) by default. If you want Claude to interact with GitHub natively — reading issues,
creating PRs, posting review comments — without shelling out to `gh`, connect the GitHub
MCP server instead.

### Option A — Remote (easiest, requires GitHub Copilot)

```bash
claude mcp add --transport http github https://api.githubcopilot.com/mcp/
```

Authenticate with your GitHub account when prompted. No token management needed.

### Option B — Local with a Personal Access Token

1. Create a PAT at <https://github.com/settings/tokens> with scopes: `repo`, `read:org`
2. Add the server:

```bash
claude mcp add github \
  -e GITHUB_PERSONAL_ACCESS_TOKEN=ghp_yourtoken \
  -- npx -y @modelcontextprotocol/server-github
```

### Verify it works (Claude Code)

```
/mcp
```

You should see `github` listed as a connected server. Once connected, Claude can read
issues and PRs directly without needing `gh` installed.


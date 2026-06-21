# MMS Checkout Demo — Hands-On Session

A simple payment checkout UI used to practice **agentic engineering workflows**.
No payment processing actually happens — everything is mocked.

---

## Setup (do this before the session)

```bash
git clone <repo-url>
cd mms-checkout-demo
npm install
npm run dev       # → http://localhost:5173
```

You should see a basic, unstyled checkout page with three steps:
Cart → Checkout → Confirmation.

---

## Hands-On Tasks (~45 min)

Work through these tasks on your own machine. Use Claude Code for each one.
The goal is to get comfortable **describing what you want** and letting the agent figure out the code.

---

### Task 1 — Apply the brand (5 min)

> "The checkout page has no branding. Apply MediaMarkt Saturn's brand:
> primary color #E0142D (red), dark background #1A1A1A, white text on buttons."

**Tip:** You don't need to say which files to change. Just describe the result you want.

---

### Task 2 — Style the payment method selector (5 min)

> "The PayPal and Klarna options are plain radio buttons. Replace them with styled
> selection cards that show the payment method name and highlight the selected one."

**Tip:** If the output isn't quite right, describe what's wrong and ask it to fix just that.

---

### Task 3 — Add form validation (10 min)

> "The Pay Now button works even with an empty email. Add validation:
> - Email is required and must be a valid format
> Show an inline error message below the field. Block submission if invalid."

**Tip:** Notice that Claude adds the validation without breaking the existing submit logic.

---

### Task 4 — TDD a currency formatter (15 min) ⭐

This task follows the exact same discipline used in the real MMS adapter repo.

> "In `src/utils/currency.ts` there's an empty `formatAmount(amount, currency)` function.
> Write Vitest tests for it first. Run `npm run test` — they must fail.
> Then implement the function. Rules:
> - 99900 → '€999.00' (always 2 decimal places)
> - Handle 0 and negative numbers (for refunds)
> - Run `npm run test` again — they must all pass."

```bash
npm run test      # RED first
# ... implement ...
npm run test      # GREEN
```

**This is Red → Green → Refactor — the same cycle in ADR-002 for the Kotlin adapters.**

---

### Task 5 — Improve the confirmation page (10 min)

> "The confirmation page just shows raw data. Build a proper order receipt:
> - Show the items that were in the cart with their prices
> - Show the total
> - Show the payment method used
> - Show a confirmation number
> - Add a 'Print receipt' button (doesn't need to actually print)"

**Tip:** Claude will look at what data is available from the cart and checkout steps.
You don't need to tell it what fields exist — it will find out.

---

## Useful Commands

```bash
npm run dev       # Start the app
npm run test      # Run tests (Vitest)
npm run build     # Build for production
```

## Skills / Workflow Commands

All skills work across Claude Code, GitHub Copilot, and OpenCode.

| What you want to do | Claude Code | Copilot | OpenCode |
|---------------------|-------------|---------|----------|
| Start a GitHub issue | `/start-work #N` | `start work on #N` | `/start-work #N` |
| Commit + push + PR | `/save-work` | `save work` | `/save-work` |
| Review current diff | `/review-and-comment` | `review pr` | `/review-and-comment` |
| TDD a feature | `/tdd-feature <description>` | `tdd: <description>` | `/tdd-feature <description>` |

## AI Tools Supported

This project is configured for all three tools — use whichever you prefer:
- **Claude Code** — `claude` in this directory
- **GitHub Copilot** — open in VS Code / JetBrains with Copilot Chat enabled
- **OpenCode** — `opencode` in this directory

---

## OpenCode setup

1. Install OpenCode:
   ```bash
   npm install -g opencode-ai
   ```

2. Start it in the repo:
   ```bash
   opencode
   ```

3. (Optional) Connect the GitHub MCP server so OpenCode can read issues and create PRs
   natively. Create `opencode.json` at the repo root:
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
   Create a PAT at https://github.com/settings/tokens with scopes `repo` and `read:org`,
   then replace `ghp_yourtoken` with it.

Project context for OpenCode lives in `AGENTS.md` at the repo root — it is loaded
automatically when you start a session.

/**
 * Formats an amount in cents as a currency string.
 * e.g. formatAmount(99900, 'EUR') → '€999.00'
 *
 * Task 4: This function is intentionally left unimplemented.
 * Write Vitest tests first (they must fail), then implement.
 */
const SYMBOLS: Record<string, string> = {
  EUR: '€',
}

export function formatAmount(amount: number, currency: string): string {
  const symbol = SYMBOLS[currency] ?? currency
  const value = (amount / 100).toFixed(2)
  return `${symbol}${value}`
}

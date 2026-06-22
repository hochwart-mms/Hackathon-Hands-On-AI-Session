import { describe, it, expect } from 'vitest'
import { formatAmount } from './currency'

describe('formatAmount', () => {
  it('formats EUR amount with 2 decimal places', () => {
    expect(formatAmount(99900, 'EUR')).toBe('€999.00')
  })

  it('formats zero EUR', () => {
    expect(formatAmount(0, 'EUR')).toBe('€0.00')
  })

  it('handles negative amounts for refunds', () => {
    expect(formatAmount(-5000, 'EUR')).toBe('€-50.00')
  })

  it('formats small amounts correctly', () => {
    expect(formatAmount(99, 'EUR')).toBe('€0.99')
  })

  it('uses the currency symbol for EUR', () => {
    expect(formatAmount(1000, 'EUR')).toBe('€10.00')
  })
})

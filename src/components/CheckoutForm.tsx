import { useState } from 'react'
import type { CartItem, Order, PaymentMethod } from '../types/payment'
import { submitPayment } from '../mocks/api'

interface CheckoutFormProps {
  items: CartItem[]
  onOrderComplete: (order: Order) => void
}

export default function CheckoutForm({ items, onOrderComplete }: CheckoutFormProps) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('paypal')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    const order = await submitPayment({ amount: total, paymentMethod, email })
    setLoading(false)
    onOrderComplete(order)
  }

  return (
    <div className="card">
      <h1>Pay with:</h1>
      <form onSubmit={handleSubmit}>
        <div className="payment-methods">
          <button
            type="button"
            className={`payment-method-card ${paymentMethod === 'paypal' ? 'payment-method-card--selected' : ''}`}
            onClick={() => setPaymentMethod('paypal')}
            aria-pressed={paymentMethod === 'paypal'}
          >
            PayPal
          </button>
          <button
            type="button"
            className={`payment-method-card ${paymentMethod === 'klarna' ? 'payment-method-card--selected' : ''}`}
            onClick={() => setPaymentMethod('klarna')}
            aria-pressed={paymentMethod === 'klarna'}
          >
            Klarna
          </button>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>

        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? 'Processing…' : 'Pay Now'}
        </button>
      </form>
    </div>
  )
}

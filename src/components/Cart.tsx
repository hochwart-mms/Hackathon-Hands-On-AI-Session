import type { CartItem } from '../types/payment'

interface CartProps {
  items: CartItem[]
  onCheckout: () => void
}

export default function Cart({ items, onCheckout }: CartProps) {
  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )

  function formatPrice(cents: number): string {
    return `€${(cents / 100).toFixed(2)}`
  }

  return (
    <div className="card">
      <h1>Your Order</h1>
      <ul className="cart-items">
        {items.map((item) => (
          <li key={item.product.id} className="cart-item">
            <span>
              {item.product.name}
              {item.quantity > 1 && ` ×${item.quantity}`}
            </span>
            <span>{formatPrice(item.product.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <div className="cart-total">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>
      <button className="btn-primary" onClick={onCheckout}>
        Checkout →
      </button>
    </div>
  )
}

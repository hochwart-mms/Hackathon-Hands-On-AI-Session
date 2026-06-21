import type { Order } from '../types/payment'

interface OrderConfirmationProps {
  order: Order
  onBackToShop: () => void
}

// Task 5: This component intentionally shows raw data.
// Replace it with a proper order receipt showing items, total,
// payment method, confirmation number, and a Print button.
export default function OrderConfirmation({ order, onBackToShop }: OrderConfirmationProps) {
  return (
    <div className="card">
      <h1>Payment confirmed</h1>
      <pre className="confirmation-data">{JSON.stringify(order, null, 2)}</pre>
      <button className="btn-primary" onClick={onBackToShop}>
        Back to shop
      </button>
    </div>
  )
}

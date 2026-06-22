import { useState } from 'react'
import Cart from './components/Cart'
import CheckoutForm from './components/CheckoutForm'
import OrderConfirmation from './components/OrderConfirmation'
import StepIndicator from './components/StepIndicator'
import type { CartItem, Order } from './types/payment'

// Step 0 = cart, 1 = checkout, 2 = confirmation
type Step = 0 | 1 | 2

const CART_ITEMS: CartItem[] = [
  { product: { id: 'p1', name: 'Laptop 15"', price: 99900 }, quantity: 1 },
  { product: { id: 'p2', name: 'Wireless Mouse', price: 2999 }, quantity: 1 },
  { product: { id: 'p3', name: 'Headphones', price: 7999 }, quantity: 1 },
]

export default function App() {
  const [step, setStep] = useState<Step>(0)
  const [order, setOrder] = useState<Order | null>(null)

  function handleCheckout() {
    setStep(1)
  }

  function handleOrderComplete(completedOrder: Order) {
    setOrder(completedOrder)
    setStep(2)
  }

  function handleBackToShop() {
    setStep(0)
    setOrder(null)
  }

  return (
    <div className="app">
      <StepIndicator currentStep={step} />
      {step === 0 && (
        <Cart items={CART_ITEMS} onCheckout={handleCheckout} />
      )}
      {step === 1 && (
        <CheckoutForm items={CART_ITEMS} onOrderComplete={handleOrderComplete} />
      )}
      {step === 2 && order && (
        <OrderConfirmation order={order} onBackToShop={handleBackToShop} />
      )}
    </div>
  )
}

import type { Order, PaymentMethod } from '../types/payment'

interface SubmitPaymentParams {
  amount: number
  paymentMethod: PaymentMethod
  email: string
}

export function submitPayment(params: SubmitPaymentParams): Promise<Order> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        orderId: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
        status: 'CONFIRMED',
        amount: params.amount,
        paymentMethod: params.paymentMethod,
        email: params.email,
      })
    }, 1500)
  })
}

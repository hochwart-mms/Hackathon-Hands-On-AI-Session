export type PaymentMethod = 'paypal' | 'klarna'

export interface Product {
  id: string
  name: string
  price: number // in cents, e.g. 99900 = €999.00
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Order {
  orderId: string
  status: 'CONFIRMED' | 'FAILED'
  amount: number // in cents
  paymentMethod: PaymentMethod
  email: string
}

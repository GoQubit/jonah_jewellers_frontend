export interface Order {
  shippingAddress: ShippingAddressType
  createdBy: number
  items: OrderItemType[]
  amount: number
  taxAmount: number
  totalAmount: number
  /** Full order value incl. GST (totalAmount is what was left to pay online) */
  orderTotal?: number
  walletAmountUsed?: number
  createdAt?: string
  cancellationReason?: string
  paymentMode: string
  paymentStatus: string
  orderStatus: string
  couponCode: any
  trackingLink?: string
  id: string
}

export interface ShippingAddressType {
  name: string
  phone: string
  email: string
  line1?: string
  line2?: string
  addressLine1?: string
  city: string
  state: string
  pinCode: string
  country: string
}

export interface OrderItemType {
  product: any
  name: string
  productPrice: number
  makingCharges: number
  additionalCharges: number
  totalPrice: number
  taxPercent: number
  taxAmount: number
  totalAmount: number
  quantity: number
  primaryImage: any
}
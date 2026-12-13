export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'FAILED' | 'EXPIRED'

export type Customer = {
  full_name: string
  email: string
  phone: string | null
  country: string | null
}

export type BookingItem = {
  ticket_tier_id: string
  tier_name: string
  quantity: number
  unit_price_cents: number
}

export type Booking = {
  id: string
  event_id: string
  customer_id: string
  status: BookingStatus
  total_cents: number
  payment_provider: string | null
  payment_id: string | null
  expires_at: string
  created_at: string
  updated_at: string
  items: BookingItem[]
}

export type PaymentCard = {
  card_number: string
  exp_month: number
  exp_year: number
  cvc: string
}

export type CreateBookingInput = {
  customer: Customer
  items: { tier_id: string; quantity: number }[]
  payment: PaymentCard
}

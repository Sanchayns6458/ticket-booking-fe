import { createContext, useContext } from 'react'
import type { Customer } from '../../types/booking'

// The draft is what the user has picked and typed so far. It lives above the
// routes so it survives going from the event page to the payment page.
export type BookingDraft = {
  eventId: string | null
  quantities: Record<string, number>
  customer: Customer
  idempotencyKey: string | null
}

export type BookingDraftActions = {
  draft: BookingDraft
  startDraft: (eventId: string) => void
  setQuantity: (tierId: string, quantity: number) => void
  updateCustomer: (changes: Partial<Customer>) => void
  getIdempotencyKey: () => string
  newIdempotencyKey: () => void
  clearDraft: () => void
}

export const emptyDraft: BookingDraft = {
  eventId: null,
  quantities: {},
  customer: { full_name: '', email: '', phone: null, country: null },
  idempotencyKey: null,
}

export const BookingDraftContext = createContext<BookingDraftActions | null>(null)

export function useBookingDraft() {
  const value = useContext(BookingDraftContext)
  if (!value) {
    throw new Error('useBookingDraft must be used inside BookingDraftProvider')
  }
  return value
}

import { request } from '../../lib/api'
import type { Booking, CreateBookingInput } from '../../types/booking'

// The same idempotency key always gives back the same booking, so a double
// click or a retry can never book twice.
export function createBooking(input: CreateBookingInput, idempotencyKey: string) {
  return request<Booking>('/bookings', {
    method: 'POST',
    headers: { 'Idempotency-Key': idempotencyKey },
    body: JSON.stringify(input),
  })
}

export function fetchBooking(id: string) {
  return request<Booking>(`/bookings/${id}`)
}

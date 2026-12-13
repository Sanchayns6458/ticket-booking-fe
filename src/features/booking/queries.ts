import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ApiError } from '../../lib/api'
import type { CreateBookingInput } from '../../types/booking'
import { eventKeys } from '../events/queries'
import { createBooking, fetchBooking } from './api'

export const bookingKeys = {
  detail: (id: string) => ['bookings', id] as const,
}

type CreateBookingArgs = {
  eventId: string
  input: CreateBookingInput
  idempotencyKey: string
}

export function useCreateBooking() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ input, idempotencyKey }: CreateBookingArgs) => createBooking(input, idempotencyKey),
    onSuccess: (booking) => {
      queryClient.setQueryData(bookingKeys.detail(booking.id), booking)
    },
    onSettled: (_data, error, { eventId }) => {
      // Ticket counts changed (or someone beat us to them), so reload them.
      if (!error || (error instanceof ApiError && error.status === 409)) {
        queryClient.invalidateQueries({ queryKey: eventKeys.detail(eventId) })
      }
    },
  })
}

export function useBooking(id: string) {
  return useQuery({
    queryKey: bookingKeys.detail(id),
    queryFn: () => fetchBooking(id),
    refetchInterval: (query) => (query.state.data?.status === 'PENDING' ? 2000 : false),
  })
}

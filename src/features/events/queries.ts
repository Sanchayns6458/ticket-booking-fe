import { useQuery } from '@tanstack/react-query'
import { tierOrder } from '../../lib/format'
import type { EventDetail } from '../../types/event'
import { fetchEvent, fetchEvents } from './api'

export const eventKeys = {
  all: ['events'] as const,
  detail: (id: string) => ['events', id] as const,
}

export function useEvents() {
  return useQuery({
    queryKey: eventKeys.all,
    queryFn: fetchEvents,
  })
}

export function useEvent(id: string) {
  return useQuery({
    queryKey: eventKeys.detail(id),
    queryFn: () => fetchEvent(id),
    enabled: id !== '',
  })
}

function sortTiers(event: EventDetail) {
  return [...event.tiers].sort((a, b) => tierOrder.indexOf(a.name) - tierOrder.indexOf(b.name))
}

// The tiers come with the event detail. Ticket counts change as other people
// book, so while this hook is in use the event is refetched every 15 seconds.
export function useEventTiers(id: string) {
  return useQuery({
    queryKey: eventKeys.detail(id),
    queryFn: () => fetchEvent(id),
    select: sortTiers,
    enabled: id !== '',
    staleTime: 0,
    refetchInterval: 15_000,
  })
}

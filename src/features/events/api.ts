import { request } from '../../lib/api'
import type { Event, EventDetail } from '../../types/event'

export function fetchEvents() {
  return request<Event[]>('/events')
}

export function fetchEvent(id: string) {
  return request<EventDetail>(`/events/${id}`)
}

export type Event = {
  id: string
  name: string
  description: string | null
  thumbnail: string | null
  venue: string
  starts_at: string
  ends_at: string | null
}

export type TierName = 'VIP' | 'FRONT_ROW' | 'GA'

export type TicketTier = {
  id: string
  name: TierName
  price_cents: number
  total_quantity: number
  available_quantity: number
}

// GET /events/{id} also returns the event's ticket tiers.
export type EventDetail = Event & {
  tiers: TicketTier[]
}

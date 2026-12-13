import type { TicketTier } from '../../types/event'

// The API accepts at most 10 tickets per tier in one booking.
export const MAX_PER_TIER = 10

export type OrderLine = {
  tierId: string
  tierName: string
  quantity: number
  unitPriceCents: number
}

// The most tickets the user can pick from a tier right now.
export function maxForTier(tier: TicketTier) {
  return Math.min(MAX_PER_TIER, tier.available_quantity)
}

export function orderTotal(lines: OrderLine[]) {
  return lines.reduce((sum, line) => sum + line.quantity * line.unitPriceCents, 0)
}

// Turns the picked quantities into summary lines, in tier order. A pick larger
// than what's left (someone else booked meanwhile) is capped to what's left.
export function buildOrderLines(tiers: TicketTier[] | undefined, quantities: Record<string, number>): OrderLine[] {
  if (!tiers) return []

  return tiers
    .map((tier) => ({
      tierId: tier.id,
      tierName: tier.name,
      quantity: Math.min(quantities[tier.id] ?? 0, maxForTier(tier)),
      unitPriceCents: tier.price_cents,
    }))
    .filter((line) => line.quantity > 0)
}

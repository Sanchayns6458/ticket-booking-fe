import { Alert } from '../../components/Alert'
import { Button } from '../../components/Button'
import { Skeleton } from '../../components/Skeleton'
import { tierLabel } from '../../lib/format'
import { useEventTiers } from '../events/queries'
import { useBookingDraft } from './bookingDraft'
import { maxForTier } from './orderLines'
import { TierRow } from './TierRow'

export function TierPicker({ eventId }: { eventId: string }) {
  const { data: tiers, isPending, isError, refetch } = useEventTiers(eventId)
  const { draft, setQuantity } = useBookingDraft()

  // Other people keep booking while this page is open. If a tier now has fewer
  // tickets than the user picked, their pick is capped and we say why.
  const lowered = (tiers ?? [])
    .filter((tier) => (draft.quantities[tier.id] ?? 0) > maxForTier(tier))
    .map((tier) =>
      maxForTier(tier) === 0
        ? `${tierLabel(tier.name)} sold out`
        : `${tierLabel(tier.name)} now has only ${maxForTier(tier)} left`,
    )

  return (
    <section className="flex flex-col gap-1 rounded-2xl border border-line bg-white p-4 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3 pb-2">
        <h2 className="font-display text-[22px] font-semibold">Choose tickets</h2>
        <span className="text-[13px] text-muted">Up to 10 per tier</span>
      </div>

      {lowered.length > 0 && (
        <div className="pb-3">
          <Alert tone="warning" title="We changed your tickets.">
            {lowered.join(', ')}, so we lowered your selection. Check it before you continue.
          </Alert>
        </div>
      )}

      {isPending &&
        [1, 2, 3].map((n) => (
          <div key={n} className="flex items-center justify-between border-t border-line-soft py-4">
            <div className="flex w-1/2 flex-col gap-2">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-1.5 w-full" />
            </div>
            <Skeleton className="h-12 w-36 rounded-xl" />
          </div>
        ))}

      {isError && (
        <div className="flex flex-col items-start gap-3 border-t border-line-soft py-5 text-sm text-muted">
          We couldn't load the tickets. Check your connection and try again.
          <Button variant="secondary" onClick={() => refetch()} className="h-11!">
            Try again
          </Button>
        </div>
      )}

      {tiers?.length === 0 && (
        <p className="border-t border-line-soft py-5 text-sm text-muted">Tickets for this concert aren't on sale yet.</p>
      )}

      {tiers?.map((tier) => (
        <TierRow
          key={tier.id}
          tier={tier}
          quantity={Math.min(draft.quantities[tier.id] ?? 0, maxForTier(tier))}
          onChange={(quantity) => setQuantity(tier.id, quantity)}
        />
      ))}
    </section>
  )
}

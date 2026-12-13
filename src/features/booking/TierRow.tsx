import { formatMoney, tierLabel } from '../../lib/format'
import type { TicketTier } from '../../types/event'
import { maxForTier } from './orderLines'
import { QuantityStepper } from './QuantityStepper'

const LOW_STOCK = 10

type TierRowProps = {
  tier: TicketTier
  quantity: number
  onChange: (quantity: number) => void
}

export function TierRow({ tier, quantity, onChange }: TierRowProps) {
  const label = tierLabel(tier.name)
  const left = tier.available_quantity
  const soldOut = left === 0
  const percentLeft = Math.round((left / tier.total_quantity) * 100)

  let stockText = `${left} of ${tier.total_quantity} left`
  let stockColor = 'text-muted'
  if (soldOut) {
    stockText = 'Sold out'
    stockColor = 'text-danger font-semibold'
  } else if (left <= LOW_STOCK) {
    stockText = `Only ${left} left`
    stockColor = 'text-warning'
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-line-soft py-4">
      <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-1.5">
        <div className={`flex items-baseline gap-2.5 text-base font-semibold ${soldOut ? 'text-muted' : ''}`}>
          <span>{label}</span>
          <span className="font-display">{formatMoney(tier.price_cents)}</span>
        </div>
        <div className="h-1.5 max-w-[260px] overflow-hidden rounded-full bg-line-soft">
          <div className="h-full rounded-full bg-brand" style={{ width: `${percentLeft}%` }} />
        </div>
        <span className={`text-[13px] font-medium ${stockColor}`}>{stockText}</span>
      </div>

      {soldOut ? (
        <span className="rounded-[10px] border border-line px-3.5 py-2.5 text-[13px] text-muted">Unavailable</span>
      ) : (
        <QuantityStepper label={label} value={quantity} max={maxForTier(tier)} onChange={onChange} />
      )}
    </div>
  )
}

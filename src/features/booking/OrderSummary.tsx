import type { ReactNode } from 'react'
import { formatMoney, tierLabel } from '../../lib/format'
import { orderTotal, type OrderLine } from './orderLines'

type OrderSummaryProps = {
  title: string
  lines: OrderLine[]
  header?: ReactNode
  children?: ReactNode
}

export function OrderSummary({ title, lines, header, children }: OrderSummaryProps) {
  return (
    <aside className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-4 sm:p-6">
      <h2 className="font-display text-[22px] font-semibold">{title}</h2>
      {header}

      {lines.length > 0 ? (
        <div className="flex flex-col gap-2.5 text-sm">
          {lines.map((line) => (
            <div key={line.tierId} className="flex justify-between gap-3">
              <span>
                {line.quantity} × {tierLabel(line.tierName)}
              </span>
              <span className="font-medium tabular-nums">{formatMoney(line.quantity * line.unitPriceCents)}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted">No tickets selected yet.</p>
      )}

      <div className="flex items-baseline justify-between border-t border-line-soft pt-3.5">
        <span className="font-semibold">Total</span>
        <span className="font-display text-[26px] font-bold tabular-nums">{formatMoney(orderTotal(lines))}</span>
      </div>

      {children}
    </aside>
  )
}

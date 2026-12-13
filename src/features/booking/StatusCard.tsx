import type { ReactNode } from 'react'
import { AlertIcon, CheckIcon, SpinnerIcon } from '../../components/icons'
import type { BookingStatus } from '../../types/booking'

type StatusCardProps = {
  status: BookingStatus
  title: string
  children: ReactNode
}

const looks: Record<BookingStatus, { badge: string; colors: string }> = {
  CONFIRMED: { badge: 'Confirmed', colors: 'bg-success-soft text-success' },
  PENDING: { badge: 'Processing', colors: 'bg-brand-soft text-[#3730a3]' },
  FAILED: { badge: 'Payment declined', colors: 'bg-danger-soft text-danger' },
  EXPIRED: { badge: 'Hold expired', colors: 'bg-warning-soft text-warning' },
}

export function StatusCard({ status, title, children }: StatusCardProps) {
  const look = looks[status]

  let icon = <AlertIcon className="size-[30px]" />
  if (status === 'CONFIRMED') icon = <CheckIcon className="size-[30px]" />
  if (status === 'PENDING') icon = <SpinnerIcon className="size-[30px]" />

  return (
    <section className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-white px-5 py-8 text-center sm:px-8">
      <div className={`flex size-16 items-center justify-center rounded-full ${look.colors}`}>{icon}</div>
      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-widest uppercase ${look.colors}`}>
        {look.badge}
      </span>
      <h1 className="font-display text-2xl leading-tight font-bold tracking-tight text-balance sm:text-[32px]">
        {title}
      </h1>
      <div className="max-w-md text-muted">{children}</div>
    </section>
  )
}

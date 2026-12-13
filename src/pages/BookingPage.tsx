import { useParams } from 'react-router'
import { ButtonLink } from '../components/Button'
import { ErrorState } from '../components/ErrorState'
import { Skeleton } from '../components/Skeleton'
import { HoldCountdown } from '../features/booking/HoldCountdown'
import { useBooking } from '../features/booking/queries'
import { StatusCard } from '../features/booking/StatusCard'
import { useEvent } from '../features/events/queries'
import { ApiError } from '../lib/api'
import { formatEventDate, formatMoney, formatTime, tierLabel, tierOrder } from '../lib/format'
import type { Booking } from '../types/booking'

export function BookingPage() {
  const { bookingId = '' } = useParams()
  const { data: booking, isPending, isError, error, refetch } = useBooking(bookingId)
  const { data: event } = useEvent(booking?.event_id ?? '')

  if (isPending) {
    return (
      <main className="mx-auto flex max-w-xl flex-col gap-5 px-4 py-12 sm:px-8">
        <Skeleton className="h-64 w-full rounded-2xl" />
        <Skeleton className="h-48 w-full rounded-2xl" />
      </main>
    )
  }

  if (isError) {
    const notFound = error instanceof ApiError && error.status === 404
    return (
      <main className="mx-auto max-w-xl px-4 py-12 sm:px-8">
        {notFound ? (
          <ErrorState title="We couldn't find that booking" message="Check the link and try again." />
        ) : (
          <ErrorState title="We couldn't load your booking" onRetry={() => refetch()} />
        )}
      </main>
    )
  }

  const items = [...booking.items].sort((a, b) => tierOrder.indexOf(a.tier_name) - tierOrder.indexOf(b.tier_name))
  const paid = booking.status === 'CONFIRMED'
  const failed = booking.status === 'FAILED' || booking.status === 'EXPIRED'

  return (
    <main className="mx-auto flex max-w-xl flex-col gap-5 px-4 pt-12 pb-16 sm:px-8">
      <BookingStatusCard booking={booking} eventName={event?.name} />

      <section className="flex flex-col gap-3.5 rounded-2xl border border-line bg-white p-5 sm:p-7">
        <div className="flex flex-wrap justify-between gap-2">
          {event ? (
            <div className="flex flex-col">
              <span className="font-display text-lg font-semibold">{event.name}</span>
              <span className="text-sm text-muted">
                {formatEventDate(event.starts_at)} · {formatTime(event.starts_at)} · {event.venue}
              </span>
            </div>
          ) : (
            <Skeleton className="h-10 w-2/3" />
          )}
          <span className="font-mono text-[13px] text-muted">#{booking.id.slice(0, 8).toUpperCase()}</span>
        </div>

        <div className="flex flex-col gap-2 border-t border-line-soft pt-3.5 text-sm">
          {items.map((item) => (
            <div key={item.ticket_tier_id} className="flex justify-between">
              <span>
                {item.quantity} × {tierLabel(item.tier_name)}
              </span>
              <span className="font-medium tabular-nums">{formatMoney(item.quantity * item.unit_price_cents)}</span>
            </div>
          ))}
        </div>

        <div className="flex items-baseline justify-between border-t border-line-soft pt-3.5">
          <span className="font-semibold">{paid ? 'Paid' : failed ? 'Not charged' : 'Total'}</span>
          <span className="font-display text-2xl font-bold tabular-nums">{formatMoney(booking.total_cents)}</span>
        </div>

        {paid && booking.payment_id && (
          <p className="text-[13px] text-muted">
            Payment reference <span className="font-mono text-ink">{booking.payment_id}</span>
          </p>
        )}
      </section>

      <div className="flex flex-wrap justify-center gap-3">
        {failed && <ButtonLink to={`/events/${booking.event_id}`}>Try again</ButtonLink>}
        <ButtonLink to="/" variant="secondary">
          Browse more concerts
        </ButtonLink>
      </div>
    </main>
  )
}

function BookingStatusCard({ booking, eventName }: { booking: Booking; eventName?: string }) {
  switch (booking.status) {
    case 'CONFIRMED':
      return (
        <StatusCard status="CONFIRMED" title={eventName ? `You're going to ${eventName}!` : "You're going!"}>
          Your booking is confirmed. Keep your booking number handy for entry.
        </StatusCard>
      )
    case 'PENDING':
      return (
        <StatusCard status="PENDING" title="Confirming your payment…">
          Your tickets are held for <HoldCountdown expiresAt={booking.expires_at} />. This usually takes a few seconds,
          so keep this page open.
        </StatusCard>
      )
    case 'FAILED':
      return (
        <StatusCard status="FAILED" title="Your payment was declined">
          We released the tickets back to the event and didn't charge you. You can try again.
        </StatusCard>
      )
    case 'EXPIRED':
      return (
        <StatusCard status="EXPIRED" title="Your hold ran out">
          Payment didn't finish within 10 minutes, so the tickets went back on sale. You can book again.
        </StatusCard>
      )
  }
}

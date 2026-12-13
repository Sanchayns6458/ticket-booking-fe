import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { Button } from '../components/Button'
import { ErrorState } from '../components/ErrorState'
import { ClockIcon } from '../components/icons'
import { Skeleton } from '../components/Skeleton'
import { useBookingDraft } from '../features/booking/bookingDraft'
import { CustomerForm } from '../features/booking/CustomerForm'
import { OrderSummary } from '../features/booking/OrderSummary'
import { buildOrderLines } from '../features/booking/orderLines'
import { TierPicker } from '../features/booking/TierPicker'
import { hasErrors, validateCustomer } from '../features/booking/validation'
import { useEvent, useEventTiers } from '../features/events/queries'
import { ApiError } from '../lib/api'
import { formatEventDate, formatTime } from '../lib/format'

export function EventPage() {
  const { eventId = '' } = useParams()
  const navigate = useNavigate()
  const { data: event, isPending, isError, error, refetch } = useEvent(eventId)
  const { data: tiers } = useEventTiers(eventId)
  const { draft, startDraft } = useBookingDraft()
  const [showErrors, setShowErrors] = useState(false)

  useEffect(() => {
    startDraft(eventId)
  }, [eventId, startDraft])

  const lines = buildOrderLines(tiers, draft.quantities)
  const errors = showErrors ? validateCustomer(draft.customer) : {}

  function continueToPayment() {
    if (hasErrors(validateCustomer(draft.customer))) {
      setShowErrors(true)
      document.getElementById('full-name')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    navigate(`/events/${eventId}/payment`)
  }

  if (isError) {
    const notFound = error instanceof ApiError && error.status === 404
    return (
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
        {notFound ? (
          <ErrorState title="We couldn't find that concert" message="It may have been removed. Browse the other shows instead." />
        ) : (
          <ErrorState title="We couldn't load this concert" onRetry={() => refetch()} />
        )}
        <Link to="/" className="mt-4 inline-block text-sm text-brand">
          ← All concerts
        </Link>
      </main>
    )
  }

  return (
    <>
      <section className="bg-night text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 pt-7 pb-9 sm:px-8">
          <Link to="/" className="self-start text-sm text-lilac no-underline hover:text-white">
            ← All concerts
          </Link>
          {isPending ? (
            <>
              <Skeleton className="h-10 w-2/3 bg-white/10" />
              <Skeleton className="h-4 w-1/2 bg-white/10" />
            </>
          ) : (
            <>
              <h1 className="font-display text-3xl leading-tight font-bold tracking-tight text-balance sm:text-[44px]">
                {event.name}
              </h1>
              {event.description && <p className="max-w-xl text-[#d6d4e6]">{event.description}</p>}
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#e9e8f2]">
                <span>
                  {formatEventDate(event.starts_at)} · {formatTime(event.starts_at)}
                  {event.ends_at && ` – ${formatTime(event.ends_at)}`}
                </span>
                <span>{event.venue}</span>
              </div>
            </>
          )}
        </div>
      </section>

      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pt-8 pb-16 sm:px-8 lg:flex-row lg:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <TierPicker eventId={eventId} />
          <CustomerForm errors={errors} />
        </div>

        <div className="lg:sticky lg:top-6 lg:w-[340px]">
          <OrderSummary title="Order summary" lines={lines}>
            <Button onClick={continueToPayment} disabled={lines.length === 0}>
              {lines.length === 0 ? 'Select tickets to continue' : 'Continue to payment'}
            </Button>
            <p className="flex gap-2.5 rounded-[10px] bg-page p-3 text-[13px] text-muted">
              <ClockIcon className="mt-px size-[18px] shrink-0" />
              When you pay, your tickets are held for 10 minutes while the payment goes through. Payment is
              simulated, so no card is needed.
            </p>
          </OrderSummary>
        </div>
      </main>
    </>
  )
}

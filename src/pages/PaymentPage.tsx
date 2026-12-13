import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { Alert } from '../components/Alert'
import { Button, ButtonLink } from '../components/Button'
import { Skeleton } from '../components/Skeleton'
import { useBookingDraft } from '../features/booking/bookingDraft'
import { emptyCard, toPaymentCard, validateCard, type CardForm } from '../features/booking/card'
import { CardFields } from '../features/booking/CardFields'
import { CheckoutSteps } from '../features/booking/CheckoutSteps'
import { OrderSummary } from '../features/booking/OrderSummary'
import { buildOrderLines, orderTotal } from '../features/booking/orderLines'
import { useCreateBooking } from '../features/booking/queries'
import { StatusCard } from '../features/booking/StatusCard'
import { useEvent, useEventTiers } from '../features/events/queries'
import { ApiError } from '../lib/api'
import { formatEventDate, formatMoney, formatTime } from '../lib/format'

// After these answers the server has finished with the idempotency key (the
// booking failed, or was never made), so the next try needs a fresh one.
// A network error or a 500 might have booked anyway, so those keep the key and
// a retry gets back whatever the server did.
function keyIsSpent(error: ApiError) {
  return [400, 402, 409, 422, 502].includes(error.status)
}

export function PaymentPage() {
  const { eventId = '' } = useParams()
  const navigate = useNavigate()
  const { data: event } = useEvent(eventId)
  const { data: tiers, isPending: tiersLoading } = useEventTiers(eventId)
  const { draft, getIdempotencyKey, newIdempotencyKey, clearDraft } = useBookingDraft()
  const createBooking = useCreateBooking()

  // The card stays in this page's state only. It is never saved anywhere.
  const [card, setCard] = useState<CardForm>(emptyCard)
  const [showErrors, setShowErrors] = useState(false)

  const lines = buildOrderLines(tiers, draft.quantities)
  const total = orderTotal(lines)
  const cardErrors = showErrors ? validateCard(card) : {}
  const error = createBooking.error instanceof ApiError ? createBooking.error : null

  function pay(e: FormEvent) {
    e.preventDefault()
    if (createBooking.isPending) return

    if (Object.keys(validateCard(card)).length > 0) {
      setShowErrors(true)
      return
    }

    createBooking.mutate(
      {
        eventId,
        idempotencyKey: getIdempotencyKey(),
        input: {
          customer: draft.customer,
          items: lines.map((line) => ({ tier_id: line.tierId, quantity: line.quantity })),
          payment: toPaymentCard(card),
        },
      },
      {
        onSuccess: (booking) => {
          navigate(`/bookings/${booking.id}`, { replace: true })
          clearDraft()
        },
        onError: (err) => {
          if (err instanceof ApiError && keyIsSpent(err)) newIdempotencyKey()
        },
      },
    )
  }

  function tryAnotherCard() {
    createBooking.reset()
    setCard((c) => ({ ...c, cvc: '' }))
    setShowErrors(false)
  }

  if (tiersLoading) {
    return (
      <main className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-8 sm:px-8">
        <Skeleton className="h-9 w-60" />
        <Skeleton className="h-80 w-full rounded-2xl" />
      </main>
    )
  }

  // Someone landed here without picking tickets (or after the order was placed).
  if (draft.eventId !== eventId || lines.length === 0) {
    return (
      <main className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-16 text-center sm:px-8">
        <h1 className="font-display text-2xl font-bold">There's nothing to pay for yet</h1>
        <p className="text-muted">Pick your tickets first, then come back here to pay.</p>
        <ButtonLink to={`/events/${eventId}`}>Choose tickets</ButtonLink>
      </main>
    )
  }

  if (error?.status === 402) {
    return (
      <main className="mx-auto flex max-w-xl flex-col gap-5 px-4 py-12 sm:px-8">
        <StatusCard status="FAILED" title="Your payment was declined">
          <p>{declineReason(error.message)}</p>
          <p className="mt-2">We didn't charge you and your tickets went back on sale. Try another card to book them again.</p>
        </StatusCard>
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={tryAnotherCard} className="h-12!">
            Try another card
          </Button>
          <ButtonLink to="/" variant="secondary">
            Browse more concerts
          </ButtonLink>
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-6 px-4 pt-8 pb-16 sm:px-8">
      <div className="flex flex-col gap-4">
        <Link to={`/events/${eventId}`} className="self-start text-sm text-brand no-underline">
          ← Back to tickets
        </Link>
        <CheckoutSteps current={1} />
        <h1 className="font-display text-[26px] leading-tight font-bold tracking-tight sm:text-4xl">Review and pay</h1>
      </div>

      {error && <PaymentError error={error} eventId={eventId} />}

      <div className="flex flex-col gap-6 md:flex-row md:items-start">
        <form
          noValidate
          onSubmit={pay}
          className="flex min-w-0 flex-1 flex-col gap-4 rounded-2xl border border-line bg-white p-4 sm:p-6"
        >
          <div className="flex flex-col gap-0.5">
            <h2 className="font-display text-[22px] font-semibold">Card details</h2>
            <p className="text-[13px] text-muted">
              Demo checkout. Payments go to a simulator, so no real card is charged.
            </p>
          </div>

          <CardFields card={card} errors={cardErrors} disabled={createBooking.isPending} onChange={setCard} />

          <Button type="submit" loading={createBooking.isPending} className="mt-1">
            {createBooking.isPending ? 'Processing payment…' : `Pay ${formatMoney(total)}`}
          </Button>
          <p className="text-center text-[13px] text-muted">
            Your tickets are held for 10 minutes while the payment goes through.
          </p>
        </form>

        <div className="md:w-[320px]">
          <OrderSummary
            title="Your order"
            lines={lines}
            header={
              event && (
                <div className="flex flex-col text-sm">
                  <span className="text-[15px] font-semibold">{event.name}</span>
                  <span className="text-muted">
                    {formatEventDate(event.starts_at)} · {formatTime(event.starts_at)}
                  </span>
                  <span className="text-muted">{event.venue}</span>
                </div>
              )
            }
          >
            <p className="border-t border-line-soft pt-3.5 text-[13px] text-muted">
              Tickets for <strong className="font-medium text-ink">{draft.customer.email}</strong>
            </p>
          </OrderSummary>
        </div>
      </div>
    </main>
  )
}

function PaymentError({ error, eventId }: { error: ApiError; eventId: string }) {
  const changeTickets = (
    <Link to={`/events/${eventId}`} className="font-semibold text-inherit underline">
      Change your tickets
    </Link>
  )

  if (error.message === 'not enough tickets left') {
    return (
      <Alert title="Not enough tickets left.">
        Someone booked them a moment ago. We've updated what's available. {changeTickets}
      </Alert>
    )
  }

  if (error.status === 409) {
    return (
      <Alert title="Your booking didn't go through.">
        The hold on your tickets ran out before the payment finished. Nothing was charged, so you can pay again.
      </Alert>
    )
  }

  if (error.status === 502) {
    return (
      <Alert title="The payment provider isn't responding.">
        Nothing was charged and your tickets were released. Please try again in a moment.
      </Alert>
    )
  }

  if (error.status === 422) {
    return <Alert title="Please check your details.">{capitalize(error.message)}.</Alert>
  }

  return (
    <Alert title="We couldn't reach the server.">
      Check your connection and press Pay again. You won't be charged twice.
    </Alert>
  )
}

// The API sends "payment was declined: insufficient funds"; show the reason part.
function declineReason(message: string) {
  const reason = message.split(':')[1]?.trim()
  return reason ? `Reason: ${reason}.` : 'Your bank refused the payment.'
}

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

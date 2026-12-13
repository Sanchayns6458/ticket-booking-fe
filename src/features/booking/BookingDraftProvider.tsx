import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { Customer } from '../../types/booking'
import { BookingDraftContext, emptyDraft, type BookingDraft } from './bookingDraft'

const STORAGE_KEY = 'booking-draft'

function loadDraft(): BookingDraft {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY)
    return saved ? { ...emptyDraft, ...JSON.parse(saved) } : emptyDraft
  } catch {
    return emptyDraft
  }
}

export function BookingDraftProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<BookingDraft>(loadDraft)

  // The key has to be readable right away inside a click handler, before React
  // re-renders, so it is mirrored in a ref.
  const keyRef = useRef(draft.idempotencyKey)

  // Saved per tab, so a refresh on the payment page doesn't lose the order.
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
    } catch {
      // Storage can be blocked (private mode). The draft still works in memory.
    }
  }, [draft])

  // Opening a different event starts a fresh order but keeps the customer details.
  const startDraft = useCallback((eventId: string) => {
    setDraft((d) => {
      if (d.eventId === eventId) return d
      keyRef.current = null
      return { ...d, eventId, quantities: {}, idempotencyKey: null }
    })
  }, [])

  // A changed order is a different request, so it gets a new idempotency key.
  const setQuantity = useCallback((tierId: string, quantity: number) => {
    keyRef.current = null
    setDraft((d) => ({ ...d, quantities: { ...d.quantities, [tierId]: quantity }, idempotencyKey: null }))
  }, [])

  const updateCustomer = useCallback((changes: Partial<Customer>) => {
    keyRef.current = null
    setDraft((d) => ({ ...d, customer: { ...d.customer, ...changes }, idempotencyKey: null }))
  }, [])

  const getIdempotencyKey = useCallback(() => {
    if (keyRef.current) return keyRef.current
    const key = crypto.randomUUID()
    keyRef.current = key
    setDraft((d) => ({ ...d, idempotencyKey: key }))
    return key
  }, [])

  const newIdempotencyKey = useCallback(() => {
    keyRef.current = null
    setDraft((d) => ({ ...d, idempotencyKey: null }))
  }, [])

  const clearDraft = useCallback(() => {
    keyRef.current = null
    setDraft((d) => ({ ...emptyDraft, customer: d.customer }))
  }, [])

  const value = useMemo(
    () => ({ draft, startDraft, setQuantity, updateCustomer, getIdempotencyKey, newIdempotencyKey, clearDraft }),
    [draft, startDraft, setQuantity, updateCustomer, getIdempotencyKey, newIdempotencyKey, clearDraft],
  )

  return <BookingDraftContext.Provider value={value}>{children}</BookingDraftContext.Provider>
}

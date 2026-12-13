import type { PaymentCard } from '../../types/booking'

// What the user types. Expiry is one "MM / YY" field, like on a real card.
export type CardForm = {
  number: string
  expiry: string
  cvc: string
}

export type CardErrors = Partial<Record<keyof CardForm, string>>

export const emptyCard: CardForm = { number: '', expiry: '', cvc: '' }

// The payment simulator picks the result from the card number, the same test
// numbers Stripe uses.
export const testCards = [
  { number: '4242 4242 4242 4242', result: 'Payment succeeds' },
  { number: '4000 0000 0000 0002', result: 'Card declined' },
  { number: '4000 0000 0000 9995', result: 'Insufficient funds' },
  { number: '4000 0000 0000 0119', result: 'Payment provider is down' },
]

export function formatCardNumber(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 19)
  return digits.replace(/(.{4})/g, '$1 ').trim()
}

export function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  return digits.length > 2 ? `${digits.slice(0, 2)} / ${digits.slice(2)}` : digits
}

function parseExpiry(expiry: string) {
  const [month, year] = expiry.split('/').map((part) => Number(part.trim()))
  return { month, year: 2000 + year }
}

// Same checksum the backend runs, so typos are caught before paying.
function passesLuhn(number: string) {
  let sum = 0
  let double = false

  for (let i = number.length - 1; i >= 0; i--) {
    let digit = Number(number[i])
    if (double) {
      digit *= 2
      if (digit > 9) digit -= 9
    }
    sum += digit
    double = !double
  }

  return sum % 10 === 0
}

export function validateCard(card: CardForm): CardErrors {
  const errors: CardErrors = {}
  const number = card.number.replace(/\s/g, '')

  if (number.length < 12 || number.length > 19 || !passesLuhn(number)) {
    errors.number = 'Enter a valid card number.'
  }

  const { month, year } = parseExpiry(card.expiry)
  const now = new Date()
  const expired = year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1)
  if (!/^\d{2} \/ \d{2}$/.test(card.expiry) || month < 1 || month > 12 || expired) {
    errors.expiry = 'Enter an expiry date that hasn’t passed (MM / YY).'
  }

  if (!/^\d{3,4}$/.test(card.cvc)) {
    errors.cvc = 'Enter the 3 or 4 digits on the back.'
  }

  return errors
}

export function toPaymentCard(card: CardForm): PaymentCard {
  const { month, year } = parseExpiry(card.expiry)
  return {
    card_number: card.number.replace(/\s/g, ''),
    exp_month: month,
    exp_year: year,
    cvc: card.cvc,
  }
}

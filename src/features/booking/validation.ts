import type { Customer } from '../../types/booking'

export type CustomerErrors = Partial<Record<keyof Customer, string>>

// Same rules as the Go validator, so most mistakes are caught before the request.
export function validateCustomer(customer: Customer): CustomerErrors {
  const errors: CustomerErrors = {}
  const name = customer.full_name.trim()
  const email = customer.email.trim()

  if (!name) errors.full_name = 'Enter your full name.'
  else if (name.length > 255) errors.full_name = 'Use 255 characters or fewer.'

  if (!email) errors.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) errors.email = 'Enter a valid email address.'

  if (customer.phone && customer.phone.trim().length > 30) errors.phone = 'Use 30 characters or fewer.'

  return errors
}

export function hasErrors(errors: CustomerErrors) {
  return Object.keys(errors).length > 0
}

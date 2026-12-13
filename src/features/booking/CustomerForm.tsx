import { TextField } from '../../components/TextField'
import { useBookingDraft } from './bookingDraft'
import type { CustomerErrors } from './validation'

const countryCodes = ['NP', 'IN', 'US', 'GB', 'AU', 'CA', 'DE', 'FR', 'ES', 'IT', 'JP', 'KR', 'CN', 'SG', 'AE', 'BR', 'ZA']
const countryNames = new Intl.DisplayNames(['en'], { type: 'region' })
const countries = countryCodes
  .map((code) => ({ code, name: countryNames.of(code) ?? code }))
  .sort((a, b) => a.name.localeCompare(b.name))

export function CustomerForm({ errors }: { errors: CustomerErrors }) {
  const { draft, updateCustomer } = useBookingDraft()
  const customer = draft.customer

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-4 sm:p-6">
      <div className="flex flex-col gap-0.5">
        <h2 className="font-display text-[22px] font-semibold">Your details</h2>
        <p className="text-[13px] text-muted">
          We'll send the tickets to this email. Fields marked <span className="text-danger">*</span> are required.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          id="full-name"
          label="Full name"
          required
          autoComplete="name"
          value={customer.full_name}
          error={errors.full_name}
          onChange={(e) => updateCustomer({ full_name: e.target.value })}
        />
        <TextField
          id="email"
          label="Email"
          type="email"
          required
          autoComplete="email"
          value={customer.email}
          error={errors.email}
          onChange={(e) => updateCustomer({ email: e.target.value })}
        />
        <TextField
          id="phone"
          label="Phone"
          type="tel"
          autoComplete="tel"
          placeholder="+977 98XXXXXXXX"
          value={customer.phone ?? ''}
          error={errors.phone}
          onChange={(e) => updateCustomer({ phone: e.target.value || null })}
        />

        <div className="flex flex-col gap-1.5">
          <label htmlFor="country" className="text-sm font-medium">
            Country <span className="font-normal text-muted">(optional)</span>
          </label>
          <select
            id="country"
            autoComplete="country"
            value={customer.country ?? ''}
            onChange={(e) => updateCustomer({ country: e.target.value || null })}
            className="h-11 rounded-[10px] border border-field bg-white px-3 text-ink"
          >
            <option value="">Choose a country</option>
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  )
}

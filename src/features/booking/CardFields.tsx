import { TextField } from '../../components/TextField'
import { formatCardNumber, formatExpiry, testCards, type CardErrors, type CardForm } from './card'

type CardFieldsProps = {
  card: CardForm
  errors: CardErrors
  disabled: boolean
  onChange: (card: CardForm) => void
}

export function CardFields({ card, errors, disabled, onChange }: CardFieldsProps) {
  return (
    <>
      <TextField
        id="card-number"
        label="Card number"
        required
        inputMode="numeric"
        autoComplete="cc-number"
        placeholder="1234 1234 1234 1234"
        className="tabular-nums"
        value={card.number}
        error={errors.number}
        disabled={disabled}
        onChange={(e) => onChange({ ...card, number: formatCardNumber(e.target.value) })}
      />
      <div className="grid grid-cols-2 gap-4">
        <TextField
          id="card-expiry"
          label="Expiry"
          required
          inputMode="numeric"
          autoComplete="cc-exp"
          placeholder="MM / YY"
          value={card.expiry}
          error={errors.expiry}
          disabled={disabled}
          onChange={(e) => onChange({ ...card, expiry: formatExpiry(e.target.value) })}
        />
        <TextField
          id="card-cvc"
          label="CVC"
          required
          inputMode="numeric"
          autoComplete="cc-csc"
          placeholder="123"
          value={card.cvc}
          error={errors.cvc}
          disabled={disabled}
          onChange={(e) => onChange({ ...card, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) })}
        />
      </div>

      <details className="rounded-[10px] bg-page px-3 py-2.5 text-[13px] text-muted">
        <summary className="cursor-pointer font-medium text-ink">Test cards</summary>
        <p className="mt-2">Use any future expiry and any 3-digit CVC. Click a number to fill it in.</p>
        <ul className="mt-2 flex flex-col gap-1">
          {testCards.map((test) => (
            <li key={test.number} className="flex flex-wrap justify-between gap-x-3">
              <button
                type="button"
                disabled={disabled}
                className="font-mono text-brand hover:underline"
                onClick={() => onChange({ ...card, number: test.number })}
              >
                {test.number}
              </button>
              <span>{test.result}</span>
            </li>
          ))}
        </ul>
      </details>
    </>
  )
}

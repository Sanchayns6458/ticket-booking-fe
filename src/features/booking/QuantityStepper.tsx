type QuantityStepperProps = {
  label: string
  value: number
  max: number
  onChange: (value: number) => void
}

const buttonClass =
  'size-11 rounded-[10px] text-[22px] leading-none text-ink hover:bg-page disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent'

export function QuantityStepper({ label, value, max, onChange }: QuantityStepperProps) {
  return (
    <div className="flex items-center gap-1 rounded-xl border border-line p-0.5">
      <button
        type="button"
        className={buttonClass}
        aria-label={`Remove one ${label} ticket`}
        disabled={value <= 0}
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <span aria-live="polite" className="min-w-8 text-center text-[17px] font-semibold tabular-nums">
        {value}
      </span>
      <button
        type="button"
        className={buttonClass}
        aria-label={`Add one ${label} ticket`}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  )
}

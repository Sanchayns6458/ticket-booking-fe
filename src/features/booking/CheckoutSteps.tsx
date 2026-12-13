const steps = ['Tickets', 'Payment', 'Done']

// current is the index of the step the user is on.
export function CheckoutSteps({ current }: { current: number }) {
  return (
    <ol className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {steps.map((step, i) => {
        const done = i < current
        const active = i === current

        let circle = 'border border-field text-muted'
        if (done) circle = 'bg-success-soft text-success'
        if (active) circle = 'bg-brand text-white'

        return (
          <li
            key={step}
            aria-current={active ? 'step' : undefined}
            className={`flex items-center gap-2 ${active ? 'font-semibold' : 'text-muted'}`}
          >
            <span className={`flex size-6 items-center justify-center rounded-full text-xs font-bold ${circle}`}>
              {done ? '✓' : i + 1}
            </span>
            {step}
          </li>
        )
      })}
    </ol>
  )
}

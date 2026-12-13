import type { InputHTMLAttributes } from 'react'

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string
  label: string
  error?: string
}

export function TextField({ id, label, required, error, className = '', ...rest }: TextFieldProps) {
  const errorId = `${id}-error`

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}{' '}
        {required ? (
          <span aria-hidden="true" className="text-danger">
            *
          </span>
        ) : (
          <span className="font-normal text-muted">(optional)</span>
        )}
      </label>
      <input
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`h-11 rounded-[10px] border bg-white px-3 text-ink placeholder:text-muted/70 disabled:bg-page disabled:text-muted ${
          error ? 'border-danger border-[1.5px]' : 'border-field'
        }`}
        {...rest}
      />
      {error && (
        <span id={errorId} className="text-[13px] text-danger">
          {error}
        </span>
      )}
    </div>
  )
}

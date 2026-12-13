import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'
import { SpinnerIcon } from './icons'

type Variant = 'primary' | 'secondary'

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl px-6 font-semibold no-underline transition-colors disabled:cursor-not-allowed'

const variants: Record<Variant, string> = {
  primary: 'h-13 bg-brand text-base text-white hover:bg-brand-dark disabled:bg-line disabled:text-muted',
  secondary: 'h-12 border border-field bg-white text-ink hover:bg-page',
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  loading?: boolean
}

export function Button({ variant = 'primary', loading = false, className = '', children, disabled, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      className={`${base} ${variants[variant]} ${loading ? 'disabled:bg-brand/80 disabled:text-white' : ''} ${className}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && <SpinnerIcon className="size-4.5" />}
      {children}
    </button>
  )
}

type ButtonLinkProps = {
  to: string
  variant?: Variant
  className?: string
  children: ReactNode
}

export function ButtonLink({ to, variant = 'primary', className = '', children }: ButtonLinkProps) {
  return (
    <Link to={to} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  )
}

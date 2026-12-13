import type { ReactNode } from 'react'
import { AlertIcon, ClockIcon } from './icons'

type AlertProps = {
  tone?: 'danger' | 'warning'
  title?: string
  children: ReactNode
}

export function Alert({ tone = 'danger', title, children }: AlertProps) {
  const colors = tone === 'danger' ? 'bg-danger-soft text-[#5c1308]' : 'bg-warning-soft text-[#5e3500]'
  const Icon = tone === 'danger' ? AlertIcon : ClockIcon

  return (
    <div role="alert" className={`flex gap-2.5 rounded-xl px-4 py-3.5 text-sm ${colors}`}>
      <Icon className="mt-0.5 size-4.5 shrink-0" />
      <p>
        {title && <strong className="font-semibold">{title} </strong>}
        {children}
      </p>
    </div>
  )
}

import { Link } from 'react-router'
import { timeZoneLabel } from '../lib/format'
import { TicketIcon } from './icons'

export function Header() {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8">
        <Link to="/" className="flex items-center gap-2.5 text-ink no-underline">
          <TicketIcon className="size-7 text-brand" />
          <span className="font-display text-xl font-bold tracking-tight">Encore</span>
        </Link>
        <span className="text-[13px] text-muted">Prices in USD · Times in your local time ({timeZoneLabel()})</span>
      </div>
    </header>
  )
}

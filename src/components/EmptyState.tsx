import { TicketIcon } from './icons'

export function EmptyState({ title, message }: { title: string; message: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-white px-6 py-12 text-center">
      <TicketIcon className="size-8 text-muted" />
      <p className="text-[17px] font-semibold">{title}</p>
      <p className="text-sm text-muted">{message}</p>
    </div>
  )
}

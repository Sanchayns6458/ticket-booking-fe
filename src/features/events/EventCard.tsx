import { Link } from 'react-router'
import { ClockIcon, PinIcon } from '../../components/icons'
import { formatDateBadge, formatEventDate, formatTime } from '../../lib/format'
import type { Event } from '../../types/event'

export function EventCard({ event }: { event: Event }) {
  const badge = formatDateBadge(event.starts_at)

  return (
    <Link
      to={`/events/${event.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white text-ink no-underline transition-shadow hover:shadow-lg hover:shadow-black/5"
    >
      <div className="relative aspect-video bg-night">
        {event.thumbnail && (
          <img
            src={event.thumbnail}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover opacity-80 transition-opacity group-hover:opacity-90"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-night/80 to-transparent" />
        <div className="absolute bottom-4 left-4 flex flex-col leading-none text-white">
          <span className="text-[13px] font-semibold tracking-widest text-lilac">{badge.month}</span>
          <span className="font-display text-[44px] font-bold">{badge.day}</span>
        </div>
      </div>

      <div className="flex grow flex-col gap-1.5 px-[18px] pt-4 pb-[18px]">
        <h2 className="font-display text-[19px] leading-snug font-semibold">{event.name}</h2>
        <span className="flex items-center gap-1.5 text-sm text-muted">
          <PinIcon className="size-[15px] shrink-0" />
          {event.venue}
        </span>
        <span className="flex items-center gap-1.5 text-sm text-muted">
          <ClockIcon className="size-[15px] shrink-0" />
          {formatEventDate(event.starts_at)} · {formatTime(event.starts_at)}
        </span>
        <div className="mt-auto flex justify-end border-t border-line-soft pt-3">
          <span className="text-sm font-semibold text-brand">View tickets →</span>
        </div>
      </div>
    </Link>
  )
}

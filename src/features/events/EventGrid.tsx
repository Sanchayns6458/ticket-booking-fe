import { EmptyState } from '../../components/EmptyState'
import { ErrorState } from '../../components/ErrorState'
import { Skeleton } from '../../components/Skeleton'
import { EventCard } from './EventCard'
import { useEvents } from './queries'

export function EventGrid() {
  const { data: events, isPending, isError, refetch } = useEvents()

  if (isPending) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="overflow-hidden rounded-2xl border border-line bg-white">
            <Skeleton className="aspect-video rounded-none" />
            <div className="flex flex-col gap-2.5 p-4">
              <Skeleton className="h-[18px] w-3/4" />
              <Skeleton className="h-3 w-5/6" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (isError) {
    return <ErrorState title="We couldn't load the concerts" onRetry={() => refetch()} />
  }

  if (events.length === 0) {
    return <EmptyState title="No upcoming concerts" message="New shows will appear here." />
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  )
}

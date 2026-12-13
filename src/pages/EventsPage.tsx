import { EventGrid } from '../features/events/EventGrid'

export function EventsPage() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-7 px-4 pt-10 pb-16 sm:px-8">
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display text-3xl leading-tight font-bold tracking-tight sm:text-[40px]">Upcoming concerts</h1>
        <p className="max-w-xl text-muted">
          Pick a show, choose VIP, Front Row or General Admission, and book up to 10 tickets per tier.
        </p>
      </div>
      <EventGrid />
    </main>
  )
}

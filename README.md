# Event Booking — Frontend

React + TypeScript app for booking concert tickets (VIP, Front Row, General Admission). It talks to the Go API in `ticket-booking-api`.

## Stack

- React 19, TypeScript, Vite
- Tailwind CSS v4
- TanStack React Query for all API calls
- React Router

## Run it

The Go API must be running on `http://localhost:8080`.

```bash
yarn install
cp .env.example .env   # optional, the default already points at /api/v1
yarn dev               # http://localhost:5173
```

Vite forwards `/api` to `localhost:8080`, so no CORS setup is needed in development.

Other scripts:

```bash
yarn build   # type-check and build to dist/
yarn lint    # oxlint
```

## Folder structure

```
src/
  lib/          fetch wrapper (ApiError), React Query client, money and date formatting
  types/        shapes of the API's JSON
  components/   shared UI with no booking knowledge (Button, TextField, Alert…)
  features/
    events/     event list and detail: api calls, query hooks, cards
    booking/    ticket picker, customer form, card form, order summary, booking draft
  pages/        one file per route
  styles/       Tailwind import and theme colors
```

## Booking flow

1. `/` lists the events.
2. `/events/:id` shows the tiers with live ticket counts and the customer form.
3. `/events/:id/payment` takes the card and sends `POST /bookings`.
4. `/bookings/:id` shows the result.

## Decisions

- **No double booking from the browser.** Every booking request carries an `Idempotency-Key`. The same key is reused for a retry after a network error, so a double click or a flaky connection can't book twice. After a final answer (declined, sold out, invalid) a new key is made.
- **Someone else got the tickets first.** The API answers 409. The page shows "Not enough tickets left", reloads the counts and caps the user's pick to what's left.
- **Ticket counts stay fresh.** The event detail refetches every 15 seconds while the ticket picker is open.
- **The order survives a refresh.** Picked tickets and customer details are kept in `sessionStorage`. The card is never stored.
- **Times in the viewer's time zone.** The API sends UTC and the UI formats with `Intl`.
- **Payments are simulated.** Test cards: `4242 4242 4242 4242` succeeds, `4000 0000 0000 0002` is declined, `4000 0000 0000 9995` has insufficient funds, `4000 0000 0000 0119` makes the provider fail.

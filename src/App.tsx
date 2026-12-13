import { Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { BookingPage } from './pages/BookingPage'
import { EventPage } from './pages/EventPage'
import { EventsPage } from './pages/EventsPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PaymentPage } from './pages/PaymentPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<EventsPage />} />
        <Route path="events/:eventId" element={<EventPage />} />
        <Route path="events/:eventId/payment" element={<PaymentPage />} />
        <Route path="bookings/:bookingId" element={<BookingPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App

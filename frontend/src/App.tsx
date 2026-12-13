import { useMemo, useState, type FormEvent } from 'react'
import Notice from './components/shared/Notice'
import AuthModal from './features/auth/components/AuthModal'
import { authenticate, logout } from './features/auth/api'
import BookingsSection from './features/bookings/components/BookingsSection'
import BookingCancellationDialog from './features/bookings/components/BookingCancellationDialog'
import BookingConfirmationDialog from './features/bookings/components/BookingConfirmationDialog'
import BookingTicketPreview from './features/bookings/components/BookingTicketPreview'
import { bookEvent, cancelBooking, fetchMyBookings } from './features/bookings/api'
import EventDiscovery from './features/events/components/EventDiscovery'
import { addEventSeats, deleteEvent, fetchEvents, saveEvent } from './features/events/api'
import HeroSection from './features/layout/components/HeroSection'
import SiteFooter from './features/layout/components/SiteFooter'
import SiteHeader from './features/layout/components/SiteHeader'
import type { AuthValues, Booking, EventFormData, EventItem, Filters, User } from './types'
import { getErrorMessage, hasEventStarted } from './utils/format'

const emptyFilters: Filters = {
  name: '',
  venue: '',
  category: '',
  startDate: '',
  endDate: '',
  minPrice: '',
  maxPrice: '',
}

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [events, setEvents] = useState<EventItem[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [activePage, setActivePage] = useState<'events' | 'bookings'>('events')
  const [authMode, setAuthMode] = useState<'login' | 'register' | null>(null)
  const [authError, setAuthError] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState(emptyFilters)
  const [ticketCounts, setTicketCounts] = useState<Record<string, number>>({})
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null)
  const [bookingConfirmation, setBookingConfirmation] = useState<{ event: EventItem; tickets: number } | null>(null)
  const [bookingError, setBookingError] = useState('')
  const [bookedTicket, setBookedTicket] = useState<Booking | null>(null)
  const [cancellationConfirmation, setCancellationConfirmation] = useState<Booking | null>(null)
  const [cancellationError, setCancellationError] = useState('')

  const isAdmin = user?.role === 'ADMIN'
  const upcomingCount = useMemo(() => events.filter((event) => !hasEventStarted(event.date)).length, [events])
  const upcomingBookings = useMemo(
    () => bookings
      .filter((booking) => booking.status === 'CONFIRMED' && !hasEventStarted(booking.event.date))
      .sort((a, b) => new Date(a.event.date).getTime() - new Date(b.event.date).getTime()),
    [bookings],
  )
  const upcomingTicketCount = useMemo(
    () => upcomingBookings.reduce((total, booking) => total + booking.tickets, 0),
    [upcomingBookings],
  )

  const loadEvents = async (currentFilters = filters) => {
    setEvents(await fetchEvents(currentFilters))
  }

  const loadBookings = async () => {
    setBookings(await fetchMyBookings())
  }

  const refreshAccountData = async () => {
    await Promise.all([loadEvents(filters), loadBookings()])
  }

  const showEvents = () => {
    setActivePage('events')
    window.requestAnimationFrame(() => {
      document.getElementById('events')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const runAction = async (action: () => Promise<void>) => {
    setLoading(true)
    setError('')
    setMessage('')
    try {
      await action()
    } catch (caught) {
      setError(getErrorMessage(caught))
    } finally {
      setLoading(false)
    }
  }

  const handleAuth = async (values: AuthValues) => {
    if (!authMode) return
    const mode = authMode
    setLoading(true)
    setAuthError('')
    try {
      const signedInUser = await authenticate(mode, values)
      setUser(signedInUser)
      setAuthMode(null)
      showEvents()
      setMessage(`Welcome${mode === 'register' ? `, ${signedInUser.name}` : ` back, ${signedInUser.name.split(' ')[0]}`}.`)
      try {
        await refreshAccountData()
      } catch (caught) {
        setError(getErrorMessage(caught))
      }

    } catch (caught) {
      setAuthError(getErrorMessage(caught))
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    setLoading(true)
    setError('')
    setMessage('')
    try {
      await logout()
      setUser(null)
      setEvents([])
      setBookings([])
      setTicketCounts({})
      setEditingEvent(null)
      setActivePage('events')
      setMessage('You have been signed out.')
    } catch (caught) {
      setError(getErrorMessage(caught))
    } finally {
      setLoading(false)
    }
  }

  const handleFilterSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setError('')
    try {
      await loadEvents(filters)
    } catch (caught) {
      setError(getErrorMessage(caught))
    } finally {
      setLoading(false)
    }
  }

  const clearFilters = async () => {
    setFilters(emptyFilters)
    setLoading(true)
    setError('')
    try {
      await loadEvents(emptyFilters)
    } catch (caught) {
      setError(getErrorMessage(caught))
    } finally {
      setLoading(false)
    }
  }

  const requestBookingConfirmation = (eventId: string) => {
    const event = events.find((item) => item.id === eventId)
    if (!event) return
    setBookingError('')
    setBookingConfirmation({ event, tickets: ticketCounts[eventId] ?? 1 })
  }

  const confirmBooking = async () => {
    if (!bookingConfirmation) return
    const { event, tickets } = bookingConfirmation
    setLoading(true)
    setBookingError('')
    setError('')
    setMessage('')
    try {
      const booking = await bookEvent(event.id, tickets)
      setBookingConfirmation(null)
      setBookedTicket(booking)
      try {
        await refreshAccountData()
      } catch (caught) {
        setError(getErrorMessage(caught))
      }
    } catch (caught) {
      setBookingError(getErrorMessage(caught))
    } finally {
      setLoading(false)
    }
  }

  const requestCancellationConfirmation = (bookingId: string) => {
    const booking = bookings.find((item) => item.id === bookingId)
    if (!booking) return
    setCancellationError('')
    setCancellationConfirmation(booking)
  }

  const confirmCancellation = async () => {
    if (!cancellationConfirmation) return
    setLoading(true)
    setCancellationError('')
    setError('')
    try {
      await cancelBooking(cancellationConfirmation.id)
      setCancellationConfirmation(null)
      setMessage('Booking cancelled and seats returned to availability.')
      try {
        await refreshAccountData()
      } catch (caught) {
        setError(getErrorMessage(caught))
      }
    } catch (caught) {
      setCancellationError(getErrorMessage(caught))
    } finally {
      setLoading(false)
    }
  }

  const handleSaveEvent = (form: EventFormData, editingId: string | null) => runAction(async () => {
    setMessage(await saveEvent(form, editingId))
    setEditingEvent(null)
    await loadEvents()
  })

  const handleDeleteEvent = (event: EventItem) => {
    if (!window.confirm(`Delete "${event.name}"? This cannot be undone.`)) return
    void runAction(async () => {
      await deleteEvent(event.id)
      setMessage('Event removed.')
      await loadEvents()
    })
  }

  const handleAddSeats = (eventId: string, seats: number) => runAction(async () => {
    if (!Number.isInteger(seats) || seats < 1) {
      throw new Error('Enter a whole number of seats greater than zero.')
    }
    await addEventSeats(eventId, seats)
    setMessage(`${seats} seats added.`)
    await loadEvents()
  })

  const openAuth = (mode: 'login' | 'register') => {
    setAuthError('')
    setAuthMode(mode)
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <SiteHeader user={user} activePage={activePage} loading={loading} onNavigate={setActivePage} onOpenAuth={openAuth} onLogout={() => void handleLogout()} />
      <main id="home">
        <HeroSection
          user={user}
          activePage={activePage}
          upcomingCount={upcomingCount}
          upcomingTicketCount={upcomingTicketCount}
          nextBooking={upcomingBookings[0] ?? null}
          onShowEvents={showEvents}
        />
        <section id="events" className="mx-auto w-[calc(100%-36px)] border-t border-line pb-[74px] pt-[62px] sm:w-[calc(100%-64px)] sm:pb-28 sm:pt-[90px]">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3 font-mono text-[10px] tracking-[.13em] text-muted"><span className="h-px w-[23px] bg-current" />{activePage === 'events' ? 'THE LINEUP' : 'YOUR ACCOUNT'}</div>
              <h2 className="mt-3 text-[34px] font-medium leading-tight tracking-[-.07em] sm:text-[clamp(34px,4vw,52px)]">
                {activePage === 'events' ? 'Find your people.' : 'Your tickets.'}
              </h2>
            </div>
            <p className="max-w-[260px] text-[13px] leading-relaxed text-muted">
              {activePage === 'events' ? 'Good nights, big ideas, and the moments in between.' : 'Upcoming plans, booking details, and your ticket history.'}
            </p>
          </div>

          {message && <Notice kind="success" onDismiss={() => setMessage('')}>{message}</Notice>}
          {error && <Notice kind="error" onDismiss={() => setError('')}>{error}</Notice>}

          {activePage === 'events' ? (
            <EventDiscovery
              user={user}
              isAdmin={isAdmin}
              events={events}
              loading={loading}
              filters={filters}
              editingEvent={editingEvent}
              ticketCounts={ticketCounts}
              onFiltersChange={setFilters}
              onFilterSubmit={handleFilterSubmit}
              onClearFilters={() => void clearFilters()}
              onSaveEvent={handleSaveEvent}
              onCancelEdit={() => setEditingEvent(null)}
              onTicketCountChange={(eventId, count) => setTicketCounts((current) => ({ ...current, [eventId]: count }))}
              onBook={requestBookingConfirmation}
              onAddSeats={(eventId, seats) => void handleAddSeats(eventId, seats)}
              onEdit={(event) => {
                setEditingEvent(event)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              onDelete={handleDeleteEvent}
              onSignIn={() => openAuth('login')}
            />
          ) : (
            <BookingsSection
              hasUser={Boolean(user)}
              bookings={bookings}
              loading={loading}
              onSignIn={() => openAuth('login')}
              onCancel={requestCancellationConfirmation}
              onExplore={() => setActivePage('events')}
            />
          )}
        </section>
      </main>
      <SiteFooter onExplore={showEvents} />
      {authMode && (
        <AuthModal
          mode={authMode}
          error={authError}
          loading={loading}
          onClose={() => setAuthMode(null)}
          onModeChange={(mode) => {
            setAuthError('')
            setAuthMode(mode)
          }}
          onSubmit={(values) => void handleAuth(values)}
        />
      )}
      {bookingConfirmation && (
        <BookingConfirmationDialog
          event={bookingConfirmation.event}
          tickets={bookingConfirmation.tickets}
          loading={loading}
          error={bookingError}
          onCancel={() => {
            if (!loading) setBookingConfirmation(null)
          }}
          onConfirm={() => void confirmBooking()}
        />
      )}
      {bookedTicket && (
        <BookingTicketPreview
          booking={bookedTicket}
          onClose={() => setBookedTicket(null)}
          onViewBookings={() => {
            setBookedTicket(null)
            setActivePage('bookings')
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        />
      )}
      {cancellationConfirmation && (
        <BookingCancellationDialog
          booking={cancellationConfirmation}
          loading={loading}
          error={cancellationError}
          onKeep={() => {
            if (!loading) setCancellationConfirmation(null)
          }}
          onConfirm={() => void confirmCancellation()}
        />
      )}
      <div className="sr-only" aria-live="polite">{loading ? 'Updating…' : ''}</div>
    </div>
  )
}

export default App

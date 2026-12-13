import { useMemo, useState } from 'react'
import EmptyState from '../../../components/shared/EmptyState'
import type { Booking } from '../../../types'
import { hasEventStarted } from '../../../utils/format'
import BookingsList from './BookingsList'

type Props = {
  hasUser: boolean
  bookings: Booking[]
  loading: boolean
  onSignIn: () => void
  onCancel: (bookingId: string) => void
  onExplore: () => void
}

export default function BookingsSection({ hasUser, bookings, loading, onSignIn, onCancel, onExplore }: Props) {
  const [filter, setFilter] = useState<'upcoming' | 'history' | 'all'>('upcoming')
  const upcoming = useMemo(
    () => bookings
      .filter((booking) => booking.status === 'CONFIRMED' && !hasEventStarted(booking.event.date))
      .sort((a, b) => new Date(a.event.date).getTime() - new Date(b.event.date).getTime()),
    [bookings],
  )
  const history = useMemo(
    () => bookings.filter((booking) => booking.status === 'CANCELLED' || hasEventStarted(booking.event.date)),
    [bookings],
  )
  const visibleBookings = filter === 'upcoming' ? upcoming : filter === 'history' ? history : bookings
  const upcomingTicketCount = upcoming.reduce((total, booking) => total + booking.tickets, 0)
  const confirmedCount = bookings.filter((booking) => booking.status === 'CONFIRMED').length
  const cancelledCount = bookings.filter((booking) => booking.status === 'CANCELLED').length

  if (!hasUser) {
    return (
      <EmptyState
        title="Sign in to see your bookings."
        description="Your tickets and upcoming plans will appear here."
        actionLabel="Sign in"
        onAction={onSignIn}
      />
    )
  }

  if (!bookings.length) {
    return (
      <EmptyState
        title="No plans on the calendar. Yet."
        description="Your next favorite memory is only a ticket away."
        actionLabel="Explore events"
        onAction={onExplore}
      />
    )
  }

  const tabs = [
    { id: 'upcoming' as const, label: 'Upcoming', count: upcoming.length },
    { id: 'history' as const, label: 'Past & cancelled', count: history.length },
    { id: 'all' as const, label: 'All bookings', count: bookings.length },
  ]

  return (
    <div>
      <div className="mb-5 grid grid-cols-3 gap-2 sm:mb-6 sm:gap-3">
        <div className="border border-line bg-white p-3 sm:p-4">
          <span className="font-mono text-[8px] uppercase tracking-[.08em] text-muted sm:text-[9px]">Upcoming tickets</span>
          <strong className="mt-1 block text-2xl font-medium tracking-[-.06em] sm:text-[28px]">{upcomingTicketCount}</strong>
        </div>
        <div className="border border-line bg-white p-3 sm:p-4">
          <span className="font-mono text-[8px] uppercase tracking-[.08em] text-muted sm:text-[9px]">Confirmed</span>
          <strong className="mt-1 block text-2xl font-medium tracking-[-.06em] sm:text-[28px]">{confirmedCount}</strong>
        </div>
        <div className="border border-line bg-white p-3 sm:p-4">
          <span className="font-mono text-[8px] uppercase tracking-[.08em] text-muted sm:text-[9px]">Cancelled</span>
          <strong className="mt-1 block text-2xl font-medium tracking-[-.06em] sm:text-[28px]">{cancelledCount}</strong>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line">
        <div className="flex flex-wrap gap-4 sm:gap-6" role="tablist" aria-label="Filter bookings">
          {tabs.map((tab) => (
            <button
              aria-selected={filter === tab.id}
              className={`border-b-2 pb-2.5 text-[11px] transition sm:text-xs ${filter === tab.id ? 'border-ink font-medium text-ink' : 'border-transparent text-muted hover:text-ink'}`}
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              role="tab"
              type="button"
            >
              {tab.label} <span className="ml-1 text-[10px] text-muted">{tab.count}</span>
            </button>
          ))}
        </div>
      </div>

      {visibleBookings.length ? (
        <BookingsList bookings={visibleBookings} loading={loading} onCancel={onCancel} />
      ) : (
        <EmptyState
          title={filter === 'upcoming' ? 'No upcoming tickets.' : 'Nothing in this section.'}
          description={filter === 'upcoming' ? 'When you book your next event, your ticket will appear here.' : 'Try another booking filter to see more.'}
          actionLabel="Explore events"
          onAction={onExplore}
        />
      )}
    </div>
  )
}

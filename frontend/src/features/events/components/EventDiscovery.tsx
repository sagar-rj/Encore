import type { FormEvent } from 'react'
import type { EventFormData, EventItem, Filters, User } from '../../../types'
import AdminEventForm from './AdminEventForm'
import EventCard from './EventCard'
import EventFilters from './EventFilters'
import EmptyState from '../../../components/shared/EmptyState'

type Props = {
  user: User | null
  isAdmin: boolean
  events: EventItem[]
  loading: boolean
  filters: Filters
  editingEvent: EventItem | null
  ticketCounts: Record<string, number>
  onFiltersChange: (filters: Filters) => void
  onFilterSubmit: (event: FormEvent<HTMLFormElement>) => void
  onClearFilters: () => void
  onSaveEvent: (form: EventFormData, editingId: string | null) => Promise<void>
  onCancelEdit: () => void
  onTicketCountChange: (eventId: string, count: number) => void
  onBook: (eventId: string) => void
  onAddSeats: (eventId: string, seats: number) => void
  onEdit: (event: EventItem) => void
  onDelete: (event: EventItem) => void
  onSignIn: () => void
}

export default function EventDiscovery({
  user,
  isAdmin,
  events,
  loading,
  filters,
  editingEvent,
  ticketCounts,
  onFiltersChange,
  onFilterSubmit,
  onClearFilters,
  onSaveEvent,
  onCancelEdit,
  onTicketCountChange,
  onBook,
  onAddSeats,
  onEdit,
  onDelete,
  onSignIn,
}: Props) {
  return (
    <>
      <EventFilters filters={filters} loading={loading} onChange={onFiltersChange} onSubmit={onFilterSubmit} onClear={onClearFilters} />
      {isAdmin && (
        <AdminEventForm
          key={editingEvent?.id ?? 'new'}
          editingEvent={editingEvent}
          loading={loading}
          onSave={onSaveEvent}
          onCancelEdit={onCancelEdit}
        />
      )}
      {!user ? (
        <EmptyState
          title="Your front row is waiting."
          description="Sign in or create an account to see upcoming events and book tickets."
          actionLabel="Sign in to get started"
          onAction={onSignIn}
        />
      ) : events.length ? (
        <div className="grid grid-cols-1 gap-[17px] md:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <EventCard
              key={event.id}
              event={event}
              index={index}
              isAdmin={isAdmin}
              loading={loading}
              ticketCount={ticketCounts[event.id] ?? 1}
              onTicketCountChange={(count) => onTicketCountChange(event.id, count)}
              onBook={() => onBook(event.id)}
              onAddSeats={(seats) => onAddSeats(event.id, seats)}
              onEdit={() => onEdit(event)}
              onDelete={() => onDelete(event)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No events found."
          description="Try changing your filters — there may be something just around the corner."
          actionLabel="Clear filters"
          onAction={onClearFilters}
        />
      )}
    </>
  )
}

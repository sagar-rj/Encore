import type { Booking } from '../../../types'
import { formatEventDate, formatPrice, hasEventStarted } from '../../../utils/format'
import { PinIcon } from '../../../components/shared/Icons'

type Props = {
  bookings: Booking[]
  loading: boolean
  onCancel: (bookingId: string) => void
}

export default function BookingsList({ bookings, loading, onCancel }: Props) {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      {bookings.map((booking) => {
        const date = formatEventDate(booking.event.date)
        const cancellable = booking.status === 'CONFIRMED' && !hasEventStarted(booking.event.date)
        const confirmed = booking.status === 'CONFIRMED'
        return (
          <article className="grid grid-cols-[44px_minmax(0,1fr)] items-center gap-x-3 gap-y-2 border border-line bg-white p-3 transition hover:border-line-dark sm:grid-cols-[48px_minmax(0,1fr)_auto] sm:gap-x-4 sm:p-3.5" key={booking.id}>
            <div className={`row-span-2 flex h-12 w-11 flex-col items-center justify-center font-display sm:row-span-1 sm:h-[50px] sm:w-12 ${confirmed ? 'bg-[#eef2db]' : 'bg-[#f0ece9]'}`}>
              <span className="font-mono text-[8px] tracking-[.1em]">{date.month}</span>
              <strong className="text-[21px] font-medium leading-none">{date.day}</strong>
            </div>
            <div className="min-w-0">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <span className="font-mono text-[8px] uppercase tracking-[.09em] text-muted">{booking.event.category}</span>
                <span className={`rounded-full px-2 py-0.5 font-mono text-[8px] uppercase tracking-[.06em] ${confirmed ? 'bg-[#f1f5df] text-[#596827]' : 'bg-[#f4eeeb] text-[#9b594c]'}`}>
                  {booking.status.toLowerCase()}
                </span>
              </div>
              <h3 className="truncate text-[15px] font-medium leading-tight tracking-[-.035em] sm:text-base">{booking.event.name}</h3>
              <p className="mt-1 flex min-w-0 items-center gap-1 text-[10px] text-muted">
                <PinIcon />
                <span className="truncate">{booking.event.venue}</span>
                <span className="shrink-0">· {date.month} {date.day}</span>
              </p>
            </div>
            <div className="col-start-2 flex items-center justify-between gap-2 sm:col-start-auto sm:grid sm:justify-items-end sm:gap-1">
              <div className="flex items-baseline gap-2 sm:gap-1">
                <strong className="text-xs font-medium">{booking.tickets} {booking.tickets === 1 ? 'ticket' : 'tickets'}</strong>
                <span className="text-[11px] text-muted">{formatPrice(booking.totalPrice)}</span>
              </div>
              {cancellable && (
                <button
                  className="border border-line-dark px-2.5 py-1 text-[10px] text-muted transition hover:border-ink hover:text-ink disabled:opacity-50 sm:mt-1"
                  disabled={loading}
                  onClick={() => onCancel(booking.id)}
                >
                  Cancel
                </button>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}

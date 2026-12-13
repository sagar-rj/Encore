import type { Booking } from '../../../types'
import { formatEventDate, formatPrice } from '../../../utils/format'
import { PinIcon } from '../../../components/shared/Icons'

type Props = {
  booking: Booking
  loading: boolean
  error: string
  onKeep: () => void
  onConfirm: () => void
}

export default function BookingCancellationDialog({ booking, loading, error, onKeep, onConfirm }: Props) {
  const date = formatEventDate(booking.event.date)

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-ink/55 p-5"
      role="presentation"
      onMouseDown={(click) => {
        if (click.target === click.currentTarget && !loading) onKeep()
      }}
    >
      <section
        className="relative w-full max-w-[440px] border border-line bg-paper p-5 shadow-2xl sm:p-7"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cancel-booking-title"
        aria-describedby="cancel-booking-description"
      >
        <p className="font-mono text-[9px] uppercase tracking-[.12em] text-muted">Booking change</p>
        <h2 id="cancel-booking-title" className="mt-2 text-[26px] font-medium leading-tight tracking-[-.06em]">Cancel these tickets?</h2>
        <p id="cancel-booking-description" className="mt-2 text-xs leading-relaxed text-muted">
          Your booking will be cancelled and the tickets returned to the event’s available seats.
        </p>

        <div className="mt-5 border border-line bg-white p-4">
          <span className="font-mono text-[9px] uppercase tracking-[.08em] text-muted">{booking.event.category}</span>
          <h3 className="mt-1 text-base font-medium tracking-[-.04em]">{booking.event.name}</h3>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-muted"><PinIcon />{booking.event.venue}</p>
          <p className="mt-1 text-xs text-muted">{date.full}</p>
          <div className="mt-3 flex items-center justify-between border-t border-dashed border-line-dark pt-3">
            <span className="text-xs text-muted">{booking.tickets} {booking.tickets === 1 ? 'ticket' : 'tickets'}</span>
            <strong className="text-sm font-medium">{formatPrice(booking.totalPrice)}</strong>
          </div>
        </div>

        {error && <p className="mt-3 text-xs text-[#a33a2e]" role="alert">{error}</p>}
        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            className="min-h-11 border border-line-dark px-4 text-xs text-muted transition hover:border-ink hover:text-ink disabled:opacity-50"
            disabled={loading}
            onClick={onKeep}
          >
            Keep booking
          </button>
          <button
            className="min-h-11 border border-[#a04434] bg-[#a04434] px-4 text-xs text-white transition hover:bg-[#87392e] disabled:cursor-wait disabled:opacity-50"
            disabled={loading}
            onClick={onConfirm}
          >
            {loading ? 'Cancelling…' : 'Confirm cancellation'}
          </button>
        </div>
      </section>
    </div>
  )
}

import type { Booking } from '../../../types'
import { formatEventDate, formatPrice } from '../../../utils/format'
import { ArrowIcon, PinIcon } from '../../../components/shared/Icons'

type Props = {
  booking: Booking
  onClose: () => void
  onViewBookings: () => void
}

export default function BookingTicketPreview({ booking, onClose, onViewBookings }: Props) {
  const date = formatEventDate(booking.event.date)
  const reference = booking.id.slice(0, 8).toUpperCase()

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-ink/55 p-5"
      role="presentation"
      onMouseDown={(click) => {
        if (click.target === click.currentTarget) onClose()
      }}
    >
      <section
        className="relative w-full max-w-[460px] border border-line bg-paper p-5 shadow-2xl sm:p-7"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ticket-preview-title"
      >
        <button
          className="absolute right-4 top-3 grid h-8 w-8 place-items-center text-xl text-muted hover:text-ink"
          aria-label="Close ticket preview"
          onClick={onClose}
        >
          ×
        </button>
        <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[.12em] text-olive">
          <span className="grid h-5 w-5 place-items-center rounded-full border border-olive text-[10px]">✓</span>
          Booking confirmed
        </div>
        <h2 id="ticket-preview-title" className="mt-3 text-[27px] font-medium leading-tight tracking-[-.06em]">You’re going.</h2>
        <p className="mt-1 text-xs text-muted">Here’s a preview of your ticket.</p>

        <div className="mt-5 border border-line bg-white">
          <div className="flex items-center justify-between border-b border-dashed border-line-dark px-4 py-3">
            <span className="font-mono text-[9px] uppercase tracking-[.1em]">ENCORE / ADMIT ONE</span>
            <span className="font-mono text-[9px] text-muted">#{reference}</span>
          </div>
          <div className="flex items-start gap-3 p-4">
            <div className="flex h-[50px] w-[46px] shrink-0 flex-col items-center justify-center bg-[#eef2db] font-display">
              <span className="font-mono text-[8px] tracking-[.1em]">{date.month}</span>
              <strong className="text-[22px] font-medium leading-none">{date.day}</strong>
            </div>
            <div className="min-w-0">
              <span className="font-mono text-[8px] uppercase tracking-[.08em] text-muted">{booking.event.category}</span>
              <h3 className="mt-1 text-base font-medium leading-tight tracking-[-.04em]">{booking.event.name}</h3>
              <p className="mt-1 flex items-center gap-1 text-[10px] text-muted"><PinIcon />{booking.event.venue}</p>
              <p className="mt-0.5 text-[10px] text-muted">{date.full}</p>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-dashed border-line-dark px-4 py-3">
            <span className="font-mono text-[9px] uppercase tracking-[.07em] text-muted">{booking.tickets} {booking.tickets === 1 ? 'ticket' : 'tickets'}</span>
            <strong className="text-sm font-medium">{formatPrice(booking.totalPrice)}</strong>
          </div>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button className="min-h-11 border border-line-dark px-4 text-xs text-muted hover:border-ink hover:text-ink" onClick={onClose}>
            Keep exploring
          </button>
          <button className="group inline-flex min-h-11 items-center justify-center gap-3 border border-ink bg-ink px-4 text-xs text-white hover:bg-ink-soft" onClick={onViewBookings}>
            View my bookings <ArrowIcon />
          </button>
        </div>
      </section>
    </div>
  )
}

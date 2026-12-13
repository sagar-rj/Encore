import type { EventItem } from '../../../types'
import { formatEventDate, formatPrice } from '../../../utils/format'
import { ArrowIcon, PinIcon } from '../../../components/shared/Icons'

type Props = {
  event: EventItem
  tickets: number
  loading: boolean
  error: string
  onCancel: () => void
  onConfirm: () => void
}

export default function BookingConfirmationDialog({ event, tickets, loading, error, onCancel, onConfirm }: Props) {
  const date = formatEventDate(event.date)
  const total = Number(event.price) * tickets

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-ink/55 p-5"
      role="presentation"
      onMouseDown={(click) => {
        if (click.target === click.currentTarget && !loading) onCancel()
      }}
    >
      <section
        className="relative w-full max-w-[440px] border border-line bg-paper p-5 shadow-2xl sm:p-7"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-confirm-title"
        aria-describedby="booking-confirm-description"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[.12em] text-muted">Review your order</p>
            <h2 id="booking-confirm-title" className="mt-2 text-[26px] font-medium leading-tight tracking-[-.06em]">Confirm your tickets</h2>
          </div>
          <button
            className="grid h-8 w-8 shrink-0 place-items-center text-xl text-muted hover:text-ink disabled:opacity-40"
            aria-label="Close booking confirmation"
            disabled={loading}
            onClick={onCancel}
          >
            ×
          </button>
        </div>

        <div className="mt-5 border border-line bg-white p-4">
          <span className="font-mono text-[9px] uppercase tracking-[.08em] text-muted">{event.category} · {event.eventCode}</span>
          <h3 className="mt-1 text-lg font-medium tracking-[-.04em]">{event.name}</h3>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-muted"><PinIcon />{event.venue}</p>
          <p className="mt-1 text-xs text-muted">{date.full}</p>
        </div>

        <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
          <div className="flex items-center justify-between py-3">
            <dt className="text-muted">Tickets</dt>
            <dd className="font-medium">{tickets} × {formatPrice(event.price)}</dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="font-medium">Total</dt>
            <dd className="text-base font-semibold">{formatPrice(total)}</dd>
          </div>
        </dl>

        <p id="booking-confirm-description" className="mt-3 text-[11px] leading-relaxed text-muted">
          Please confirm the quantity and total. Tickets can only be cancelled before the event starts.
        </p>
        {error && <p className="mt-3 text-xs text-[#a33a2e]" role="alert">{error}</p>}

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            className="min-h-11 border border-line-dark px-4 text-xs text-muted transition hover:border-ink hover:text-ink disabled:opacity-50"
            disabled={loading}
            onClick={onCancel}
          >
            Go back
          </button>
          <button
            className="group inline-flex min-h-11 items-center justify-center gap-3 border border-ink bg-ink px-4 text-xs text-white transition hover:bg-ink-soft disabled:cursor-wait disabled:opacity-50"
            disabled={loading}
            onClick={onConfirm}
          >
            {loading ? 'Booking…' : `Confirm booking · ${formatPrice(total)}`} {!loading && <ArrowIcon />}
          </button>
        </div>
      </section>
    </div>
  )
}

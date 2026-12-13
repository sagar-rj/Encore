import { useState } from 'react'
import type { EventItem } from '../../../types'
import { formatEventDate, formatPrice, hasEventStarted } from '../../../utils/format'
import { ArrowIcon, PinIcon } from '../../../components/shared/Icons'

type Props = {
  event: EventItem
  index: number
  isAdmin: boolean
  loading: boolean
  ticketCount: number
  onTicketCountChange: (count: number) => void
  onBook: () => void
  onAddSeats: (seats: number) => void
  onEdit: () => void
  onDelete: () => void
}

const dateColors = ['bg-[#eef2db]', 'bg-[#f4e9db]', 'bg-[#e6eceb]', 'bg-[#eee8f2]']

export default function EventCard({
  event,
  index,
  isAdmin,
  loading,
  ticketCount,
  onTicketCountChange,
  onBook,
  onAddSeats,
  onEdit,
  onDelete,
}: Props) {
  const [seatCount, setSeatCount] = useState('')
  const date = formatEventDate(event.date)
  const started = hasEventStarted(event.date)
  const soldOut = event.availableSeats < 1

  const addSeats = () => {
    const seats = Number(seatCount)
    if (Number.isInteger(seats) && seats > 0) {
      onAddSeats(seats)
      setSeatCount('')
    }
  }

  return (
    <article className="flex min-h-[326px] min-w-0 flex-col border border-line bg-white p-[18px] transition hover:-translate-y-[3px] hover:border-line-dark">
      <div className="flex items-center justify-between">
        <span className="inline-flex bg-canvas px-[7px] py-[5px] font-mono text-[9px] uppercase tracking-[.07em]">{event.category}</span>
        <span className="font-mono text-[9px] tracking-[.07em] text-[#96988f]">{event.eventCode}</span>
      </div>
      <div className={`mt-6 flex h-[58px] w-[54px] flex-col items-center justify-center ${dateColors[index % dateColors.length]}`}>
        <span className="font-mono text-[9px] tracking-[.1em]">{date.month}</span>
        <strong className="font-display text-2xl font-medium leading-none">{date.day}</strong>
      </div>
      <div className="py-[18px] pb-5">
        <h3 className="min-h-[27px] text-[19px] font-medium leading-tight tracking-[-.045em]">{event.name}</h3>
        <p className="mt-2 flex items-center gap-1 text-[11px] text-muted"><PinIcon />{event.venue}</p>
        <p className="mt-[3px] text-[10px] text-[#989a92]">{date.full}</p>
      </div>
      <div className="mt-auto flex items-end justify-between gap-2 border-t border-line pt-[13px]">
        <div className="grid gap-0.5">
          <span className="font-mono text-[8px] uppercase text-[#92948b]">Tickets from</span>
          <strong className="text-[17px] font-medium tracking-[-.04em]">{formatPrice(event.price)}</strong>
          <span className={`text-[9px] ${soldOut ? 'text-[#a04434]' : 'text-muted'}`}>
            {soldOut ? 'Sold out' : `${event.availableSeats} ${event.availableSeats === 1 ? 'seat' : 'seats'} left`}
          </span>
        </div>
        {!isAdmin && (
          <div className="flex items-center gap-1.5">
            {!soldOut && !started && (
              <label>
                <span className="sr-only">Number of tickets for {event.name}</span>
                <input
                  aria-label={`Tickets for ${event.name}`}
                  className="h-9 w-[46px] border border-line bg-white px-1 text-center text-xs focus:outline-olive"
                  type="number"
                  min="1"
                  max={event.availableSeats}
                  value={ticketCount}
                  onChange={(change) => onTicketCountChange(Math.min(Math.max(1, Number(change.target.value)), event.availableSeats))}
                />
              </label>
            )}
            <button
              className="group inline-flex min-h-[38px] items-center gap-2 border border-ink bg-ink px-2.5 text-xs text-white transition hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-50"
              disabled={loading || soldOut || started}
              onClick={onBook}
            >
              {started ? 'Started' : soldOut ? 'Sold out' : 'Book'} <ArrowIcon />
            </button>
          </div>
        )}
      </div>
      {isAdmin && (
        <div className="mt-3.5 flex flex-wrap items-center gap-2.5 border-t border-dashed border-line-dark pt-3">
          <label className="flex items-center gap-1.5 font-mono text-[9px] text-muted">
            Add seats
            <input className="h-[25px] w-[45px] border border-line p-[3px] text-[10px] text-ink" type="number" min="1" step="1" value={seatCount} onChange={(change) => setSeatCount(change.target.value)} placeholder="Qty" />
          </label>
          <button className="text-[10px] text-muted hover:text-ink" disabled={loading} onClick={addSeats}>Add</button>
          <button className="text-[10px] text-muted hover:text-ink" onClick={onEdit}>Edit</button>
          <button className="text-[10px] text-[#9c3f32] hover:text-[#72251b]" disabled={loading} onClick={onDelete}>Delete</button>
        </div>
      )}
    </article>
  )
}

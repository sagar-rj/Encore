import { useState, type FormEvent } from 'react'
import type { EventFormData, EventItem } from '../../../types'
import { ArrowIcon } from '../../../components/shared/Icons'

const emptyEvent: EventFormData = {
  eventCode: '',
  name: '',
  venue: '',
  category: 'Concert',
  date: '',
  price: '',
  totalSeats: '',
}

function getInitialForm(event: EventItem | null): EventFormData {
  if (!event) return emptyEvent
  const date = new Date(event.date)
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
  return {
    eventCode: event.eventCode,
    name: event.name,
    venue: event.venue,
    category: event.category,
    date: localDate.toISOString().slice(0, 16),
    price: String(event.price),
    totalSeats: String(event.totalSeats),
  }
}

type Props = {
  editingEvent: EventItem | null
  loading: boolean
  onSave: (form: EventFormData, editingId: string | null) => Promise<void>
  onCancelEdit: () => void
}

export default function AdminEventForm({ editingEvent, loading, onSave, onCancelEdit }: Props) {
  const [form, setForm] = useState(() => getInitialForm(editingEvent))

  const update = (key: keyof EventFormData, value: string) => setForm((current) => ({ ...current, [key]: value }))

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void onSave(form, editingEvent?.id ?? null)
  }

  const fieldClass = 'grid min-w-0 gap-1.5 border border-line bg-white px-3 py-2.5'
  const labelClass = 'font-mono text-[9px] uppercase tracking-[.07em] text-muted'
  const inputClass = 'min-h-6 w-full min-w-0 bg-transparent text-xs text-ink outline-none focus:ring-0'

  return (
    <form className="mb-10 border border-line-dark bg-[#f8f8f3]" onSubmit={handleSubmit}>
      <div className="flex items-center justify-between px-3.5 py-[18px] sm:px-[22px]">
        <div>
          <div className="flex items-center gap-3 font-mono text-[10px] tracking-[.13em] text-muted"><span className="h-px w-[23px] bg-current" />ADMIN STUDIO</div>
          <h3 className="mt-2 text-[21px] font-medium tracking-[-.055em] sm:text-2xl">{editingEvent ? 'Edit event details' : 'Add to the lineup'}</h3>
        </div>
        <span className="border border-line-dark px-2 py-[5px] font-mono text-[9px] tracking-[.1em]">ADMIN</span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 px-3.5 pb-4 sm:grid-cols-4 sm:px-[22px]">
        <label className={fieldClass}><span className={labelClass}>Event code</span><input className={inputClass} required value={form.eventCode} onChange={(event) => update('eventCode', event.target.value)} /></label>
        <label className={fieldClass}><span className={labelClass}>Event name</span><input className={inputClass} required value={form.name} onChange={(event) => update('name', event.target.value)} /></label>
        <label className={fieldClass}><span className={labelClass}>Venue</span><input className={inputClass} required value={form.venue} onChange={(event) => update('venue', event.target.value)} /></label>
        <label className={fieldClass}>
          <span className={labelClass}>Category</span>
          <select className={inputClass} value={form.category} onChange={(event) => update('category', event.target.value)}>
            {['Concert', 'Conference', 'Sports', 'Theatre', 'Festival', 'Other'].map((category) => <option key={category}>{category}</option>)}
          </select>
        </label>
        <label className={fieldClass}><span className={labelClass}>Date & time</span><input className={inputClass} type="datetime-local" required value={form.date} onChange={(event) => update('date', event.target.value)} /></label>
        <label className={fieldClass}><span className={labelClass}>Ticket price</span><input className={inputClass} type="number" min="0" step="0.01" required value={form.price} onChange={(event) => update('price', event.target.value)} /></label>
        {!editingEvent && <label className={fieldClass}><span className={labelClass}>Total seats</span><input className={inputClass} type="number" min="1" step="1" required value={form.totalSeats} onChange={(event) => update('totalSeats', event.target.value)} /></label>}
      </div>
      <div className="flex min-h-[54px] items-center justify-end gap-4 border-t border-line bg-white px-3.5 py-2">
        {editingEvent && <button type="button" className="text-[11px] text-muted hover:text-ink" onClick={onCancelEdit}>Cancel edit</button>}
        {!editingEvent && <button type="button" className="text-[11px] text-muted hover:text-ink" onClick={() => setForm(emptyEvent)}>Reset</button>}
        <button className="group inline-flex min-h-[38px] items-center gap-3 border border-ink bg-ink px-3.5 text-xs text-white hover:bg-ink-soft disabled:opacity-50" disabled={loading}>
          {editingEvent ? 'Save changes' : 'Create event'} <ArrowIcon />
        </button>
      </div>
    </form>
  )
}

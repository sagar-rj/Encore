import type { FormEvent } from 'react'
import type { Filters } from '../../../types'
import { ArrowIcon } from '../../../components/shared/Icons'

type Props = {
  filters: Filters
  loading: boolean
  onChange: (filters: Filters) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onClear: () => void
}

export default function EventFilters({ filters, loading, onChange, onSubmit, onClear }: Props) {
  const update = (key: keyof Filters, value: string) => onChange({ ...filters, [key]: value })
  const fieldClass = 'min-w-0 border-b border-line p-3 sm:border-b-0 sm:border-r'
  const labelClass = 'mb-1.5 block font-mono text-[9px] uppercase tracking-[.07em] text-muted'
  const inputClass = 'w-full min-w-0 bg-transparent text-xs text-ink outline-none placeholder:text-[#a2a49b] focus:ring-0'

  return (
    <form className="mb-10 border border-line bg-white" onSubmit={onSubmit}>
      <div className="flex min-h-[51px] items-center gap-2.5 border-b border-line px-3.5 text-xs font-semibold sm:px-[18px]">
        <span className="font-display text-[27px] leading-none">⌕</span>
        <span>Find an event</span>
        <span className="ml-auto font-mono text-[8px] tracking-[.09em] text-muted sm:text-[9px]">SEARCH & FILTER</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-[1.55fr_1.25fr_1fr_1fr_1fr_.75fr_.75fr]">
        <label className={`${fieldClass} col-span-2 lg:col-span-1`}>
          <span className={labelClass}>Event name</span>
          <input className={inputClass} value={filters.name} onChange={(event) => update('name', event.target.value)} placeholder="What are you in the mood for?" />
        </label>
        <label className={`${fieldClass} col-span-2 lg:col-span-1`}>
          <span className={labelClass}>Venue</span>
          <input className={inputClass} value={filters.venue} onChange={(event) => update('venue', event.target.value)} placeholder="City, venue or neighborhood" />
        </label>
        <label className={fieldClass}>
          <span className={labelClass}>Category</span>
          <select className={inputClass} value={filters.category} onChange={(event) => update('category', event.target.value)}>
            <option value="">All events</option>
            {['concert', 'conference', 'sports', 'theatre', 'festival'].map((category) => <option key={category} value={category}>{category[0].toUpperCase() + category.slice(1)}</option>)}
          </select>
        </label>
        <label className={fieldClass}><span className={labelClass}>From</span><input className={inputClass} type="date" value={filters.startDate} onChange={(event) => update('startDate', event.target.value)} /></label>
        <label className={fieldClass}><span className={labelClass}>To</span><input className={inputClass} type="date" value={filters.endDate} onChange={(event) => update('endDate', event.target.value)} /></label>
        <label className={fieldClass}><span className={labelClass}>Min price</span><input className={inputClass} type="number" min="0" step="0.01" value={filters.minPrice} onChange={(event) => update('minPrice', event.target.value)} placeholder="$0" /></label>
        <label className="min-w-0 p-3"><span className={labelClass}>Max price</span><input className={inputClass} type="number" min="0" step="0.01" value={filters.maxPrice} onChange={(event) => update('maxPrice', event.target.value)} placeholder="Any" /></label>
      </div>
      <div className="flex min-h-[54px] items-center justify-end gap-4 border-t border-line px-3.5 py-2">
        <button type="button" className="text-[11px] text-muted hover:text-ink" onClick={onClear}>Clear filters</button>
        <button type="submit" className="group inline-flex min-h-[38px] items-center gap-3 border border-ink bg-ink px-3.5 text-xs text-white transition hover:bg-ink-soft disabled:opacity-50" disabled={loading}>
          Show events <ArrowIcon />
        </button>
      </div>
    </form>
  )
}

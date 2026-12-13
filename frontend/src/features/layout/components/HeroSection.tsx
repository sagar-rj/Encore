import type { Booking, User } from '../../../types'
import { formatEventDate, formatPrice } from '../../../utils/format'
import { ArrowIcon, PinIcon } from '../../../components/shared/Icons'

type Props = {
  user: User | null
  activePage: 'events' | 'bookings'
  upcomingCount: number
  upcomingTicketCount: number
  nextBooking: Booking | null
  onShowEvents: () => void
}

export default function HeroSection({ user, activePage, upcomingCount, upcomingTicketCount, nextBooking, onShowEvents }: Props) {
  const onBookingsPage = activePage === 'bookings'
  const nextDate = nextBooking ? formatEventDate(nextBooking.event.date) : null

  return (
    <section className={`relative mx-auto grid min-h-0 w-[calc(100%-36px)] max-w-[1320px] grid-cols-1 items-center gap-10 py-16 sm:w-[calc(100%-64px)] sm:grid-cols-[1.06fr_.94fr] sm:gap-12 lg:gap-[clamp(42px,8vw,124px)] ${onBookingsPage ? 'sm:min-h-[390px] sm:py-12' : 'sm:min-h-[608px] sm:py-20'}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(to_right,#daddd2_1px,transparent_1px),linear-gradient(to_bottom,#daddd2_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_34%_50%,#000_4%,transparent_62%)]" />
      <div className="max-w-[620px]">
        <div className="flex items-center gap-3 font-mono text-[10px] tracking-[.13em] text-muted"><span className="h-px w-[23px] bg-current" />A LITTLE MORE LIVE</div>
        <h1 className={`mt-7 font-medium leading-[.93] tracking-[-.082em] sm:mt-8 ${onBookingsPage ? 'text-[clamp(55px,12vw,76px)] sm:text-[clamp(54px,5vw,72px)]' : 'text-[clamp(62px,13vw,104px)] sm:text-[clamp(62px,7.3vw,104px)]'}`}>
          {onBookingsPage ? <>The good stuff<br />is <em className="font-display font-normal tracking-[-.08em]">booked.</em></> : <>Make room<br />for <em className="font-display font-normal tracking-[-.08em]">memories.</em></>}
        </h1>
        <p className="mt-6 max-w-[420px] text-sm leading-[1.7] text-muted sm:text-[15px]">
          {onBookingsPage ? 'Every ticket, every date, every plan you’re looking forward to — gathered in one place.' : 'From front-row nights to ideas worth sharing. Find your people, pick your moment, and we’ll save you a seat.'}
        </p>
        <div className="mt-7 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
          <button className="group inline-flex min-h-12 w-full items-center justify-center gap-4 border border-ink bg-ink px-5 text-[13px] font-medium text-white transition hover:-translate-y-px hover:bg-ink-soft sm:w-auto" onClick={onShowEvents}>
            Explore events <ArrowIcon />
          </button>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.045em] text-muted">
            <span className="h-[7px] w-[7px] rounded-full bg-olive shadow-[0_0_0_3px_#e8edcf]" />
            {user ? onBookingsPage ? `${upcomingTicketCount} upcoming ${upcomingTicketCount === 1 ? 'ticket' : 'tickets'}` : `${upcomingCount} upcoming ${upcomingCount === 1 ? 'event' : 'events'}` : 'Your next story starts here'}
          </div>
        </div>
      </div>
      <aside className={`relative mx-auto w-full ${onBookingsPage ? 'max-w-[420px]' : 'isolate flex aspect-[1.1] max-w-[500px] items-center justify-center overflow-hidden bg-[#d8e6a1] text-[#22261c] sm:max-h-[430px]'}`} aria-label={onBookingsPage ? 'Next upcoming ticket' : 'Event ticket preview'}>
        {onBookingsPage ? (
          <div className="w-full border border-line bg-white p-4 shadow-[8px_8px_0_#f3f2ed] sm:p-5">
            <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
              <span className="font-mono text-[9px] tracking-[.1em] text-muted">YOUR NEXT UP</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase text-olive"><span className="h-1.5 w-1.5 rounded-full bg-olive" />Confirmed</span>
            </div>
            {nextBooking && nextDate ? (
              <>
                <div className="flex items-start gap-3">
                  <div className="flex h-[48px] w-[44px] shrink-0 flex-col items-center justify-center bg-[#eef2db] font-display">
                    <span className="font-mono text-[8px] tracking-[.1em]">{nextDate.month}</span>
                    <strong className="text-[21px] font-medium leading-none">{nextDate.day}</strong>
                  </div>
                  <div className="min-w-0 pt-0.5">
                    <span className="font-mono text-[8px] uppercase tracking-[.08em] text-muted">{nextBooking.event.category}</span>
                    <h2 className="mt-1 truncate text-base font-medium tracking-[-.04em] sm:text-lg">{nextBooking.event.name}</h2>
                    <p className="mt-1 flex items-center gap-1 text-[10px] text-muted"><PinIcon />{nextBooking.event.venue}</p>
                    <p className="mt-0.5 text-[10px] text-muted">{nextDate.full}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-dashed border-line-dark pt-3">
                  <span className="font-mono text-[9px] uppercase tracking-[.06em] text-muted">{nextBooking.tickets} {nextBooking.tickets === 1 ? 'ticket' : 'tickets'}</span>
                  <strong className="text-sm font-medium">{formatPrice(nextBooking.totalPrice)}</strong>
                </div>
              </>
            ) : (
              <div className="py-2">
                <h2 className="text-lg font-medium tracking-[-.04em]">No tickets coming up.</h2>
                <p className="mt-1 text-xs text-muted">Your next live moment will show up here.</p>
              </div>
            )}
          </div>
        ) : (
          <>
            <div aria-hidden="true" className="absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgba(30,37,22,.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,37,22,.09)_1px,transparent_1px)] [background-size:32px_32px]" />
            <div className="absolute inset-x-6 top-5 flex justify-between font-mono text-[9px] tracking-[.08em] text-[#1a2013]/75"><span>ENCORE / LIVE</span><span>NO. 001 — 2026</span></div>
            <div className="absolute right-[12%] top-[15%] -z-10 aspect-square w-[48%] rounded-full bg-[#f7f4df]" />
            <div className="absolute -z-10 aspect-[1.15] w-[78%] rotate-[-37deg] rounded-[50%] border border-[#1f2714]/50" />
            <div className="absolute -z-10 aspect-[1.3] w-[96%] rotate-[38deg] rounded-[50%] border border-[#1f2714]/30" />
            <div className="rotate-[-8deg] text-[clamp(42px,10vw,78px)] font-semibold leading-[.8] tracking-[-.09em] sm:text-[clamp(42px,6vw,78px)]">
              MAKE<br />IT A<br /><i className="font-display text-[1.05em] font-medium tracking-[-.1em]">NIGHT.</i>
            </div>
            <div className="absolute inset-x-6 bottom-5 flex justify-between font-mono text-[9px] tracking-[.08em] text-[#1a2013]/75"><span>GOOD THINGS HAPPEN IN PERSON.</span><span>01 — 06</span></div>
          </>
        )}
      </aside>
    </section>
  )
}

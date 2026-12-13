import type { User } from '../../../types'
import { ArrowIcon } from '../../../components/shared/Icons'

type Props = {
  user: User | null
  activePage: 'events' | 'bookings'
  loading: boolean
  onNavigate: (page: 'events' | 'bookings') => void
  onOpenAuth: (mode: 'login' | 'register') => void
  onLogout: () => void
}

export default function SiteHeader({ user, activePage, loading, onNavigate, onOpenAuth, onLogout }: Props) {
  const navClass = (page: 'events' | 'bookings') =>
    `border-b py-2 text-[13px] transition-colors ${activePage === page ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink'}`

  return (
    <header className="relative z-10 mx-auto flex h-[68px] w-[calc(100%-36px)] max-w-[1320px] items-center border-b border-line sm:h-[76px] sm:w-[calc(100%-64px)]">
      <a className="inline-flex items-center gap-2.5 text-xl font-semibold tracking-[-.07em]" href="#home" aria-label="Encore home">
        <span className="grid h-[27px] w-[27px] place-items-center bg-ink font-display text-lg italic text-lime">E</span>
        <span>encore<span className="text-olive">.</span></span>
      </a>
      <nav className="ml-auto flex items-center gap-3 sm:ml-[74px] sm:gap-8" aria-label="Main navigation">
        <button className={navClass('events')} onClick={() => onNavigate('events')}>Discover</button>
        {user && <button className={navClass('bookings')} onClick={() => onNavigate('bookings')}>My bookings</button>}
      </nav>
      <div className="ml-3 flex items-center gap-3 sm:ml-auto sm:gap-6">
        {user ? (
          <>
            <span className="inline-flex items-center gap-2 text-[13px]">
              <span className="grid h-[27px] w-[27px] place-items-center rounded-full bg-canvas text-[11px] font-semibold">{user.name.slice(0, 1).toUpperCase()}</span>
              <span className="hidden sm:inline">{user.name}</span>
            </span>
            <button
              className="border border-line-dark px-2.5 py-2 text-[10px] text-muted transition hover:border-ink hover:text-ink disabled:opacity-50 sm:px-3 sm:text-xs"
              disabled={loading}
              onClick={onLogout}
            >
              {loading ? 'Signing out…' : 'Sign out'}
            </button>
          </>
        ) : (
          <>
            <button className="hidden py-2 text-[13px] text-muted transition-colors hover:text-ink sm:block" onClick={() => onOpenAuth('login')}>Sign in</button>
            <button className="group inline-flex min-h-[35px] items-center gap-2 border border-ink bg-ink px-2.5 text-[10px] text-white transition-colors hover:bg-ink-soft sm:min-h-[38px] sm:px-3.5 sm:text-xs" onClick={() => onOpenAuth('register')}>
              Create account <span className="hidden sm:inline"><ArrowIcon /></span>
            </button>
          </>
        )}
      </div>
    </header>
  )
}

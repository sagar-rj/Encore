import type { FormEvent } from 'react'
import type { AuthValues } from '../../../types'
import { ArrowIcon } from '../../../components/shared/Icons'

type Props = {
  mode: 'login' | 'register'
  error: string
  loading: boolean
  onClose: () => void
  onModeChange: (mode: 'login' | 'register') => void
  onSubmit: (values: AuthValues) => void
}

export default function AuthModal({ mode, error, loading, onClose, onModeChange, onSubmit }: Props) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    onSubmit({
      email: String(form.get('email') ?? ''),
      password: String(form.get('password') ?? ''),
      ...(mode === 'register' ? { name: String(form.get('name') ?? '') } : {}),
    })
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/55 p-6" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="relative w-full max-w-[440px] bg-paper px-6 py-8 shadow-2xl sm:px-10" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <button className="absolute right-4 top-3 h-8 w-8 text-2xl text-muted hover:text-ink" aria-label="Close" onClick={onClose}>×</button>
        <span className="mb-6 grid h-[27px] w-[27px] place-items-center bg-ink font-display text-lg italic text-lime">E</span>
        <div className="flex items-center gap-3 font-mono text-[10px] tracking-[.13em] text-muted"><span className="h-px w-[23px] bg-current" />YOUR NEXT GOOD NIGHT</div>
        <h2 id="auth-title" className="mt-3 text-[38px] font-medium tracking-[-.07em]">{mode === 'login' ? 'Welcome back.' : 'Come on in.'}</h2>
        <p className="mt-2 text-[13px] text-muted">{mode === 'login' ? 'Sign in to discover events and find your tickets.' : 'Create an account to find your people and save your seat.'}</p>
        <form className="mt-6 grid gap-3" onSubmit={handleSubmit}>
          {mode === 'register' && <label className="grid gap-1.5 border border-line px-3 py-2.5"><span className="font-mono text-[9px] uppercase tracking-[.07em] text-muted">Your name</span><input className="min-h-6 bg-transparent text-xs outline-none" name="name" autoComplete="name" required /></label>}
          <label className="grid gap-1.5 border border-line px-3 py-2.5"><span className="font-mono text-[9px] uppercase tracking-[.07em] text-muted">Email address</span><input className="min-h-6 bg-transparent text-xs outline-none" name="email" type="email" autoComplete="email" required /></label>
          <label className="grid gap-1.5 border border-line px-3 py-2.5"><span className="font-mono text-[9px] uppercase tracking-[.07em] text-muted">Password</span><input className="min-h-6 bg-transparent text-xs outline-none" name="password" type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} minLength={8} required /></label>
          {error && <p className="text-xs text-[#a33a2e]" role="alert">{error}</p>}
          <button className="group mt-1 inline-flex min-h-12 w-full items-center justify-center gap-4 border border-ink bg-ink px-5 text-[13px] text-white hover:bg-ink-soft disabled:opacity-50" disabled={loading}>
            {loading ? 'One moment…' : mode === 'login' ? 'Sign in' : 'Create account'} <ArrowIcon />
          </button>
        </form>
        <p className="mt-5 text-center text-xs text-muted">
          {mode === 'login' ? 'New around here?' : 'Already have an account?'}{' '}
          <button className="font-semibold text-ink underline" onClick={() => onModeChange(mode === 'login' ? 'register' : 'login')}>{mode === 'login' ? 'Create account' : 'Sign in'}</button>
        </p>
      </section>
    </div>
  )
}

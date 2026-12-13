type Props = {
  kind: 'success' | 'error'
  children: string
  onDismiss: () => void
}

export default function Notice({ kind, children, onDismiss }: Props) {
  const success = kind === 'success'
  return (
    <div className={`mb-5 flex min-h-11 items-center gap-2.5 px-3.5 py-2.5 text-xs ${success ? 'bg-[#f1f5df] text-[#4a5922]' : 'bg-[#fbefec] text-[#87392e]'}`} role={success ? 'status' : 'alert'}>
      <span className="grid h-[18px] w-[18px] place-items-center rounded-full border border-current text-[10px]">{success ? '✓' : '!'}</span>
      <span>{children}</span>
      <button className="ml-auto text-xl leading-none" aria-label="Dismiss message" onClick={onDismiss}>×</button>
    </div>
  )
}

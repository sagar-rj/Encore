import { ArrowIcon } from './Icons'

type Props = {
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}

export default function EmptyState({ title, description, actionLabel, onAction }: Props) {
  return (
    <div className="border border-dashed border-line-dark px-5 py-16 text-center">
      <span className="font-display text-[34px] text-olive">✳</span>
      <h3 className="mt-3 text-[25px] font-medium tracking-[-.06em]">{title}</h3>
      <p className="mx-auto mb-5 mt-2 max-w-[390px] text-[13px] text-muted">{description}</p>
      {actionLabel && onAction && (
        <button className="group inline-flex min-h-12 items-center gap-4 border border-ink bg-ink px-5 text-[13px] text-white hover:bg-ink-soft" onClick={onAction}>
          {actionLabel} <ArrowIcon />
        </button>
      )}
    </div>
  )
}

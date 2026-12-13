type PinIconProps = {
  className?: string
}

export function ArrowIcon() {
  return (
    <svg className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h9.5M8.5 3.5L13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function PinIcon({ className = 'h-3.5 w-3.5 shrink-0' }: PinIconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M13 6.7c0 3.5-5 7.8-5 7.8S3 10.2 3 6.7a5 5 0 1 1 10 0Z" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="8" cy="6.5" r="1.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}


import { cn } from '@/lib/utils'

/**
 * The mark is a graduated ruler bent into an L — the company's initial and
 * its subject (measurement) are the same object. The teal node is the value
 * being measured.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={cn('h-6 w-6', className)}>
      <path
        d="M4.9 3.25V19.1H20.6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="square"
      />
      <path
        d="M4.9 7.6H8.1M4.9 12H8.1M4.9 16.4H8.1"
        stroke="currentColor"
        strokeWidth="1.25"
        opacity="0.4"
      />
      <circle cx="16.4" cy="8" r="2.8" className="fill-signal" />
    </svg>
  )
}

interface LogoProps {
  className?: string
  /** Hide the wordmark on very small screens by passing false. */
  showWordmark?: boolean
}

export function Logo({ className, showWordmark = true }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 text-ink', className)}>
      <LogoMark />
      {showWordmark ? (
        <span className="text-[1.0625rem] font-semibold tracking-[-0.02em]">Lupin</span>
      ) : null}
    </span>
  )
}

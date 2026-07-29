import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface EyebrowProps {
  children: ReactNode
  className?: string
}

/**
 * Mono label with a lead-in rule. Reads as a channel marker on an
 * instrument panel rather than decoration.
 */
export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.2em] text-signal uppercase',
        className,
      )}
    >
      <span aria-hidden className="h-px w-7 bg-signal/45" />
      {children}
    </div>
  )
}

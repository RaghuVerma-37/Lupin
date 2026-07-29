import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

interface CardProps {
  children: ReactNode
  className?: string
  /** Set false for static panels that shouldn't lift. */
  interactive?: boolean
}

/**
 * The page's one card shape: hairline border, faint surface, and a
 * registration mark in the corner that goes live on hover.
 */
export function Card({ children, className, interactive = true }: CardProps) {
  const reduced = usePrefersReducedMotion()

  return (
    <motion.div
      whileHover={interactive && !reduced ? { y: -5 } : undefined}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'group relative overflow-hidden rounded-lg border border-line bg-surface/50',
        'transition-colors duration-300',
        interactive && 'hover:border-line-strong hover:bg-surface',
        className,
      )}
    >
      {/* Illuminated top edge, tracing the signal across the card. */}
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-500',
          'bg-linear-to-r from-transparent via-signal/60 to-transparent',
          interactive && 'group-hover:opacity-100',
        )}
      />

      {/* Corner registration mark. */}
      <span aria-hidden className="pointer-events-none absolute top-3.5 right-3.5">
        <span className="absolute top-0 right-0 h-px w-2.5 bg-line-strong transition-colors duration-300 group-hover:bg-signal" />
        <span className="absolute top-0 right-0 h-2.5 w-px bg-line-strong transition-colors duration-300 group-hover:bg-signal" />
      </span>

      {children}
    </motion.div>
  )
}

import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionProps {
  id?: string
  className?: string
  /** Width of the inner container. `wide` suits full-bleed grids. */
  width?: 'default' | 'wide'
  children: ReactNode
}

/**
 * Consistent horizontal gutter and vertical rhythm for every band on the
 * page. Sections never set their own padding — pass `className` for colour
 * or borders only, so spacing rules can't cancel each other out.
 */
export function Section({ id, className, width = 'default', children }: SectionProps) {
  return (
    <section id={id} className={cn('relative px-6 py-24 sm:px-8 md:py-32 lg:px-10', className)}>
      <div className={cn('mx-auto w-full', width === 'wide' ? 'max-w-7xl' : 'max-w-6xl')}>
        {children}
      </div>
    </section>
  )
}

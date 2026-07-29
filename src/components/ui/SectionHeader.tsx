import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Eyebrow } from './Eyebrow'
import { Reveal } from './Reveal'

interface SectionHeaderProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeaderProps) {
  const centered = align === 'center'

  return (
    <Reveal className={cn('max-w-2xl', centered && 'mx-auto text-center', className)}>
      <Eyebrow className={cn(centered && 'justify-center')}>{eyebrow}</Eyebrow>

      <h2 className="text-headline mt-6 font-medium text-balance text-ink">{title}</h2>

      {description ? (
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{description}</p>
      ) : null}
    </Reveal>
  )
}
